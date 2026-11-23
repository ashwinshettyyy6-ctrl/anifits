import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import TrainScreen from '../screens/main/TrainScreen';
import StoreScreen from '../screens/main/StoreScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import CameraScreen from '../screens/workout/CameraScreen';
import CompletionScreen from '../screens/workout/CompletionScreen';

// Design tokens
const TAB_COLORS = {
  bg: '#0E0D16',
  border: '#1E1C2B',
  active: '#FF6B4A',
  inactive: '#6B6980',
  white: '#FFFFFF',
};

export type MainTabParamList = {
  Home: undefined;
  Train: { workoutId?: string } | undefined;
  Store: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  Camera: {
    exerciseName?: string;
    targetReps?: number;
    totalSets?: number;
    restDurationSeconds?: number;
  } | undefined;
  WorkoutSession: {
    workoutId?: string;
  } | undefined;
  Completion: {
    reps?: number;
    xpEarned?: number;
    initialXp?: number;
    nextLevelXp?: number;
    workoutTime?: string;
    streakDays?: number;
    workoutsToday?: number;
    characterEmoji?: string;
    currentLevel?: number;
    didLevelUp?: boolean;
  } | undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

interface TabIconProps {
  emoji: string;
  focused: boolean;
}

const TabIconWithDot: React.FC<TabIconProps> = ({ emoji, focused }) => {
  return (
    <View style={styles.iconContainer}>
      <Text style={[styles.tabEmoji, focused ? styles.tabEmojiActive : styles.tabEmojiInactive]}>
        {emoji}
      </Text>
      <View style={[styles.dotIndicator, focused ? styles.dotIndicatorActive : styles.dotIndicatorHidden]} />
    </View>
  );
};

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TAB_COLORS.active,
        tabBarInactiveTintColor: TAB_COLORS.inactive,
        tabBarStyle: {
          backgroundColor: TAB_COLORS.bg,
          borderTopColor: TAB_COLORS.border,
          borderTopWidth: 1,
          height: 85,
          paddingTop: 10,
          paddingBottom: Platform.OS === 'ios' ? 26 : 12,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          letterSpacing: 0.3,
          marginTop: 2,
        },
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIconWithDot emoji="🏠" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Train"
        component={TrainScreen}
        options={{
          tabBarLabel: 'Workout',
          tabBarIcon: ({ focused }) => (
            <TabIconWithDot emoji="⚔️" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{
          tabBarLabel: 'Store',
          tabBarIcon: ({ focused }) => (
            <TabIconWithDot emoji="🛒" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIconWithDot emoji="👤" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Camera screen modal wrapper bridging react-navigation and CameraScreen callbacks
const CameraModalScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const params = route.params || {};

  return (
    <CameraScreen
      exerciseName={params.exerciseName}
      targetReps={params.targetReps}
      totalSets={params.totalSets}
      restDurationSeconds={params.restDurationSeconds}
      onBack={() => navigation.goBack()}
      onComplete={(summary) => {
        const minutes = Math.floor(summary.durationSeconds / 60);
        const seconds = summary.durationSeconds % 60;
        const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        const xpEarned = Math.max(summary.totalReps * 15, 100);

        navigation.navigate('Completion', {
          reps: summary.totalReps,
          xpEarned,
          workoutTime: formattedTime,
          streakDays: 7,
          workoutsToday: 1,
          characterEmoji: '⚔️',
          currentLevel: 1,
          didLevelUp: false,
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

/**
 * TabNavigator: Exports MainTabs with modal stack on top for CameraScreen and CompletionScreen.
 */
export const TabNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: TAB_COLORS.bg },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Camera"
        component={CameraModalScreen}
        options={{
          headerShown: false,
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="WorkoutSession"
        component={CameraModalScreen}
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
    </Stack.Navigator>
  );
};

export const MainTabs = TabNavigator;
export default TabNavigator;

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
  },
  tabEmoji: {
    fontSize: 21,
  },
  tabEmojiActive: {
    opacity: 1,
    transform: [{ scale: 1.05 }],
  },
  tabEmojiInactive: {
    opacity: 0.65,
    transform: [{ scale: 1.0 }],
  },
  dotIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 3,
  },
  dotIndicatorActive: {
    backgroundColor: TAB_COLORS.active,
    shadowColor: TAB_COLORS.active,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.9,
    shadowRadius: 3,
    elevation: 3,
  },
  dotIndicatorHidden: {
    backgroundColor: 'transparent',
  },
});
