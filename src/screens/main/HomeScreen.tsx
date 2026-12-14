import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ALL_CHARACTERS,
  getCharacterById,
  getCharacterImageSource,
} from '../../constants/characters';
import {
  getExerciseRestInfo,
  getSplitDay,
  getSplitDayExercises,
  getTodaySplitIndex,
  getTrainingPlan,
  getUnifiedExercises,
  PlanExercise,
  TrainingTrack,
} from '../../constants/trainingPlans';
import { useAuth } from '../../contexts/AuthContext';
import { useOnboarding } from '../../contexts/OnboardingContext';
import {
  buildCurrentWeekStrip,
  formatReadableDate,
  parseLocalDateKey,
} from '../../services/streakService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  accentDark: '#E6A500',
  accentOrange: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

const CATEGORIES = [
  'Today',
  'Chest & Shoulders',
  'Legs & Glutes',
  'Back & Arms',
  'Core',
  'Cardio',
];

interface HomeScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { profile, streakData, todayKey } = useAuth();
  const onboarding = useOnboarding?.();
  const characterId = profile?.selected_character_id || onboarding?.data?.selected_character_id || 'toji-zenin';
  const character = getCharacterById(characterId) || ALL_CHARACTERS[0];
  const plan = useMemo(() => getTrainingPlan(character.id), [character.id]);

  const todayDateObj = useMemo(() => parseLocalDateKey(todayKey), [todayKey]);
  const readableToday = useMemo(() => formatReadableDate(todayDateObj), [todayDateObj]);
  const weekDays = useMemo(
    () => buildCurrentWeekStrip(streakData.days, todayDateObj),
    [streakData.days, todayDateObj]
  );

  const [selectedCategory, setSelectedCategory] = useState('Today');
  const [track, setTrack] = useState<TrainingTrack>('home');
  const todaySplitIdx = useMemo(() => getTodaySplitIndex(), [todayKey]);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(todaySplitIdx);

  useEffect(() => {
    setSelectedDayIdx(todaySplitIdx);
  }, [todaySplitIdx]);

  const activeDay = useMemo(
    () => getSplitDay(plan, selectedDayIdx),
    [plan, selectedDayIdx]
  );

  const dayWorkouts = useMemo(
    () => getSplitDayExercises(plan, selectedDayIdx, track),
    [plan, selectedDayIdx, track]
  );

  const allWorkouts = useMemo(
    () => getUnifiedExercises(plan, track),
    [plan, track]
  );

  const filteredWorkouts = useMemo(() => {
    if (selectedCategory === 'Today') return dayWorkouts;
    return allWorkouts.filter((w) => w.category === selectedCategory);
  }, [dayWorkouts, allWorkouts, selectedCategory]);

  const userName = profile?.display_name || character.name.split(' ')[0];

  const handleStartWorkout = (exItem?: PlanExercise) => {
    const queue = exItem
      ? [exItem]
      : filteredWorkouts.length > 0
      ? filteredWorkouts
      : dayWorkouts;
    const title = exItem
      ? exItem.name
      : selectedCategory === 'Today'
      ? activeDay.splitTitle
      : selectedCategory;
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
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top + 12, 28) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header: Avatar + Live Date + Greeting */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.headerProfile}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate?.('Profile')}
          >
            <Image
              source={getCharacterImageSource(character)}
              style={styles.avatarImage}
              resizeMode="cover"
            />
            <View style={styles.nameContainer}>
              <Text style={styles.greetingGreeting}>{readableToday}</Text>
              <Text style={styles.greetingName}>Hey, {userName}</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <View style={styles.streakChip}>
              <Text style={styles.streakChipText}>{streakData.currentStreak}d Streak</Text>
            </View>
          </View>
        </View>

        {/* Hero Banner Card: Physique Goal + Live Streak */}
        <TouchableOpacity
          style={styles.heroCard}
          activeOpacity={0.92}
          onPress={() => handleStartWorkout()}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{character.anime.toUpperCase()}</Text>
            </View>
            <Text style={styles.heroXpText} numberOfLines={1}>
              {character.name}
            </Text>
            <Text style={styles.heroSubtext} numberOfLines={1}>
              {streakData.currentStreak}d Streak · {streakData.trainedToday ? 'Done Today' : 'Train Today'}
            </Text>
            <View style={styles.heroBtnRow}>
              <TouchableOpacity
                style={styles.joinButton}
                activeOpacity={0.88}
                onPress={() => handleStartWorkout()}
              >
                <Text style={styles.joinButtonText}>Train</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Image
            source={getCharacterImageSource(character)}
            style={styles.heroCharacterImage}
            resizeMode="cover"
          />
        </TouchableOpacity>

        {/* Horizontal Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryPill, isSelected && styles.categoryPillActive]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.75}
              >
                <Text style={[styles.categoryText, isSelected && styles.categoryTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Live 7-Day Calendar Strip (Auto-selects today; tap a day to preview its split) */}
        <View style={styles.dateStrip}>
          {weekDays.map((d) => {
            const calSplitIdx = (parseLocalDateKey(d.dateKey).getDay() + 6) % 7;
            const isSelectedDay = selectedCategory === 'Today' && calSplitIdx === selectedDayIdx;
            const dotColor = d.trained
              ? d.isToday
                ? '#000000'
                : '#FF5E1E'
              : d.visited
              ? d.isToday
                ? '#111111'
                : '#34C759'
              : 'transparent';

            return (
              <TouchableOpacity
                key={d.dateKey}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedDayIdx(calSplitIdx);
                  setSelectedCategory('Today');
                }}
                style={[
                  styles.dateCard,
                  d.isToday && styles.dateCardActive,
                  !d.isToday && isSelectedDay && styles.dateCardSelectedOther,
                ]}
              >
                <Text style={[styles.dateDayText, d.isToday && styles.dateDayTextActive]}>
                  {d.day}
                </Text>
                <Text style={[styles.dateNumText, d.isToday && styles.dateNumTextActive]}>
                  {d.date}
                </Text>
                <View style={[styles.dateStatusDot, { backgroundColor: dotColor }]} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Section Header: Character Daily Muscle Split */}
        <View style={styles.sectionHeader}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.sectionTitle}>
              {character.name.split(' ')[0]} ·{' '}
              {selectedCategory === 'Today' ? activeDay.splitTitle : selectedCategory}
            </Text>
            <Text style={styles.sectionSubtitle}>
              {selectedCategory === 'Today'
                ? `${selectedDayIdx === todaySplitIdx ? 'Today' : activeDay.dayName} · ${activeDay.muscleFocus}`
                : `${character.name}'s ${selectedCategory} exercises`}
            </Text>
          </View>
          <TouchableOpacity onPress={() => navigation?.navigate?.('Train')}>
            <Text style={styles.seeAllText}>Open 3D Plan</Text>
          </TouchableOpacity>
        </View>

        {/* Home / Gym Switch */}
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

        {/* Character-Specific Unified Workout Exercises */}
        <View style={styles.workoutList}>
          {filteredWorkouts.length === 0 ? (
            <View style={styles.emptyFilterCard}>
              <Text style={styles.emptyFilterText}>No {selectedCategory} moves in this plan</Text>
            </View>
          ) : (
            filteredWorkouts.map((workout, idx) => {
              const rest = getExerciseRestInfo(workout);
              return (
                <TouchableOpacity
                  key={`${workout.name}-${idx}`}
                  style={styles.workoutCard}
                  activeOpacity={0.8}
                  onPress={() => handleStartWorkout(workout)}
                >
                  <View style={styles.workoutThumbnail}>
                    <Text style={styles.workoutThumbIcon}>
                      {String(idx + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  <View style={styles.workoutInfo}>
                    <Text style={styles.workoutTitle}>{workout.name}</Text>
                    <Text style={styles.workoutMeta}>
                      {workout.prescription} · {rest.label}
                    </Text>
                  </View>
                  <View style={styles.startPill}>
                    <Text style={styles.startPillText}>Go</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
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
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    marginRight: 12,
  },
  nameContainer: {},
  greetingGreeting: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  greetingName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakChip: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
  },
  streakChipText: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '900',
  },
  heroCard: {
    backgroundColor: '#FF5E1E',
    borderRadius: 24,
    height: 165,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 20,
    position: 'relative',
    shadowColor: '#FF5E1E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  heroContent: {
    flex: 1,
    padding: 18,
    paddingRight: 118,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 4,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  heroXpText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  heroSubtext: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  heroBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  joinButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  joinButtonText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '800',
  },
  switchHeroButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  switchHeroText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  heroCharacterImage: {
    width: 130,
    height: '100%',
    position: 'absolute',
    right: 0,
    bottom: 0,
    opacity: 0.9,
  },
  categoriesScroll: {
    gap: 8,
    marginBottom: 18,
  },
  categoryPill: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  categoryText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  dateStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  dateCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  dateCardActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  dateCardSelectedOther: {
    borderColor: COLORS.accent,
    backgroundColor: '#261208',
  },
  dateDayText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  dateDayTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  dateNumText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  dateNumTextActive: {
    color: '#000000',
  },
  dateStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  seeAllText: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  splitDaysRow: {
    gap: 8,
    marginBottom: 14,
  },
  splitDayChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 96,
  },
  splitDayChipActive: {
    backgroundColor: '#261208',
    borderColor: COLORS.accent,
  },
  splitDayShort: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  splitDayShortActive: {
    color: COLORS.accent,
  },
  splitDayFocus: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  splitDayFocusActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  trackRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  trackPill: {
    flex: 1,
    backgroundColor: COLORS.surface,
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
  emptyFilterCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  emptyFilterText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  workoutList: {
    gap: 10,
  },
  workoutCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  workoutThumbnail: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  workoutThumbIcon: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '900',
  },
  workoutInfo: {
    flex: 1,
  },
  workoutTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },
  workoutMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  startPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startPillText: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
});

export default HomeScreen;
