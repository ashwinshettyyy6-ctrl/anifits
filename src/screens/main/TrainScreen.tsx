import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ALL_CHARACTERS, getCharacterById } from '../../constants/characters';
import {
  getExerciseRestInfo,
  getSplitDay,
  getSplitDayExercises,
  getTodaySplitIndex,
  getTrainingPlan,
  PlanExercise,
  TrainingTrack,
} from '../../constants/trainingPlans';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useAuth } from '../../contexts/AuthContext';
import { useAgeBand } from '../../services/ageService';
import { useTrainingLocation } from '../../services/trainingLocationService';
import {
  BOSSES,
  BossDefinition,
  BossDifficulty,
  buildBossExercises,
  getWeeklyBoss,
} from '../../constants/bosses';
import { useBossState } from '../../services/bossService';
import { getLevelProgress } from '../../services/progressionService';
import {
  ARC_CONFIG,
  ArcTrackId,
  TRAINING_ARCS,
  TrainingArc,
  buildArcSession,
  getArcRestSeconds,
} from '../../constants/arcs';
import { isArcUnlocked, useArcProgress } from '../../services/arcService';
import Model3DViewer from '../../components/Model3DViewer';
import WorkoutStreakGraph from '../../components/WorkoutStreakGraph';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

interface TrainScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
    goBack?: () => void;
  };
  route?: {
    params?: {
      workoutId?: string;
      dayIndex?: number;
    };
  };
}

