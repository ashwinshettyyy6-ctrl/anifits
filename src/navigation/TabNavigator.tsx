import React, { useRef } from 'react';
import { View, StyleSheet, Platform, Alert } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import TrainScreen from '../screens/main/TrainScreen';
import RunningScreen from '../screens/main/RunningScreen';
import CalorieTrackerScreen from '../screens/main/CalorieTrackerScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import ExerciseSessionScreen, { TempoOption } from '../screens/workout/ExerciseSessionScreen';
import RecoveryCheckInScreen from '../screens/workout/RecoveryCheckInScreen';
import CompletionScreen from '../screens/workout/CompletionScreen';
import { PlanExercise } from '../constants/trainingPlans';
import { useAuth } from '../contexts/AuthContext';
import { useAgeBand } from '../services/ageService';
import { awardWorkoutAuraPoints } from '../services/auraService';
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
  Train: { workoutId?: string; dayIndex?: number } | undefined;
  Running: undefined;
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
  } | undefined;
  RecoveryCheckIn: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

type TabRouteName = 'Home' | 'Train' | 'Running' | 'Calories' | 'Profile';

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
        {name === 'Running' && (
          <>
            {/* Tilted running sneaker inspired by reference */}
            <Path
              d="M6.2 10.2C5.2 9.2 5.6 7.4 7.1 6.7L9.6 5.6C10.5 5.2 11.4 5.7 11.9 6.5C12.5 7.4 13.7 7.6 14.6 7.1L15.4 6.6L17.9 12.6C19.5 13.6 20.6 14.8 20.8 16.3C21 17.5 20.1 18.4 18.9 18.4C14.8 18.4 11.8 16.8 8.9 13.8L6.2 10.2Z"
              stroke={stroke}
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Sole curve & heel counter */}
            <Path
              d="M7.2 11.8C10.1 14.8 13.5 16.4 19.6 16.4M8.8 6.4C10.1 7.8 10.2 9.8 9.2 11.2M14.3 9.2l1.6-.7M15.3 11.2l1.6-.7"
              stroke={stroke}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            {/* Speed lines & ground */}
            <Path
              d="M3 13.5h3M2.5 16h2.2M8.5 19.5h10.5"
              stroke={stroke}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          </>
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
      <Tab.Screen
        name="Running"
        component={RunningScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabVectorIcon name="Running" focused={focused} />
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
  const { profile, completeWorkoutSession } = useAuth();
  const params = route.params || {};
  const charId = params.characterId || profile?.selected_character_id || DEFAULT_CHARACTER_ID;
  const sessionIdRef = useRef<string>(`ws_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  const submittedRef = useRef<boolean>(false);

  return (
    <ExerciseSessionScreen
      characterId={charId}
      exercises={params.exercises}
      splitTitle={params.splitTitle}
      initialExerciseIndex={params.initialExerciseIndex}
      defaultTempo={params.defaultTempo}
      restSecondsOverride={params.restSecondsOverride}
      onBack={() => navigation.goBack()}
      onComplete={async (summary) => {
        if (submittedRef.current) return;
        submittedRef.current = true;

        const completionResult = await completeWorkoutSession(summary.totalReps, {
          exercisesCompleted: summary.exercisesCompleted,
          completedSets: summary.totalSets,
          sessionId: sessionIdRef.current,
        });

        const auraRes = await awardWorkoutAuraPoints(
          completionResult.todayKey,
          completionResult.trainingStreak
        );

        navigation.navigate('MainTabs', { screen: 'Train' });

        if (auraRes.totalAdded > 0) {
          const msg =
            auraRes.bonusAdded > 0
              ? `+${auraRes.dailyAdded} Daily Aura Points\n+${auraRes.bonusAdded} Bonus Aura Points (6-Day Streak!)\n\nTotal Aura Points: ${auraRes.totalPoints}`
              : `+${auraRes.dailyAdded} Aura Points for completing today's workout!\n\nTotal Aura Points: ${auraRes.totalPoints}`;
          Alert.alert('🔥 Aura Points Earned!', msg, [{ text: 'Awesome' }]);
        }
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
