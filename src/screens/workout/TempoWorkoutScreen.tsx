import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  Alert,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ALL_CHARACTERS, DEFAULT_CHARACTER_ID, getCharacterById } from '../../constants/characters';
import { PlanExercise, getExerciseRestInfo } from '../../constants/trainingPlans';
import Model3DViewer from '../../components/Model3DViewer';
import ProgressBar from '../../components/ProgressBar';
import { BossDifficulty } from '../../constants/bosses';
import { useAuth } from '../../contexts/AuthContext';
import { getLevelProgress } from '../../services/progressionService';
import { useCosmetics } from '../../services/cosmeticsService';
import {
  TempoOption,
  TEMPO_SECONDS,
  TEMPO_LABELS,
  getTempoPolicy,
  getNearestAllowedTempo,
} from '../../constants/tempo';

export type { TempoOption };
export { TEMPO_SECONDS };

const WARMUP_DURATION_SEC = 40;
const COOLDOWN_DURATION_SEC = 40;

const WARMUP_CUES = [
  'Arm circles',
  'Hip circles',
  'Torso twists',
  'Easy march in place',
];

const COOLDOWN_CUES = [
  'Slow deep breaths',
  'Chest stretch',
  'Quad stretch',
  'Shoulder rolls',
];

export type WorkoutPhaseState =
  | 'warmup'
  | 'ready'
  | 'exercising'
  | 'resting'
  | 'cooldown'
  | 'completed';

export interface TempoWorkoutSummary {
  exerciseName: string;
  exercisesCompleted: number;
  totalReps: number;
  totalSets: number;
  durationSeconds: number;
  bossDefeated?: boolean;
  allExercisesHadCompletedSet?: boolean;
}

export interface BossSessionConfig {
  id: string;
  name: string;
  emoji: string;
  accent: string;
  totalHp: number;
  mode: BossDifficulty;
}

export interface TempoWorkoutScreenProps {
  characterId?: string;
  exercises?: PlanExercise[];
  splitTitle?: string;
  initialExerciseIndex?: number;
  defaultTempo?: TempoOption;
  restSecondsOverride?: number;
  boss?: BossSessionConfig;
  onBack?: () => void;
  onComplete?: (summary: TempoWorkoutSummary) => void;
}

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  success: '#34C759',
  danger: '#FF3B30',
  border: '#222228',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
};

export function isIsometricHoldExercise(ex?: PlanExercise): boolean {
  if (!ex) return false;
  const n = ex.name.toLowerCase();
  const p = (ex.prescription || '').toLowerCase();
  if (p.includes('s') && !p.includes('sets')) {
    // e.g. '3×45s', '6×20s', '2×35s'
    if (/\d+\s*s\b/.test(p)) return true;
  }
  return (
    n.includes('plank') ||
    n.includes('wall sit') ||
    n.includes('hollow') ||
    n.includes('dead hang') ||
    n.includes('hold') ||
    n.includes('carry')
  );
}

function getExerciseInstruction(ex: PlanExercise, isHold: boolean): string {
  const n = ex.name.toLowerCase();
  if (isHold) {
    return 'Brace your core, keep steady breathing, and hold the position until the timer reaches zero.';
  }
  if (n.includes('knee push-up') || n.includes('knee pushup')) {
    return 'Keep your knees grounded and torso straight, lower your chest with control, and press smoothly back up.';
  }
  if (n.includes('push-up') || n.includes('pushup') || n.includes('dip')) {
    return 'Lower with control on the descent, pause briefly at the bottom, and drive smoothly back up.';
  }
  if (n.includes('squat') || n.includes('lunge') || n.includes('deadlift')) {
    return 'Keep your chest tall and knees aligned as you follow the character’s descent and drive.';
  }
  if (n.includes('sit-up') || n.includes('crunch') || n.includes('raise')) {
    return 'Control both the upward curl and the lowering phase without rushing the tempo.';
  }
  if (n.includes('jumping') || n.includes('burpee') || n.includes('mountain')) {
    return 'Stay light on your feet and match each rhythmic cycle with crisp, controlled breathing.';
  }
  return `Follow ${ex.name} in sync with your character’s tempo (${ex.prescription}).`;
}

