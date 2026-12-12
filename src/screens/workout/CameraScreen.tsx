import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  Dimensions,
  Platform,
  TurboModuleRegistry,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ExerciseRepTracker } from '../../services/pose/repCounter';
import { PoseDetector } from '../../services/pose/poseDetector';
import { PoseLandmarks } from '../../services/pose/types';
import ExpoGoVisionCamera from './ExpoGoVisionCamera';
import type { NativePoseCameraProps } from './NativePoseCamera';

function resolveNativePoseCamera(): React.ComponentType<NativePoseCameraProps> | null {
  try {
    if (TurboModuleRegistry.get('NitroModules') == null) {
      return null;
    }
    return require('./NativePoseCamera').default;
  } catch {
    return null;
  }
}

const NativePoseCamera = resolveNativePoseCamera();

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export type WorkoutState = 'ready' | 'exercising' | 'resting' | 'completed';
export type PoseStatus = 'none' | 'correct' | 'wrong';

export interface CameraScreenProps {
  exerciseName?: string;
  targetReps?: number;
  totalSets?: number;
  restDurationSeconds?: number;
  onBack?: () => void;
  onComplete?: (summary: {
    exerciseName: string;
    totalReps: number;
    totalSets: number;
    durationSeconds: number;
  }) => void;
}

const COLORS = {
  bg: '#0A0A0C',
  accent: '#FF5E1E',
  accentLight: '#FF7B42',
  accentDark: '#E54907',
  success: '#34C759',
  danger: '#FF3B30',
  surface: '#141418',
  border: '#222228',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
};

