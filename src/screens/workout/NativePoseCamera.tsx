import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  LayoutChangeEvent,
} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useFrameOutput,
} from 'react-native-vision-camera';
import { Asset } from 'expo-asset';
import { loadTensorflowModel, TensorflowModel } from 'react-native-fast-tflite';
import { scheduleOnRN } from 'react-native-worklets';
import PoseSkeletonOverlay from '../../components/PoseSkeletonOverlay';
import { PoseLandmarks } from '../../services/pose/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface NativePoseCameraProps {
  facing: 'front' | 'back';
  isCameraActive: boolean;
  showSkeleton: boolean;
  wireColor: string;
  wireGlowColor: string;
  landmarks: PoseLandmarks | null;
  frameMeta: { w: number; h: number; mirrored: boolean };
  onPoseKeypoints: (
    raw51: number[],
    frameW: number,
    frameH: number,
    isMirrored: boolean
  ) => void;
  onModelStateChange: (status: 'loading' | 'ready' | 'error', errorMsg?: string) => void;
}

export const NativePoseCamera: React.FC<NativePoseCameraProps> = ({
  facing,
  isCameraActive,
  showSkeleton,
  wireColor,
  wireGlowColor,
  landmarks,
  frameMeta,
  onPoseKeypoints,
  onModelStateChange,
}) => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice(facing);

  const [modelReady, setModelReady] = useState(false);
  const modelRef = useRef<TensorflowModel | null>(null);
  const expectsFloatInputRef = useRef(false);
  const isInferringRef = useRef(false);
  const consecutiveErrorsRef = useRef(0);
  const [viewSize, setViewSize] = useState<{ width: number; height: number }>({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  });

  useEffect(() => {
    if (!hasPermission) {
      requestPermission().catch(() => {});
    }
  }, [hasPermission, requestPermission]);

  useEffect(() => {
    let cancelled = false;
    onModelStateChange('loading');
    (async () => {
      try {
        const asset = Asset.fromModule(
          require('../../../assets/models/movenet_lightning.tflite')
        );
        await asset.downloadAsync();
        const localUri = asset.localUri || asset.uri;
        if (!localUri) {
          throw new Error('Could not resolve MoveNet model file URI');
        }
        const loaded = await loadTensorflowModel({ url: localUri }, []);
        if (!cancelled) {
          modelRef.current = loaded;
          expectsFloatInputRef.current =
            loaded?.inputs?.[0]?.dataType === 'float32';
          consecutiveErrorsRef.current = 0;
          setModelReady(true);
          onModelStateChange('ready');
        }
      } catch (err: any) {
        if (!cancelled) {
          onModelStateChange('error', err?.message || 'Pose AI failed to initialize');
        }
      }
    })();
    return () => {
      cancelled = true;
      modelRef.current = null;
    };
  }, [onModelStateChange]);

  const reportWorkletError = useCallback(
    (errMsg: string) => {
      consecutiveErrorsRef.current += 1;
      if (consecutiveErrorsRef.current >= 8) {
        const clean = String(errMsg || 'Frame capture error')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 120);
        onModelStateChange('error', clean);
      }
    },
    [onModelStateChange]
  );

  // Run TFLite inference asynchronously on the RN JS thread / C++ thread pool,
  // avoiding cross-runtime Nitro HybridObject boxing inside the camera worklet.
  const onWorkletFrame = useCallback(
    async (
      rgbBuffer: ArrayBuffer,
      srcW: number,
      srcH: number,
      isMirrored: boolean,
      dstW: number,
      dstH: number,
      padX: number,
      padY: number
    ) => {
      const activeModel = modelRef.current;
      if (!activeModel || isInferringRef.current) return;
      isInferringRef.current = true;
      try {
        let inputBuffer = rgbBuffer;
        if (expectsFloatInputRef.current) {
          const u8 = new Uint8Array(rgbBuffer);
          const f32 = new Float32Array(u8.length);
          for (let i = 0; i < u8.length; i++) {
            f32[i] = u8[i];
          }
          inputBuffer = f32.buffer;
        }

        const outputs = await activeModel.run([inputBuffer]);
        if (!outputs || outputs.length === 0 || !outputs[0]) return;

        const rawOut = new Float32Array(outputs[0]);
        if (rawOut.length < 51) return;

        const MODEL_SIZE = 192;
        const unpadded: number[] = new Array(51);
        for (let i = 0; i < 17; i++) {
          const base = i * 3;
          const my = rawOut[base];
          const mx = rawOut[base + 1];
          const score = rawOut[base + 2];
          const ny = (my * MODEL_SIZE - padY) / dstH;
          const nx = (mx * MODEL_SIZE - padX) / dstW;
          unpadded[base] = ny < 0 ? 0 : ny > 1 ? 1 : ny;
          unpadded[base + 1] = nx < 0 ? 0 : nx > 1 ? 1 : nx;
          unpadded[base + 2] = score;
        }

        if (consecutiveErrorsRef.current > 0) {
          consecutiveErrorsRef.current = 0;
          onModelStateChange('ready');
        }
        onPoseKeypoints(unpadded, srcW, srcH, isMirrored);
      } catch (err: any) {
        consecutiveErrorsRef.current += 1;
        if (consecutiveErrorsRef.current >= 8) {
          const raw = err?.message ? String(err.message) : 'Pose inference failed';
          const clean = raw.replace(/\s+/g, ' ').trim().slice(0, 120);
          onModelStateChange('error', clean);
        }
      } finally {
        isInferringRef.current = false;
      }
    },
    [onPoseKeypoints, onModelStateChange]
  );

  const handleFrame = useCallback(
    (frame: {
      isValid?: boolean;
      hasPixelBuffer?: boolean;
      width: number;
      height: number;
      bytesPerRow: number;
      isMirrored: boolean;
      getPixelBuffer: () => ArrayBuffer;
      getPlanes: () => Array<{
        isValid?: boolean;
        bytesPerRow: number;
        getPixelBuffer: () => ArrayBuffer;
      }>;
      dispose: () => void;
    }) => {
      'worklet';
      try {
        if (!modelReady || frame.isValid === false) return;
        const now = Date.now();
        const g = globalThis as unknown as Record<string, number>;
        const prevMs = g.__anifitLastPoseMs || 0;
        if (now - prevMs < 110) {
          return;
        }
        g.__anifitLastPoseMs = now;

        const srcW = frame.width;
        const srcH = frame.height;
        if (srcW <= 0 || srcH <= 0) return;

        let buffer: ArrayBuffer | null = null;
        let bytesPerRow = frame.bytesPerRow;

        // Prefer CPU ByteBuffer plane first to avoid vendor HardwareBuffer lock issues
        try {
          const planes = frame.getPlanes();
          if (planes && planes.length > 0 && planes[0]?.isValid !== false) {
            if (planes[0].bytesPerRow > 0) {
              bytesPerRow = planes[0].bytesPerRow;
            }
            buffer = planes[0].getPixelBuffer();
          }
        } catch {
          buffer = null;
        }
        if (!buffer && frame.hasPixelBuffer !== false) {
          buffer = frame.getPixelBuffer();
        }
        if (!buffer) return;

        const src = new Uint8Array(buffer);
        const srcLen = src.length;
        if (srcLen < srcW * 4) return;

        const fallbackStride = Math.floor(srcLen / srcH);
        const effectiveStride =
          bytesPerRow >= srcW * 4 && (srcH - 1) * bytesPerRow + srcW * 4 <= srcLen
            ? bytesPerRow
            : fallbackStride >= srcW * 4
            ? fallbackStride
            : srcW * 4;

        const MODEL_SIZE = 192;
        const scale = Math.min(MODEL_SIZE / srcW, MODEL_SIZE / srcH);
        const dstW = Math.max(1, Math.round(srcW * scale));
        const dstH = Math.max(1, Math.round(srcH * scale));
        const padX = Math.floor((MODEL_SIZE - dstW) / 2);
        const padY = Math.floor((MODEL_SIZE - dstH) / 2);

        const dst = new Uint8Array(MODEL_SIZE * MODEL_SIZE * 3);

        for (let dy = 0; dy < dstH; dy++) {
          const sy = Math.min(srcH - 1, Math.floor((dy * srcH) / dstH));
          const rowOffset = sy * effectiveStride;
          const dstRowOffset = (padY + dy) * MODEL_SIZE + padX;
          for (let dx = 0; dx < dstW; dx++) {
            const sx = Math.min(srcW - 1, Math.floor((dx * srcW) / dstW));
            const sIdx = rowOffset + sx * 4;
            if (sIdx + 2 < srcLen) {
              const dIdx = (dstRowOffset + dx) * 3;
              dst[dIdx] = src[sIdx];
              dst[dIdx + 1] = src[sIdx + 1];
              dst[dIdx + 2] = src[sIdx + 2];
            }
          }
        }

        scheduleOnRN(
          onWorkletFrame,
          dst.buffer,
          srcW,
          srcH,
          Boolean(frame.isMirrored),
          dstW,
          dstH,
          padX,
          padY
        );
      } catch (err: any) {
        const msg = err?.message ? String(err.message) : 'Frame capture error';
        scheduleOnRN(reportWorkletError, msg);
      } finally {
        frame.dispose();
      }
    },
    [modelReady, onWorkletFrame, reportWorkletError]
  );

  const frameOutput = useFrameOutput({
    pixelFormat: 'rgb',
    enablePhysicalBufferRotation: true,
    dropFramesWhileBusy: true,
    targetResolution: { width: 240, height: 240 },
    onFrame: handleFrame,
  });

  const cameraOutputs = useMemo(() => [frameOutput], [frameOutput]);

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) {
      setViewSize({ width, height });
    }
  }, []);

  const projectPoint = useCallback(
    (nx: number, ny: number): { px: number; py: number } => {
      const vw = viewSize.width;
      const vh = viewSize.height;
      const fw = frameMeta.w || 240;
      const fh = frameMeta.h || 320;
      const viewAspect = vw / vh;
      const frameAspect = fw / fh;

      let scaledW = vw;
      let scaledH = vh;
      let offsetX = 0;
      let offsetY = 0;

      if (frameAspect > viewAspect) {
        scaledH = vh;
        scaledW = vh * frameAspect;
        offsetX = (vw - scaledW) / 2;
      } else {
        scaledW = vw;
        scaledH = vw / frameAspect;
        offsetY = (vh - scaledH) / 2;
      }

      const mirrorX = facing === 'front' ? !frameMeta.mirrored : frameMeta.mirrored;
      const fx = mirrorX ? 1 - nx : nx;
      return {
        px: offsetX + fx * scaledW,
        py: offsetY + ny * scaledH,
      };
    },
    [viewSize, frameMeta, facing]
  );

  return (
    <View style={StyleSheet.absoluteFill} onLayout={handleLayout}>
      {hasPermission && device ? (
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          outputs={cameraOutputs}
          isActive={isCameraActive}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.permissionBox]}>
          <Text style={styles.title}>
            {hasPermission ? 'Initializing Camera...' : 'Camera Tracking Required'}
          </Text>
          <Text style={styles.subtitle}>
            Camera frames are processed locally on-device for pose tracking and are never recorded or uploaded.
          </Text>
          {!hasPermission && (
            <TouchableOpacity
              style={styles.btn}
              onPress={requestPermission}
              activeOpacity={0.88}
            >
              <Text style={styles.btnText}>Enable Camera</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {showSkeleton && landmarks && (
        <PoseSkeletonOverlay
          landmarks={landmarks}
          width={viewSize.width}
          height={viewSize.height}
          wireColor={wireColor}
          wireGlowColor={wireGlowColor}
          projectPoint={projectPoint}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  permissionBox: {
    backgroundColor: '#0A0A0C',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#8E8E93',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  btn: {
    backgroundColor: '#FF5E1E',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },
  btnText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 15,
  },
});

export default NativePoseCamera;
