import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import {
  colors,
  MOCK_CHARACTERS,
  MOCK_WORKOUTS,
  MOCK_QUICK_STATS,
  Workout,
} from '../../constants';
import { useAuth } from '../../contexts/AuthContext';

interface HomeScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { profile } = useAuth();
  const activeCharacter = useMemo(() => MOCK_CHARACTERS[0], []);

  // Compute time-of-day greeting & formatted date
  const { greetingText, formattedDate } = useMemo(() => {
    const now = new Date();
    const hour = now.getHours();
    let greeting = 'Good evening';
    if (hour >= 5 && hour < 12) greeting = 'Good morning';
    else if (hour >= 12 && hour < 17) greeting = 'Good afternoon';

    const opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
    return { greetingText: greeting, formattedDate: now.toLocaleDateString('en-US', opts) };
  }, []);

  const userName = profile?.display_name || 'Hunter_Kage';
  const xpRatio = activeCharacter.currentXp / activeCharacter.nextLevelXp;
  const remainingXp = activeCharacter.nextLevelXp - activeCharacter.currentXp;

  const handleWorkoutPress = (workout: Workout) => {
    if (navigation?.navigate) {
      navigation.navigate('Train', { workoutId: workout.id });
    } else {
      Alert.alert(
        workout.name,
        `Ready to commence ${workout.difficulty} regimen?\n• ${workout.exerciseCount} exercises\n• ${workout.repCount} reps total\n• Reward: +${workout.xpReward} XP`,
        [
          { text: 'Later', style: 'cancel' },
          { text: 'Start Now', style: 'default' },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header: Greeting & Date */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.dateLabel}>{formattedDate.toUpperCase()}</Text>
            <Text style={styles.greetingTitle}>
              {greetingText}, <Text style={styles.greetingName}>{userName}</Text>
            </Text>
          </View>
          <View style={styles.rankPill}>
            <Text style={styles.rankPillIcon}>⚡</Text>
            <Text style={styles.rankPillText}>S-RANK</Text>
          </View>
        </View>

        {/* Character XP Card */}
        <View style={styles.xpCardWrapper}>
          <View style={styles.xpCardBorder}>
            <View style={styles.xpCardInner}>
              <View style={styles.cardTopRow}>
                <View style={[styles.characterAvatar, { borderColor: activeCharacter.accentColor }]}>
                  <Text style={styles.characterEmoji}>{activeCharacter.emoji}</Text>
                </View>
                <View style={styles.characterMeta}>
                  <Text style={styles.characterName} numberOfLines={1}>{activeCharacter.name}</Text>
                  <View style={styles.archetypeBadge}>
                    <Text style={[styles.archetypeText, { color: activeCharacter.accentColor }]}>
                      {activeCharacter.archetype.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelBadgePrefix}>LVL</Text>
                  <Text style={styles.levelBadgeNumber}>{activeCharacter.level}</Text>
                </View>
              </View>

              {/* Streak Banner */}
              <View style={styles.streakRow}>
                <View style={styles.streakLeft}>
                  <Text style={styles.flameIcon}>🔥</Text>
                  <Text style={styles.streakValue}>
                    14 <Text style={styles.streakUnit}>DAY STREAK</Text>
                  </Text>
                </View>
                <View style={styles.streakStatus}>
                  <Text style={styles.streakStatusText}>BURNING ON</Text>
                </View>
              </View>

              {/* XP Progress Bar Section */}
              <View style={styles.xpProgressSection}>
                <View style={styles.xpLabelsRow}>
                  <Text style={styles.xpTrackLabel}>EXP LEVEL PROGRESS</Text>
                  <Text style={styles.xpValues}>
                    <Text style={styles.xpCurrent}>{activeCharacter.currentXp.toLocaleString()}</Text>
                    <Text style={styles.xpDivider}> / </Text>
                    <Text style={styles.xpTotal}>{activeCharacter.nextLevelXp.toLocaleString()} XP</Text>
                  </Text>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${Math.round(xpRatio * 100)}%` }]} />
                </View>
                <View style={styles.xpFooterRow}>
                  <Text style={styles.xpRemainingText}>
                    {remainingXp.toLocaleString()} XP to Level {activeCharacter.level + 1}
                  </Text>
                  <Text style={styles.xpPercentText}>{Math.round(xpRatio * 100)}%</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Stats Row */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>TODAY'S ACTIVITY</Text>
          <Text style={styles.sectionSubBadge}>REAL-TIME</Text>
        </View>

        <View style={styles.statsGrid}>
          {MOCK_QUICK_STATS.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <View style={styles.statCardTop}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                {stat.unit ? <Text style={styles.statUnit}>{stat.unit}</Text> : null}
              </View>
              <Text style={[styles.statValue, { color: stat.accentColor }]} numberOfLines={1}>
                {stat.value}
              </Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Daily Awakening Quest Banner */}
        <View style={styles.questBanner}>
          <View style={styles.questIconBox}>
            <Text style={styles.questEmoji}>⚔️</Text>
          </View>
          <View style={styles.questContent}>
            <Text style={styles.questTitle}>DAILY AWAKENING QUEST</Text>
            <Text style={styles.questDescription}>
              Complete 150 reps today to unlock +350 XP bonus surge.
            </Text>
          </View>
        </View>

        {/* Today's Training Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>TODAY'S TRAINING</Text>
          <View style={styles.counterBadge}>
            <Text style={styles.counterBadgeText}>{MOCK_WORKOUTS.length} PROTOCOLS</Text>
          </View>
        </View>

        {/* Workout Cards List */}
        <View style={styles.workoutList}>
          {MOCK_WORKOUTS.map((workout) => {
            const isCompleted = workout.progress >= 1;
            const progressPercent = Math.round(workout.progress * 100);

            return (
              <TouchableOpacity
                key={workout.id}
                style={[styles.workoutCard, { borderLeftColor: workout.characterAccent }]}
                activeOpacity={0.85}
                onPress={() => handleWorkoutPress(workout)}
              >
                <View style={styles.workoutTopRow}>
                  <View style={styles.tagGroup}>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryText}>{workout.category.toUpperCase()}</Text>
                    </View>
                    <View style={[styles.difficultyBadge, { backgroundColor: `${workout.characterAccent}20` }]}>
                      <Text style={[styles.difficultyText, { color: workout.characterAccent }]}>
                        {workout.difficulty}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.workoutEmojiCircle}>
                    <Text style={styles.workoutEmoji}>{workout.thumbnailEmoji}</Text>
                  </View>
                </View>

                <Text style={styles.workoutTitle} numberOfLines={1}>{workout.name}</Text>

                <View style={styles.specsRow}>
                  <View style={styles.specItem}>
                    <Text style={styles.specIcon}>🎯</Text>
                    <Text style={styles.specValue}>{workout.exerciseCount} <Text style={styles.specSub}>exercises</Text></Text>
                  </View>
                  <View style={styles.specDivider} />
                  <View style={styles.specItem}>
                    <Text style={styles.specIcon}>⏱️</Text>
                    <Text style={styles.specValue}>{workout.time}</Text>
                  </View>
                  <View style={styles.specDivider} />
                  <View style={styles.specItem}>
                    <Text style={styles.specIcon}>⚡</Text>
                    <Text style={styles.specValue}>{workout.repCount} <Text style={styles.specSub}>reps</Text></Text>
                  </View>
                </View>

                <View style={styles.cardProgressContainer}>
                  <View style={styles.cardProgressHeader}>
                    <Text style={styles.cardProgressLabel}>PROGRESS</Text>
                    <Text style={[styles.cardProgressPercent, { color: isCompleted ? colors.success : colors.text }]}>
                      {progressPercent}%
                    </Text>
                  </View>
                  <View style={styles.cardTrack}>
                    <View
                      style={[
                        styles.cardFill,
                        {
                          width: `${progressPercent}%`,
                          backgroundColor: isCompleted ? colors.success : workout.characterAccent,
                        },
                      ]}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E0D16' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  dateLabel: { color: '#9B99A9', fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginBottom: 4 },
  greetingTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', letterSpacing: 0.3 },
  greetingName: { color: '#FF6B4A' },
  rankPill: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1C2B',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255, 107, 74, 0.4)',
  },
  rankPillIcon: { fontSize: 12, marginRight: 4 },
  rankPillText: { color: '#FF6B4A', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  xpCardWrapper: { marginBottom: 24 },
  xpCardBorder: {
    borderRadius: 20, borderWidth: 1.5, borderColor: '#FF6B4A',
    backgroundColor: '#1E1C2B', shadowColor: '#FF6B4A',
    shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25,
    shadowRadius: 12, elevation: 6,
  },
  xpCardInner: { padding: 18, backgroundColor: '#1E1C2B', borderRadius: 18 },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  characterAvatar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: '#0E0D16',
    borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  characterEmoji: { fontSize: 26 },
  characterMeta: { flex: 1 },
  characterName: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', letterSpacing: 0.4, marginBottom: 4 },
  archetypeBadge: { alignSelf: 'flex-start', backgroundColor: '#2A2840', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  archetypeText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  levelBadge: {
    backgroundColor: '#FF6B4A', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center', minWidth: 54,
  },
  levelBadgePrefix: { color: '#0E0D16', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  levelBadgeNumber: { color: '#0E0D16', fontSize: 17, fontWeight: '900' },
  streakRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#0E0D16', paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 10, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  streakLeft: { flexDirection: 'row', alignItems: 'center' },
  flameIcon: { fontSize: 16, marginRight: 6 },
  streakValue: { color: '#FF6B4A', fontSize: 13, fontWeight: '800' },
  streakUnit: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  streakStatus: { backgroundColor: 'rgba(255, 107, 74, 0.15)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  streakStatusText: { color: '#FF6B4A', fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  xpProgressSection: { marginTop: 2 },
  xpLabelsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  xpTrackLabel: { color: '#9B99A9', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  xpValues: { fontSize: 12 },
  xpCurrent: { color: '#FF6B4A', fontWeight: '800' },
  xpDivider: { color: 'rgba(255, 255, 255, 0.3)' },
  xpTotal: { color: '#9B99A9', fontWeight: '600' },
  progressTrack: {
    height: 8, backgroundColor: '#0E0D16', borderRadius: 4, overflow: 'hidden',
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: '#FF6B4A' },
  xpFooterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  xpRemainingText: { color: 'rgba(255, 255, 255, 0.45)', fontSize: 11, fontWeight: '500' },
  xpPercentText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', letterSpacing: 1.2 },
  sectionSubBadge: { color: '#4AFF8B', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, gap: 8 },
  statCard: {
    flex: 1, backgroundColor: '#1E1C2B', borderRadius: 14, padding: 12,
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  statCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  statIcon: { fontSize: 16 },
  statUnit: { color: '#9B99A9', fontSize: 10, fontWeight: '600' },
  statValue: { fontSize: 17, fontWeight: '900', marginBottom: 2 },
  statLabel: { color: '#9B99A9', fontSize: 11, fontWeight: '600' },
  questBanner: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#2A2840',
    borderRadius: 14, padding: 14, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(255, 107, 74, 0.3)',
  },
  questIconBox: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#1E1C2B',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  questEmoji: { fontSize: 20 },
  questContent: { flex: 1 },
  questTitle: { color: '#FF6B4A', fontSize: 11, fontWeight: '800', letterSpacing: 1, marginBottom: 2 },
  questDescription: { color: '#FFFFFF', fontSize: 12, lineHeight: 16, fontWeight: '500' },
  counterBadge: {
    backgroundColor: '#1E1C2B', paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  counterBadgeText: { color: '#9B99A9', fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  workoutList: { gap: 12 },
  workoutCard: {
    backgroundColor: '#1E1C2B', borderRadius: 16, borderLeftWidth: 5,
    padding: 16, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  workoutTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tagGroup: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  categoryBadge: {
    backgroundColor: '#0E0D16', paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoryText: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  difficultyBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  difficultyText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  workoutEmojiCircle: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: '#0E0D16',
    alignItems: 'center', justifyContent: 'center',
  },
  workoutEmoji: { fontSize: 16 },
  workoutTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '800', letterSpacing: 0.3, marginBottom: 12 },
  specsRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#0E0D16',
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginBottom: 14,
  },
  specItem: { flexDirection: 'row', alignItems: 'center' },
  specIcon: { fontSize: 12, marginRight: 4 },
  specValue: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  specSub: { color: '#9B99A9', fontSize: 11, fontWeight: '500' },
  specDivider: { width: 1, height: 12, backgroundColor: 'rgba(255, 255, 255, 0.12)', marginHorizontal: 10 },
  cardProgressContainer: { marginTop: 2 },
  cardProgressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardProgressLabel: { color: '#9B99A9', fontSize: 10, fontWeight: '700', letterSpacing: 0.8 },
  cardProgressPercent: { fontSize: 11, fontWeight: '800' },
  cardTrack: { height: 6, backgroundColor: '#0E0D16', borderRadius: 3, overflow: 'hidden' },
  cardFill: { height: '100%', borderRadius: 3 },
});
