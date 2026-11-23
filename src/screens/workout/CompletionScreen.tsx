import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Animated,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import ProgressBar from '../../components/ProgressBar';

export interface CompletionScreenProps {
  /** Total reps performed during workout (defaults to 45) */
  reps?: number;
  /** Experience points gained (defaults to 350) */
  xpEarned?: number;
  /** Initial XP before workout reward was applied (defaults to 1400) */
  initialXp?: number;
  /** Maximum XP required for next level (defaults to 2000) */
  nextLevelXp?: number;
  /** Total workout time formatted or in seconds (defaults to '12:45') */
  workoutTime?: string;
  /** Current streak count in days (defaults to 7) */
  streakDays?: number;
  /** Number of workouts completed today (defaults to 2) */
  workoutsToday?: number;
  /** Character emoji icon (defaults to '⚡') */
  characterEmoji?: string;
  /** Character level (defaults to 14) */
  currentLevel?: number;
  /** Whether this workout triggered a level-up (defaults to true) */
  didLevelUp?: boolean;
  /** Callback fired when 'Back to Training' is tapped */
  onBackToTraining?: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  reps = 45,
  xpEarned = 350,
  initialXp = 1400,
  nextLevelXp = 2000,
  workoutTime = '12:45',
  streakDays = 7,
  workoutsToday = 2,
  characterEmoji = '⚡',
  currentLevel = 14,
  didLevelUp = true,
  onBackToTraining,
}) => {
  // Staggered Entrance Animations
  const burstScale = useRef(new Animated.Value(0)).current;
  const burstOpacity = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(30)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const avatarScale = useRef(new Animated.Value(0.5)).current;
  const statsSlide = useRef(new Animated.Value(40)).current;
  const statsOpacity = useRef(new Animated.Value(0)).current;
  const xpBarAnim = useRef(new Animated.Value(initialXp / nextLevelXp)).current;
  const levelUpScale = useRef(new Animated.Value(0)).current;
  const buttonSlide = useRef(new Animated.Value(40)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  // Final XP value after applying reward
  const finalXp = initialXp + xpEarned;
  const finalXpRatio = Math.min(finalXp / nextLevelXp, 1);

  useEffect(() => {
    // Trigger victory haptics
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {
        // Fallback gracefully
      }
    }

    // Orchestrated entrance animation cascade
    Animated.sequence([
      // 1. Checkmark burst & shockwave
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

      // 2. Title & Avatar entrance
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

      // 3. Stats card slide up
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

      // 4. Animate XP bar fill smoothly
      Animated.timing(xpBarAnim, {
        toValue: finalXpRatio,
        duration: 900,
        useNativeDriver: false,
      }),

      // 5. Level Up Celebration Burst (if leveled up)
      didLevelUp
        ? Animated.spring(levelUpScale, {
            toValue: 1,
            friction: 5,
            tension: 70,
            useNativeDriver: true,
          })
        : Animated.delay(100),

      // 6. Action Button emergence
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
    xpBarAnim,
    levelUpScale,
    buttonSlide,
    buttonOpacity,
    finalXpRatio,
    didLevelUp,
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0E0D16" />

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

          {/* Radiating Sparkles */}
          <Text style={[styles.burstStar, styles.burstStarTopLeft]}>✦</Text>
          <Text style={[styles.burstStar, styles.burstStarTopRight]}>★</Text>
          <Text style={[styles.burstStar, styles.burstStarBottomRight]}>✦</Text>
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
          <Text style={styles.kickerText}>MISSION ACCOMPLISHED</Text>
          <Text style={styles.mainTitle}>WORKOUT COMPLETE!</Text>
        </Animated.View>

        {/* Character Avatar Aura */}
        <Animated.View
          style={[
            styles.avatarSection,
            { transform: [{ scale: avatarScale }] },
          ]}
        >
          <View style={styles.avatarGlowCircle}>
            <Text style={styles.avatarEmojiText}>{characterEmoji}</Text>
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
            <Text style={styles.statsCardHeader}>TRAINING RECAP</Text>

            {/* Top Stat Row: Reps & XP */}
            <View style={styles.statGridRow}>
              <View style={styles.statBox}>
                <Text style={styles.statBoxIcon}>⚡</Text>
                <Text style={styles.statBoxNumber}>{reps}</Text>
                <Text style={styles.statBoxLabel}>TOTAL REPS</Text>
              </View>

              <View style={[styles.statBox, styles.statBoxHighlight]}>
                <Text style={styles.statBoxIcon}>✨</Text>
                <Text style={[styles.statBoxNumber, { color: '#4AFF8B' }]}>
                  +{xpEarned}
                </Text>
                <Text style={styles.statBoxLabel}>XP EARNED</Text>
              </View>
            </View>

            {/* Bottom Stat Row: Time, Streak, Workouts Today */}
            <View style={styles.statTripleRow}>
              <View style={styles.statMiniBox}>
                <Text style={styles.statMiniIcon}>⏱️</Text>
                <Text style={styles.statMiniValue}>{workoutTime}</Text>
                <Text style={styles.statMiniLabel}>TIME</Text>
              </View>

              <View style={styles.statMiniDivider} />

              <View style={styles.statMiniBox}>
                <Text style={styles.statMiniIcon}>🔥</Text>
                <Text style={[styles.statMiniValue, { color: '#FF6B4A' }]}>
                  {streakDays}d
                </Text>
                <Text style={styles.statMiniLabel}>STREAK</Text>
              </View>

              <View style={styles.statMiniDivider} />

              <View style={styles.statMiniBox}>
                <Text style={styles.statMiniIcon}>🏆</Text>
                <Text style={styles.statMiniValue}>{workoutsToday}</Text>
                <Text style={styles.statMiniLabel}>TODAY</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* ======================================================== */}
        {/* ANIMATED XP BAR FILL */}
        {/* ======================================================== */}
        <View style={styles.xpCard}>
          <View style={styles.xpCardHeader}>
            <Text style={styles.xpCardTitle}>CHARACTER PROGRESSION</Text>
            <Text style={styles.xpNumbers}>
              <Text style={styles.xpCurrentHighlight}>{finalXp}</Text>
              <Text style={styles.xpNextLevel}> / {nextLevelXp} XP</Text>
            </Text>
          </View>

          {/* Animated Bar */}
          <ProgressBar
            progress={finalXpRatio}
            color="#FF6B4A"
            height={10}
            trackColor="#0E0D16"
            animated={true}
          />

          <View style={styles.xpFooter}>
            <Text style={styles.xpGainText}>+{xpEarned} XP added to your hero rank</Text>
            <Text style={styles.xpPercentText}>
              {Math.round(finalXpRatio * 100)}%
            </Text>
          </View>
        </View>

        {/* ======================================================== */}
        {/* LEVEL UP CELEBRATION */}
        {/* ======================================================== */}
        {didLevelUp && (
          <Animated.View
            style={[
              styles.levelUpCard,
              { transform: [{ scale: levelUpScale }] },
            ]}
          >
            <View style={styles.levelUpHeader}>
              <Text style={styles.levelUpTrophyIcon}>🎖️</Text>
              <View>
                <Text style={styles.levelUpHeading}>LEVEL UP ACHIEVED!</Text>
                <Text style={styles.levelUpSubheading}>
                  LVL {currentLevel} ➔ LVL {currentLevel + 1}
                </Text>
              </View>
            </View>
            <Text style={styles.levelUpRewardText}>
              ✨ New passive unlocked: +5% Stamina Recovery!
            </Text>
          </Animated.View>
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
    backgroundColor: '#0E0D16',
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
    color: '#0E0D16',
    fontSize: 42,
    fontWeight: '900',
  },
  burstStar: {
    position: 'absolute',
    color: '#FF6B4A',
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
    color: '#FF6B4A',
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
    borderColor: '#FF6B4A',
    shadowColor: '#FF6B4A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  avatarEmojiText: {
    fontSize: 36,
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
    backgroundColor: '#0E0D16',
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
    backgroundColor: '#0E0D16',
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
    color: '#FF6B4A',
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

  // Level Up Celebration
  levelUpCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 107, 74, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#FF6B4A',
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
    color: '#FF6B4A',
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
    backgroundColor: '#FF6B4A',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6B4A',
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
