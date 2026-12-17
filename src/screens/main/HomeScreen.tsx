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
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import WorkoutStreakGraph from '../../components/WorkoutStreakGraph';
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
  PlanExercise,
} from '../../constants/trainingPlans';
import { useAuth } from '../../contexts/AuthContext';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useTrainingLocation } from '../../services/trainingLocationService';
import {
  buildCurrentWeekStrip,
  formatReadableDate,
  parseLocalDateKey,
} from '../../services/streakService';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const HERO_HEIGHT = Math.min(250, Math.max(195, Math.round(SCREEN_HEIGHT * 0.27)));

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

function getStreakFlameColor(streak: number): string {
  if (streak >= 30) return '#BF5AF2';
  if (streak >= 14) return '#5AC8FA';
  if (streak >= 7) return '#30D158';
  if (streak >= 3) return '#FFD60A';
  return '#FF5E1E';
}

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

  const { trainingLocation } = useTrainingLocation();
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
    () => getSplitDayExercises(plan, selectedDayIdx, trainingLocation),
    [plan, selectedDayIdx, trainingLocation]
  );

  const userName = profile?.display_name || character.name.split(' ')[0];
  const flameColor = getStreakFlameColor(streakData.currentStreak);
  const [streakGraphVisible, setStreakGraphVisible] = useState(false);

  const handleStartWorkout = (exItem?: PlanExercise) => {
    const queue = exItem ? [exItem] : dayWorkouts;
    const title = exItem ? exItem.name : activeDay.splitTitle;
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
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setStreakGraphVisible(true)}
              style={[
                styles.streakFlameBadge,
                {
                  shadowColor: flameColor,
                },
              ]}
            >
              <Svg width={38} height={42} viewBox="0 0 24 26">
                <Path
                  d="M12.5 1.5C12.5 1.5 17.5 6.2 17.5 11.4C17.5 12.6 17.2 13.7 16.6 14.6C17.9 13.8 18.8 12.2 18.8 10.3C20.5 12.1 21 14.4 21 16.2C21 21.1 17 24.5 12 24.5C7 24.5 3 21.1 3 16.2C3 12.6 5.2 9.4 7.7 7.1C7.4 8.6 7.8 9.9 8.7 10.8C8.3 7.6 10.2 4.1 12.5 1.5Z"
                  fill={`${flameColor}30`}
                  stroke={flameColor}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={[styles.streakFlameNumber, { color: flameColor }]}>
                {streakData.currentStreak}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Banner Card: Physique Goal + Live Streak */}
        <TouchableOpacity
          style={styles.heroCard}
          activeOpacity={0.92}
          onPress={() => navigation?.navigate?.('Train')}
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

        {/* Live 7-Day Calendar Strip */}
        <View style={styles.dateStrip}>
          {weekDays.map((d) => {
            const calSplitIdx = (parseLocalDateKey(d.dateKey).getDay() + 6) % 7;
            const isSelectedDay = calSplitIdx === selectedDayIdx;
            const isPast = d.dateKey < todayKey;
            const isFuture = d.dateKey > todayKey;
            const isSelectedFuture = isFuture && isSelectedDay;
            const isMissedPast = isPast && !d.trained;

            return (
              <TouchableOpacity
                key={d.dateKey}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedDayIdx(calSplitIdx);
                }}
                style={[
                  styles.dateCard,
                  d.trained && styles.dateCardTrained,
                  isMissedPast && styles.dateCardMissed,
                  isSelectedFuture && styles.dateCardFutureSelected,
                  d.isToday && styles.dateCardTodayOutline,
                  !d.isToday && !isFuture && isSelectedDay && styles.dateCardSelectedPast,
                ]}
              >
                <Text
                  style={[
                    styles.dateDayText,
                    isSelectedFuture && styles.dateTextFutureSelected,
                  ]}
                >
                  {d.day}
                </Text>
                <Text
                  style={[
                    styles.dateNumText,
                    isSelectedFuture && styles.dateTextFutureSelected,
                  ]}
                >
                  {d.date}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Section Header: Character Daily Muscle Split */}
        <View style={styles.sectionHeader}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.sectionTitle}>
              {character.name.split(' ')[0]} · {activeDay.splitTitle}
            </Text>
          </View>
          <TouchableOpacity onPress={() => navigation?.navigate?.('Train')}>
            <Text style={styles.seeAllText}>Open 3D Plan</Text>
          </TouchableOpacity>
        </View>

        {/* Character-Specific Workout Exercises */}
        <View style={styles.workoutList}>
          {dayWorkouts.length === 0 ? (
            <View style={styles.emptyFilterCard}>
              <Text style={styles.emptyFilterText}>No moves in this plan</Text>
            </View>
          ) : (
            dayWorkouts.map((workout, idx) => {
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

      <Modal
        visible={streakGraphVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setStreakGraphVisible(false)}
      >
        <View style={[styles.streakFullScreen, { paddingTop: Math.max(insets.top + 12, 24), paddingBottom: Math.max(insets.bottom + 16, 24) }]}>
          <View style={styles.streakModalHeader}>
            <TouchableOpacity
              onPress={() => setStreakGraphVisible(false)}
              style={styles.streakModalClose}
              activeOpacity={0.8}
            >
              <Text style={styles.streakModalCloseText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.streakModalTitle}>Workout Streak</Text>
            <View style={{ width: 38 }} />
          </View>
          <View style={styles.streakFullBody}>
            <WorkoutStreakGraph
              currentStreak={streakData.currentStreak}
              totalWorkouts={streakData.totalWorkouts}
              days={streakData.days}
              todayKey={todayKey}
              graphHeight={220}
            />
          </View>
        </View>
      </Modal>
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
    paddingBottom: 28,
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
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: 12,
  },
  nameContainer: {},
  greetingGreeting: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  greetingName: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakFlameBadge: {
    width: 46,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 10,
    elevation: 6,
  },
  streakFlameNumber: {
    position: 'absolute',
    bottom: 9,
    fontSize: 14,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  heroCard: {
    backgroundColor: '#FF5E1E',
    borderRadius: 26,
    height: HERO_HEIGHT,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 22,
    position: 'relative',
    shadowColor: '#FF5E1E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  heroContent: {
    flex: 1,
    padding: 22,
    paddingRight: 150,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  heroXpText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  heroSubtext: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 14,
  },
  heroBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  joinButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 14,
  },
  joinButtonText: {
    color: '#000000',
    fontSize: 14,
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
    width: 165,
    height: '100%',
    position: 'absolute',
    right: 0,
    bottom: 0,
    opacity: 0.95,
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
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  dateCardTodayOutline: {
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  dateCardTrained: {
    backgroundColor: 'rgba(52, 199, 89, 0.35)',
    borderColor: '#34C759',
  },
  dateCardMissed: {
    backgroundColor: '#3A3A46',
    borderColor: '#525262',
  },
  dateCardFutureSelected: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  dateCardSelectedPast: {
    borderColor: 'rgba(255, 94, 30, 0.55)',
  },
  dateDayText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
  },
  dateNumText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
  },
  dateTextFutureSelected: {
    color: '#000000',
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 21,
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
    fontSize: 14,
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
    gap: 14,
  },
  workoutCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  workoutThumbnail: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  workoutThumbIcon: {
    color: COLORS.accent,
    fontSize: 15,
    fontWeight: '900',
  },
  workoutInfo: {
    flex: 1,
  },
  workoutTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  workoutMeta: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  startPill: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startPillText: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
  },
  streakFullScreen: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 18,
  },
  streakFullBody: {
    flex: 1,
    justifyContent: 'center',
  },
  streakModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  streakModalTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
  },
  streakModalClose: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakModalCloseText: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginTop: -2,
  },
});

export default HomeScreen;
