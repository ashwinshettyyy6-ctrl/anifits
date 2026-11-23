import React from 'react';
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
  MOCK_LEADERBOARD,
  DEFAULT_USER_PROFILE,
  LeaderboardUser,
} from '../../constants';
import { useAuth } from '../../contexts/AuthContext';

interface ProfileScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

export const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  const { profile, signOut } = useAuth();

  const displayName = profile?.display_name || DEFAULT_USER_PROFILE.name;
  const currentStreak = profile?.current_streak ?? DEFAULT_USER_PROFILE.currentStreak;
  const totalWorkouts = profile?.total_workouts ?? DEFAULT_USER_PROFILE.totalWorkouts;
  const totalXp = profile?.total_xp ?? DEFAULT_USER_PROFILE.totalXp;
  const unlockedCount = profile?.characters_unlocked?.length || DEFAULT_USER_PROFILE.charactersUnlocked;
  const memberSince = DEFAULT_USER_PROFILE.memberSince;

  // Split leaderboard into podium (Top 3) and current user
  const topThree = MOCK_LEADERBOARD.slice(0, 3);
  const currentUserEntry =
    MOCK_LEADERBOARD.find((u) => u.isCurrentUser) || MOCK_LEADERBOARD[6];

  const handleOpenSettings = () => {
    Alert.alert(
      'Hunter Settings',
      'Guild Preferences:\n• Sound Effects: ON\n• Workout Haptics: ON\n• Rest Voice: Japanese Anime Coach\n• Daily Awakening: 06:30 AM',
      [{ text: 'Manage Notifications' }, { text: 'Close', style: 'cancel' }]
    );
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out of Guild', 'Are you sure you want to end your current session?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch (err: any) {
            Alert.alert('Sign Out Error', err?.message || 'Failed to sign out.');
          }
        },
      },
    ]);
  };

  const getRankBadgeStyle = (rank: number) => {
    if (rank === 1) return { borderColor: '#FFD700', bg: 'rgba(255, 215, 0, 0.15)', icon: '🥇' };
    if (rank === 2) return { borderColor: '#C0C0C0', bg: 'rgba(192, 192, 192, 0.15)', icon: '🥈' };
    if (rank === 3) return { borderColor: '#CD7F32', bg: 'rgba(205, 127, 50, 0.15)', icon: '🥉' };
    return { borderColor: '#FF6B4A', bg: 'rgba(255, 107, 74, 0.15)', icon: `#${rank}` };
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <Text style={styles.screenHeading}>HUNTER PROFILE</Text>
          <TouchableOpacity style={styles.settingsIconButton} onPress={handleOpenSettings} activeOpacity={0.8}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileCardGlow} />
          <View style={styles.profileHeaderRow}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarEmoji}>{DEFAULT_USER_PROFILE.avatarEmoji}</Text>
              </View>
              <View style={styles.avatarRankBadge}><Text style={styles.avatarRankText}>S</Text></View>
            </View>

            <View style={styles.identityCol}>
              <View style={styles.nameRow}>
                <Text style={styles.displayName} numberOfLines={1}>{displayName}</Text>
                <View style={styles.verifiedBadge}><Text style={styles.verifiedIcon}>✓</Text></View>
              </View>
              <Text style={styles.userTitle}>{DEFAULT_USER_PROFILE.title}</Text>
              <Text style={styles.memberSinceText}>{memberSince}</Text>
            </View>
          </View>

          {/* Level & XP Strip */}
          <View style={styles.levelStrip}>
            <View style={styles.levelStripItem}>
              <Text style={styles.stripLabel}>CLASS</Text>
              <Text style={styles.stripValHighlight}>S-Rank</Text>
            </View>
            <View style={styles.stripDivider} />
            <View style={styles.levelStripItem}>
              <Text style={styles.stripLabel}>CURRENT LEVEL</Text>
              <Text style={styles.stripVal}>Level {profile?.current_level ?? 7}</Text>
            </View>
            <View style={styles.stripDivider} />
            <View style={styles.levelStripItem}>
              <Text style={styles.stripLabel}>STATUS</Text>
              <Text style={styles.stripStatus}>ACTIVE</Text>
            </View>
          </View>
        </View>

        {/* 2x2 Stats Grid (streak, workouts, XP, characters unlocked) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>COMBAT STATISTICS</Text>
          <Text style={styles.statsSubtitle}>ALL TIME</Text>
        </View>

        <View style={styles.statsGrid}>
          {/* Stat 1: Streak */}
          <View style={styles.statTile}>
            <View style={styles.statTileHeader}>
              <Text style={styles.statTileIcon}>🔥</Text>
              <Text style={styles.statTileSubLabel}>BEST: 21D</Text>
            </View>
            <Text style={[styles.statTileValue, { color: colors.accent }]}>
              {currentStreak} <Text style={styles.statTileUnit}>Days</Text>
            </Text>
            <Text style={styles.statTileLabel}>Daily Streak</Text>
          </View>

          {/* Stat 2: Workouts */}
          <View style={styles.statTile}>
            <View style={styles.statTileHeader}>
              <Text style={styles.statTileIcon}>🏋️</Text>
              <Text style={styles.statTileSubLabel}>32.5 HRS</Text>
            </View>
            <Text style={[styles.statTileValue, { color: colors.warning }]}>
              {totalWorkouts} <Text style={styles.statTileUnit}>Done</Text>
            </Text>
            <Text style={styles.statTileLabel}>Total Workouts</Text>
          </View>

          {/* Stat 3: Total XP */}
          <View style={styles.statTile}>
            <View style={styles.statTileHeader}>
              <Text style={styles.statTileIcon}>⚡</Text>
              <Text style={styles.statTileSubLabel}>TOP 5%</Text>
            </View>
            <Text style={[styles.statTileValue, { color: colors.success }]}>
              {totalXp.toLocaleString()} <Text style={styles.statTileUnit}>XP</Text>
            </Text>
            <Text style={styles.statTileLabel}>Total Hunter EXP</Text>
          </View>

          {/* Stat 4: Characters Unlocked */}
          <View style={styles.statTile}>
            <View style={styles.statTileHeader}>
              <Text style={styles.statTileIcon}>👤</Text>
              <Text style={styles.statTileSubLabel}>50% ROSTER</Text>
            </View>
            <Text style={[styles.statTileValue, { color: '#B98CFF' }]}>
              {unlockedCount} / {DEFAULT_USER_PROFILE.totalCharacters}
            </Text>
            <Text style={styles.statTileLabel}>Heroes Unlocked</Text>
          </View>
        </View>

        {/* Weekly Leaderboard (top 3 gold/silver/bronze + current user) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>WEEKLY GUILD LEADERBOARD</Text>
          <View style={styles.resetBadge}><Text style={styles.resetText}>RESETS IN 2D</Text></View>
        </View>

        <View style={styles.leaderboardCard}>
          {topThree.map((user: LeaderboardUser) => {
            const rankStyle = getRankBadgeStyle(user.rank);
            return (
              <View key={user.id} style={styles.leaderboardRow}>
                <View style={[styles.rankMedalCircle, { borderColor: rankStyle.borderColor, backgroundColor: rankStyle.bg }]}>
                  <Text style={styles.rankMedalIcon}>{rankStyle.icon}</Text>
                </View>
                <View style={styles.leaderAvatar}><Text style={styles.leaderAvatarEmoji}>{user.avatarEmoji}</Text></View>
                <View style={styles.leaderInfo}>
                  <Text style={styles.leaderName} numberOfLines={1}>{user.name}</Text>
                  <Text style={styles.leaderMeta}>LVL {user.level} • {user.archetype}</Text>
                </View>
                <View style={styles.leaderScoreCol}>
                  <Text style={styles.leaderXpText}>{user.xp.toLocaleString()} XP</Text>
                  <Text style={styles.leaderStreak}>🔥 {user.streak}d streak</Text>
                </View>
              </View>
            );
          })}

          <View style={styles.leaderboardGapRow}>
            <View style={styles.gapDot} /><View style={styles.gapDot} /><View style={styles.gapDot} />
          </View>

          {/* Current User Highlight Row */}
          <View style={styles.currentUserRow}>
            <View style={[styles.rankMedalCircle, { borderColor: colors.accent, backgroundColor: 'rgba(255, 107, 74, 0.2)' }]}>
              <Text style={styles.currentUserRankText}>#{currentUserEntry.rank}</Text>
            </View>
            <View style={[styles.leaderAvatar, { borderColor: colors.accent }]}>
              <Text style={styles.leaderAvatarEmoji}>{currentUserEntry.avatarEmoji}</Text>
            </View>
            <View style={styles.leaderInfo}>
              <View style={styles.currentUserTagRow}>
                <Text style={styles.currentUserName}>{displayName}</Text>
                <View style={styles.youBadge}><Text style={styles.youBadgeText}>YOU</Text></View>
              </View>
              <Text style={styles.leaderMeta}>LVL {currentUserEntry.level} • S-Rank Hunter</Text>
            </View>
            <View style={styles.leaderScoreCol}>
              <Text style={[styles.leaderXpText, { color: colors.accent }]}>{currentUserEntry.xp.toLocaleString()} XP</Text>
              <Text style={styles.leaderStreak}>🔥 {currentUserEntry.streak}d streak</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons: Settings & Sign Out */}
        <View style={styles.actionButtonGroup}>
          <TouchableOpacity style={styles.settingsButton} onPress={handleOpenSettings} activeOpacity={0.85}>
            <Text style={styles.settingsButtonIcon}>⚙️</Text>
            <Text style={styles.settingsButtonText}>GUILD SETTINGS & AUDIO</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut} activeOpacity={0.85}>
            <Text style={styles.signOutButtonIcon}>🚪</Text>
            <Text style={styles.signOutButtonText}>SIGN OUT</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E0D16' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 40 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  screenHeading: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 1.2 },
  settingsIconButton: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#1E1C2B',
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  settingsIcon: { fontSize: 16 },
  profileCard: {
    backgroundColor: '#1E1C2B', borderRadius: 20, padding: 18,
    marginBottom: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.08)',
    position: 'relative', overflow: 'hidden',
  },
  profileCardGlow: {
    position: 'absolute', top: 0, right: 0, width: 120, height: 120,
    borderRadius: 60, backgroundColor: 'rgba(255, 107, 74, 0.08)',
  },
  profileHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatarWrapper: { position: 'relative', marginRight: 14 },
  avatarCircle: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#0E0D16',
    borderWidth: 2, borderColor: '#FF6B4A', alignItems: 'center', justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 30 },
  avatarRankBadge: {
    position: 'absolute', bottom: -2, right: -2, width: 20, height: 20,
    borderRadius: 10, backgroundColor: '#FF6B4A', alignItems: 'center', justifyContent: 'center',
  },
  avatarRankText: { color: '#0E0D16', fontSize: 11, fontWeight: '900' },
  identityCol: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  displayName: { color: '#FFFFFF', fontSize: 19, fontWeight: '900', letterSpacing: 0.3 },
  verifiedBadge: {
    width: 16, height: 16, borderRadius: 8, backgroundColor: '#4AFF8B',
    alignItems: 'center', justifyContent: 'center',
  },
  verifiedIcon: { color: '#0E0D16', fontSize: 10, fontWeight: '900' },
  userTitle: { color: '#FF6B4A', fontSize: 12, fontWeight: '700', marginBottom: 2 },
  memberSinceText: { color: '#9B99A9', fontSize: 11 },
  levelStrip: {
    flexDirection: 'row', backgroundColor: '#0E0D16', borderRadius: 12,
    paddingVertical: 10, paddingHorizontal: 12, justifyContent: 'space-between', alignItems: 'center',
  },
  levelStripItem: { alignItems: 'center', flex: 1 },
  stripLabel: { color: '#9B99A9', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  stripValHighlight: { color: '#FF6B4A', fontSize: 13, fontWeight: '900', marginTop: 2 },
  stripVal: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', marginTop: 2 },
  stripStatus: { color: '#4AFF8B', fontSize: 11, fontWeight: '800', marginTop: 2 },
  stripDivider: { width: 1, height: 20, backgroundColor: 'rgba(255, 255, 255, 0.1)' },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionHeading: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  statsSubtitle: { color: '#9B99A9', fontSize: 10, fontWeight: '700' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  statTile: {
    width: '48%', backgroundColor: '#1E1C2B', borderRadius: 16,
    padding: 14, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  statTileHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  statTileIcon: { fontSize: 18 },
  statTileSubLabel: { color: '#9B99A9', fontSize: 9, fontWeight: '700' },
  statTileValue: { fontSize: 18, fontWeight: '900', marginBottom: 2 },
  statTileUnit: { fontSize: 11, fontWeight: '600', color: '#9B99A9' },
  statTileLabel: { color: '#9B99A9', fontSize: 11, fontWeight: '600' },
  resetBadge: {
    backgroundColor: '#1E1C2B', paddingHorizontal: 8, paddingVertical: 2,
    borderRadius: 6, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  resetText: { color: '#FFC24A', fontSize: 9, fontWeight: '800' },
  leaderboardCard: {
    backgroundColor: '#1E1C2B', borderRadius: 18, padding: 14,
    marginBottom: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  leaderboardRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  rankMedalCircle: {
    width: 28, height: 28, borderRadius: 14, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  rankMedalIcon: { fontSize: 13 },
  leaderAvatar: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#0E0D16',
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  leaderAvatarEmoji: { fontSize: 17 },
  leaderInfo: { flex: 1 },
  leaderName: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  leaderMeta: { color: '#9B99A9', fontSize: 10, marginTop: 1 },
  leaderScoreCol: { alignItems: 'flex-end' },
  leaderXpText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  leaderStreak: { color: '#FF6B4A', fontSize: 10, fontWeight: '600', marginTop: 1 },
  leaderboardGapRow: { flexDirection: 'row', justifyContent: 'center', gap: 4, paddingVertical: 6 },
  gapDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.2)' },
  currentUserRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#2A2840',
    borderRadius: 14, padding: 10, borderWidth: 1, borderColor: '#FF6B4A', marginTop: 4,
  },
  currentUserRankText: { color: '#FF6B4A', fontSize: 11, fontWeight: '900' },
  currentUserTagRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  currentUserName: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  youBadge: { backgroundColor: '#FF6B4A', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  youBadgeText: { color: '#0E0D16', fontSize: 9, fontWeight: '900' },
  actionButtonGroup: { gap: 10 },
  settingsButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#1E1C2B', borderRadius: 14, paddingVertical: 15,
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  settingsButtonIcon: { fontSize: 14, marginRight: 8 },
  settingsButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', letterSpacing: 0.8 },
  signOutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#2A141A', borderRadius: 14, paddingVertical: 15,
    borderWidth: 1, borderColor: '#FF4A6B',
  },
  signOutButtonIcon: { fontSize: 14, marginRight: 8 },
  signOutButtonText: { color: '#FF4A6B', fontSize: 12, fontWeight: '800', letterSpacing: 0.8 },
});
