import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import * as Haptics from 'expo-haptics';

/**
 * ============================================================================
 * TODO: ML Kit Pose Detection / MediaPipe Skeletal Tracking Integration
 * ============================================================================
 * To replace the simulated interval rep counter with computer-vision driven
 * posture analysis and automatic repetition counting:
 *
 * 1. Real-time Frame Analysis:
 *    - Use Google ML Kit Pose Detection (via `react-native-vision-camera` + Frame Processors
 *      or custom Expo Config Plugin) or MediaPipe Pose Landmarker.
 *    - Track 33 3D skeletal landmarks:
 *        - Shoulders (11, 12), Elbows (13, 14), Wrists (15, 16)
 *        - Hips (23, 24), Knees (25, 26), Ankles (27, 28)
 *
 * 2. Biomechanical Angle Calculation:
 *    - Calculate joint angles via 3-point vectors:
 *        const getAngle = (a, b, c) => {
 *          const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
 *          let angle = Math.abs((radians * 180.0) / Math.PI);
 *          return angle > 180.0 ? 360.0 - angle : angle;
 *        };
 *
 * 3. Repetition State Machine:
 *    - Example for Push-ups / Squats:
 *        - Inflexion Threshold (DOWN): angle <= 85°
 *        - Extension Threshold (UP): angle >= 160°
 *        - State flow: UP -> MOVING_DOWN -> DOWN (inflexion achieved) -> MOVING_UP -> UP (+1 Rep!)
 *        - Form check: Ensure back alignment (hip-shoulder angle > 165°)
 *
 * 4. Feedback & Haptics:
 *    - Trigger Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy) on valid rep completion.
 *    - Provide audio/visual form cues ("Lower your hips!", "Full extension!").
 * ============================================================================
 */

export type WorkoutState = 'ready' | 'exercising' | 'resting' | 'completed';

