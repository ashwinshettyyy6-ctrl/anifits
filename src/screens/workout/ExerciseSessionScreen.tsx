import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ALL_CHARACTERS, DEFAULT_CHARACTER_ID, getCharacterById } from '../../constants/characters';
import { PlanExercise } from '../../constants/trainingPlans';
import { TEMPO_OPTIONS, TEMPO_PRESETS, TempoOption, getTempoRepSeconds } from '../../constants/tempo';
import { useExerciseAnimation } from '../../animations/useExerciseAnimation';
import Mannequin3DViewer from '../../components/Mannequin3DViewer';

export type { TempoOption };

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface ExerciseSessionSummary {
  exerciseName: string;
  exercisesCompleted: number;
  totalReps: number;
  totalSets: number;
  durationSeconds: number;
  allExercisesHadCompletedSet?: boolean;
}

export interface ExerciseSessionScreenProps {
  characterId?: string;
  exercises?: PlanExercise[];
  splitTitle?: string;
  initialExerciseIndex?: number;
  defaultTempo?: TempoOption;
  restSecondsOverride?: number;
  onBack?: () => void;
  onComplete?: (summary: ExerciseSessionSummary) => void;
}

type SessionStatus = 'idle' | 'countdown' | 'exercising' | 'completed';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  accent: '#FF5E1E',
  success: '#34C759',
  border: '#222228',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
};

function isHoldExercise(ex?: PlanExercise): boolean {
  if (!ex) return false;
  const n = ex.name.toLowerCase();
  const p = (ex.prescription || '').toLowerCase();
  if (/\d+\s*s\b/.test(p)) return true;
  if (n.includes('shoulder tap')) return false;
  return (
    n.includes('plank') ||
    n.includes('wall sit') ||
    n.includes('hollow') ||
    n.includes('dead hang') ||
    n.includes('hold') ||
    n.includes('carry') ||
    n.includes('farmer walk') ||
    n.includes('rowing interval') ||
    n.includes('rowing round') ||
    n.includes('mobility')
  );
}