export const TrainScreen: React.FC<TrainScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { profile, streakData, todayKey } = useAuth();
  const onboarding = useOnboarding?.();
  const characterId =
    profile?.selected_character_id || onboarding?.data?.selected_character_id || 'toji-zenin';
  const character = getCharacterById(characterId) || ALL_CHARACTERS[0];
  const plan = useMemo(() => getTrainingPlan(character.id), [character.id]);

  const { trainingLocation } = useTrainingLocation();
  const [track, setTrack] = useState<TrainingTrack>(trainingLocation);
  const { isMinor } = useAgeBand();

  React.useEffect(() => {
    setTrack(trainingLocation);
  }, [trainingLocation]);
  const { defeatedThisWeek } = useBossState();
  const { completedByArc, sessionsThisWeek, setActiveArc } = useArcProgress();
  const [selectedArcTrack, setSelectedArcTrack] = useState<ArcTrackId>('consistency');
  const trackArcs = useMemo(
    () => TRAINING_ARCS.filter((a) => a.track === selectedArcTrack),
    [selectedArcTrack]
  );

  const handleStartArc = async (arc: TrainingArc) => {
    const completedCount = completedByArc[arc.id] ?? 0;
    const exercises = buildArcSession(arc, { isMinor, sessionIndex: completedCount });
    await setActiveArc(arc.id);
    if (navigation?.navigate) {
      navigation.navigate('WorkoutSession', {
        characterId: character.id,
        exercises,
        splitTitle: arc.title,
        initialExerciseIndex: 0,
        defaultTempo: 'normal',
        restSecondsOverride: getArcRestSeconds(arc),
        arcId: arc.id,
      });
    }
  };
  const userLevel = getLevelProgress(profile?.total_xp ?? 0).level;
  const weeklyBoss = useMemo(() => getWeeklyBoss(userLevel), [userLevel]);
  const [selectedBossId, setSelectedBossId] = useState<string>(weeklyBoss.id);
  const activeBoss = useMemo(
    () => BOSSES.find((b) => b.id === selectedBossId) || weeklyBoss,
    [selectedBossId, weeklyBoss]
  );
  const [bossMode, setBossMode] = useState<BossDifficulty>(() =>
    streakData.totalWorkouts < 5 ? 'easy' : 'standard'
  );
  const bossSetup = useMemo(
    () => buildBossExercises(activeBoss, bossMode),
    [activeBoss, bossMode]
  );

  const handleStartBoss = (boss: BossDefinition = activeBoss) => {
    const setup = buildBossExercises(boss, bossMode);
    if (navigation?.navigate) {
      navigation.navigate('WorkoutSession', {
        characterId: character.id,
        exercises: setup.exercises,
        splitTitle: boss.name,
        initialExerciseIndex: 0,
        defaultTempo: 'normal',
        boss: {
          id: boss.id,
          name: boss.name,
          emoji: boss.emoji,
          accent: boss.accent,
          totalHp: setup.totalHp,
          mode: bossMode,
        },
      });
    }
  };
  const effectiveTrack: TrainingTrack = track;
  const todaySplitIdx = useMemo(() => getTodaySplitIndex(), [todayKey]);
  const activeSplitIdx =
    typeof route?.params?.dayIndex === 'number' ? route.params.dayIndex : todaySplitIdx;

  const activeDay = useMemo(
    () => getSplitDay(plan, activeSplitIdx),
    [plan, activeSplitIdx]
  );

  const allExercises = useMemo(
    () => getSplitDayExercises(plan, activeSplitIdx, effectiveTrack),
    [plan, activeSplitIdx, effectiveTrack]
  );

  const handleStartTraining = (item?: PlanExercise) => {
    const queue = item ? [item] : allExercises;
    const title = item ? item.name : activeDay.splitTitle;
    if (navigation?.navigate) {
      navigation.navigate('WorkoutSession', {
        characterId: character.id,
        exercises: queue,
        splitTitle: title,
        initialExerciseIndex: 0,
        defaultTempo: 'normal',
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View
        style={[
          styles.topHeader,
          { paddingTop: Math.max(insets.top + 10, 20) },
        ]}
      >
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          style={styles.headerButton}
          activeOpacity={0.7}
        >
          <Text style={styles.headerButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Character Training</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* This Week's Boss Challenge Card */}
        <View style={styles.bossCard}>
          <View style={styles.bossTopRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bossKicker}>THIS WEEK'S BOSS</Text>
              <Text style={styles.bossTitle}>
                {activeBoss.emoji} {activeBoss.name}
                {activeBoss.id === weeklyBoss.id ? ' · Weekly' : ''}
              </Text>
              <Text style={styles.bossMeta}>
                {bossSetup.totalHp} HP · {activeBoss.steps.length} moves
                {defeatedThisWeek.includes(activeBoss.id) ? ' · Defeated this week' : ''}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.bossStartBtn}
              onPress={() => handleStartBoss(activeBoss)}
              activeOpacity={0.85}
            >
              <Text style={styles.bossStartText}>Start</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bossModeRow}>
            {(['easy', 'standard'] as BossDifficulty[]).map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.bossModePill, bossMode === m && styles.bossModePillActive]}
                onPress={() => setBossMode(m)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.bossModeText,
                    bossMode === m && styles.bossModeTextActive,
                  ]}
                >
                  {m === 'easy' ? 'Easy' : 'Standard'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.bossRosterRow}>
            {BOSSES.map((b) => {
              const unlocked = userLevel >= b.unlockLevel;
              const selected = b.id === activeBoss.id;
              return (
                <TouchableOpacity
                  key={b.id}
                  disabled={!unlocked}
                  onPress={() => setSelectedBossId(b.id)}
                  activeOpacity={0.8}
                  style={[
                    styles.bossChip,
                    selected && styles.bossChipActive,
                    !unlocked && styles.bossChipLocked,
                  ]}
                >
                  <Text style={styles.bossChipText}>
                    {b.emoji} {unlocked ? b.name : `Unlocks at level ${b.unlockLevel}`}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Model3DViewer character={character} />

        {/* Training Arcs Section */}
        <View style={styles.arcsCard}>
          <View style={styles.arcsHeaderRow}>
            <Text style={styles.arcsTitle}>Training Arcs</Text>
            <Text style={styles.arcsWeeklyText}>
              {sessionsThisWeek} of {ARC_CONFIG.weeklyGoalSessions} sessions this week
            </Text>
          </View>

          <View style={styles.arcsTrackRow}>
            {(['consistency', 'strength', 'endurance'] as ArcTrackId[]).map((tId) => {
              const active = selectedArcTrack === tId;
              return (
                <TouchableOpacity
                  key={tId}
                  style={[styles.arcsTrackPill, active && styles.arcsTrackPillActive]}
                  onPress={() => setSelectedArcTrack(tId)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.arcsTrackText, active && styles.arcsTrackTextActive]}>
                    {ARC_CONFIG.tracks[tId].label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.arcsGoalText}>
            {ARC_CONFIG.tracks[selectedArcTrack].goal}
          </Text>

          <View style={styles.arcsTierList}>
            {trackArcs.map((arc) => {
              const unlocked = isArcUnlocked(arc, completedByArc);
              const done = completedByArc[arc.id] ?? 0;
              const prevTierName =
                arc.tier > 1 ? ARC_CONFIG.tiers[(arc.tier - 1) as 1 | 2].name : '';
              const prevDone =
                arc.tier > 1 ? completedByArc[`${arc.track}-${arc.tier - 1}`] ?? 0 : 0;

              return (
                <View
                  key={arc.id}
                  style={[styles.arcTierRow, !unlocked && styles.arcTierRowLocked]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.arcTierTitle}>{arc.title}</Text>
                    <Text style={styles.arcTierMeta}>
                      {unlocked
                        ? `${done} completed · ${getArcRestSeconds(arc)}s rest`
                        : `Complete ${ARC_CONFIG.sessionsToUnlockNextTier} ${prevTierName} sessions (${prevDone}/${ARC_CONFIG.sessionsToUnlockNextTier})`}
                    </Text>
                  </View>
                  {unlocked && (
                    <TouchableOpacity
                      style={styles.arcStartBtn}
                      onPress={() => handleStartArc(arc)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.arcStartText}>Start</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.detailCard}>
          <View style={styles.titleRow}>
            <View style={styles.titleTextGroup}>
              <Text style={styles.workoutName}>{character.name}</Text>
              <Text style={styles.workoutMeta}>
                {activeDay.splitTitle} · {allExercises.length} exercises
              </Text>
            </View>
          </View>

          {/* Home / Gym Track Switch (hidden for minors; home-only) */}
          {!isMinor ? (
            <View style={styles.trackRow}>
              {(['home', 'gym'] as TrainingTrack[]).map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.trackPill, track === t && styles.trackPillActive]}
                  onPress={() => setTrack(t)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.trackPillText, track === t && styles.trackPillTextActive]}>
                    {t === 'home' ? 'Home' : 'Gym'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.minorSafetyBanner}>
              <Text style={styles.minorSafetyText}>
                Train with a parent or coach nearby for new or hard moves. Stop if something hurts.
              </Text>
            </View>
          )}

          {/* Today's Automatic Split Exercises */}
          <Text style={styles.exercisesHeading}>
            TODAY · {activeDay.splitTitle.toUpperCase()}
          </Text>
          <Text style={styles.splitFocusSub}>{activeDay.muscleFocus}</Text>
          <View style={styles.blockSection}>
            <View style={styles.exerciseList}>
              {allExercises.map((item, idx) => {
                const rest = getExerciseRestInfo(item);
                return (
                  <TouchableOpacity
                    key={`${item.name}-${idx}`}
                    style={styles.exerciseItem}
                    activeOpacity={0.8}
                    onPress={() => handleStartTraining(item)}
                  >
                    <View style={styles.exerciseIconCircle}>
                      <Text style={styles.exerciseIndex}>
                        {String(idx + 1).padStart(2, '0')}
                      </Text>
                    </View>
                    <View style={styles.exerciseMeta}>
                      <Text style={styles.exerciseItemName}>{item.name}</Text>
                      <Text style={styles.exerciseItemDetails}>
                        {item.prescription} · {rest.label}
                      </Text>
                    </View>
                    <View style={styles.checkPill}>
                      <Text style={styles.checkText}>Start</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            style={styles.startTrainingButton}
            onPress={() => handleStartTraining()}
            activeOpacity={0.88}
          >
            <Text style={styles.startTrainingButtonText}>Start {activeDay.splitTitle}</Text>
          </TouchableOpacity>

          {activeDay.isRecoveryDay && (
            <TouchableOpacity
              style={[
                styles.recoveryCard,
                streakData.restedToday && styles.recoveryCardDone,
              ]}
              disabled={streakData.restedToday}
              onPress={() => navigation?.navigate?.('RecoveryCheckIn')}
              activeOpacity={0.85}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.recoveryTitle}>Recovery check-in</Text>
                <Text style={styles.recoverySub}>
                  {streakData.restedToday
                    ? 'Completed today (+20 XP)'
                    : '60s guided stretch · +20 XP'}
                </Text>
              </View>
              <Text style={styles.recoveryAction}>
                {streakData.restedToday ? 'Done' : 'Start ›'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <WorkoutStreakGraph
          currentStreak={streakData.currentStreak}
          totalWorkouts={streakData.totalWorkouts}
          days={streakData.days}
          todayKey={todayKey}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  topHeader: {
    paddingTop: Platform.OS === 'ios' ? 54 : 24,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
  },
  headerButton: {
    minWidth: 38,
    height: 38,
    paddingHorizontal: 10,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '300',
    marginTop: -4,
  },
  switchLabel: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  bossCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  bossTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  bossKicker: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  bossTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 2,
  },
  bossMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  bossStartBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  bossStartText: {
    color: '#000000',
    fontSize: 13,
    fontWeight: '900',
  },
  bossModeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  bossModePill: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 7,
    alignItems: 'center',
  },
  bossModePillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  bossModeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  bossModeTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  bossRosterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  bossChip: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  bossChipActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#261208',
  },
  bossChipLocked: {
    opacity: 0.5,
  },
  bossChipText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  arcsCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  arcsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  arcsTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '900',
  },
  arcsWeeklyText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  arcsTrackRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  arcsTrackPill: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  arcsTrackPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  arcsTrackText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  arcsTrackTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  arcsGoalText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 12,
  },
  arcsTierList: {
    gap: 8,
  },
  arcTierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  arcTierRowLocked: {
    opacity: 0.52,
  },
  arcTierTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  arcTierMeta: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  arcStartBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  arcStartText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '900',
  },
  detailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
    marginHorizontal: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  titleTextGroup: {
    flex: 1,
  },
  workoutName: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 4,
  },
  workoutMeta: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  likeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeIcon: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  likeIconActive: {
    color: '#FF453A',
  },
  workoutDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  trackRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  trackPill: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 9,
    borderRadius: 12,
    alignItems: 'center',
  },
  trackPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  trackPillText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  trackPillTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  minorSafetyBanner: {
    backgroundColor: '#101014',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 12,
  },
  minorSafetyText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  restBanner: {
    backgroundColor: '#101014',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  restBannerText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  blockSection: {
    marginBottom: 18,
  },
  splitDaysRow: {
    gap: 8,
    marginBottom: 14,
  },
  splitDayChip: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 102,
  },
  splitDayChipActive: {
    backgroundColor: '#261208',
    borderColor: COLORS.accent,
  },
  splitDayShort: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 2,
  },
  splitDayShortActive: {
    color: COLORS.accent,
  },
  splitDayTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  splitDayTitleActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  exercisesHeading: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 4,
  },
  splitFocusSub: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  exerciseList: {
    gap: 9,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#0A0A0C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseIndex: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '900',
  },
  exerciseMeta: {
    flex: 1,
  },
  exerciseItemName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  exerciseItemDetails: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  checkPill: {
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 12,
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  startTrainingButton: {
    backgroundColor: COLORS.accent,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  startTrainingButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  recoveryCard: {
    marginTop: 12,
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recoveryCardDone: {
    opacity: 0.7,
  },
  recoveryTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  recoverySub: {
    color: '#8E8E93',
    fontSize: 12,
  },
  recoveryAction: {
    color: '#34C759',
    fontSize: 13,
    fontWeight: '800',
  },
});

export default TrainScreen;