export const CameraScreen: React.FC<CameraScreenProps> = ({
  exerciseName = 'Standard Push Up',
  targetReps = 15,
  totalSets = 3,
  restDurationSeconds = 30,
  onBack,
  onComplete,
}) => {
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const isNativeAiSupported = Boolean(NativePoseCamera);

  // On-device MoveNet SinglePose Lightning model status
  const [modelStatus, setModelStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [modelError, setModelError] = useState<string | null>(null);

  // Live Pose Landmarks & Camera Layout for 1:1 Skeleton Projection
  const [landmarks, setLandmarks] = useState<PoseLandmarks | null>(null);
  const [frameMeta, setFrameMeta] = useState<{ w: number; h: number; mirrored: boolean }>({
    w: 240,
    h: 320,
    mirrored: false,
  });
  const [trackedAngle, setTrackedAngle] = useState<number | null>(null);

  // Workout state
  const [state, setState] = useState<WorkoutState>('ready');
  const [readyCountdown, setReadyCountdown] = useState<number>(3);
  const [currentReps, setCurrentReps] = useState<number>(0);
  const [currentSet, setCurrentSet] = useState<number>(1);
  const [totalAccumulatedReps, setTotalAccumulatedReps] = useState<number>(0);
  const [restRemaining, setRestRemaining] = useState<number>(restDurationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [poseStatus, setPoseStatus] = useState<PoseStatus>('none');
  const [formFeedback, setFormFeedback] = useState<string>('LOADING POSE AI...');

  const repScaleAnim = useRef(new Animated.Value(1)).current;
  const readyScaleAnim = useRef(new Animated.Value(1)).current;

  // Real-time Exercise Rep & Form Tracker
  const trackerRef = useRef(new ExerciseRepTracker(exerciseName));
  const totalRepsRef = useRef(0);
  const stateRef = useRef<WorkoutState>(state);
  stateRef.current = state;
  const isPausedRef = useRef<boolean>(isPaused);
  isPausedRef.current = isPaused;
  const targetRepsRef = useRef<number>(targetReps);
  targetRepsRef.current = targetReps;

  useEffect(() => {
    trackerRef.current.setExercise(exerciseName);
  }, [exerciseName]);

  // Safe Haptics
  const triggerHaptic = useCallback(async (type: 'rep' | 'transition' | 'click') => {
    if (Platform.OS === 'web') return;
    try {
      if (type === 'rep') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      } else if (type === 'transition') {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        await Haptics.selectionAsync();
      }
    } catch {}
  }, []);

  // Pulse animation when a rep is counted
  const pulseRep = useCallback(() => {
    Animated.sequence([
      Animated.timing(repScaleAnim, {
        toValue: 1.45,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(repScaleAnim, {
        toValue: 1,
        friction: 3.5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [repScaleAnim]);

  // Overall workout elapsed timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (state !== 'completed' && !isPaused) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [state, isPaused]);

  // Initial Ready Countdown (3 -> 2 -> 1 -> GO)
  useEffect(() => {
    if (state !== 'ready') return;

    Animated.sequence([
      Animated.timing(readyScaleAnim, { toValue: 1.35, duration: 250, useNativeDriver: true }),
      Animated.timing(readyScaleAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();

    if (readyCountdown > 0) {
      const timer = setTimeout(() => {
        setReadyCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      triggerHaptic('transition');
      setState('exercising');
      setFormFeedback('STEP INTO FRAME');
    }
  }, [state, readyCountdown, triggerHaptic, readyScaleAnim]);

  const handleSetOrWorkoutComplete = useCallback(() => {
    if (currentSet < totalSets) {
      setRestRemaining(restDurationSeconds);
      triggerHaptic('transition');
      setState('resting');
    } else {
      triggerHaptic('transition');
      setState('completed');
      onComplete?.({
        exerciseName,
        totalReps: totalRepsRef.current,
        totalSets,
        durationSeconds: elapsedSeconds,
      });
    }
  }, [currentSet, totalSets, restDurationSeconds, triggerHaptic, onComplete, exerciseName, elapsedSeconds]);

  const handleCompleteRef = useRef(handleSetOrWorkoutComplete);
  handleCompleteRef.current = handleSetOrWorkoutComplete;

  const handleModelStateChange = useCallback(
    (status: 'loading' | 'ready' | 'error', errorMsg?: string) => {
      setModelStatus(status);
      if (status === 'ready') {
        setModelError(null);
        setFormFeedback('AI READY — STEP INTO FRAME');
      } else if (status === 'error') {
        const cleanMsg = (errorMsg || 'Camera tracker failed to initialize')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 120);
        setModelError(cleanMsg);
        setFormFeedback('CAMERA TRACKER ERROR');
      }
    },
    []
  );

  // Unified anatomical PoseLandmarks evaluator (shared by MoveNet APK & MediaPipe Expo Go)
  const evaluateParsedLandmarks = useCallback(
    (parsed: PoseLandmarks | null) => {
      setLandmarks(parsed);

      if (!parsed) {
        setPoseStatus('none');
        setTrackedAngle(null);
        if (stateRef.current === 'exercising') {
          setFormFeedback('STEP BACK INTO CAMERA FRAME');
        }
        return;
      }

      // Confirm skeleton lock during 3-2-1 countdown before counting reps
      if (stateRef.current !== 'exercising') {
        setPoseStatus('correct');
        if (stateRef.current === 'ready') {
          setFormFeedback('BODY DETECTED — GET SET');
        }
        return;
      }

      const evalResult = trackerRef.current.evaluateFrame(parsed);
      setPoseStatus(evalResult.postureStatus);
      setFormFeedback(evalResult.feedback.toUpperCase());

      const primaryAngle =
        evalResult.elbowAngleLeft ??
        evalResult.elbowAngleRight ??
        evalResult.kneeAngleLeft ??
        evalResult.kneeAngleRight ??
        evalResult.spineAngle ??
        null;
      setTrackedAngle(primaryAngle);

      if (evalResult.isRepCompleted) {
        triggerHaptic('rep');
        pulseRep();
        const nextReps = evalResult.reps;
        setCurrentReps(nextReps);
        totalRepsRef.current += 1;
        setTotalAccumulatedReps(totalRepsRef.current);

        if (nextReps >= targetRepsRef.current) {
          handleCompleteRef.current();
        }
      }
    },
    [triggerHaptic, pulseRep]
  );

  // Rest countdown timer between sets
  useEffect(() => {
    if (state !== 'resting' || isPaused) return;
    if (restRemaining <= 0) {
      trackerRef.current.reset();
      setCurrentReps(0);
      setCurrentSet((s) => s + 1);
      setFormFeedback('STEP INTO FRAME');
      triggerHaptic('transition');
      setState('exercising');
      return;
    }
    const timer = setTimeout(() => {
      setRestRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [state, isPaused, restRemaining, triggerHaptic]);

  // MoveNet callback (Native APK)
  const onPoseKeypoints = useCallback(
    (raw51: number[], frameW: number, frameH: number, isMirrored: boolean) => {
      if (stateRef.current === 'completed' || isPausedRef.current) {
        return;
      }
      setFrameMeta({ w: frameW, h: frameH, mirrored: isMirrored });
      evaluateParsedLandmarks(PoseDetector.parseMoveNetLandmarks(raw51));
    },
    [evaluateParsedLandmarks]
  );

  // MediaPipe Pose callback (Expo Go)
  const onMediaPipeKeypoints = useCallback(
    (raw33: number[][] | null) => {
      if (stateRef.current === 'completed' || isPausedRef.current) {
        return;
      }
      evaluateParsedLandmarks(
        raw33 ? PoseDetector.parseMediaPipeLandmarks(raw33) : null
      );
    },
    [evaluateParsedLandmarks]
  );

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const wireColor =
    poseStatus === 'wrong'
      ? COLORS.danger
      : poseStatus === 'correct'
      ? COLORS.success
      : COLORS.accent;
  const wireGlowColor =
    poseStatus === 'wrong'
      ? 'rgba(255, 59, 48, 0.35)'
      : poseStatus === 'correct'
      ? 'rgba(52, 199, 89, 0.35)'
      : 'rgba(255, 94, 30, 0.35)';
  const statusAccent =
    poseStatus === 'wrong'
      ? COLORS.danger
      : poseStatus === 'correct'
      ? COLORS.success
      : COLORS.accentLight;

  const isCameraActive = Boolean(!isPaused && state !== 'completed');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* FULL-SCREEN LIVE CAMERA FEED (MoveNet in APK, MediaPipe Pose in Expo Go) */}
      {NativePoseCamera ? (
        <NativePoseCamera
          facing={facing}
          isCameraActive={isCameraActive}
          showSkeleton={state !== 'resting' && state !== 'completed'}
          wireColor={wireColor}
          wireGlowColor={wireGlowColor}
          landmarks={landmarks}
          frameMeta={frameMeta}
          onPoseKeypoints={onPoseKeypoints}
          onModelStateChange={handleModelStateChange}
        />
      ) : (
        <ExpoGoVisionCamera
          facing={facing}
          isCameraActive={isCameraActive}
          showSkeleton={state !== 'resting' && state !== 'completed'}
          wireColor={wireColor}
          wireGlowColor={wireGlowColor}
          landmarks={landmarks}
          onMediaPipeKeypoints={onMediaPipeKeypoints}
          onTrackerStatusChange={handleModelStateChange}
        />
      )}

      {/* TOP HUD: Header Controls */}
      <SafeAreaView style={styles.topHudContainer} edges={['top']}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.topCircleBtn}
            onPress={onBack}
            activeOpacity={0.8}
          >
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>

          <View style={styles.exercisePill}>
            <View style={[styles.statusDot, { backgroundColor: isPaused ? COLORS.accent : COLORS.success }]} />
            <Text style={styles.exerciseNameText}>{exerciseName}</Text>
          </View>

          <View style={styles.rightTopButtons}>
            <View style={styles.timerBadge}>
              <Text style={styles.timerText}>{formatSeconds(elapsedSeconds)}</Text>
            </View>
            <TouchableOpacity
              style={styles.topCircleBtn}
              onPress={() => setFacing((f) => (f === 'front' ? 'back' : 'front'))}
              activeOpacity={0.8}
            >
              <Text style={styles.flipIcon}>FLIP</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live Tracking Status Chip */}
        <View style={styles.statusChipContainer}>
          <View
            style={[
              styles.statusChip,
              {
                borderColor: statusAccent,
                backgroundColor:
                  poseStatus === 'wrong'
                    ? 'rgba(40, 8, 8, 0.85)'
                    : poseStatus === 'correct'
                    ? 'rgba(8, 35, 16, 0.85)'
                    : 'rgba(14, 14, 18, 0.8)',
              },
            ]}
          >
            <View style={[styles.pulseLiveDot, { backgroundColor: statusAccent }]} />
            <Text style={[styles.statusChipText, { color: statusAccent }]}>
              {formFeedback}
            </Text>
          </View>
        </View>
      </SafeAreaView>

      {/* FLOATING VIBRANT BLUE CIRCLE REP BADGE */}
      <View style={styles.floatingRepBadgeWrapper} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.floatingRepBadge,
            { transform: [{ scale: repScaleAnim }] },
          ]}
        >
          <Text style={styles.floatingRepAutoTag}>AUTO</Text>
          <Text style={styles.floatingRepNumber}>{currentReps}</Text>
        </Animated.View>
      </View>

      {/* READY COUNTDOWN OVERLAY */}
      {state === 'ready' && (
        <View style={styles.countdownCenterOverlay} pointerEvents="none">
          <Animated.Text
            style={[
              styles.countdownHugeText,
              { transform: [{ scale: readyScaleAnim }] },
            ]}
          >
            {readyCountdown > 0 ? readyCountdown : 'GO!'}
          </Animated.Text>
          <Text style={styles.countdownSub}>GET IN POSITION</Text>
        </View>
      )}

      {/* REST TIMER VIEW */}
      {state === 'resting' && (
        <View style={styles.restCardOverlay}>
          <Text style={styles.restHeading}>SET {currentSet} COMPLETE!</Text>
          <Text style={styles.restTimerNumber}>{formatSeconds(restRemaining)}</Text>
          <Text style={styles.restSubtitle}>RECOVERY WINDOW</Text>
          <TouchableOpacity
            style={styles.skipRestBtn}
            onPress={() => {
              trackerRef.current.reset();
              setRestRemaining(0);
              setCurrentSet((s) => s + 1);
              setCurrentReps(0);
              setFormFeedback('STEP INTO FRAME');
              setState('exercising');
            }}
            activeOpacity={0.88}
          >
            <Text style={styles.skipRestBtnText}>START SET {currentSet + 1}</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* BOTTOM HUD: Real-time AI Telemetry & Controls */}
      <SafeAreaView style={styles.bottomHudContainer} edges={['bottom']}>
        <View style={styles.bottomHudCard}>
          <View style={styles.aiBannerRow}>
            <View
              style={[
                styles.aiBannerDot,
                {
                  backgroundColor:
                    modelStatus === 'error'
                      ? COLORS.danger
                      : modelStatus === 'ready'
                      ? COLORS.success
                      : COLORS.accent,
                },
              ]}
            />
            <Text style={[styles.aiBannerText, { flex: 1 }]} numberOfLines={2}>
              {modelStatus === 'error'
                ? `CAMERA ERROR: ${modelError}`
                : modelStatus === 'ready'
                ? trackedAngle !== null
                  ? `${isNativeAiSupported ? 'MOVENET AI' : 'MEDIAPIPE POSE'} • JOINT ANGLE ${trackedAngle}°`
                  : `${isNativeAiSupported ? 'MOVENET AI' : 'MEDIAPIPE POSE'} • SKELETON LOCKED`
                : 'LOADING MEDIAPIPE POSE AI...'}
            </Text>
          </View>

          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>TARGET</Text>
              <Text style={styles.metaValue}>
                {targetReps} <Text style={styles.metaUnit}>reps</Text>
              </Text>
            </View>

            <View style={styles.setTracker}>
              <Text style={styles.metaLabel}>SET PROGRESS</Text>
              <Text style={styles.metaValue}>
                SET {currentSet} <Text style={styles.metaUnit}>/ {totalSets}</Text>
              </Text>
              <View style={styles.setDotsRow}>
                {Array.from({ length: totalSets }).map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.setDot,
                      i + 1 < currentSet && styles.setDotDone,
                      i + 1 === currentSet && styles.setDotActive,
                    ]}
                  />
                ))}
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.pauseBtn,
                isPaused && styles.pauseBtnActive,
              ]}
              onPress={() => {
                triggerHaptic('click');
                setIsPaused((p) => !p);
              }}
              activeOpacity={0.8}
            >
              <Text style={[styles.pauseBtnText, isPaused && styles.pauseBtnTextActive]}>
                {isPaused ? 'RESUME' : 'PAUSE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  aiBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 94, 30, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 30, 0.32)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 12,
  },
  aiBannerDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 8,
  },
  aiBannerText: {
    color: COLORS.accentLight,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  darkBg: {
    flex: 1,
    backgroundColor: '#000000',
  },
  cameraPermissionContainer: {
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  permissionEmoji: {
    fontSize: 54,
    marginBottom: 16,
  },
  permissionTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  permissionSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  permissionBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },
  permissionBtnText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '900',
  },

  // TOP HUD
  topHudContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 24 : 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  topCircleBtn: {
    minWidth: 40,
    height: 40,
    paddingHorizontal: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  flipIcon: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  exercisePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  exerciseNameText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  rightTopButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timerBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  statusChipContainer: {
    alignItems: 'center',
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 24, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 30, 0.45)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
  },
  pulseLiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusChipText: {
    color: COLORS.accentLight,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  // FLOATING ANIFIT ORANGE REP CIRCLE BADGE
  floatingRepBadgeWrapper: {
    position: 'absolute',
    bottom: SCREEN_HEIGHT * 0.22,
    alignSelf: 'center',
    zIndex: 20,
  },
  floatingRepBadge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: COLORS.accentLight,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.85,
    shadowRadius: 14,
    elevation: 8,
  },
  floatingRepNumber: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  floatingRepAutoTag: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: -2,
  },
  // COUNTDOWN
  countdownCenterOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  countdownHugeText: {
    color: COLORS.accent,
    fontSize: 92,
    fontWeight: '900',
  },
  countdownSub: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 8,
  },

  // REST
  restCardOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 10, 12, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    zIndex: 30,
  },
  restHeading: {
    color: COLORS.accent,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 10,
  },
  restTimerNumber: {
    color: '#FFFFFF',
    fontSize: 64,
    fontWeight: '900',
    marginBottom: 4,
  },
  restSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 28,
  },
  skipRestBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
  },
  skipRestBtnText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '900',
  },

  // BOTTOM HUD
  bottomHudContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'android' ? 16 : 8,
  },
  bottomHudCard: {
    backgroundColor: 'rgba(18, 18, 24, 0.92)',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  metaValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  metaUnit: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  setTracker: {
    alignItems: 'center',
  },
  setDotsRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  setDot: {
    width: 14,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#303038',
  },
  setDotDone: {
    backgroundColor: COLORS.success,
  },
  setDotActive: {
    backgroundColor: COLORS.accent,
  },
  pauseBtn: {
    backgroundColor: '#2A2A34',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  pauseBtnActive: {
    backgroundColor: COLORS.accent,
  },
  pauseBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  pauseBtnTextActive: {
    color: '#000000',
  },
});

export default CameraScreen;