export const TempoWorkoutScreen: React.FC<TempoWorkoutScreenProps> = ({
  characterId = DEFAULT_CHARACTER_ID,
  exercises = [],
  splitTitle,
  initialExerciseIndex = 0,
  defaultTempo = 'normal',
  restSecondsOverride,
  boss,
  onBack,
  onComplete,
}) => {
  const character = useMemo(
    () => getCharacterById(characterId) || ALL_CHARACTERS[0],
    [characterId]
  );
  const { profile } = useAuth();
  const userLevel = getLevelProgress(profile?.total_xp ?? 0).level;
  const { resolved: cosmetics } = useCosmetics(userLevel);
  const [emoteTrigger, setEmoteTrigger] = useState<number>(0);

  const safeQueue = useMemo(() => (Array.isArray(exercises) ? exercises : []), [exercises]);
  const startIdx = Math.max(0, Math.min(initialExerciseIndex, Math.max(0, safeQueue.length - 1)));

  const [exerciseIdx, setExerciseIdx] = useState<number>(startIdx);
  const currentExercise: PlanExercise | undefined = safeQueue[exerciseIdx];
  const isHold = useMemo(() => isIsometricHoldExercise(currentExercise), [currentExercise]);

  const targetReps = Math.max(1, currentExercise?.reps || 12);
  const totalSets = Math.max(1, currentExercise?.sets || 3);
  const restSecondsForExercise = useMemo(
    () =>
      typeof restSecondsOverride === 'number'
        ? Math.max(30, restSecondsOverride)
        : currentExercise
        ? getExerciseRestInfo(currentExercise).seconds
        : 60,
    [currentExercise, restSecondsOverride]
  );

  const tempoPolicy = useMemo(
    () => getTempoPolicy(currentExercise?.name || '', isHold),
    [currentExercise?.name, isHold]
  );

  const [tempo, setTempo] = useState<TempoOption>(() => {
    const initialEx = safeQueue[startIdx];
    const initialPolicy = getTempoPolicy(
      initialEx?.name || '',
      isIsometricHoldExercise(initialEx)
    );
    return initialPolicy.allowed.length > 0
      ? getNearestAllowedTempo(defaultTempo, initialPolicy.allowed)
      : defaultTempo;
  });
  const tempoSeconds = TEMPO_SECONDS[tempo];

  const [phaseState, setPhaseState] = useState<WorkoutPhaseState>(() =>
    safeQueue.length > 0 ? 'warmup' : 'ready'
  );
  const [warmupRemaining, setWarmupRemaining] = useState<number>(WARMUP_DURATION_SEC);
  const [cooldownRemaining, setCooldownRemaining] = useState<number>(COOLDOWN_DURATION_SEC);
  const [readyCountdown, setReadyCountdown] = useState<number>(3);
  const [currentSet, setCurrentSet] = useState<number>(1);
  const [currentReps, setCurrentReps] = useState<number>(0);
  const [holdRemaining, setHoldRemaining] = useState<number>(targetReps);
  const [restRemaining, setRestRemaining] = useState<number>(restSecondsForExercise);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cueLabel, setCueLabel] = useState<string>('WARM-UP');

  // Accumulated totals across the entire queue
  const totalRepsRef = useRef<number>(0);
  const completedSetsRef = useRef<number>(0);
  const exercisesCompletedRef = useRef<number>(0);
  const exercisesWithCompletedSetRef = useRef<Set<number>>(new Set());
  const completedEmittedRef = useRef<boolean>(false);
  const damageCommittedRef = useRef<number>(0);
  const [bossDamage, setBossDamage] = useState<number>(0);

  // Deterministic animation phase shared with Model3DViewer without React re-renders
  const animationPhaseRef = useRef<number>(0);
  const holdAccumRef = useRef<number>(0);
  const repScaleAnim = useRef(new Animated.Value(1)).current;

  const triggerHaptic = useCallback(async (type: 'rep' | 'transition' | 'click') => {
    if (Platform.OS === 'web') return;
    try {
      if (type === 'rep') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else if (type === 'transition') {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        await Haptics.selectionAsync();
      }
    } catch {}
  }, []);

  const pulseCounter = useCallback(() => {
    Animated.sequence([
      Animated.timing(repScaleAnim, {
        toValue: 1.25,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.spring(repScaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 90,
        useNativeDriver: true,
      }),
    ]).start();
  }, [repScaleAnim]);

  const finishWorkout = useCallback(() => {
    if (completedEmittedRef.current) return;
    completedEmittedRef.current = true;
    setPhaseState('completed');
    setEmoteTrigger((c) => c + 1);
    triggerHaptic('transition');
    const payload: TempoWorkoutSummary = {
      exerciseName: splitTitle || currentExercise?.name || 'Workout',
      exercisesCompleted: exercisesCompletedRef.current,
      totalReps: totalRepsRef.current,
      totalSets: completedSetsRef.current,
      durationSeconds: elapsedSeconds,
      bossDefeated: Boolean(boss && exercisesCompletedRef.current >= safeQueue.length && safeQueue.length > 0),
      allExercisesHadCompletedSet:
        exercisesWithCompletedSetRef.current.size >= safeQueue.length && safeQueue.length > 0,
    };
    setTimeout(() => {
      onComplete?.(payload);
    }, 700);
  }, [onComplete, splitTitle, currentExercise?.name, elapsedSeconds, triggerHaptic]);

  const advanceToNextExercise = useCallback(
    (wasCompleted: boolean) => {
      if (wasCompleted) {
        exercisesCompletedRef.current += 1;
      }
      const nextIdx = exerciseIdx + 1;
      if (nextIdx < safeQueue.length) {
        const nextEx = safeQueue[nextIdx];
        const nextIsHold = isIsometricHoldExercise(nextEx);
        const nextTarget = Math.max(1, nextEx.reps || 12);
        const nextPolicy = getTempoPolicy(nextEx.name, nextIsHold);
        if (nextPolicy.allowed.length > 0 && !nextPolicy.allowed.includes(tempo)) {
          setTempo(getNearestAllowedTempo(tempo, nextPolicy.allowed));
        }
        animationPhaseRef.current = 0;
        holdAccumRef.current = 0;
        setExerciseIdx(nextIdx);
        setCurrentSet(1);
        setCurrentReps(0);
        setHoldRemaining(nextTarget);
        setCueLabel(nextIsHold ? 'HOLD STEADY' : 'FOLLOW TEMPO');
        setReadyCountdown(3);
        setPhaseState('ready');
        triggerHaptic('transition');
      } else {
        animationPhaseRef.current = 0;
        holdAccumRef.current = 0;
        setCooldownRemaining(COOLDOWN_DURATION_SEC);
        setCueLabel('COOL-DOWN');
        setPhaseState('cooldown');
        triggerHaptic('transition');
      }
    },
    [exerciseIdx, safeQueue, tempo, triggerHaptic]
  );

  const handleSetComplete = useCallback(() => {
    completedSetsRef.current += 1;
    exercisesWithCompletedSetRef.current.add(exerciseIdx);
    if (boss) {
      damageCommittedRef.current = Math.min(
        boss.totalHp,
        damageCommittedRef.current + targetReps
      );
      setBossDamage(damageCommittedRef.current);
    }
    if (currentSet < totalSets) {
      setRestRemaining(restSecondsForExercise);
      setCueLabel('REST');
      triggerHaptic('transition');
      setPhaseState('resting');
    } else {
      advanceToNextExercise(true);
    }
  }, [exerciseIdx, boss, targetReps, currentSet, totalSets, restSecondsForExercise, triggerHaptic, advanceToNextExercise]);

  const handleSetCompleteRef = useRef(handleSetComplete);
  handleSetCompleteRef.current = handleSetComplete;

  // Overall elapsed workout timer (freezes when paused or completed)
  useEffect(() => {
    if (safeQueue.length === 0 || phaseState === 'completed' || isPaused) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [safeQueue.length, phaseState, isPaused]);

  // Warm-up 40s countdown (freezes when paused; earns no XP/sets)
  useEffect(() => {
    if (safeQueue.length === 0 || phaseState !== 'warmup' || isPaused) return;
    if (warmupRemaining <= 0) {
      setReadyCountdown(3);
      setCueLabel('GET READY');
      triggerHaptic('transition');
      setPhaseState('ready');
      return;
    }
    const t = setTimeout(() => setWarmupRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearTimeout(t);
  }, [safeQueue.length, phaseState, isPaused, warmupRemaining, triggerHaptic]);

  // Cool-down 40s countdown (freezes when paused; earns no XP/sets)
  useEffect(() => {
    if (safeQueue.length === 0 || phaseState !== 'cooldown' || isPaused) return;
    if (cooldownRemaining <= 0) {
      finishWorkout();
      return;
    }
    const t = setTimeout(() => setCooldownRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearTimeout(t);
  }, [safeQueue.length, phaseState, isPaused, cooldownRemaining, finishWorkout]);

  // Initial 3-2-1 Ready Countdown
  useEffect(() => {
    if (safeQueue.length === 0 || phaseState !== 'ready' || isPaused) return;
    if (readyCountdown > 0) {
      const t = setTimeout(() => setReadyCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    animationPhaseRef.current = 0;
    holdAccumRef.current = 0;
    setCurrentReps(0);
    setHoldRemaining(targetReps);
    setCueLabel(isHold ? 'HOLD POSITION' : 'DOWN');
    triggerHaptic('transition');
    setPhaseState('exercising');
  }, [safeQueue.length, phaseState, isPaused, readyCountdown, targetReps, isHold, triggerHaptic]);

  // Rest timer between sets (freezes when paused)
  useEffect(() => {
    if (phaseState !== 'resting' || isPaused) return;
    if (restRemaining <= 0) {
      animationPhaseRef.current = 0;
      holdAccumRef.current = 0;
      setCurrentReps(0);
      setHoldRemaining(targetReps);
      setCurrentSet((s) => s + 1);
      setCueLabel(isHold ? 'HOLD POSITION' : 'DOWN');
      triggerHaptic('transition');
      setPhaseState('exercising');
      return;
    }
    const t = setTimeout(() => setRestRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearTimeout(t);
  }, [phaseState, isPaused, restRemaining, targetReps, isHold, triggerHaptic]);

  // Tempo-synchronized animation & rep/hold loop (freezes when paused or resting)
  useEffect(() => {
    if (safeQueue.length === 0 || phaseState !== 'exercising' || isPaused) return;

    let rafId: number | null = null;
    let lastMs = Date.now();
    let lastHpSyncMs = lastMs;
    let localReps = currentReps;
    let lastHoldSec = Math.floor(holdAccumRef.current);
    let lastCue = '';

    const tick = () => {
      const now = Date.now();
      const dtSec = Math.min(0.1, Math.max(0, (now - lastMs) / 1000));
      lastMs = now;

      if (isHold) {
        holdAccumRef.current += dtSec;
        animationPhaseRef.current = (holdAccumRef.current % 2) / 2;
        const elapsedWhole = Math.floor(holdAccumRef.current);
        if (elapsedWhole > lastHoldSec) {
          const delta = elapsedWhole - lastHoldSec;
          lastHoldSec = elapsedWhole;
          totalRepsRef.current += delta;
          const remaining = Math.max(0, targetReps - elapsedWhole);
          setHoldRemaining(remaining);
          if (remaining <= 0) {
            handleSetCompleteRef.current();
            return;
          }
        }
        if (boss && now - lastHpSyncMs >= 80) {
          lastHpSyncMs = now;
          const live = Math.min(
            boss.totalHp,
            damageCommittedRef.current + Math.min(targetReps, holdAccumRef.current)
          );
          setBossDamage(live);
        }
      } else {
        const nextPhase = animationPhaseRef.current + dtSec / tempoSeconds;
        if (nextPhase >= 1) {
          const cycles = Math.floor(nextPhase);
          animationPhaseRef.current = nextPhase % 1;
          const updatedReps = Math.min(targetReps, localReps + cycles);
          const added = updatedReps - localReps;
          localReps = updatedReps;
          if (added > 0) {
            totalRepsRef.current += added;
            setCurrentReps(updatedReps);
            pulseCounter();
            triggerHaptic('rep');
          }
          if (updatedReps >= targetReps) {
            handleSetCompleteRef.current();
            return;
          }
        } else {
          animationPhaseRef.current = nextPhase;
        }

        if (boss && now - lastHpSyncMs >= 80) {
          lastHpSyncMs = now;
          const live = Math.min(
            boss.totalHp,
            damageCommittedRef.current + localReps + animationPhaseRef.current
          );
          setBossDamage(live);
        }

        const p = animationPhaseRef.current;
        const nextCue = p < 0.45 ? 'LOWER' : p < 0.55 ? 'HOLD' : 'DRIVE UP';
        if (nextCue !== lastCue) {
          lastCue = nextCue;
          setCueLabel(nextCue);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [
    safeQueue.length,
    phaseState,
    isPaused,
    isHold,
    tempoSeconds,
    targetReps,
    pulseCounter,
    triggerHaptic,
  ]);

  const handleBackPress = () => {
    if (safeQueue.length === 0 || phaseState === 'completed') {
      onBack?.();
      return;
    }
    const hasCompletedProgress =
      completedSetsRef.current > 0 || exercisesCompletedRef.current > 0;

    Alert.alert(
      'End workout?',
      hasCompletedProgress
        ? 'You can save the sets you finished so far, keep going, or discard this session.'
        : 'You have not finished any sets yet. Keep going or head back whenever you are ready.',
      [
        {
          text: 'Finish and save progress',
          onPress: () => {
            if (hasCompletedProgress) {
              finishWorkout();
            } else {
              onBack?.();
            }
          },
        },
        { text: 'Keep training', style: 'cancel' },
        { text: 'Discard', style: 'destructive', onPress: () => onBack?.() },
      ]
    );
  };

  const handleSkipSet = () => {
    triggerHaptic('click');
    if (boss) {
      setBossDamage(damageCommittedRef.current);
    }
    if (currentSet < totalSets) {
      setRestRemaining(restSecondsForExercise);
      setCueLabel('REST');
      setPhaseState('resting');
    } else {
      advanceToNextExercise(false);
    }
  };

  const handleSkipExercise = () => {
    triggerHaptic('click');
    if (boss) {
      setBossDamage(damageCommittedRef.current);
    }
    advanceToNextExercise(false);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  if (safeQueue.length === 0 || !currentExercise) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>Recovery / No Exercises</Text>
          <Text style={styles.emptySub}>
            There are no exercises queued for this session. Take time to recover or pick an exercise from your plan.
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => onBack?.()} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Back to Training</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const instruction = getExerciseInstruction(currentExercise, isHold);
  const warmupCueIdx = Math.min(
    WARMUP_CUES.length - 1,
    Math.floor((WARMUP_DURATION_SEC - warmupRemaining) / 10)
  );
  const cooldownCueIdx = Math.min(
    COOLDOWN_CUES.length - 1,
    Math.floor((COOLDOWN_DURATION_SEC - cooldownRemaining) / 10)
  );
  const isWarmupOrCooldown = phaseState === 'warmup' || phaseState === 'cooldown';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={handleBackPress} activeOpacity={0.75}>
          <Text style={styles.iconBtnText}>✕</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.splitLabel} numberOfLines={1}>
            {phaseState === 'warmup'
              ? `${(splitTitle || character.name).toUpperCase()} · WARM-UP`
              : phaseState === 'cooldown'
              ? `${(splitTitle || character.name).toUpperCase()} · COOL-DOWN`
              : `${(splitTitle || character.name).toUpperCase()} · ${exerciseIdx + 1}/${safeQueue.length}`}
          </Text>
          <Text style={styles.exerciseTitle} numberOfLines={1}>
            {phaseState === 'warmup'
              ? 'Warm-up'
              : phaseState === 'cooldown'
              ? 'Cool-down'
              : currentExercise.name}
          </Text>
        </View>

        <View style={styles.timerPill}>
          <Text style={styles.timerPillText}>{formatTimer(elapsedSeconds)}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {boss && (
          <View style={styles.bossCard}>
            <View style={styles.bossHeaderRow}>
              <Text style={styles.bossNameText}>
                {boss.emoji} {boss.name}
              </Text>
              <Text style={styles.bossHpText}>
                {Math.max(0, Math.ceil(boss.totalHp - bossDamage))} / {boss.totalHp} HP
              </Text>
            </View>
            <ProgressBar
              progress={Math.max(0, (boss.totalHp - bossDamage) / Math.max(1, boss.totalHp))}
              color={boss.accent}
              height={8}
              trackColor="#0A0A0C"
              animated={false}
            />
          </View>
        )}

        {/* 3D Character Stage (stays mounted across exercise switches) */}
        <View style={styles.stageWrap}>
          <Model3DViewer
            character={character}
            exerciseName={currentExercise.name}
            isExercising={phaseState === 'exercising'}
            isPaused={isPaused}
            tempoSeconds={tempoSeconds}
            animationPhaseRef={animationPhaseRef}
            viewportHeight={268}
            aura={cosmetics.aura}
            arena={cosmetics.arena}
            emote={cosmetics.emote}
            emoteTrigger={emoteTrigger}
          />

          {/* Phase Cue Badge */}
          <View style={styles.cuePill} pointerEvents="none">
            <Text style={styles.cuePillText}>
              {isPaused
                ? 'PAUSED'
                : phaseState === 'warmup'
                ? `WARM-UP · ${warmupRemaining}s`
                : phaseState === 'cooldown'
                ? `COOL-DOWN · ${cooldownRemaining}s`
                : phaseState === 'ready'
                ? `STARTING IN ${readyCountdown}`
                : cueLabel}
            </Text>
          </View>
        </View>

        {isWarmupOrCooldown ? (
          <View style={styles.phaseCard}>
            <Text style={styles.sectionLabel}>
              {phaseState === 'warmup' ? '40s WARM-UP' : '40s COOL-DOWN'}
            </Text>
            <Text style={styles.phaseCueTitle}>
              {phaseState === 'warmup'
                ? WARMUP_CUES[warmupCueIdx]
                : COOLDOWN_CUES[cooldownCueIdx]}
            </Text>
            <Text style={styles.phaseTimerText}>
              {phaseState === 'warmup' ? `${warmupRemaining}s` : `${cooldownRemaining}s`}
            </Text>
            <TouchableOpacity
              style={styles.skipPhaseBtn}
              onPress={() => {
                triggerHaptic('click');
                if (phaseState === 'warmup') {
                  setReadyCountdown(3);
                  setCueLabel('GET READY');
                  setPhaseState('ready');
                } else {
                  finishWorkout();
                }
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.skipPhaseBtnText}>
                {phaseState === 'warmup' ? 'Skip Warm-up' : 'Skip Cool-down'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Character Animation Counter & Set Card */}
            <View style={styles.counterCard}>
              <View style={styles.counterRow}>
                <View style={styles.counterCol}>
                  <Text style={styles.counterLabel}>
                    {isHold ? 'HOLD REMAINING' : 'CHARACTER REPS'}
                  </Text>
                  <Animated.Text
                    style={[styles.counterValue, { transform: [{ scale: repScaleAnim }] }]}
                  >
                    {isHold ? `${holdRemaining}s` : `${currentReps} / ${targetReps}`}
                  </Animated.Text>
                </View>

                <View style={styles.dividerV} />

                <View style={styles.counterCol}>
                  <Text style={styles.counterLabel}>SET</Text>
                  <Text style={styles.counterValue}>
                    {currentSet} / {totalSets}
                  </Text>
                </View>
              </View>

              <Text style={styles.counterDisclaimer}>
                Follow the character’s animation pace · {currentExercise.prescription}
              </Text>
            </View>

            {/* Rest Banner when Resting */}
            {phaseState === 'resting' && (
              <View style={styles.restCard}>
                <View>
                  <Text style={styles.restLabel}>REST BETWEEN SETS</Text>
                  <Text style={styles.restTimer}>{restRemaining}s</Text>
                </View>
                <View style={styles.restActions}>
                  <TouchableOpacity
                    style={styles.restSecondaryBtn}
                    onPress={() => setRestRemaining((r) => r + 15)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.restSecondaryText}>+15s</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.restPrimaryBtn}
                    onPress={() => setRestRemaining(0)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.restPrimaryText}>Skip Rest</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Tempo Selector (hidden for isometric holds) */}
            {tempoPolicy.showControls && (
              <View style={styles.tempoCard}>
                <Text style={styles.sectionLabel}>TEMPO PACE</Text>
                <View style={styles.tempoRow}>
                  {(['slow', 'normal', 'fast'] as TempoOption[]).map((opt) => {
                    const active = tempo === opt;
                    const allowed = tempoPolicy.allowed.includes(opt);
                    return (
                      <TouchableOpacity
                        key={opt}
                        disabled={!allowed}
                        style={[
                          styles.tempoPill,
                          active && styles.tempoPillActive,
                          !allowed && styles.tempoPillDisabled,
                        ]}
                        onPress={() => {
                          if (!allowed) return;
                          triggerHaptic('click');
                          setTempo(opt);
                        }}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.tempoTitle,
                            active && styles.tempoTitleActive,
                            !allowed && styles.tempoTextDisabled,
                          ]}
                        >
                          {TEMPO_LABELS[opt].label}
                        </Text>
                        <Text
                          style={[
                            styles.tempoSub,
                            active && styles.tempoSubActive,
                            !allowed && styles.tempoTextDisabled,
                          ]}
                        >
                          {allowed ? TEMPO_LABELS[opt].sub : 'Disabled'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {tempoPolicy.disabledReason ? (
                  <Text style={styles.tempoReasonText}>{tempoPolicy.disabledReason}</Text>
                ) : null}
              </View>
            )}

            {/* Exercise Instructions */}
            <View style={styles.instructionCard}>
              <Text style={styles.sectionLabel}>FORM CUES</Text>
              <Text style={styles.instructionText}>{instruction}</Text>
            </View>
          </>
        )}

        {/* Controls: Pause/Resume & Skip Exercise */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.controlBtn, styles.pauseBtn]}
            onPress={() => {
              triggerHaptic('click');
              setIsPaused((p) => !p);
            }}
            activeOpacity={0.85}
          >
            <Text style={styles.pauseBtnText}>{isPaused ? 'Resume' : 'Pause'}</Text>
          </TouchableOpacity>

          {!isWarmupOrCooldown && (
            <TouchableOpacity
              style={[styles.controlBtn, styles.skipBtn]}
              onPress={handleSkipExercise}
              activeOpacity={0.85}
            >
              <Text style={styles.skipBtnText}>
                {exerciseIdx + 1 < safeQueue.length ? 'Skip Exercise' : 'Finish'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Secondary Controls: Skip Set & Can't Continue */}
        {!isWarmupOrCooldown && (
          <View style={styles.secondaryControlsRow}>
            <TouchableOpacity
              style={styles.secondaryControlBtn}
              onPress={handleSkipSet}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryControlText}>Skip set</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryControlBtn}
              onPress={handleSkipExercise}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryControlText}>Can't continue</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    gap: 10,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  headerCenter: {
    flex: 1,
  },
  splitLabel: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  exerciseTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
  },
  timerPill: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  timerPillText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  scrollContent: {
    paddingBottom: 32,
  },
  bossCard: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  bossHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  bossNameText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '900',
  },
  bossHpText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  stageWrap: {
    position: 'relative',
  },
  cuePill: {
    position: 'absolute',
    top: 12,
    alignSelf: 'center',
    backgroundColor: 'rgba(10,10,12,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,94,30,0.45)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 12,
  },
  cuePillText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  counterCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterCol: {
    flex: 1,
    alignItems: 'center',
  },
  dividerV: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },
  counterLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  counterValue: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  counterDisclaimer: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 10,
  },
  restCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: '#1E140E',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#4D220F',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  restLabel: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  restTimer: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  restActions: {
    flexDirection: 'row',
    gap: 8,
  },
  restSecondaryBtn: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  restSecondaryText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '800',
  },
  restPrimaryBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  restPrimaryText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '900',
  },
  tempoCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  tempoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tempoPill: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
  },
  tempoPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  tempoTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '800',
  },
  tempoTitleActive: {
    color: '#000000',
  },
  tempoSub: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 1,
  },
  tempoSubActive: {
    color: '#1A1A1A',
    fontWeight: '700',
  },
  tempoPillDisabled: {
    opacity: 0.45,
  },
  tempoTextDisabled: {
    color: COLORS.textSecondary,
  },
  tempoReasonText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 8,
  },
  phaseCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    alignItems: 'center',
  },
  phaseCueTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,
    textAlign: 'center',
  },
  phaseTimerText: {
    color: COLORS.accent,
    fontSize: 32,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    marginBottom: 14,
  },
  skipPhaseBtn: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  skipPhaseBtnText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '800',
  },
  instructionCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  instructionText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  controlsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    gap: 10,
  },
  controlBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseBtn: {
    backgroundColor: COLORS.accent,
  },
  pauseBtnText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '900',
  },
  skipBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  skipBtnText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryControlsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 10,
    gap: 10,
  },
  secondaryControlBtn: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryControlText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
  },
  emptySub: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  primaryBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },
  primaryBtnText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '900',
  },
});

export default TempoWorkoutScreen;
