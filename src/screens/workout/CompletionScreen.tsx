import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Animated,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import ProgressBar from '../../components/ProgressBar';
import { getDefaultCharacter } from '../../constants/characters';
import { getLevelProgress } from '../../services/progressionService';
import { getNewUnlocksBetweenLevels } from '../../constants/unlocks';

export interface BossCompletionResult {
  bossName: string;
  bossEmoji: string;
  defeated: boolean;
  bonusXp: number;
  titleUnlocked?: string;
}

export interface CompletionScreenProps {
  /** Total character animation cycles / hold seconds during workout */
  reps?: number;
  /** Completed sets across the session */
  completedSets?: number;
  /** Number of exercises completed in the queue */
  exercisesCompleted?: number;
  /** Total workout time formatted */
  workoutTime?: string;
  /** Current streak count in days (visit + training) */
  streakDays?: number;
  /** Consecutive training-only days */
  trainingStreak?: number;
  /** Longest recorded streak */
  longestStreak?: number;
  /** Number of workouts completed today */
  workoutsToday?: number;
  /** Lifetime sessions completed */
  totalWorkouts?: number;
  /** Character emoji icon */
  characterEmoji?: string;
  /** Target character physique name */
  characterName?: string;
  /** XP earned in this completed session */
  xpEarned?: number;
  /** True if daily XP limit was reached during this session */
  xpCapped?: boolean;
  /** Cumulative XP after this session */
  totalXp?: number;
  /** Level before this session */
  previousLevel?: number;
  /** Current level after this session */
  currentLevel?: number;
  /** Whether the user reached a new level in this session */
  leveledUp?: boolean;
  /** True if saving XP failed (do not display XP as earned) */
  xpPersistenceFailed?: boolean;
  /** Optional boss challenge outcome */
  bossResult?: BossCompletionResult;
  /** Callback fired when 'Back to Training' is tapped */
  onBackToTraining?: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  reps = 0,
  completedSets,
  exercisesCompleted,
  workoutTime = '0:00',
  streakDays = 1,
  trainingStreak = 1,
  longestStreak = 1,
  workoutsToday = 1,
  totalWorkouts = 1,
  characterEmoji = getDefaultCharacter().silhouetteEmoji,
  characterName = getDefaultCharacter().name,
  xpEarned = 0,
  xpCapped = false,
  totalXp = 0,
  previousLevel,
  currentLevel,
  leveledUp = false,
  xpPersistenceFailed = false,
  bossResult,
  onBackToTraining,
}) => {
  const levelProgress = getLevelProgress(totalXp);
  const displayLevel = currentLevel ?? levelProgress.level;
  const newUnlocks =
    leveledUp && !xpPersistenceFailed
      ? getNewUnlocksBetweenLevels(previousLevel ?? Math.max(1, displayLevel - 1), displayLevel)
      : [];
  // Staggered Entrance Animations
  const burstScale = useRef(new Animated.Value(0)).current;
  const burstOpacity = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(30)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const avatarScale = useRef(new Animated.Value(0.5)).current;
  const statsSlide = useRef(new Animated.Value(40)).current;
  const statsOpacity = useRef(new Animated.Value(0)).current;
  const buttonSlide = useRef(new Animated.Value(40)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {}
    }

    Animated.sequence([
      Animated.parallel([
        Animated.spring(burstScale, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.timing(burstOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(titleSlide, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(avatarScale, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(statsSlide, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(statsOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(buttonSlide, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(buttonOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [
    burstScale,
    burstOpacity,
    titleSlide,
    titleOpacity,
    avatarScale,
    statsSlide,
    statsOpacity,
    buttonSlide,
    buttonOpacity,
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ======================================================== */}
        {/* CHECKMARK BURST & PARTICLES */}
        {/* ======================================================== */}
        <View style={styles.burstContainer}>
          <Animated.View
            style={[
              styles.burstRingOuter,
              {
                opacity: burstOpacity,
                transform: [{ scale: burstScale }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.burstBadge,
              {
                opacity: burstOpacity,
                transform: [{ scale: burstScale }],
              },
            ]}
          >
            <Text style={styles.checkmarkIcon}>✓</Text>
          </Animated.View>
        </View>

        {/* ======================================================== */}
        {/* HEADER: WORKOUT COMPLETE! */}
        {/* ======================================================== */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titleSlide }],
            },
          ]}
        >
          <Text style={styles.mainTitle}>WORKOUT COMPLETE</Text>
        </Animated.View>

        {/* Character Initials Badge */}
        <Animated.View
          style={[
            styles.avatarSection,
            { transform: [{ scale: avatarScale }] },
          ]}
        >
          <View style={styles.avatarGlowCircle}>
            <Text style={styles.avatarEmojiText}>
              {(characterName || 'AF').slice(0, 2).toUpperCase()}
            </Text>
          </View>
        </Animated.View>

        {/* ======================================================== */}
        {/* STATS CARD */}
        {/* ======================================================== */}
        <Animated.View
          style={[
            styles.statsCardWrapper,
            {
              opacity: statsOpacity,
              transform: [{ translateY: statsSlide }],
            },
          ]}
        >
          <View style={styles.statsCardInner}>
            <Text style={styles.statsCardHeader}>SUMMARY</Text>

            {/* Top Stat Row: Workout Cycles & Daily Streak */}
            <View style={styles.statGridRow}>
              <View style={styles.statBox}>
                <Text style={styles.statBoxNumber}>{reps}</Text>
                <Text style={styles.statBoxLabel}>WORKOUT CYCLES</Text>
              </View>

              <View style={[styles.statBox, styles.statBoxHighlight]}>
                <Text style={[styles.statBoxNumber, { color: '#FF5E1E' }]}>
                  {streakDays}d
                </Text>
                <Text style={styles.statBoxLabel}>DAILY STREAK</Text>
              </View>
            </View>

            {/* Bottom Stat Row: Time, Training Streak, Workouts Today */}
            <View style={styles.statTripleRow}>
              <View style={styles.statMiniBox}>
                <Text style={styles.statMiniValue}>{workoutTime}</Text>
                <Text style={styles.statMiniLabel}>TIME</Text>
              </View>

              <View style={styles.statMiniDivider} />

              <View style={styles.statMiniBox}>
                <Text style={[styles.statMiniValue, { color: '#4AFF8B' }]}>
                  {trainingStreak}d
                </Text>
                <Text style={styles.statMiniLabel}>WORKOUT STREAK</Text>
              </View>

              <View style={styles.statMiniDivider} />

              <View style={styles.statMiniBox}>
                <Text style={styles.statMiniValue}>{workoutsToday}</Text>
                <Text style={styles.statMiniLabel}>TODAY</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* ======================================================== */}
        {/* BOSS CHALLENGE OUTCOME */}
        {/* ======================================================== */}
        {bossResult && (
          <View
            style={[
              styles.bossOutcomeCard,
              !bossResult.defeated && styles.bossOutcomeCardSurvives,
            ]}
          >
            <Text style={styles.bossOutcomeEmoji}>{bossResult.bossEmoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.bossOutcomeTitle}>
                {bossResult.defeated ? 'Boss defeated!' : 'Boss survives. Try again anytime.'}
              </Text>
              <Text style={styles.bossOutcomeSub}>
                {bossResult.defeated
                  ? bossResult.bonusXp > 0
                    ? `${bossResult.bossName} · +${bossResult.bonusXp} Bonus XP${
                        bossResult.titleUnlocked ? ` · Title: ${bossResult.titleUnlocked}` : ''
                      }`
                    : `${bossResult.bossName} · Weekly reward already claimed`
                  : `${bossResult.bossName} · Every completed step still earned XP`}
              </Text>
            </View>
          </View>
        )}

        {/* ======================================================== */}
        {/* LEVEL UP CELEBRATION (WHEN REACHED) */}
        {/* ======================================================== */}
        {leveledUp && !xpPersistenceFailed && (
          <View style={styles.levelUpCard}>
            <View style={styles.levelUpHeader}>
              <Text style={styles.levelUpTrophyIcon}>🏆</Text>
              <View>
                <Text style={styles.levelUpHeading}>LEVEL UP!</Text>
                <Text style={styles.levelUpSubheading}>Reached Level {displayLevel}</Text>
              </View>
            </View>
            <Text style={styles.levelUpRewardText}>
              Keep training consistently to climb even higher.
            </Text>
          </View>
        )}

        {/* ======================================================== */}
        {/* XP & LEVEL PROGRESSION CARD */}
        {/* ======================================================== */}
        <View style={styles.xpCard}>
          <View style={styles.xpCardHeader}>
            <Text style={styles.xpCardTitle}>
              LEVEL {displayLevel} · {characterName.toUpperCase()}
            </Text>
            <Text style={styles.xpNumbers}>
              <Text style={styles.xpCurrentHighlight}>
                {xpPersistenceFailed
                  ? 'XP NOT SAVED'
                  : xpEarned > 0
                  ? `+${xpEarned} XP`
                  : '+0 XP'}
              </Text>
            </Text>
          </View>

          <ProgressBar
            progress={levelProgress.progressRatio}
            color="#FF5E1E"
            height={8}
            trackColor="#0A0A0C"
            animated={true}
          />

          <View style={styles.xpFooter}>
            <Text style={styles.xpGainText}>
              {xpPersistenceFailed
                ? 'Could not persist XP for this session'
                : `${levelProgress.xpIntoLevel} / ${levelProgress.xpNeededForNextLevel} XP to Level ${displayLevel + 1}`}
            </Text>
            <Text style={styles.xpPercentText}>
              {Math.round(levelProgress.progressRatio * 100)}%
            </Text>
          </View>

          <View style={styles.xpFooter}>
            <Text style={styles.xpGainText}>
              {exercisesCompleted && completedSets
                ? `${exercisesCompleted} exercises · ${completedSets} sets · ${totalWorkouts} sessions`
                : `${totalWorkouts} sessions · Best ${longestStreak}d`}
            </Text>
            <Text style={styles.xpPercentText}>{levelProgress.totalXp} XP</Text>
          </View>

          {xpCapped && !xpPersistenceFailed && (
            <Text style={styles.xpCappedNote}>
              Daily XP limit reached. Your muscles grow while you rest.
            </Text>
          )}
        </View>

        {newUnlocks.length > 0 && (
          <View style={styles.unlocksCard}>
            <Text style={styles.unlocksTitle}>NEW UNLOCKS</Text>
            {newUnlocks.map((u) => (
              <View key={`${u.category}-${u.id}`} style={styles.unlockRow}>
                <Text style={styles.unlockCategory}>{u.category.toUpperCase()}</Text>
                <Text style={styles.unlockName}>{u.name}</Text>
              </View>
            ))}
          </View>
        )}

        {/* ======================================================== */}
        {/* BACK TO TRAINING BUTTON */}
        {/* ======================================================== */}
        <Animated.View
          style={[
            styles.buttonWrapper,
            {
              opacity: buttonOpacity,
              transform: [{ translateY: buttonSlide }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.88}
            onPress={onBackToTraining}
          >
            <Text style={styles.backButtonText}>BACK TO TRAINING</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },

  // Burst Header
  burstContainer: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  burstRingOuter: {
    position: 'absolute',
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 2,
    borderColor: 'rgba(74, 255, 139, 0.4)',
    borderStyle: 'dashed',
  },
  burstBadge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#4AFF8B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4AFF8B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
  },
  checkmarkIcon: {
    color: '#0A0A0C',
    fontSize: 42,
    fontWeight: '900',
  },
  burstStar: {
    position: 'absolute',
    color: '#FF5E1E',
    fontSize: 16,
  },
  burstStarTopLeft: {
    top: 4,
    left: 8,
  },
  burstStarTopRight: {
    top: 8,
    right: 4,
    color: '#4AFF8B',
  },
  burstStarBottomRight: {
    bottom: 8,
    right: 12,
  },

  // Title Section
  titleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  kickerText: {
    color: '#FF5E1E',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 6,
  },
  mainTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0.8,
    textAlign: 'center',
  },

  // Avatar Aura Section
  avatarSection: {
    marginBottom: 20,
  },
  avatarGlowCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1E1C2B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF5E1E',
    shadowColor: '#FF5E1E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  avatarEmojiText: {
    color: '#FF5E1E',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },

  // Stats Card
  statsCardWrapper: {
    width: '100%',
    marginBottom: 16,
  },
  statsCardInner: {
    backgroundColor: '#1E1C2B',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  statsCardHeader: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  statGridRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#0A0A0C',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  statBoxHighlight: {
    borderColor: 'rgba(74, 255, 139, 0.3)',
  },
  statBoxIcon: {
    fontSize: 18,
    marginBottom: 4,
  },
  statBoxNumber: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    marginBottom: 2,
  },
  statBoxLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  statTripleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#0A0A0C',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  statMiniBox: {
    alignItems: 'center',
    flex: 1,
  },
  statMiniIcon: {
    fontSize: 14,
    marginBottom: 2,
  },
  statMiniValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  statMiniLabel: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginTop: 2,
  },
  statMiniDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },

  // XP Progress Card
  xpCard: {
    width: '100%',
    backgroundColor: '#1E1C2B',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  xpCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  xpCardTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  xpNumbers: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  xpCurrentHighlight: {
    color: '#FF5E1E',
    fontWeight: '800',
  },
  xpNextLevel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '600',
  },
  xpFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  xpGainText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 11,
    fontWeight: '500',
  },
  xpPercentText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  xpCappedNote: {
    color: '#FF9F0A',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 8,
  },
  unlocksCard: {
    width: '100%',
    backgroundColor: '#1E1C2B',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 30, 0.35)',
  },
  unlocksTitle: {
    color: '#FF5E1E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  unlockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  unlockCategory: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  unlockName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  bossOutcomeCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    gap: 12,
  },
  bossOutcomeCardSurvives: {
    backgroundColor: '#1E1C2B',
    borderColor: 'rgba(255,255,255,0.12)',
  },
  bossOutcomeEmoji: {
    fontSize: 28,
  },
  bossOutcomeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 2,
  },
  bossOutcomeSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
  },

  // Level Up Celebration
  levelUpCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 107, 74, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#FF5E1E',
  },
  levelUpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  levelUpTrophyIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  levelUpHeading: {
    color: '#FF5E1E',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  levelUpSubheading: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  levelUpRewardText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 40,
  },

  // Back To Training Button
  buttonWrapper: {
    width: '100%',
    marginTop: 4,
  },
  backButton: {
    backgroundColor: '#FF5E1E',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF5E1E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
});

export default CompletionScreen;
