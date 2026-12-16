import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Modal,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, G } from 'react-native-svg';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';
import {
  RUNNING_CONFIG,
  RUNNING_MODES,
  RunningArcTier,
  RunningMode,
  getSuggestedRunningTier,
} from '../../constants/running';
import {
  GpsFix,
  RunningSessionRecord,
  evaluateGpsSegment,
  formatDurationClock,
  formatPaceMinPerKm,
  markRunningSafetyTipSeen,
  readRunningStore,
  saveRunningSession,
} from '../../services/runningService';
import { useAuth } from '../../contexts/AuthContext';
import { getLevelProgress } from '../../services/progressionService';
import { awardWorkoutAuraPoints } from '../../services/auraService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const RING_SIZE = Math.min(268, Math.round(SCREEN_WIDTH * 0.68));
const RING_CENTER = RING_SIZE / 2;
const OUTER_RADIUS = RING_SIZE / 2 - 12;
const INNER_RADIUS = OUTER_RADIUS - 14;
const OUTER_CIRCUMFERENCE = 2 * Math.PI * OUTER_RADIUS;

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  success: '#34C759',
  warning: '#FFD60A',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#222228',
};

type RunStatus = 'idle' | 'running' | 'paused' | 'summary';

interface RunSummary {
  durationSeconds: number;
  distanceKm: number;
  steps: number;
  pace: string;
  xpEarned: number;
  xpCapped: boolean;
  goalMet: boolean;
}