export interface CameraScreenProps {
  /** Name of the current exercise (defaults to 'Anime Push-Ups') */
  exerciseName?: string;
  /** Target repetitions per set (defaults to 10) */
  targetReps?: number;
  /** Total number of sets to perform (defaults to 3) */
  totalSets?: number;
  /** Rest period duration in seconds between sets (defaults to 30) */
  restDurationSeconds?: number;
  /** Callback fired when user requests to exit */
  onBack?: () => void;
  /** Callback fired when all sets are completed */
  onComplete?: (summary: {
    exerciseName: string;
    totalReps: number;
    totalSets: number;
    durationSeconds: number;
  }) => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const CameraScreen: React.FC<CameraScreenProps> = ({
  exerciseName = 'Anime Push-Ups',
  targetReps = 10,
  totalSets = 3,
  restDurationSeconds = 30,
  onBack,
  onComplete,
}) => {
  // Camera Permissions
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('front');

  // Workout Progress State
  const [state, setState] = useState<WorkoutState>('ready');
  const [readyCountdown, setReadyCountdown] = useState<number>(3);
  const [currentReps, setCurrentReps] = useState<number>(0);
  const [currentSet, setCurrentSet] = useState<number>(1);
  const [totalAccumulatedReps, setTotalAccumulatedReps] = useState<number>(0);
  const [restRemaining, setRestRemaining] = useState<number>(restDurationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Animations
  const repScaleAnim = useRef(new Animated.Value(1)).current;
  const guidePulseAnim = useRef(new Animated.Value(1)).current;
  const readyScaleAnim = useRef(new Animated.Value(1)).current;

  // Safe Haptics Helper
  const triggerHaptic = useCallback(
    async (type: 'rep' | 'transition' | 'click') => {
      if (Platform.OS === 'web') return;
      try {
        if (type === 'rep') {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        } else if (type === 'transition') {
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          await Haptics.selectionAsync();
        }
      } catch {
        // Haptics gracefully fallback if unavailable
      }
    },
    []
  );

  // Trigger pulse animation when a rep occurs
  const pulseRep = useCallback(() => {
    Animated.sequence([
      Animated.timing(repScaleAnim, {
        toValue: 1.35,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.spring(repScaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, [repScaleAnim]);

  // Overall workout timer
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

  // Ready State Countdown
  useEffect(() => {
    if (state !== 'ready') return;

    // Pulse countdown text
    Animated.sequence([
      Animated.timing(readyScaleAnim, {
        toValue: 1.4,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(readyScaleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    if (readyCountdown > 0) {
      const countdownTimer = setTimeout(() => {
        setReadyCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(countdownTimer);
    } else {
      triggerHaptic('transition');
      setState('exercising');
    }
  }, [state, readyCountdown, triggerHaptic, readyScaleAnim]);

  // Center pose guide breathing animation
  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(guidePulseAnim, {
          toValue: 1.06,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(guidePulseAnim, {
          toValue: 0.96,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();
    return () => pulseLoop.stop();
  }, [guidePulseAnim]);

  // SIMULATED Rep Counting: Every ~2 seconds with haptics
  useEffect(() => {
    if (state !== 'exercising' || isPaused) return;

    const repInterval = setInterval(() => {
      setCurrentReps((prevReps) => {
        const nextReps = prevReps + 1;
        setTotalAccumulatedReps((total) => total + 1);
        triggerHaptic('rep');
        pulseRep();

        // Check if set target reached
        if (nextReps >= targetReps) {
          clearInterval(repInterval);
          setTimeout(() => {
            if (currentSet < totalSets) {
              setRestRemaining(restDurationSeconds);
              triggerHaptic('transition');
              setState('resting');
            } else {
              triggerHaptic('transition');
              setState('completed');
              if (onComplete) {
                onComplete({
                  exerciseName,
                  totalReps: totalAccumulatedReps + 1,
                  totalSets,
                  durationSeconds: elapsedSeconds,
                });
              }
            }
          }, 400);
        }
        return nextReps;
      });
    }, 2000);

    return () => clearInterval(repInterval);
  }, [
    state,
    isPaused,
    targetReps,
    currentSet,
    totalSets,
    restDurationSeconds,
    totalAccumulatedReps,
    exerciseName,
    elapsedSeconds,
    onComplete,
    triggerHaptic,
    pulseRep,
  ]);

  // Rest Timer Countdown
  useEffect(() => {
    if (state !== 'resting') return;

    if (restRemaining > 0) {
      const restInterval = setInterval(() => {
        setRestRemaining((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(restInterval);
    } else {
      // Advance to next set
      triggerHaptic('transition');
      setCurrentSet((prev) => prev + 1);
      setCurrentReps(0);
      setState('exercising');
    }
  }, [state, restRemaining, triggerHaptic]);

  // Handle manual skip rest
  const handleSkipRest = () => {
    triggerHaptic('click');
    setCurrentSet((prev) => prev + 1);
    setCurrentReps(0);
    setState('exercising');
  };

  // Toggle Camera Front / Back
  const toggleFacing = () => {
    triggerHaptic('click');
    setFacing((prev) => (prev === 'front' ? 'back' : 'front'));
  };

  // Format MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  // Permissions Request View
  if (!permission) {
    return (
      <View style={styles.permissionScreen}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.permissionLoadingText}>Initializing Camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionScreen}>
        <StatusBar barStyle="light-content" />
        <View style={styles.permissionCard}>
          <Text style={styles.permissionIcon}>📷</Text>
          <Text style={styles.permissionTitle}>CAMERA PERMISSION REQUIRED</Text>
          <Text style={styles.permissionDescription}>
            AniFit uses real-time camera computer vision to detect your posture,
            track form alignment, and count repetitions automatically.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            activeOpacity={0.85}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>ENABLE CAMERA</Text>
          </TouchableOpacity>

          {onBack && (
            <TouchableOpacity
              style={styles.permissionBackBtn}
              activeOpacity={0.7}
              onPress={onBack}
            >
              <Text style={styles.permissionBackText}>Go Back</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const progressPercent = Math.min(currentReps / targetReps, 1);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Full-Screen Camera Preview */}
      <CameraView style={StyleSheet.absoluteFillObject} facing={facing} />

      {/* Camera Ambient Scrim Overlay */}
      <View style={styles.cameraScrim} />

      <SafeAreaView style={styles.safeArea}>
        {/* ========================================================== */}
        {/* TOP OVERLAY: Back, Exercise Name, Stopwatch Timer */}
        {/* ========================================================== */}
        <View style={styles.topOverlay}>
          <TouchableOpacity
            style={styles.topCircleButton}
            onPress={onBack}
            activeOpacity={0.75}
          >
            <Text style={styles.topButtonText}>✕</Text>
          </TouchableOpacity>

          <View style={styles.exerciseHeader}>
            <View style={styles.stateTag}>
              <View
                style={[
                  styles.stateDot,
                  {
                    backgroundColor:
                      state === 'exercising'
                        ? '#4AFF8B'
                        : state === 'resting'
                        ? '#FF6B4A'
                        : '#FFFFFF',
                  },
                ]}
              />
              <Text style={styles.stateTagText}>
                {state.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.exerciseNameText} numberOfLines={1}>
              {exerciseName}
            </Text>
          </View>

          <View style={styles.topRightControls}>
            <View style={styles.timerPill}>
              <Text style={styles.timerIcon}>⏱️</Text>
              <Text style={styles.timerText}>{formatTime(elapsedSeconds)}</Text>
            </View>

            <TouchableOpacity
              style={styles.topCircleButton}
              onPress={toggleFacing}
              activeOpacity={0.75}
            >
              <Text style={styles.flipCameraIcon}>🔄</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ========================================================== */}
        {/* CENTER POSE GUIDE: Stick Figure Form Overlay */}
        {/* ========================================================== */}
        <View style={styles.poseGuideContainer} pointerEvents="none">
          <Animated.View
            style={[
              styles.poseGuideWrapper,
              {
                transform: [{ scale: guidePulseAnim }],
                borderColor:
                  state === 'exercising'
                    ? 'rgba(74, 255, 139, 0.4)'
                    : 'rgba(255, 107, 74, 0.4)',
              },
            ]}
          >
            {/* Stick Figure Head */}
            <View
              style={[
                styles.stickHead,
                {
                  borderColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            >
              <View style={styles.headCenterDot} />
            </View>

            {/* Spine & Neck */}
            <View
              style={[
                styles.stickSpine,
                {
                  backgroundColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />

            {/* Shoulder Crossbar */}
            <View
              style={[
                styles.stickShoulders,
                {
                  backgroundColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />

            {/* Left & Right Arms */}
            <View
              style={[
                styles.stickArmLeft,
                {
                  borderColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />
            <View
              style={[
                styles.stickArmRight,
                {
                  borderColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />

            {/* Hip Crossbar */}
            <View
              style={[
                styles.stickHips,
                {
                  backgroundColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />

            {/* Left & Right Legs */}
            <View
              style={[
                styles.stickLegLeft,
                {
                  backgroundColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />
            <View
              style={[
                styles.stickLegRight,
                {
                  backgroundColor:
                    state === 'exercising' ? '#4AFF8B' : '#FF6B4A',
                },
              ]}
            />

            {/* Joint Landmark Highlight Dots */}
            <View style={[styles.jointDot, styles.jointLeftWrist]} />
            <View style={[styles.jointDot, styles.jointRightWrist]} />
            <View style={[styles.jointDot, styles.jointLeftAnkle]} />
            <View style={[styles.jointDot, styles.jointRightAnkle]} />
          </Animated.View>

          {/* Form Guide Banner */}
          <View style={styles.guideBanner}>
            <Text style={styles.guideBannerText}>
              {state === 'ready'
                ? 'ALIGN BODY WITHIN FRAME'
                : state === 'exercising'
                ? 'KEEP FORM STEADY • ML TRACKING ACTIVE'
                : 'REST AND BREATHE'}
            </Text>
          </View>
        </View>

        {/* READY COUNTDOWN OVERLAY */}
        {state === 'ready' && (
          <View style={styles.readyOverlayContainer}>
            <Animated.Text
              style={[
                styles.readyCountdownNumber,
                { transform: [{ scale: readyScaleAnim }] },
              ]}
            >
              {readyCountdown > 0 ? readyCountdown : 'GO!'}
            </Animated.Text>
            <Text style={styles.readySubtitle}>GET IN POSITION</Text>
          </View>
        )}

        {/* ========================================================== */}
        {/* BOTTOM PANEL: Big Rep Counter, Circular Progress, Sets */}
        {/* ========================================================== */}
        <View style={styles.bottomPanel}>
          {state === 'resting' ? (
            /* REST TIMER VIEW */
            <View style={styles.restCard}>
              <Text style={styles.restTitle}>SET {currentSet} COMPLETE!</Text>
              <View style={styles.restClockRow}>
                <Text style={styles.restClockNumber}>
                  {formatTime(restRemaining)}
                </Text>
                <Text style={styles.restClockUnit}>REST</Text>
              </View>

              <TouchableOpacity
                style={styles.skipRestButton}
                activeOpacity={0.85}
                onPress={handleSkipRest}
              >
                <Text style={styles.skipRestButtonText}>
                  START SET {currentSet + 1} ➔
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            /* EXERCISING / READY DASHBOARD */
            <View style={styles.statsCard}>
              {/* Circular Progress & Huge Rep Counter */}
              <View style={styles.repCounterContainer}>
                {/* Circular Track Ring Simulation */}
                <View style={styles.circularTrack}>
                  <View
                    style={[
                      styles.circularFillBorder,
                      {
                        borderColor:
                          progressPercent >= 1 ? '#4AFF8B' : '#FF6B4A',
                      },
                    ]}
                  />

                  {/* Centered Big Rep Counter Number */}
                  <Animated.View
                    style={[
                      styles.repNumberWrapper,
                      { transform: [{ scale: repScaleAnim }] },
                    ]}
                  >
                    <Text style={styles.bigRepNumber}>{currentReps}</Text>
                    <Text style={styles.bigRepLabel}>REPS</Text>
                  </Animated.View>
                </View>

                {/* Target Reps Comparison & Progress */}
                <View style={styles.repMetaColumn}>
                  <View style={styles.targetRow}>
                    <Text style={styles.targetLabel}>TARGET</Text>
                    <Text style={styles.targetValue}>
                      {targetReps} <Text style={styles.targetUnit}>reps</Text>
                    </Text>
                  </View>

                  {/* Set Indicator */}
                  <View style={styles.setRow}>
                    <Text style={styles.setLabel}>SET PROGRESS</Text>
                    <Text style={styles.setValue}>
                      SET {currentSet}{' '}
                      <Text style={styles.setTotal}>/ {totalSets}</Text>
                    </Text>

                    {/* Set Dots */}
                    <View style={styles.setDotsRow}>
                      {Array.from({ length: totalSets }).map((_, idx) => (
                        <View
                          key={idx}
                          style={[
                            styles.setDot,
                            idx + 1 < currentSet && styles.setDotDone,
                            idx + 1 === currentSet && styles.setDotActive,
                          ]}
                        />
                      ))}
                    </View>
                  </View>
                </View>
              </View>

              {/* Bottom Quick Controls */}
              <View style={styles.actionControlsRow}>
                <TouchableOpacity
                  style={[
                    styles.actionBtn,
                    { backgroundColor: isPaused ? '#FF6B4A' : '#1E1C2B' },
                  ]}
                  activeOpacity={0.8}
                  onPress={() => {
                    triggerHaptic('click');
                    setIsPaused((p) => !p);
                  }}
                >
                  <Text style={styles.actionBtnText}>
                    {isPaused ? '▶ RESUME' : '❚❚ PAUSE'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, styles.actionBtnAccent]}
                  activeOpacity={0.8}
                  onPress={() => {
                    // Manual rep increment button for testing / ML override
                    triggerHaptic('rep');
                    pulseRep();
                    setCurrentReps((r) => r + 1);
                    setTotalAccumulatedReps((t) => t + 1);
                  }}
                >
                  <Text style={styles.actionBtnAccentText}>+1 MANUAL REP</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0D16',
  },
  cameraScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(14, 13, 22, 0.35)',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },

  // Permissions Screen
  permissionScreen: {
    flex: 1,
    backgroundColor: '#0E0D16',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  permissionLoadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  permissionCard: {
    backgroundColor: '#1E1C2B',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 74, 0.3)',
  },
  permissionIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  permissionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.8,
    textAlign: 'center',
    marginBottom: 12,
  },
  permissionDescription: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: '#FF6B4A',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#FF6B4A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  permissionBackBtn: {
    marginTop: 16,
    paddingVertical: 6,
  },
  permissionBackText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    fontWeight: '600',
  },

  // Top Overlay
  topOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 36 : 10,
    zIndex: 10,
  },
  topCircleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(30, 28, 43, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  topButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  exerciseHeader: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  stateTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1C2B',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  stateDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  stateTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  exerciseNameText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  topRightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 28, 43, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  timerIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  flipCameraIcon: {
    fontSize: 16,
  },

  // Center Pose Guide (Stick figure positioned Views)
  poseGuideContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.18,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  poseGuideWrapper: {
    width: 220,
    height: 310,
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: 'rgba(30, 28, 43, 0.15)',
  },
  stickHead: {
    position: 'absolute',
    top: 24,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headCenterDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  stickSpine: {
    position: 'absolute',
    top: 68,
    width: 4,
    height: 90,
    borderRadius: 2,
  },
  stickShoulders: {
    position: 'absolute',
    top: 86,
    width: 110,
    height: 4,
    borderRadius: 2,
  },
  stickArmLeft: {
    position: 'absolute',
    top: 88,
    left: 55,
    width: 32,
    height: 60,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
  },
  stickArmRight: {
    position: 'absolute',
    top: 88,
    right: 55,
    width: 32,
    height: 60,
    borderRightWidth: 3,
    borderBottomWidth: 3,
  },
  stickHips: {
    position: 'absolute',
    top: 158,
    width: 70,
    height: 4,
    borderRadius: 2,
  },
  stickLegLeft: {
    position: 'absolute',
    top: 162,
    left: 82,
    width: 4,
    height: 105,
    borderRadius: 2,
    transform: [{ rotate: '8deg' }],
  },
  stickLegRight: {
    position: 'absolute',
    top: 162,
    right: 82,
    width: 4,
    height: 105,
    borderRadius: 2,
    transform: [{ rotate: '-8deg' }],
  },
  jointDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  jointLeftWrist: {
    top: 144,
    left: 51,
  },
  jointRightWrist: {
    top: 144,
    right: 51,
  },
  jointLeftAnkle: {
    bottom: 36,
    left: 68,
  },
  jointRightAnkle: {
    bottom: 36,
    right: 68,
  },
  guideBanner: {
    marginTop: 14,
    backgroundColor: 'rgba(30, 28, 43, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  guideBannerText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  // Ready Countdown
  readyOverlayContainer: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.32,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  readyCountdownNumber: {
    color: '#FF6B4A',
    fontSize: 96,
    fontWeight: '900',
    textShadowColor: 'rgba(255, 107, 74, 0.6)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 16,
  },
  readySubtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 8,
  },

  // Bottom Panel
  bottomPanel: {
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'ios' ? 12 : 20,
  },
  statsCard: {
    backgroundColor: '#1E1C2B',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 8,
  },
  repCounterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  circularTrack: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#0E0D16',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginRight: 16,
  },
  circularFillBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 53,
    borderWidth: 4,
  },
  repNumberWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigRepNumber: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    lineHeight: 46,
    fontVariant: ['tabular-nums'],
  },
  bigRepLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  repMetaColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  targetRow: {
    marginBottom: 8,
  },
  targetLabel: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  targetValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  targetUnit: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    fontWeight: '600',
  },
  setRow: {
    marginTop: 2,
  },
  setLabel: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  setValue: {
    color: '#4AFF8B',
    fontSize: 14,
    fontWeight: '800',
  },
  setTotal: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 12,
  },
  setDotsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  setDot: {
    width: 20,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  setDotDone: {
    backgroundColor: '#4AFF8B',
  },
  setDotActive: {
    backgroundColor: '#FF6B4A',
  },
  actionControlsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  actionBtnAccent: {
    backgroundColor: 'rgba(255, 107, 74, 0.2)',
    borderColor: '#FF6B4A',
  },
  actionBtnAccentText: {
    color: '#FF6B4A',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  // Resting Card View
  restCard: {
    backgroundColor: '#1E1C2B',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 74, 0.4)',
  },
  restTitle: {
    color: '#4AFF8B',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  restClockRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginVertical: 4,
  },
  restClockNumber: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    marginRight: 8,
  },
  restClockUnit: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    fontWeight: '800',
  },
  skipRestButton: {
    backgroundColor: '#FF6B4A',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  skipRestButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
});

export default CameraScreen;
