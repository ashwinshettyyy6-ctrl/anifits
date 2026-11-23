import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { colors, MOCK_CHARACTERS, MockCharacter } from '../../constants';

interface StoreScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

export const StoreScreen: React.FC<StoreScreenProps> = () => {
  // Hunter level state (toggleable to Lvl 3 to preview locked state, Lvl 7 to preview unlocked)
  const [hunterLevel, setHunterLevel] = useState<number>(7);
  const [userXp, setUserXp] = useState<number>(8450);
  const [characters, setCharacters] = useState<MockCharacter[]>(MOCK_CHARACTERS);

  const UNLOCK_LEVEL_THRESHOLD = 5;
  const isStoreUnlocked = hunterLevel >= UNLOCK_LEVEL_THRESHOLD;
  const levelProgressRatio = Math.min(Math.max(hunterLevel / UNLOCK_LEVEL_THRESHOLD, 0), 1);
  const levelsRemaining = Math.max(UNLOCK_LEVEL_THRESHOLD - hunterLevel, 0);

  const handlePurchaseCharacter = (char: MockCharacter) => {
    if (char.isUnlocked) {
      Alert.alert('Already Unlocked', `${char.name} is already active in your roster.`);
      return;
    }
    if (hunterLevel < char.unlockLevel) {
      Alert.alert('Level Requirement Unmet', `${char.name} requires Hunter Level ${char.unlockLevel} to summon.`);
      return;
    }
    if (userXp < char.priceXp) {
      Alert.alert('Insufficient XP', `You need ${char.priceXp.toLocaleString()} XP to recruit ${char.name}.`);
      return;
    }

    Alert.alert(
      'Summon Hero',
      `Recruit ${char.name} for ${char.priceXp.toLocaleString()} XP?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm Recruit',
          style: 'default',
          onPress: () => {
            setUserXp((prev) => prev - char.priceXp);
            setCharacters((prev) => prev.map((c) => (c.id === char.id ? { ...c, isUnlocked: true } : c)));
            Alert.alert('Awakening Complete! ⚡', `${char.name} has joined your Hunter Guild.`);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Row: Title & XP Balance */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerSubtitle}>ANIME HERO VAULT</Text>
            <Text style={styles.headerTitle}>Guild Store</Text>
          </View>
          <View style={styles.xpBalancePill}>
            <Text style={styles.xpBalanceIcon}>⚡</Text>
            <Text style={styles.xpBalanceValue}>{userXp.toLocaleString()}</Text>
            <Text style={styles.xpBalanceUnit}>XP</Text>
          </View>
        </View>

        {/* Demo Level Mode Switcher */}
        <View style={styles.levelToggleBar}>
          <View style={styles.levelStatusInfo}>
            <Text style={styles.levelStatusLabel}>HUNTER LEVEL:</Text>
            <Text style={styles.levelStatusValue}>LVL {hunterLevel}</Text>
          </View>
          <View style={styles.toggleButtonGroup}>
            <TouchableOpacity
              style={[styles.toggleBtn, hunterLevel < 5 && styles.toggleBtnActive]}
              onPress={() => setHunterLevel(3)}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleBtnText, hunterLevel < 5 && styles.toggleBtnTextActive]}>Lvl 3 (Locked)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, hunterLevel >= 5 && styles.toggleBtnActive]}
              onPress={() => setHunterLevel(7)}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleBtnText, hunterLevel >= 5 && styles.toggleBtnTextActive]}>Lvl 7 (Unlocked)</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Level Requirement Progress Bar */}
        <View style={styles.levelProgressBarCard}>
          <View style={styles.progressTextRow}>
            <Text style={styles.progressTargetLabel}>
              {isStoreUnlocked ? '🔓 STORE VAULT UNLOCKED' : `🔒 LEVEL ${UNLOCK_LEVEL_THRESHOLD} REQUIRED TO ACCESS`}
            </Text>
            <Text style={[styles.progressRatioText, { color: isStoreUnlocked ? colors.success : colors.warning }]}>
              {hunterLevel} / {UNLOCK_LEVEL_THRESHOLD}
            </Text>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                {
                  width: `${Math.round(levelProgressRatio * 100)}%`,
                  backgroundColor: isStoreUnlocked ? colors.success : colors.accent,
                },
              ]}
            />
          </View>
          <Text style={styles.progressHelper}>
            {isStoreUnlocked
              ? 'Full guild catalog open. Spend training XP to recruit heroes.'
              : `${levelsRemaining} more hunter level${levelsRemaining > 1 ? 's' : ''} needed to breach the vault seal.`}
          </Text>
        </View>

        {/* CONDITION 1: STORE LOCKED (hunterLevel < 5) */}
        {!isStoreUnlocked ? (
          <View style={styles.lockedContainer}>
            {/* Blurred Preview Grid of Locked Characters */}
            <View style={styles.blurredPreviewGrid}>
              {characters.slice(0, 4).map((char) => (
                <View key={char.id} style={styles.lockedPreviewCard}>
                  <View style={styles.blurredCardInner}>
                    <View style={styles.blurredAvatarBox}><Text style={styles.blurredEmoji}>❓</Text></View>
                    <Text style={styles.blurredName}>{char.archetype}</Text>
                    <View style={styles.blurredStatsRow}>
                      <View style={styles.blurredStatBar} />
                      <View style={styles.blurredStatBarShort} />
                    </View>
                    <View style={styles.blurredLockBadge}>
                      <Text style={styles.blurredLockIcon}>🔒</Text>
                      <Text style={styles.blurredLockText}>SEALED</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {/* Glowing Locked Store Overlay */}
            <View style={styles.lockedOverlay}>
              <View style={styles.lockShield}><Text style={styles.lockShieldIcon}>🔒</Text></View>
              <Text style={styles.lockedOverlayTitle}>STORE VAULT SEALED</Text>
              <Text style={styles.lockedOverlaySubtitle}>
                The Guild Store unlocks automatically when your Hunter Level reaches Level 5.
              </Text>
              <View style={styles.unlockRequirementsCard}>
                <View style={styles.requirementRow}>
                  <Text style={styles.reqCheck}>{hunterLevel >= 5 ? '✓' : '○'}</Text>
                  <Text style={styles.reqText}>Reach Hunter Level 5 (Current: Lvl {hunterLevel})</Text>
                </View>
                <View style={styles.requirementRow}>
                  <Text style={styles.reqCheck}>✓</Text>
                  <Text style={styles.reqText}>Complete Initial Onboarding Trial</Text>
                </View>
                <View style={styles.requirementRow}>
                  <Text style={styles.reqCheck}>✓</Text>
                  <Text style={styles.reqText}>Accumulate Training XP Balance</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.earnXpButton} onPress={() => setHunterLevel(5)} activeOpacity={0.85}>
                <Text style={styles.earnXpButtonText}>⚡ UNLOCK VAULT (LEVEL UP TO 5)</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* CONDITION 2: STORE UNLOCKED (hunterLevel >= 5) */
          <View style={styles.unlockedStoreSection}>
            <View style={styles.unlockedHeaderRow}>
              <Text style={styles.catalogHeading}>AVAILABLE HEROES</Text>
              <Text style={styles.catalogBadge}>
                {characters.filter((c) => c.isUnlocked).length} / {characters.length} UNLOCKED
              </Text>
            </View>

            {/* Character Grid Cards Purchasable with XP */}
            <View style={styles.characterGrid}>
              {characters.map((char) => {
                const canAfford = userXp >= char.priceXp;
                const meetsLevel = hunterLevel >= char.unlockLevel;

                return (
                  <View key={char.id} style={[styles.characterCard, char.isUnlocked && styles.characterCardOwned]}>
                    <View style={styles.cardHeroTop}>
                      <View style={[styles.avatarContainer, { borderColor: char.accentColor }]}>
                        <Text style={styles.heroEmoji}>{char.emoji}</Text>
                      </View>
                      <View style={styles.heroInfo}>
                        <Text style={styles.heroName} numberOfLines={1}>{char.name}</Text>
                        <View style={[styles.heroArchetypeTag, { backgroundColor: `${char.accentColor}18` }]}>
                          <Text style={[styles.heroArchetypeText, { color: char.accentColor }]} numberOfLines={1}>
                            {char.archetype.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <Text style={styles.heroQuote} numberOfLines={2}>"{char.quote}"</Text>

                    <View style={styles.statsPreviewGrid}>
                      <View style={styles.statMiniItem}>
                        <Text style={styles.statMiniLabel}>STR</Text>
                        <Text style={styles.statMiniVal}>{char.stats.str}</Text>
                      </View>
                      <View style={styles.statMiniItem}>
                        <Text style={styles.statMiniLabel}>AGI</Text>
                        <Text style={styles.statMiniVal}>{char.stats.agi}</Text>
                      </View>
                      <View style={styles.statMiniItem}>
                        <Text style={styles.statMiniLabel}>END</Text>
                        <Text style={styles.statMiniVal}>{char.stats.end}</Text>
                      </View>
                      <View style={styles.statMiniItem}>
                        <Text style={styles.statMiniLabel}>PWR</Text>
                        <Text style={styles.statMiniVal}>{char.stats.pwr}</Text>
                      </View>
                    </View>

                    {char.isUnlocked ? (
                      <View style={styles.ownedBadge}>
                        <Text style={styles.ownedBadgeText}>✓ UNLOCKED & ACTIVE</Text>
                      </View>
                    ) : !meetsLevel ? (
                      <View style={styles.levelLockedBadge}>
                        <Text style={styles.levelLockedText}>🔒 REQ. LEVEL {char.unlockLevel}</Text>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={[styles.buyButton, !canAfford && styles.buyButtonDisabled]}
                        onPress={() => handlePurchaseCharacter(char)}
                        activeOpacity={0.85}
                        disabled={!canAfford}
                      >
                        <Text style={styles.buyButtonText}>⚡ RECRUIT ({char.priceXp.toLocaleString()} XP)</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default StoreScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E0D16' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerSubtitle: { color: '#FF6B4A', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 2 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', letterSpacing: 0.3 },
  xpBalancePill: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1C2B',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255, 194, 74, 0.4)',
  },
  xpBalanceIcon: { fontSize: 13, marginRight: 4 },
  xpBalanceValue: { color: '#FFC24A', fontSize: 14, fontWeight: '900' },
  xpBalanceUnit: { color: '#9B99A9', fontSize: 10, fontWeight: '700', marginLeft: 3 },
  levelToggleBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#1E1C2B', padding: 8, paddingHorizontal: 12, borderRadius: 12,
    marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  levelStatusInfo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  levelStatusLabel: { color: '#9B99A9', fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  levelStatusValue: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
  toggleButtonGroup: { flexDirection: 'row', gap: 6 },
  toggleBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: '#0E0D16' },
  toggleBtnActive: { backgroundColor: '#FF6B4A' },
  toggleBtnText: { color: '#9B99A9', fontSize: 10, fontWeight: '700' },
  toggleBtnTextActive: { color: '#FFFFFF', fontWeight: '800' },
  levelProgressBarCard: {
    backgroundColor: '#1E1C2B', borderRadius: 16, padding: 14,
    marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  progressTextRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  progressTargetLabel: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  progressRatioText: { fontSize: 12, fontWeight: '900' },
  track: { height: 8, backgroundColor: '#0E0D16', borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  progressHelper: { color: '#9B99A9', fontSize: 11, marginTop: 8 },
  lockedContainer: { position: 'relative', marginTop: 4, minHeight: 460 },
  blurredPreviewGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, opacity: 0.25 },
  lockedPreviewCard: {
    width: '48%', backgroundColor: '#1E1C2B', borderRadius: 16,
    padding: 14, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  blurredCardInner: { alignItems: 'center' },
  blurredAvatarBox: {
    width: 50, height: 50, borderRadius: 25, backgroundColor: '#2A2840',
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  blurredEmoji: { fontSize: 22 },
  blurredName: { color: '#9B99A9', fontSize: 12, fontWeight: '700', marginBottom: 8 },
  blurredStatsRow: { width: '100%', gap: 4, marginBottom: 10 },
  blurredStatBar: { height: 6, backgroundColor: '#2A2840', borderRadius: 3, width: '90%' },
  blurredStatBarShort: { height: 6, backgroundColor: '#2A2840', borderRadius: 3, width: '60%' },
  blurredLockBadge: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#0E0D16',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6,
  },
  blurredLockIcon: { fontSize: 10, marginRight: 4 },
  blurredLockText: { color: '#9B99A9', fontSize: 9, fontWeight: '800' },
  lockedOverlay: {
    position: 'absolute', top: 20, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(14, 13, 22, 0.92)', borderRadius: 20,
    padding: 24, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: 'rgba(255, 107, 74, 0.35)',
  },
  lockShield: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: '#1E1C2B',
    alignItems: 'center', justifyContent: 'center', borderWidth: 2,
    borderColor: '#FF6B4A', marginBottom: 16,
  },
  lockShieldIcon: { fontSize: 28 },
  lockedOverlayTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
  lockedOverlaySubtitle: { color: '#9B99A9', fontSize: 13, textAlign: 'center', lineHeight: 18, marginBottom: 20 },
  unlockRequirementsCard: {
    backgroundColor: '#1E1C2B', width: '100%', borderRadius: 12,
    padding: 14, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  requirementRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reqCheck: { color: '#4AFF8B', fontSize: 13, fontWeight: '800', width: 20 },
  reqText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  earnXpButton: {
    backgroundColor: '#FF6B4A', paddingVertical: 14, paddingHorizontal: 20,
    borderRadius: 12, width: '100%', alignItems: 'center',
  },
  earnXpButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900', letterSpacing: 0.8 },
  unlockedStoreSection: { marginTop: 4 },
  unlockedHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  catalogHeading: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  catalogBadge: { color: '#4AFF8B', fontSize: 11, fontWeight: '800' },
  characterGrid: { gap: 14 },
  characterCard: {
    backgroundColor: '#1E1C2B', borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  characterCardOwned: { borderColor: 'rgba(74, 255, 139, 0.3)' },
  cardHeroTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatarContainer: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#0E0D16',
    borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  heroEmoji: { fontSize: 24 },
  heroInfo: { flex: 1 },
  heroName: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 2 },
  heroArchetypeTag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  heroArchetypeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  heroQuote: { color: '#9B99A9', fontSize: 12, fontStyle: 'italic', marginBottom: 12 },
  statsPreviewGrid: {
    flexDirection: 'row', backgroundColor: '#0E0D16', borderRadius: 10,
    padding: 8, justifyContent: 'space-around', marginBottom: 14,
  },
  statMiniItem: { alignItems: 'center' },
  statMiniLabel: { color: '#9B99A9', fontSize: 9, fontWeight: '700' },
  statMiniVal: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', marginTop: 1 },
  ownedBadge: {
    backgroundColor: 'rgba(74, 255, 139, 0.12)', paddingVertical: 10,
    borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#4AFF8B',
  },
  ownedBadgeText: { color: '#4AFF8B', fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  levelLockedBadge: { backgroundColor: '#2A2840', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  levelLockedText: { color: '#9B99A9', fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  buyButton: {
    backgroundColor: '#FF6B4A', paddingVertical: 12, borderRadius: 10,
    alignItems: 'center', shadowColor: '#FF6B4A', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  buyButtonDisabled: { opacity: 0.5 },
  buyButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900', letterSpacing: 0.8 },
});
