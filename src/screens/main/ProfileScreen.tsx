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
import Svg, { Path } from 'react-native-svg';
import { useAuth } from '../../contexts/AuthContext';
import { useOnboarding } from '../../contexts/OnboardingContext';
import {
  getCharacterById,
  getCharacterImageSource,
  ALL_CHARACTERS,
  Character,
} from '../../constants/characters';
import { formatReadableDate, parseLocalDateKey } from '../../services/streakService';
import { useAuraPoints, getAuraFlameTier } from '../../services/auraService';
import { useTrainingLocation, TrainingLocation } from '../../services/trainingLocationService';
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
  const todayFormatted = formatReadableDate(parseLocalDateKey(todayKey));
  const { auraPoints } = useAuraPoints();
  const auraTier = getAuraFlameTier(auraPoints);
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
            </View>
          </View>
        </View>

        {/* Streak & Workouts Metrics */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.currentStreak}</Text>
            <Text style={styles.statLabel}>STREAK</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{streakData.trainingStreak}</Text>
            <Text style={styles.statLabel}>WORKOUTS</Text>
          </View>
        </View>

        {/* Aura Points Card with 5-tier glowing Aura Fire */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() =>
            Alert.alert(
              'Aura Points',
              `${auraTier.tierName}\n\n• +10 Aura Points for completing each day's workout\n• +25 Bonus Aura Points every 6-day streak\n\nTotal Aura Points: ${auraPoints}`
            )
          }
          style={[styles.auraCard, { borderColor: `${auraTier.color}55` }]}
        >
          <View
            style={[
              styles.auraFireWrap,
              {
                backgroundColor: `${auraTier.color}18`,
                shadowColor: auraTier.color,
              },
            ]}
          >
            <Svg width={36} height={40} viewBox="0 0 24 26">
              <Path
                d="M12.5 1.5C12.5 1.5 17.5 6.2 17.5 11.4C17.5 12.6 17.2 13.7 16.6 14.6C17.9 13.8 18.8 12.2 18.8 10.3C20.5 12.1 21 14.4 21 16.2C21 21.1 17 24.5 12 24.5C7 24.5 3 21.1 3 16.2C3 12.6 5.2 9.4 7.7 7.1C7.4 8.6 7.8 9.9 8.7 10.8C8.3 7.6 10.2 4.1 12.5 1.5Z"
                fill={`${auraTier.color}40`}
                stroke={auraTier.color}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
            </Svg>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.auraLabel}>AURA POINTS</Text>
            <Text style={[styles.auraValue, { color: auraTier.color }]}>{auraPoints}</Text>
          </View>
        </TouchableOpacity>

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
  auraCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 18,
    gap: 14,
  },
  auraFireWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 6,
  },
  auraLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  auraValue: {
    fontSize: 28,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    marginBottom: 2,
  },
  auraSub: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
});

export default ProfileScreen;
