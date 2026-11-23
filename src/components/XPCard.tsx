import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import ProgressBar from './ProgressBar';

export interface XPCardProps {
  /** Character display name */
  name: string;
  /** Character class or archetype tag (e.g. 'Saiyan Striker', 'Shadow Ninja') */
  archetype: string;
  /** Current character level */
  level: number;
  /** Current earned XP in the active level tier */
  currentXp: number;
  /** XP required to hit next level */
  nextLevelXp: number;
  /** Consecutive workout streak in days */
  streakDays: number;
  /** Character avatar emoji (defaults to '🔥') */
  characterEmoji?: string;
  /** Custom accent color (defaults to #FF6B4A) */
  accentColor?: string;
  /** Custom container style */
  style?: StyleProp<ViewStyle>;
}

export const XPCard: React.FC<XPCardProps> = ({
  name,
  archetype,
  level,
  currentXp,
  nextLevelXp,
  streakDays,
  characterEmoji = '🔥',
  accentColor = '#FF6B4A',
  style,
}) => {
  const safeNextXp = Math.max(nextLevelXp, 1);
  const xpRatio = Math.min(Math.max(currentXp / safeNextXp, 0), 1);
  const remainingXp = Math.max(nextLevelXp - currentXp, 0);

  return (
    <View style={[styles.cardWrapper, style]}>
      {/* Gradient-like accent border frame */}
      <View
        style={[
          styles.accentFrame,
          {
            borderColor: accentColor,
            shadowColor: accentColor,
          },
        ]}
      >
        <View style={styles.innerCard}>
          {/* Header Row: Avatar, Identity & Level Badge */}
          <View style={styles.topRow}>
            {/* Avatar Circle with glowing aura */}
            <View
              style={[
                styles.avatarContainer,
                {
                  borderColor: `${accentColor}88`,
                  backgroundColor: '#0E0D16',
                },
              ]}
            >
              <Text style={styles.avatarEmoji}>{characterEmoji}</Text>
            </View>

            {/* Name and Archetype Tag */}
            <View style={styles.identityContainer}>
              <Text style={styles.characterName} numberOfLines={1}>
                {name}
              </Text>

              <View
                style={[
                  styles.archetypeTag,
                  { backgroundColor: `${accentColor}18` },
                ]}
              >
                <Text
                  style={[styles.archetypeText, { color: accentColor }]}
                  numberOfLines={1}
                >
                  {archetype.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Level Badge */}
            <View
              style={[
                styles.levelBadge,
                {
                  backgroundColor: accentColor,
                },
              ]}
            >
              <Text style={styles.levelBadgeLabel}>LVL</Text>
              <Text style={styles.levelBadgeNumber}>{level}</Text>
            </View>
          </View>

          {/* Streak Flame Strip */}
          <View style={styles.streakStrip}>
            <View style={styles.streakLeft}>
              <Text style={styles.streakFlameIcon}>🔥</Text>
              <Text style={styles.streakCountText}>
                {streakDays}{' '}
                <Text style={styles.streakDayUnit}>DAY STREAK</Text>
              </Text>
            </View>

            <View style={styles.streakStatusPill}>
              <Text style={styles.streakStatusText}>BURNING ON</Text>
            </View>
          </View>

          {/* XP Progress Section */}
          <View style={styles.xpSection}>
            <View style={styles.xpHeaderRow}>
              <Text style={styles.xpSectionTitle}>EXP PROGRESS</Text>
              <Text style={styles.xpNumbers}>
                <Text style={[styles.currentXpText, { color: accentColor }]}>
                  {currentXp.toLocaleString()}
                </Text>
                <Text style={styles.dividerXpText}> / </Text>
                <Text style={styles.nextXpText}>
                  {nextLevelXp.toLocaleString()} XP
                </Text>
              </Text>
            </View>

            {/* Animated XP Progress Bar */}
            <ProgressBar
              progress={xpRatio}
              color={accentColor}
              height={8}
              trackColor="#0E0D16"
              animated={true}
            />

            <View style={styles.xpFooterRow}>
              <Text style={styles.remainingXpText}>
                {remainingXp.toLocaleString()} XP to Level {level + 1}
              </Text>
              <Text style={styles.percentText}>
                {Math.round(xpRatio * 100)}%
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginVertical: 10,
    width: '100%',
  },
  accentFrame: {
    borderRadius: 16,
    borderWidth: 1.5,
    backgroundColor: '#1E1C2B',
    padding: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  innerCard: {
    backgroundColor: '#1E1C2B',
    borderRadius: 15,
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarEmoji: {
    fontSize: 26,
  },
  identityContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  characterName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  archetypeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  archetypeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 50,
  },
  levelBadgeLabel: {
    color: '#0E0D16',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  levelBadgeNumber: {
    color: '#0E0D16',
    fontSize: 16,
    fontWeight: '900',
  },
  streakStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0E0D16',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakFlameIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  streakCountText: {
    color: '#FF6B4A',
    fontSize: 13,
    fontWeight: '800',
  },
  streakDayUnit: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  streakStatusPill: {
    backgroundColor: 'rgba(255, 107, 74, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  streakStatusText: {
    color: '#FF6B4A',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  xpSection: {
    marginTop: 2,
  },
  xpHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  xpSectionTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  xpNumbers: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  currentXpText: {
    fontWeight: '800',
  },
  dividerXpText: {
    color: 'rgba(255, 255, 255, 0.4)',
  },
  nextXpText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600',
  },
  xpFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  remainingXpText: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 11,
    fontWeight: '500',
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});

export default XPCard;
