import React, { useRef } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import TrainScreen from '../screens/main/TrainScreen';
import CalorieTrackerScreen from '../screens/main/CalorieTrackerScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import TempoWorkoutScreen, { TempoOption, BossSessionConfig } from '../screens/workout/TempoWorkoutScreen';
import RecoveryCheckInScreen from '../screens/workout/RecoveryCheckInScreen';
import CompletionScreen, { BossCompletionResult } from '../screens/workout/CompletionScreen';
import { PlanExercise } from '../constants/trainingPlans';
import { getBossById } from '../constants/bosses';
import { recordArcSessionCompletion } from '../services/arcService';
import { useAuth } from '../contexts/AuthContext';
import { useAgeBand } from '../services/ageService';
import { DEFAULT_CHARACTER_ID, getCharacterById, getDefaultCharacter } from '../constants/characters';

const TAB_COLORS = {
  bg: '#141418',
  border: '#222228',
  active: '#FF5E1E', // Athletic Yellow
  activeBg: '#FF5E1E', // Warm Amber circle
  inactive: '#6B6980',
  white: '#FFFFFF',
};

export type MainTabParamList = {
  Home: undefined;
  Train: { workoutId?: string } | undefined;
  Calories: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  WorkoutSession: {
    characterId?: string;
    exercises?: PlanExercise[];
    splitTitle?: string;
    initialExerciseIndex?: number;
    defaultTempo?: TempoOption;
    restSecondsOverride?: number;
    arcId?: string;
    boss?: BossSessionConfig;
    workoutId?: string;
  } | undefined;
  Completion: {
    reps?: number;
    completedSets?: number;
    exercisesCompleted?: number;
    workoutTime?: string;
    streakDays?: number;
    trainingStreak?: number;
    longestStreak?: number;
    workoutsToday?: number;
    totalWorkouts?: number;
    characterEmoji?: string;
    characterName?: string;
    xpEarned?: number;
    xpCapped?: boolean;
    totalXp?: number;
    previousLevel?: number;
    currentLevel?: number;
    leveledUp?: boolean;
    xpPersistenceFailed?: boolean;
    bossResult?: BossCompletionResult;
  } | undefined;
  RecoveryCheckIn: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

type TabRouteName = 'Home' | 'Train' | 'Calories' | 'Profile';

interface TabIconProps {
  name: TabRouteName;
  focused: boolean;
}

const TabVectorIcon: React.FC<TabIconProps> = ({ name, focused }) => {
  const stroke = focused ? '#000000' : '#8E8E93';
  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        {name === 'Home' && (
          <Path
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"
            stroke={stroke}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {name === 'Train' && (
          <Path
            d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
            stroke={stroke}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {name === 'Calories' && (
          <>
            <Rect
              x={5}
              y={11}
              width={14}
              height={10}
              rx={2}
              stroke={stroke}
              strokeWidth={2}
            />
            <Path
              d="M8 11V7a4 4 0 018 0v4"
              stroke={stroke}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        )}
        {name === 'Profile' && (
          <>
            <Circle cx={12} cy={8} r={4} stroke={stroke} strokeWidth={2} />
            <Path
              d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"
              stroke={stroke}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        )}
      </Svg>
    </View>
  );
};

export const BottomTabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 20 : 12);
  const { isMinor } = useAgeBand();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: TAB_COLORS.bg,
          borderTopColor: TAB_COLORS.border,
          borderTopWidth: 1,
          height: 60 + bottomInset,
          paddingTop: 8,
          paddingBottom: bottomInset,
          elevation: 8,
        },
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabVectorIcon name="Home" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Train"
        component={TrainScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabVectorIcon name="Train" focused={focused} />
          ),
        }}
      />
      {!isMinor && (
        <Tab.Screen
          name="Calories"
          component={CalorieTrackerScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabVectorIcon name="Calories" focused={focused} />
            ),
          }}
        />
      )}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabVectorIcon name="Profile" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Tempo workout session modal wrapper
const WorkoutSessionModalScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const { profile, completeWorkoutSession, completeBossChallenge } = useAuth();
  const params = route.params || {};
  const charId = params.characterId || profile?.selected_character_id || DEFAULT_CHARACTER_ID;
  const sessionIdRef = useRef<string>(`ws_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  const submittedRef = useRef<boolean>(false);

  return (
    <TempoWorkoutScreen
      characterId={charId}
      exercises={params.exercises}
      splitTitle={params.splitTitle}
      initialExerciseIndex={params.initialExerciseIndex}
      defaultTempo={params.defaultTempo}
      restSecondsOverride={params.restSecondsOverride}
      boss={params.boss}
      onBack={() => navigation.goBack()}
      onComplete={async (summary) => {
        if (submittedRef.current) return;
        submittedRef.current = true;

        const minutes = Math.floor(summary.durationSeconds / 60);
        const seconds = summary.durationSeconds % 60;
        const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        const completionResult = await completeWorkoutSession(summary.totalReps, {
          exercisesCompleted: summary.exercisesCompleted,
          completedSets: summary.totalSets,
          sessionId: sessionIdRef.current,
        });

        let finalXpEarned = completionResult.xpEarned;
        let finalXpCapped = completionResult.xpCapped;
        let finalTotalXp = completionResult.totalXp;
        let finalLevel = completionResult.currentLevel;
        let finalLeveledUp = completionResult.leveledUp;
        let finalPersistenceFailed = completionResult.persistenceFailed;
        let bossResult: BossCompletionResult | undefined;

        if (params.boss) {
          const bossDef = getBossById(params.boss.id);
          if (summary.bossDefeated && bossDef) {
            const bossRes = await completeBossChallenge(bossDef);
            finalXpEarned += bossRes.bonusXp;
            finalXpCapped = finalXpCapped || bossRes.xpCapped;
            finalTotalXp = bossRes.totalXp;
            finalLevel = bossRes.currentLevel;
            finalLeveledUp = finalLevel > completionResult.previousLevel;
            finalPersistenceFailed = finalPersistenceFailed || bossRes.persistenceFailed;
            bossResult = {
              bossName: params.boss.name,
              bossEmoji: params.boss.emoji,
              defeated: true,
              bonusXp: bossRes.bonusXp,
              titleUnlocked: bossRes.titleUnlocked,
            };
          } else {
            bossResult = {
              bossName: params.boss.name,
              bossEmoji: params.boss.emoji,
              defeated: false,
              bonusXp: 0,
            };
          }
        }

        if (params.arcId && summary.allExercisesHadCompletedSet) {
          await recordArcSessionCompletion(params.arcId);
        }

        const activeCharacter = getCharacterById(charId) || getDefaultCharacter();

        navigation.navigate('Completion', {
          reps: summary.totalReps,
          completedSets: summary.totalSets,
          exercisesCompleted: summary.exercisesCompleted,
          workoutTime: formattedTime,
          streakDays: completionResult.currentStreak,
          trainingStreak: completionResult.trainingStreak,
          longestStreak: completionResult.longestStreak,
          workoutsToday: completionResult.workoutsToday,
          totalWorkouts: completionResult.totalWorkouts,
          characterEmoji: activeCharacter.silhouetteEmoji,
          characterName: activeCharacter.name,
          xpEarned: finalXpEarned,
          xpCapped: finalXpCapped,
          totalXp: finalTotalXp,
          previousLevel: completionResult.previousLevel,
          currentLevel: finalLevel,
          leveledUp: finalLeveledUp,
          xpPersistenceFailed: finalPersistenceFailed,
          bossResult,
        });
      }}
    />
  );
};

// Recovery check-in modal wrapper
const RecoveryCheckInModalScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { profile, completeRecoveryCheckIn } = useAuth();
  const submittedRef = useRef<boolean>(false);
  const charId = profile?.selected_character_id || DEFAULT_CHARACTER_ID;

  return (
    <RecoveryCheckInScreen
      onBack={() => navigation.goBack()}
      onComplete={async () => {
        if (submittedRef.current) return;
        submittedRef.current = true;
        const result = await completeRecoveryCheckIn();
        const activeCharacter = getCharacterById(charId) || getDefaultCharacter();

        navigation.navigate('Completion', {
          reps: 0,
          completedSets: 0,
          exercisesCompleted: 0,
          workoutTime: '1:00',
          streakDays: result.streak.currentStreak,
          trainingStreak: result.streak.trainingStreak,
          longestStreak: result.streak.longestStreak,
          workoutsToday: result.streak.workoutsToday,
          totalWorkouts: result.streak.totalWorkouts,
          characterEmoji: activeCharacter.silhouetteEmoji,
          characterName: activeCharacter.name,
          xpEarned: result.xpEarned,
          xpCapped: false,
          totalXp: result.totalXp,
          currentLevel: result.currentLevel,
          leveledUp: result.leveledUp,
          xpPersistenceFailed: result.persistenceFailed,
        });
      }}
    />
  );
};

// Completion screen modal wrapper bridging react-navigation and CompletionScreen callbacks
const CompletionModalScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const params = route.params || {};

  return (
    <CompletionScreen
      {...params}
      onBackToTraining={() => {
        navigation.navigate('MainTabs', { screen: 'Train' });
      }}
    />
  );
};

export const TabNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0A0A0C' },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="WorkoutSession"
        component={WorkoutSessionModalScreen}
        options={{
          headerShown: false,
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="Completion"
        component={CompletionModalScreen}
        options={{
          headerShown: false,
          presentation: 'fullScreenModal',
          animation: 'fade',
        }}
      />
      <Stack.Screen
        name="RecoveryCheckIn"
        component={RecoveryCheckInModalScreen}
        options={{
          headerShown: false,
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack.Navigator>
  );
};

export const MainTabs = TabNavigator;
export default TabNavigator;

const styles = StyleSheet.create({
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerActive: {
    backgroundColor: TAB_COLORS.activeBg,
    shadowColor: TAB_COLORS.activeBg,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
  tabEmoji: {
    fontSize: 20,
    opacity: 0.5,
  },
  tabEmojiActive: {
    opacity: 1,
  },
});