export const RunningScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { profile, todayKey, completeRunningSession } = useAuth();
  const userLevel = getLevelProgress(profile?.total_xp ?? 0).level;
  const tier: RunningArcTier = getSuggestedRunningTier(userLevel);

  const [mode, setMode] = useState<RunningMode>('jog');
  const [status, setStatus] = useState<RunStatus>('idle');
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [distanceMeters, setDistanceMeters] = useState<number>(0);
  const [steps, setSteps] = useState<number>(0);
  const [permissionNotice, setPermissionNotice] = useState<string | null>(null);
  const [sensorNote, setSensorNote] = useState<string | null>(null);
  const [showSafetyModal, setShowSafetyModal] = useState<boolean>(false);
  const [lastSummary, setLastSummary] = useState<RunSummary | null>(null);

  const locationSubRef = useRef<Location.LocationSubscription | null>(null);
  const pedometerSubRef = useRef<{ remove: () => void } | null>(null);
  const prevFixRef = useRef<GpsFix | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const baseStepsRef = useRef<number>(0);
  const currentStepsRef = useRef<number>(0);

  useEffect(() => {
    readRunningStore().then((store) => {
      if (!store.safetyTipSeen) setShowSafetyModal(true);
    });
    return () => {
      locationSubRef.current?.remove();
      pedometerSubRef.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (status !== 'running') return;
    const t = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(t);
  }, [status]);

  const stopTrackers = useCallback(() => {
    locationSubRef.current?.remove();
    locationSubRef.current = null;
    pedometerSubRef.current?.remove();
    pedometerSubRef.current = null;
  }, []);

  const startTrackingHardware = useCallback(async () => {
    setPermissionNotice(null);
    setSensorNote(null);

    let hasLocation = false;
    let hasPedometer = false;

    try {
      const locPerm = await Location.requestForegroundPermissionsAsync();
      hasLocation = locPerm.status === 'granted';
      if (!hasLocation) {
        setPermissionNotice(
          'Location permission denied. Outdoor GPS distance is off — step tracking will still run if available.'
        );
      }
    } catch {
      setPermissionNotice('Unable to request location permission on this device.');
    }

    try {
      const pedAvail = await Pedometer.isAvailableAsync();
      if (pedAvail) {
        if (typeof Pedometer.requestPermissionsAsync === 'function') {
          const pedPerm = await Pedometer.requestPermissionsAsync();
          hasPedometer = pedPerm.status === 'granted';
        } else {
          hasPedometer = true;
        }
        if (!hasPedometer) {
          setSensorNote('Activity permission denied — step count unavailable.');
        }
      } else {
        setSensorNote('Pedometer sensor unavailable; using GPS tracking.');
      }
    } catch {
      setSensorNote('Step counter unavailable; using GPS tracking.');
    }

    if (!hasLocation && !hasPedometer) {
      setPermissionNotice(
        'Both Location and Step permissions were denied. Enable at least one in Settings to track sessions.'
      );
      return;
    }

    if (hasLocation) {
      try {
        locationSubRef.current = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.BestForNavigation,
            timeInterval: 1500,
            distanceInterval: 3,
          },
          (loc) => {
            if (isPausedRef.current) return;
            const fix: GpsFix = {
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
              accuracy: loc.coords.accuracy ?? null,
              timestampMs: loc.timestamp || Date.now(),
            };
            const res = evaluateGpsSegment(prevFixRef.current, fix);
            if (res.accepted) {
              prevFixRef.current = fix;
              if (res.deltaMeters > 0) {
                setDistanceMeters((m) => m + res.deltaMeters);
              }
            } else if (res.reason === 'too_fast') {
              setSensorNote('High speed detected (>20 km/h) — vehicle segments ignored.');
            }
          }
        );
      } catch {
        setSensorNote('Foreground GPS stream could not start.');
      }
    }

    if (hasPedometer) {
      try {
        baseStepsRef.current = currentStepsRef.current;
        pedometerSubRef.current = Pedometer.watchStepCount((result) => {
          if (isPausedRef.current) return;
          const total = Math.max(0, result.steps || 0);
          const nextSteps = baseStepsRef.current + total;
          currentStepsRef.current = nextSteps;
          setSteps(nextSteps);
        });
      } catch {
        setSensorNote('Foreground step counter could not start.');
      }
    }
  }, []);

  const handleStartPress = () => {
    Alert.alert(
      'Start Running Session',
      'AniFit needs Foreground Location (for outdoor distance & pace) and Activity Recognition (for step counting while the screen is on).',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          onPress: async () => {
            prevFixRef.current = null;
            isPausedRef.current = false;
            baseStepsRef.current = 0;
            currentStepsRef.current = 0;
            setElapsedSeconds(0);
            setDistanceMeters(0);
            setSteps(0);
            setStatus('running');
            await startTrackingHardware();
          },
        },
      ]
    );
  };

  const handlePauseResume = () => {
    if (status === 'running') {
      isPausedRef.current = true;
      setStatus('paused');
    } else if (status === 'paused') {
      isPausedRef.current = false;
      prevFixRef.current = null;
      setStatus('running');
    }
  };

  const handleStopSession = async () => {
    stopTrackers();
    isPausedRef.current = false;

    const validDistanceMeters =
      distanceMeters >= RUNNING_CONFIG.antiCheat.minSessionDistanceMeters ? distanceMeters : 0;
    const distanceKm = Number((validDistanceMeters / 1000).toFixed(2));
    const pace = formatPaceMinPerKm(elapsedSeconds, distanceKm);
    const goal = RUNNING_CONFIG.tiers[tier];
    const activeMinutes = Math.floor(elapsedSeconds / 60);
    const goalMet = activeMinutes >= goal.targetMinutes;

    const xpResult = await completeRunningSession({
      activeSeconds: elapsedSeconds,
      distanceKm,
      steps,
      tier,
    });

    if (xpResult.xpEarned > 0) {
      await awardWorkoutAuraPoints(todayKey, 1);
    }

    const record: RunningSessionRecord = {
      id: `run_${Date.now()}`,
      dateKey: todayKey,
      createdAt: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      distanceKm,
      steps,
      mode,
      tier,
      xpEarned: xpResult.xpEarned,
    };

    await saveRunningSession(record);
    setLastSummary({
      durationSeconds: elapsedSeconds,
      distanceKm,
      steps,
      pace,
      xpEarned: xpResult.xpEarned,
      xpCapped: xpResult.xpCapped,
      goalMet,
    });
    setStatus('summary');
  };

  const dismissSafetyModal = async () => {
    setShowSafetyModal(false);
    await markRunningSafetyTipSeen();
  };

  const activeGoal = RUNNING_CONFIG.tiers[tier];
  const distanceKmDisplay =
    distanceMeters >= RUNNING_CONFIG.antiCheat.minSessionDistanceMeters
      ? (distanceMeters / 1000).toFixed(2)
      : '0.00';
  const livePace = formatPaceMinPerKm(elapsedSeconds, distanceMeters / 1000);
  const progressRatio = Math.min(1, elapsedSeconds / Math.max(60, activeGoal.targetMinutes * 60));
  const arcDashOffset = OUTER_CIRCUMFERENCE * (1 - progressRatio);

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top + 12, 24),
          paddingBottom: Math.max(insets.bottom + 16, 20),
        },
      ]}
    >
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Running</Text>
        <TouchableOpacity
          style={styles.safetyChip}
          onPress={() => setShowSafetyModal(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.safetyChipText}>Safety</Text>
        </TouchableOpacity>
      </View>

      {permissionNotice && (
        <View style={styles.noticeCard}>
          <Text style={styles.noticeText}>{permissionNotice}</Text>
        </View>
      )}
      {sensorNote && (
        <View style={styles.sensorBanner}>
          <Text style={styles.sensorBannerText}>{sensorNote}</Text>
        </View>
      )}

      {status === 'summary' && lastSummary ? (
        <View style={styles.summaryWrap}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryKicker}>SESSION COMPLETE</Text>
            <Text style={styles.summaryTitle}>
              {lastSummary.goalMet ? 'Daily Time Goal Reached!' : 'Session Saved'}
            </Text>
            <View style={styles.summaryGrid}>
              <View style={styles.summaryCell}>
                <Text style={styles.summaryNum}>{formatDurationClock(lastSummary.durationSeconds)}</Text>
                <Text style={styles.summaryLabel}>TIME</Text>
              </View>
              <View style={styles.summaryCell}>
                <Text style={styles.summaryNum}>{lastSummary.distanceKm.toFixed(2)} km</Text>
                <Text style={styles.summaryLabel}>DISTANCE</Text>
              </View>
              <View style={styles.summaryCell}>
                <Text style={styles.summaryNum}>{lastSummary.pace}</Text>
                <Text style={styles.summaryLabel}>MIN/KM</Text>
              </View>
              <View style={styles.summaryCell}>
                <Text style={styles.summaryNum}>{lastSummary.steps}</Text>
                <Text style={styles.summaryLabel}>STEPS</Text>
              </View>
            </View>
            <Text style={styles.summaryXp}>
              +{lastSummary.xpEarned} XP earned
              {lastSummary.xpCapped ? ' (Daily XP cap reached)' : ''}
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => setStatus('idle')}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.mainBody}>
          {/* Mode Selector */}
          <View style={styles.modeRow}>
            {RUNNING_MODES.map((m) => {
              const active = mode === m.id;
              return (
                <TouchableOpacity
                  key={m.id}
                  disabled={status !== 'idle'}
                  onPress={() => setMode(m.id)}
                  style={[styles.modePill, active && styles.modePillActive]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.modeText, active && styles.modeTextActive]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Apple Watch-Inspired Segmented Circular Ring */}
          <View style={styles.ringContainer}>
            <Svg width={RING_SIZE} height={RING_SIZE}>
              <G rotation="-90" origin={`${RING_CENTER}, ${RING_CENTER}`}>
                {/* Outer fine tick track */}
                <Circle
                  cx={RING_CENTER}
                  cy={RING_CENTER}
                  r={OUTER_RADIUS}
                  stroke="#2C2C34"
                  strokeWidth={10}
                  strokeDasharray="2 4"
                  fill="none"
                />
                {/* Active orange progress arc */}
                {progressRatio > 0 && (
                  <Circle
                    cx={RING_CENTER}
                    cy={RING_CENTER}
                    r={OUTER_RADIUS}
                    stroke={COLORS.accent}
                    strokeWidth={10}
                    strokeDasharray={`${OUTER_CIRCUMFERENCE} ${OUTER_CIRCUMFERENCE}`}
                    strokeDashoffset={arcDashOffset}
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </G>
              {/* Thin inner accent ring */}
              <Circle
                cx={RING_CENTER}
                cy={RING_CENTER}
                r={INNER_RADIUS}
                stroke={COLORS.accent}
                strokeOpacity={0.65}
                strokeWidth={2}
                fill="none"
              />
            </Svg>

            <View style={styles.ringCenterOverlay}>
              {/* Tilted running sneaker icon */}
              <Svg width={42} height={42} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M6.2 10.2C5.2 9.2 5.6 7.4 7.1 6.7L9.6 5.6C10.5 5.2 11.4 5.7 11.9 6.5C12.5 7.4 13.7 7.6 14.6 7.1L15.4 6.6L17.9 12.6C19.5 13.6 20.6 14.8 20.8 16.3C21 17.5 20.1 18.4 18.9 18.4C14.8 18.4 11.8 16.8 8.9 13.8L6.2 10.2Z"
                  stroke="#FFFFFF"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M7.2 11.8C10.1 14.8 13.5 16.4 19.6 16.4M8.8 6.4C10.1 7.8 10.2 9.8 9.2 11.2M14.3 9.2l1.6-.7M15.3 11.2l1.6-.7"
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                />
                <Path
                  d="M3 13.5h3M2.5 16h2.2M8.5 19.5h10.5"
                  stroke={COLORS.accent}
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.clockValue}>{formatDurationClock(elapsedSeconds)}</Text>
              <Text style={styles.ringGoalSub}>
                {activeGoal.targetMinutes}m goal · {activeGoal.targetKm} km
              </Text>
            </View>
          </View>

          {/* Compact Secondary Metrics */}
          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricNum}>{distanceKmDisplay}</Text>
              <Text style={styles.metricLabel}>KM</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricNum}>{livePace}</Text>
              <Text style={styles.metricLabel}>PACE /KM</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricNum}>{steps}</Text>
              <Text style={styles.metricLabel}>STEPS</Text>
            </View>
          </View>

          {/* Primary Start / Pause / Stop Controls */}
          {status === 'idle' ? (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={handleStartPress}
              activeOpacity={0.88}
            >
              <Text style={styles.primaryBtnText}>
                Start {RUNNING_MODES.find((m) => m.id === mode)?.label}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.activeControls}>
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={handlePauseResume}
                activeOpacity={0.85}
              >
                <Text style={styles.secondaryBtnText}>
                  {status === 'paused' ? 'Resume' : 'Pause'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.stopBtn}
                onPress={handleStopSession}
                activeOpacity={0.85}
              >
                <Text style={styles.stopBtnText}>Stop</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* First-use Safety Modal */}
      <Modal
        visible={showSafetyModal}
        transparent
        animationType="fade"
        onRequestClose={dismissSafetyModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Run Safe</Text>
            <Text style={styles.modalBody}>
              • Run or walk in daylight and stick to safe, well-lit routes.{'\n'}
              • Stay hydrated before and after your session.{'\n'}
              • Keep your volume low if using headphones so you hear traffic.{'\n'}
              • Stop and rest if you feel dizzy or feel sharp pain.
            </Text>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={dismissSafetyModal}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Got It</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
  },
  safetyChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
  },
  safetyChipText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  noticeCard: {
    backgroundColor: 'rgba(255, 214, 10, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 214, 10, 0.4)',
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
  },
  noticeText: {
    color: COLORS.warning,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  sensorBanner: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  sensorBannerText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  mainBody: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modePill: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
  },
  modePillActive: {
    backgroundColor: 'rgba(255, 94, 30, 0.16)',
    borderColor: COLORS.accent,
  },
  modeText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  modeTextActive: {
    color: COLORS.accent,
    fontWeight: '800',
  },
  ringContainer: {
    alignSelf: 'center',
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenterOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  clockValue: {
    color: COLORS.text,
    fontSize: 44,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  ringGoalSub: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metricBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 12,
    alignItems: 'center',
  },
  metricNum: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  metricLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
  primaryBtn: {
    backgroundColor: COLORS.accent,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
  },
  activeControls: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  stopBtn: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#FF453A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  summaryWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.success,
    padding: 20,
    gap: 14,
  },
  summaryKicker: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  summaryTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  summaryCell: {
    width: '48%',
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 12,
  },
  summaryNum: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  summaryLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
  summaryXp: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.78)',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    gap: 14,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
  },
  modalBody: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
});

export default RunningScreen;
