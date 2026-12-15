import React from 'react';
import { View, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { OnboardingProvider } from '../contexts/OnboardingContext';
import { useAgeBand } from '../services/ageService';

// Auth screens
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';

// Onboarding screens
import GenderSelectScreen from '../screens/onboarding/GenderSelectScreen';
import AgeSelectScreen from '../screens/onboarding/AgeSelectScreen';
import CharacterSelectScreen from '../screens/onboarding/CharacterSelectScreen';
import TrainingLocationScreen from '../screens/onboarding/TrainingLocationScreen';
import PhotoUploadScreen from '../screens/onboarding/PhotoUploadScreen';
import TransformationPlanScreen from '../screens/onboarding/TransformationPlanScreen';

// Main Tabs Navigator
import TabNavigator from './TabNavigator';

// Type definitions for Auth stack routes
export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

// Type definitions for Onboarding stack routes
export type OnboardingStackParamList = {
  GenderSelect: undefined;
  AgeSelect: undefined;
  CharacterSelect: undefined;
  TrainingLocation: undefined;
  PhotoUpload: undefined;
  TransformationPlan: undefined;
};

// Navigation stacks
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();

/**
 * Auth Navigator:
 * Unauthenticated flow containing Login and SignUp screens without headers.
 */
export const AuthNavigator: React.FC = () => {
  return (
    <AuthStack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: '#0A0A0C' },
      }}
    >
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="SignUp" component={SignUpScreen} />
    </AuthStack.Navigator>
  );
};

/**
 * Onboarding Navigator:
 * First-time setup flow wrapped in OnboardingProvider.
 * All headers and swipe back gestures are disabled to enforce sequence.
 */
export const OnboardingNavigator: React.FC = () => {
  return (
    <OnboardingProvider>
      <OnboardingStack.Navigator
        initialRouteName="GenderSelect"
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#0A0A0C' },
        }}
      >
        <OnboardingStack.Screen
          name="GenderSelect"
          component={GenderSelectScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
        <OnboardingStack.Screen
          name="AgeSelect"
          component={AgeSelectScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
        <OnboardingStack.Screen
          name="CharacterSelect"
          component={CharacterSelectScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
        <OnboardingStack.Screen
          name="TrainingLocation"
          component={TrainingLocationScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
        <OnboardingStack.Screen
          name="PhotoUpload"
          component={PhotoUploadScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
        <OnboardingStack.Screen
          name="TransformationPlan"
          component={TransformationPlanScreen}
          options={{ gestureEnabled: false, headerShown: false }}
        />
      </OnboardingStack.Navigator>
    </OnboardingProvider>
  );
};

/**
 * RootNavigator:
 * Conditionally renders:
 * 1. Dark loading indicator while auth is resolving
 * 2. AuthStack when user is not authenticated
 * 3. OnboardingStack wrapped in OnboardingProvider when onboarding_completed is false
 * 4. MainTabs (TabNavigator) when user is authenticated and onboarding is finished
 */
export const RootNavigator: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const { ageBand, loading: ageLoading } = useAgeBand();

  if (loading || ageLoading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#FF6B4A" />
      </View>
    );
  }

  // 1. Not signed in: Auth Stack
  if (!user) {
    return <AuthNavigator />;
  }

  // 2. Signed in, but onboarding not yet completed: Onboarding Stack
  if (!profile?.onboarding_completed) {
    return <OnboardingNavigator />;
  }

  // 3. Returning user or guest without stored age band: full-screen age gate before tabs
  if (!ageBand || ageBand === 'under13') {
    return <AgeSelectScreen />;
  }

  // 4. Authenticated, onboarded, and age-verified: Main Tabs
  return (
    <OnboardingProvider>
      <TabNavigator />
    </OnboardingProvider>
  );
};

export default RootNavigator;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0E0D16',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
