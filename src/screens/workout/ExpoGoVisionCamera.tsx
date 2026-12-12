import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  LayoutChangeEvent,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { GLView, ExpoWebGLRenderingContext } from 'expo-gl';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import PoseSkeletonOverlay from '../../components/PoseSkeletonOverlay';
import { PoseLandmarks } from '../../services/pose/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SAMPLE_W = 128;
const SAMPLE_H = 160;
const MIN_FRAME_INTERVAL_MS = 75;

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function uint8ToBase64(bytes: Uint8Array): string {
  let out = '';
  const len = bytes.length;
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < len ? bytes[i + 1] : 0;
    const b2 = i + 2 < len ? bytes[i + 2] : 0;
    out += B64[b0 >> 2] + B64[((b0 & 3) << 4) | (b1 >> 4)];
    out += i + 1 < len ? B64[((b1 & 15) << 2) | (b2 >> 6)] : '=';
    out += i + 2 < len ? B64[b2 & 63] : '=';
  }
  return out;
}

const MEDIAPIPE_HTML = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<canvas id="c" width="${SAMPLE_W}" height="${SAMPLE_H}"></canvas>
<script type="module">
  import { FilesetResolver, PoseLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";

  const W = ${SAMPLE_W};
  const H = ${SAMPLE_H};
  const canvas = document.getElementById("c");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const imgData = ctx.createImageData(W, H);

  let poseLandmarker = null;
  let lastTs = 0;

  function post(payload) {
    if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
      window.ReactNativeWebView.postMessage(JSON.stringify(payload));
    }
  }

  async function init() {
    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
      );
      const modelUrl =
        "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";
      try {
        poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "GPU" },
          runningMode: "VIDEO",
          numPoses: 1,
          minPoseDetectionConfidence: 0.45,
          minPosePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      } catch (_) {
        poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "CPU" },
          runningMode: "VIDEO",
          numPoses: 1,
          minPoseDetectionConfidence: 0.45,
          minPosePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      }
      post({ type: "ready" });
    } catch (err) {
      post({ type: "error", message: String(err && err.message ? err.message : err) });
    }
  }

  window.__processFrame = function (b64) {
    try {
      if (!poseLandmarker) {
        post({ type: "empty" });
        return;
      }
      const bin = atob(b64);
      const dest = imgData.data;
      const len = Math.min(bin.length, dest.length);
      for (let i = 0; i < len; i++) {
        dest[i] = bin.charCodeAt(i);
      }
      ctx.putImageData(imgData, 0, 0);

      const now = Math.round(performance.now());
      lastTs = now > lastTs ? now : lastTs + 1;

      const res = poseLandmarker.detectForVideo(canvas, lastTs);
      if (res && res.landmarks && res.landmarks.length > 0) {
        const lms = res.landmarks[0];
        const compact = new Array(lms.length);
        for (let i = 0; i < lms.length; i++) {
          const p = lms[i];
          compact[i] = [p.x, p.y, p.z || 0, p.visibility != null ? p.visibility : (p.presence != null ? p.presence : 0.9)];
        }
        post({ type: "landmarks", keypoints: compact });
      } else {
        post({ type: "empty" });
      }
    } catch (e) {
      post({ type: "empty" });
    }
  };

  init();