export const ExerciseSessionScreen: React.FC<ExerciseSessionScreenProps> = ({
  characterId = DEFAULT_CHARACTER_ID,
  exercises = [],
  splitTitle,
  initialExerciseIndex = 0,
  defaultTempo = 'normal',
  onBack,
  onComplete,
}) => {
  const character = useMemo(
    () => getCharacterById(characterId) || ALL_CHARACTERS[0],
    [characterId]
  );

  const safeQueue = useMemo(() => (Array.isArray(exercises) ? exercises : []), [exercises]);
  const startIdx = Math.max(0, Math.min(initialExerciseIndex, Math.max(0, safeQueue.length - 1)));

  const [exerciseIdx, setExerciseIdx] = useState<number>(startIdx);
  const currentExercise = safeQueue[exerciseIdx];
  const isHold = useMemo(() => isHoldExercise(currentExercise), [currentExercise]);
  const targetReps = Math.max(1, currentExercise?.reps || 12);
  const totalSets = Math.max(1, currentExercise?.sets || 1);

  const [status, setStatus] = useState<SessionStatus>('idle');
  const [tempo, setTempo] = useState<TempoOption>(defaultTempo);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(3);
  const [currentReps, setCurrentReps] = useState<number>(0);
  const [holdRemaining, setHoldRemaining] = useState<number>(targetReps);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const totalRepsRef = useRef<number>(0);
  const completedSetsRef = useRef<number>(0);
  const exercisesCompletedRef = useRef<number>(0);
  const finishedTriggeredRef = useRef<boolean>(false);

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

  // Elapsed timer while countdown/exercising and not paused
  useEffect(() => {
    if ((status !== 'countdown' && status !== 'exercising') || isPaused) return;
    const t = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [status, isPaused]);

  // 3-second countdown after pressing Start
  useEffect(() => {
    if (status !== 'countdown' || isPaused) return;
    if (countdown > 1) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setCurrentReps(0);
      setHoldRemaining(targetReps);
      triggerHaptic('transition');
      setStatus('exercising');
    }, 1000);
    return () => clearTimeout(t);
  }, [status, isPaused, countdown, targetReps, triggerHaptic]);

  const handleExerciseFinished = useCallback(() => {
    completedSetsRef.current += totalSets;
    exercisesCompletedRef.current += 1;

    const nextIdx = exerciseIdx + 1;
    if (nextIdx < safeQueue.length) {
      const nextEx = safeQueue[nextIdx];
      const nextTarget = Math.max(1, nextEx.reps || 12);
      setExerciseIdx(nextIdx);
      setCurrentReps(0);
      setHoldRemaining(nextTarget);
      triggerHaptic('transition');
    } else {
      triggerHaptic('transition');
      setStatus('completed');
    }
  }, [totalSets, exerciseIdx, safeQueue, triggerHaptic]);

  const handleExerciseFinishedRef = useRef(handleExerciseFinished);
  handleExerciseFinishedRef.current = handleExerciseFinished;

  const {
    poseRef,
    resolved: resolvedMotion,
    activeSide,
    phaseLabel,
  } = useExerciseAnimation({
    exerciseId: currentExercise?.name ?? '',
    characterId: character.id,
    totalReps: targetReps,
    tempo,
    isPlaying: safeQueue.length > 0 && status === 'exercising',
    isPaused,
    isTimed: isHold,
    onRepIncrement: (repsDone) => {
      totalRepsRef.current += 1;
      setCurrentReps(repsDone);
      triggerHaptic('rep');
    },
    onHoldTick: (elapsedSec) => {
      totalRepsRef.current += 1;
      const remaining = Math.max(0, targetReps - elapsedSec);
      setHoldRemaining(remaining);
    },
    onComplete: () => {
      handleExerciseFinishedRef.current();
    },
  });

  const handleMainButtonPress = () => {
    triggerHaptic('click');
    if (status === 'idle') {
      setCountdown(3);
      setIsPaused(false);
      setStatus('countdown');
      return;
    }
    if (status === 'countdown' || status === 'exercising') {
      setIsPaused((p) => !p);
      return;
    }
    if (status === 'completed') {
      if (finishedTriggeredRef.current) return;
      finishedTriggeredRef.current = true;
      onComplete?.({
        exerciseName: splitTitle || currentExercise?.name || 'Workout',
        exercisesCompleted: exercisesCompletedRef.current,
        totalReps: totalRepsRef.current,
        totalSets: completedSetsRef.current,
        durationSeconds: elapsedSeconds,
        allExercisesHadCompletedSet: exercisesCompletedRef.current >= safeQueue.length && safeQueue.length > 0,
      });
    }
  };

  const mainButtonLabel =
    status === 'idle'
      ? 'Start'
      : status === 'completed'
      ? 'Finish'
      : isPaused
      ? 'Continue'
      : 'Pause';

  if (safeQueue.length === 0 || !currentExercise) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>No Exercises</Text>
          <TouchableOpacity style={styles.mainBtn} onPress={() => onBack?.()} activeOpacity={0.85}>
            <Text style={styles.mainBtnText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* TOP 50%: Header + 3D Character Model */}
      <View style={styles.topHalf}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => onBack?.()} activeOpacity={0.75}>
            <Text style={styles.backBtnText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.exerciseName} numberOfLines={1}>
            {currentExercise.name}
          </Text>
          <View style={{ width: 36 }} />
        </View>

        <View style={styles.viewerWrap}>
          <Mannequin3DViewer
            character={character}
            poseRef={poseRef}
            lockFootToFloor={resolvedMotion.clip?.lockFootToFloor ?? true}
            worldAnchor={resolvedMotion.clip?.worldAnchor ?? 'floorFeet'}
            motionType={resolvedMotion.motionType}
            isPlaying={status === 'exercising' && !isPaused}
            activeSide={activeSide}
            equipmentProps={resolvedMotion.equipment.props}
            viewportHeight={Math.round(SCREEN_HEIGHT * 0.42)}
          />
        </View>
      </View>

      {/* BOTTOM 50%: Status Counter + Tempo Selector + Single Centered Action Button */}
      <View style={styles.bottomHalf}>
        <View style={styles.counterBlock}>
          <Text style={styles.statusText}>
            {status === 'idle'
              ? isHold
                ? `${targetReps}s Hold`
                : `${targetReps} Reps`
              : status === 'countdown'
              ? `${countdown}`
              : status === 'completed'
              ? 'Complete!'
              : isHold
              ? `${holdRemaining}s`
              : `${currentReps} / ${targetReps}`}
          </Text>
          {status === 'exercising' && (
            <Text style={styles.phaseHint}>
              {activeSide ? `${activeSide === 'left' ? 'Left' : 'Right'} Side · ` : ''}
              {phaseLabel === 'eccentric'
                ? 'Lower'
                : phaseLabel === 'bottomPause'
                ? 'Hold'
                : phaseLabel === 'concentric'
                ? 'Drive Up'
                : 'Ready'}
            </Text>
          )}
        </View>

        {!isHold && resolvedMotion.motionType !== 'hold' && resolvedMotion.motionType !== 'gait' && (
          <View style={styles.tempoRow}>
            {TEMPO_OPTIONS.map((opt) => {
              const active = tempo === opt;
              const secs = getTempoRepSeconds(opt);
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.tempoPill, active && styles.tempoPillActive]}
                  onPress={() => setTempo(opt)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.tempoPillText, active && styles.tempoPillTextActive]}>
                    {TEMPO_PRESETS[opt].label} ({secs.toFixed(1)}s)
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <TouchableOpacity
          style={[styles.mainBtn, status === 'completed' && styles.finishBtn]}
          onPress={handleMainButtonPress}
          activeOpacity={0.85}
        >
          <Text style={styles.mainBtnText}>{mainButtonLabel}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  topHalf: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 6,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  exerciseName: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    paddingHorizontal: 8,
  },
  bossBarWrap: {
    marginHorizontal: 16,
    marginBottom: 6,
  },
  bossBarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  bossBarName: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '800',
  },
  bossBarHp: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  viewerWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 20,
  },
  counterBlock: {
    alignItems: 'center',
    gap: 4,
  },
  phaseHint: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  tempoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tempoPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tempoPillActive: {
    backgroundColor: 'rgba(255, 94, 30, 0.16)',
    borderColor: COLORS.accent,
  },
  tempoPillText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  tempoPillTextActive: {
    color: COLORS.accent,
  },
  statusText: {
    color: COLORS.text,
    fontSize: 44,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  mainBtn: {
    width: '72%',
    height: 60,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 12,
    elevation: 6,
  },
  finishBtn: {
    backgroundColor: COLORS.success,
    shadowColor: COLORS.success,
  },
  mainBtnText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 28,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
  },
});

export default ExerciseSessionScreen;
