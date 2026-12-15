import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { useOnboarding } from '../../contexts/OnboardingContext';
import {
  getCharacterById,
  getCharacterImageSource,
  ALL_CHARACTERS,
  Character,
} from '../../constants/characters';
import { formatReadableDate, parseLocalDateKey } from '../../services/streakService';
import { getLevelProgress } from '../../services/progressionService';
import { AURAS, ARENAS, EMOTES } from '../../constants/unlocks';
import { getAllAvailableTitles, useCosmetics } from '../../services/cosmeticsService';
import { useBossState } from '../../services/bossService';
import { useTrainingLocation, TrainingLocation } from '../../services/trainingLocationService';
import XPCard from '../../components/XPCard';
import LegalPolicyModal from '../../components/LegalPolicyModal';
import { PolicyKey } from '../../constants/legalPolicies';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  accentDark: '#E6A500',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

export const ProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { profile, streakData, todayKey, updateProfile, signOut, deleteAccount } = useAuth();
  const onboarding = useOnboarding?.();
  const characterId =
    profile?.selected_character_id ||
    onboarding?.data?.selected_character_id ||
    'toji-zenin';
  const character = getCharacterById(characterId) || ALL_CHARACTERS[0];
  const displayName = profile?.display_name || character.name.split(' ')[0];

  const [settingsModalVisible, setSettingsModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Male' | 'Female'>('All');
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [cosmeticTab, setCosmeticTab] = useState<'Aura' | 'Arena' | 'Emote' | 'Title'>('Aura');

  const todayFormatted = formatReadableDate(parseLocalDateKey(todayKey));
  const levelProgress = getLevelProgress(profile?.total_xp ?? 0);
  const currentLevel = profile?.current_level && profile.current_level > 0
    ? Math.max(profile.current_level, levelProgress.level)
    : levelProgress.level;
  const { earnedTitles: earnedBossTitleIds } = useBossState();
  const { resolved: cosmetics, equipCosmetic } = useCosmetics(currentLevel, earnedBossTitleIds);
  const { trainingLocation, saveTrainingLocation } = useTrainingLocation();

  const filteredCharacters = ALL_CHARACTERS.filter((c) => {
    if (filter === 'Male') return c.gender === 'male';
    if (filter === 'Female') return c.gender === 'female';
    return true;
  });

  const handleSelectCharacter = (char: Character) => {
    updateProfile({
      selected_character_id: char.id,
      characters_unlocked: ALL_CHARACTERS.map((c) => c.id),
    });
    onboarding?.setCharacter?.(char.id);
    setSettingsModalVisible(false);
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch (e) {}
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account & Data',
      'This will permanently remove your account, profile settings, and all workout & streak history stored on this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Permanently',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAccount();
            } catch (e) {}
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top + 12, 28) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image
            source={getCharacterImageSource(character)}
            style={styles.avatarImage}
            resizeMode="cover"
          />
          <View style={styles.profileMeta}>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.subTitle}>{character.name}</Text>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{character.anime.toUpperCase()}</Text>
              </View>
              <View style={styles.titleBadge}>
                <Text style={styles.titleBadgeText}>{cosmetics.title.name.toUpperCase()}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 4 Real Streak & Training Metrics Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.currentStreak}</Text>
            <Text style={styles.statLabel}>STREAK</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.trainingStreak}</Text>
            <Text style={styles.statLabel}>WORKOUTS</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.longestStreak}</Text>
            <Text style={styles.statLabel}>BEST</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.totalWorkouts}</Text>
            <Text style={styles.statLabel}>SESSIONS</Text>
          </View>
        </View>

        {/* Live XP & Level Progression Card */}
        <XPCard
          name={displayName}
          archetype={`${character.name} · ${cosmetics.title.name} · ${levelProgress.totalXp} Total XP`}
          level={currentLevel}
          currentXp={levelProgress.xpIntoLevel}
          nextLevelXp={levelProgress.xpNeededForNextLevel}
          streakDays={streakData.currentStreak}
          characterEmoji={character.silhouetteEmoji}
          accentColor={character.accentColor}
          style={{ marginBottom: 16 }}
        />

        {/* Customize Cosmetics */}
        <View style={styles.customizeCard}>
          <Text style={styles.customizeTitle}>Customize</Text>
          <View style={styles.customizeTabs}>
            {(['Aura', 'Arena', 'Emote', 'Title'] as const).map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.customizeTab, cosmeticTab === tab && styles.customizeTabActive]}
                onPress={() => setCosmeticTab(tab)}
                activeOpacity={0.8}
              >
                <Text style={[styles.customizeTabText, cosmeticTab === tab && styles.customizeTabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.customizeList}>
            {(cosmeticTab === 'Aura'
              ? AURAS.map((item) => ({
                  id: item.id,
                  name: item.name,
                  unlockLevel: item.unlockLevel,
                  isEquipped: cosmetics.aura.id === item.id,
                  onEquip: () => equipCosmetic({ auraId: item.id }),
                }))
              : cosmeticTab === 'Arena'
              ? ARENAS.map((item) => ({
                  id: item.id,
                  name: item.name,
                  unlockLevel: item.unlockLevel,
                  isEquipped: cosmetics.arena.id === item.id,
                  onEquip: () => equipCosmetic({ arenaId: item.id }),
                }))
              : cosmeticTab === 'Emote'
              ? EMOTES.map((item) => ({
                  id: item.id,
                  name: item.name,
                  unlockLevel: item.unlockLevel,
                  isEquipped: cosmetics.emote.id === item.id,
                  onEquip: () => equipCosmetic({ emoteId: item.id }),
                }))
              : getAllAvailableTitles(earnedBossTitleIds).map((item) => ({
                  id: item.id,
                  name: item.name,
                  unlockLevel: item.unlockLevel,
                  isEquipped: cosmetics.title.id === item.id,
                  onEquip: () => equipCosmetic({ titleId: item.id }),
                }))
            ).map((entry) => {
              const unlocked = currentLevel >= entry.unlockLevel;
              return (
                <TouchableOpacity
                  key={entry.id}
                  disabled={!unlocked}
                  onPress={entry.onEquip}
                  activeOpacity={0.8}
                  style={[
                    styles.cosmeticRow,
                    entry.isEquipped && styles.cosmeticRowActive,
                    !unlocked && styles.cosmeticRowLocked,
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cosmeticName, !unlocked && styles.cosmeticNameLocked]}>
                      {entry.name}
                    </Text>
                    <Text style={styles.cosmeticMeta}>
                      {unlocked ? (entry.isEquipped ? 'Equipped' : 'Tap to equip') : `Unlocks at level ${entry.unlockLevel}`}
                    </Text>
                  </View>
                  {entry.isEquipped && <Text style={styles.cosmeticEquippedTag}>ACTIVE</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Today's Visit + Training Streak Check */}
        <View style={styles.dailyStatusCard}>
          <View style={styles.dailyStatusHeader}>
            <Text style={styles.dailyStatusTitle}>TODAY</Text>
            <Text style={styles.dailyStatusDate}>{todayFormatted}</Text>
          </View>
          <View style={styles.dailyStatusRow}>
            <View style={styles.dailyStatusPillDone}>
              <Text style={styles.dailyStatusPillDoneText}>Visited</Text>
            </View>
            <View style={streakData.trainedToday ? styles.dailyStatusPillDone : styles.dailyStatusPillPending}>
              <Text style={streakData.trainedToday ? styles.dailyStatusPillDoneText : styles.dailyStatusPillPendingText}>
                {streakData.trainedToday
                  ? `Trained (${streakData.workoutsToday})`
                  : 'Train Today'}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.menuList}>
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setLocationModalVisible(true)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Training Location</Text>
              <Text style={styles.menuSub}>
                {trainingLocation === 'gym' ? 'Gym' : 'House / Home'}
              </Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setSettingsModalVisible(true)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Switch Character</Text>
              <Text style={styles.menuSub}>{character.name}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Streak Stats',
                `${todayFormatted}\n` +
                  `Daily Streak: ${streakData.currentStreak}d\n` +
                  `Workout Streak: ${streakData.trainingStreak}d\n` +
                  `Best Streak: ${streakData.longestStreak}d\n` +
                  `Sessions: ${streakData.totalWorkouts}`
              )
            }
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Streak Stats</Text>
              <Text style={styles.menuSub}>
                {streakData.totalVisitedDays}d visited · {streakData.totalTrainedDays}d trained
              </Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setActivePolicy('privacy')}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Privacy Policy</Text>
              <Text style={styles.menuSub}>Local data & photo privacy protection</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setActivePolicy('terms')}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Terms of Service</Text>
              <Text style={styles.menuSub}>Eligibility & usage terms</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setActivePolicy('health')}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Health & Safety Disclaimer</Text>
              <Text style={styles.menuSub}>Fitness guidance notice (not medical advice)</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => setActivePolicy('dataSafety')}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>Data & Privacy Safety</Text>
              <Text style={styles.menuSub}>How permissions & local storage work</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.signOutItem]}
            activeOpacity={0.8}
            onPress={handleDeleteAccount}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.menuTitle, styles.signOutText]}>Delete Account & Data</Text>
              <Text style={styles.menuSub}>Permanently erase local & synced profile</Text>
            </View>
            <Text style={[styles.menuArrow, styles.signOutText]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.signOutItem]}
            activeOpacity={0.8}
            onPress={handleSignOut}
          >
            <Text style={[styles.menuTitle, styles.signOutText]}>Sign Out</Text>
            <Text style={[styles.menuArrow, styles.signOutText]}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Workout Settings & Character Roster Vault Modal */}
      <Modal
        visible={settingsModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSettingsModalVisible(false)}
      >
        <View
          style={[
            styles.modalContainer,
            { paddingTop: Math.max(insets.top + 10, 20) },
          ]}
        >
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Select Character</Text>
            </View>
            <View style={styles.modalHeaderRight}>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setSettingsModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Filter Pills */}
          <View style={styles.filterRow}>
            {(['All', 'Male', 'Female'] as const).map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.filterPill, filter === cat && styles.filterPillActive]}
                onPress={() => setFilter(cat)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <ScrollView
            contentContainerStyle={styles.modalScroll}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.rosterGrid}>
              {filteredCharacters.map((char) => {
                const isEquipped = characterId === char.id;

                return (
                  <TouchableOpacity
                    key={char.id}
                    style={[
                      styles.charCard,
                      isEquipped && styles.charCardEquipped,
                    ]}
                    onPress={() => handleSelectCharacter(char)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.charImageWrap}>
                      <Image
                        source={getCharacterImageSource(char)}
                        style={styles.charImage}
                        resizeMode="cover"
                      />
                      <View style={styles.charBadgeTop}>
                        <Text style={styles.charBadgeTopText}>{char.anime.toUpperCase()}</Text>
                      </View>
                    </View>

                    <View style={styles.charBody}>
                      <Text style={styles.charName} numberOfLines={1}>{char.name}</Text>
                      <Text style={styles.charMeta}>{char.difficulty} • {char.archetype}</Text>

                      {isEquipped && (
                        <View style={styles.equippedPill}>
                          <Text style={styles.equippedText}>ACTIVE</Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Training Location Selector Modal */}
      <Modal
        visible={locationModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setLocationModalVisible(false)}
      >
        <View
          style={[
            styles.modalContainer,
            { paddingTop: Math.max(insets.top + 10, 20) },
          ]}
        >
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Training Location</Text>
            </View>
            <View style={styles.modalHeaderRight}>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setLocationModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.locationModalBody}>
            {(['home', 'gym'] as TrainingLocation[]).map((loc) => {
              const isSelected = trainingLocation === loc;
              return (
                <TouchableOpacity
                  key={loc}
                  style={[
                    styles.locationOptionCard,
                    isSelected && styles.locationOptionCardActive,
                  ]}
                  onPress={async () => {
                    await saveTrainingLocation(loc);
                    setLocationModalVisible(false);
                  }}
                  activeOpacity={0.85}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.locationOptionTitle}>
                      {loc === 'home' ? '🏠 House / Home' : '🏋️ Gym'}
                    </Text>
                    <Text style={styles.locationOptionDesc}>
                      {loc === 'home'
                        ? 'Bodyweight and minimal-space workouts designed for home.'
                        : 'Equipment and strength-focused exercises built for a gym.'}
                    </Text>
                  </View>
                  {isSelected && (
                    <View style={styles.equippedPill}>
                      <Text style={styles.equippedText}>ACTIVE</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>

      <LegalPolicyModal
        visible={activePolicy !== null}
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 28,
    paddingBottom: 96,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: 16,
  },
  profileMeta: {
    flex: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 2,
  },
  subTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 6,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  titleBadge: {
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  titleBadgeText: {
    color: '#34C759',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  customizeCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  customizeTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 10,
  },
  customizeTabs: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  customizeTab: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 7,
    alignItems: 'center',
  },
  customizeTabActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  customizeTabText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  customizeTabTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  customizeList: {
    gap: 8,
  },
  cosmeticRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
  },
  cosmeticRowActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#261208',
  },
  cosmeticRowLocked: {
    opacity: 0.48,
  },
  cosmeticName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },
  cosmeticNameLocked: {
    color: COLORS.textSecondary,
  },
  cosmeticMeta: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  cosmeticEquippedTag: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  badge: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  dailyStatusCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  dailyStatusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dailyStatusTitle: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  dailyStatusDate: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  dailyStatusRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  dailyStatusPillDone: {
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  dailyStatusPillDoneText: {
    color: '#34C759',
    fontSize: 11,
    fontWeight: '800',
  },
  dailyStatusPillPending: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  dailyStatusPillPendingText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNum: {
    color: COLORS.accent,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 4,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  menuList: {
    gap: 10,
  },
  locationModalBody: {
    padding: 20,
    gap: 14,
  },
  locationOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 18,
    gap: 12,
  },
  locationOptionCardActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#1B110D',
  },
  locationOptionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 4,
  },
  locationOptionDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 14,
  },
  menuTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  menuSub: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  menuArrow: {
    color: COLORS.textSecondary,
    fontSize: 20,
    fontWeight: '300',
  },
  signOutItem: {
    borderColor: '#3A141A',
    backgroundColor: '#160E12',
  },
  signOutText: {
    color: '#FF453A',
  },

  // Modal & Roster Vault inside Workout Settings
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: Platform.OS === 'ios' ? 24 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
  },
  modalSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  modalHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  xpBadge: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  xpBadgeText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  filterPill: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  modalScroll: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  rosterGrid: {
    gap: 14,
  },
  charCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    flexDirection: 'row',
    height: 112,
  },
  charCardEquipped: {
    borderColor: COLORS.accent,
    borderWidth: 1.5,
  },
  charImageWrap: {
    width: 96,
    height: '100%',
    position: 'relative',
    backgroundColor: '#0E0E12',
  },
  charImage: {
    width: '100%',
    height: '100%',
  },
  charBadgeTop: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  charBadgeTopText: {
    color: COLORS.accent,
    fontSize: 8,
    fontWeight: '800',
  },
  charBody: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  charName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 2,
  },
  charMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 10,
  },
  equippedPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  equippedText: {
    color: '#34C759',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
});

export default ProfileScreen;