</script>
</body>
</html>`;

export interface ExpoGoVisionCameraProps {
  facing: 'front' | 'back';
  isCameraActive: boolean;
  showSkeleton: boolean;
  wireColor: string;
  wireGlowColor: string;
  landmarks: PoseLandmarks | null;
  onMediaPipeKeypoints: (raw33: number[][] | null) => void;
  onTrackerStatusChange: (status: 'loading' | 'ready' | 'error', errorMsg?: string) => void;
}

export const ExpoGoVisionCamera: React.FC<ExpoGoVisionCameraProps> = ({
  facing,
  isCameraActive,
  showSkeleton,
  wireColor,
  wireGlowColor,
  landmarks,
  onMediaPipeKeypoints,
  onTrackerStatusChange,
}) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReady] = useState(false);
  const [glContext, setGlContext] = useState<ExpoWebGLRenderingContext | null>(null);
  const [viewSize, setViewSize] = useState({ width: SCREEN_WIDTH, height: SCREEN_HEIGHT });

  const cameraRef = useRef<CameraView | null>(null);
  const glViewRef = useRef<GLView | null>(null);
  const webViewRef = useRef<any>(null);

  const mpReadyRef = useRef(false);
  const mpBusyRef = useRef(false);
  const facingRef = useRef(facing);
  facingRef.current = facing;
  const activeRef = useRef(isCameraActive);
  activeRef.current = isCameraActive;
  const onKeypointsRef = useRef(onMediaPipeKeypoints);
  onKeypointsRef.current = onMediaPipeKeypoints;
  const onStatusRef = useRef(onTrackerStatusChange);
  onStatusRef.current = onTrackerStatusChange;

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission().catch(() => {});
    }
  }, [permission, requestPermission]);

  useEffect(() => {
    setCameraReady(false);
  }, [facing]);

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) {
      setViewSize({ width, height });
    }
  }, []);

  const handleWebViewMessage = useCallback((event: WebViewMessageEvent) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'ready') {
        mpReadyRef.current = true;
        mpBusyRef.current = false;
        onStatusRef.current('ready');
      } else if (msg.type === 'error') {
        mpBusyRef.current = false;
        onStatusRef.current('error', msg.message || 'MediaPipe initialization failed');
      } else if (msg.type === 'landmarks') {
        mpBusyRef.current = false;
        onKeypointsRef.current(msg.keypoints);
      } else if (msg.type === 'empty') {
        mpBusyRef.current = false;
        onKeypointsRef.current(null);
      }
    } catch {
      mpBusyRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!glContext || !cameraReady || !glViewRef.current || !cameraRef.current) {
      return;
    }

    const gl = glContext;
    const glView = glViewRef.current;
    let cancelled = false;
    let rafId = 0;
    let cameraTex: WebGLTexture | null = null;
    let fbo: WebGLFramebuffer | null = null;
    let fboTex: WebGLTexture | null = null;
    let program: WebGLProgram | null = null;
    let posBuffer: WebGLBuffer | null = null;

    // GLCameraObject stores mDestTexture with v=0 at top, and already horizontally mirrors X via (1 - 2*pos.x).
    // Screen display uses uFlipY=0 -> v = 0.5 - aPos.y * 0.5 so image is upright.
    // Offscreen gl.readPixels uses uFlipY=1 -> row 0 gets top of upright image for MediaPipe.
    const vertSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      uniform float uMirrorX;
      uniform float uFlipY;
      void main() {
        float u = uMirrorX > 0.5 ? (0.5 - aPos.x * 0.5) : (0.5 + aPos.x * 0.5);
        float v = uFlipY > 0.5 ? (0.5 + aPos.y * 0.5) : (0.5 - aPos.y * 0.5);
        vUv = vec2(u, v);
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uTex;
      void main() {
        gl_FragColor = texture2D(uTex, vUv);
      }
    `;

    const compileShader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    (async () => {
      try {
        cameraTex = await glView.createCameraTextureAsync(cameraRef.current!);
        if (cancelled) {
          if (cameraTex) glView.destroyObjectAsync(cameraTex as any).catch(() => {});
          return;
        }

        const vs = compileShader(gl.VERTEX_SHADER, vertSrc);
        const fs = compileShader(gl.FRAGMENT_SHADER, fragSrc);
        program = gl.createProgram();
        if (!program || !vs || !fs) {
          throw new Error('Failed to compile GL camera shader');
        }
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        posBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]),
          gl.STATIC_DRAW
        );

        fboTex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, fboTex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          SAMPLE_W,
          SAMPLE_H,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          null
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          fboTex,
          0
        );
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);

        const pixelBuf = new Uint8Array(SAMPLE_W * SAMPLE_H * 4);
        let lastDispatchMs = 0;

        const renderLoop = () => {
          if (cancelled) return;
          rafId = requestAnimationFrame(renderLoop);

          if (!program || !cameraTex || !posBuffer) return;

          gl.useProgram(program);
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
          const aPosLoc = gl.getAttribLocation(program, 'aPos');
          gl.enableVertexAttribArray(aPosLoc);
          gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

          const uMirrorLoc = gl.getUniformLocation(program, 'uMirrorX');
          const uFlipYLoc = gl.getUniformLocation(program, 'uFlipY');
          const uTexLoc = gl.getUniformLocation(program, 'uTex');

          // GLCameraObject defaults front-facing to mirrored; flip only for back lens
          const mirrorUniform = facingRef.current === 'back' ? 1.0 : 0.0;
          gl.uniform1f(uMirrorLoc, mirrorUniform);

          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, cameraTex);
          gl.uniform1i(uTexLoc, 0);

          // 1. Render upright camera feed to screen
          gl.uniform1f(uFlipYLoc, 0.0);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          // 2. Capture upright 128x160 frame for MediaPipe Pose Landmarker when ready
          const now = Date.now();
          if (
            activeRef.current &&
            mpReadyRef.current &&
            !mpBusyRef.current &&
            fbo &&
            webViewRef.current &&
            now - lastDispatchMs >= MIN_FRAME_INTERVAL_MS
          ) {
            lastDispatchMs = now;
            mpBusyRef.current = true;

            gl.uniform1f(uFlipYLoc, 1.0);
            gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
            gl.viewport(0, 0, SAMPLE_W, SAMPLE_H);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            gl.readPixels(
              0,
              0,
              SAMPLE_W,
              SAMPLE_H,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              pixelBuf
            );
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);

            const b64 = uint8ToBase64(pixelBuf);
            webViewRef.current.injectJavaScript(
              `window.__processFrame&&window.__processFrame("${b64}");true;`
            );
          }

          gl.endFrameEXP();
        };

        renderLoop();
      } catch (err: any) {
        if (!cancelled) {
          onStatusRef.current('error', err?.message || 'Camera vision unavailable');
        }
      }
    })();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (cameraTex) glView.destroyObjectAsync(cameraTex as any).catch(() => {});
      try {
        if (fbo) gl.deleteFramebuffer(fbo);
        if (fboTex) gl.deleteTexture(fboTex);
        if (posBuffer) gl.deleteBuffer(posBuffer);
        if (program) gl.deleteProgram(program);
      } catch {}
    };
  }, [glContext, cameraReady]);

  if (!permission) {
    return <View style={styles.darkBg} />;
  }

  if (!permission.granted) {
    return (
      <View style={[StyleSheet.absoluteFill, styles.permissionBox]}>
        <Text style={styles.title}>Camera Tracking Required</Text>
        <Text style={styles.subtitle}>
          Camera frames are processed locally in real time for pose tracking and are never recorded or stored.
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={requestPermission}
          activeOpacity={0.88}
        >
          <Text style={styles.btnText}>Enable Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={StyleSheet.absoluteFill} onLayout={handleLayout}>
      <CameraView
        key={facing}
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        onCameraReady={() => setCameraReady(true)}
      />
      <GLView
        ref={glViewRef}
        style={StyleSheet.absoluteFill}
        onContextCreate={setGlContext}
      />

      {showSkeleton && landmarks && (
        <PoseSkeletonOverlay
          landmarks={landmarks}
          width={viewSize.width}
          height={viewSize.height}
          wireColor={wireColor}
          wireGlowColor={wireGlowColor}
        />
      )}

      {/* Hidden MediaPipe Pose Landmarker WASM/WebGL runner */}
      <View style={styles.hiddenWebView} pointerEvents="none">
        <WebView
          ref={webViewRef}
          style={styles.fullFill}
          source={{ html: MEDIAPIPE_HTML, baseUrl: 'https://cdn.jsdelivr.net' }}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          mixedContentMode="always"
          onMessage={handleWebViewMessage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  darkBg: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  hiddenWebView: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0.01,
    left: 0,
    top: 0,
  },
  fullFill: {
    flex: 1,
  },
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

export default ExpoGoVisionCamera;
