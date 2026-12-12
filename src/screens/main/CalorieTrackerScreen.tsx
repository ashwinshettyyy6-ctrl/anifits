import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1A1A20',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

export const CalorieTrackerScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const handleLockedTap = () => {
    Alert.alert(
      'AI Calorie Tracker Locked',
      'This feature requires an AI Vision API integration and will be unlocked in a future update.'
    );
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      <StatusBar barStyle="light-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calorie Tracker</Text>
        <View style={styles.lockPill}>
          <Text style={styles.lockPillText}>LOCKED</Text>
        </View>
      </View>

      {/* Main Locked State */}
      <View style={styles.centerContent}>
        <View style={styles.lockCircleOuter}>
          <View style={styles.lockCircleInner}>
            <Text style={styles.lockEmoji}>CAL</Text>
          </View>
        </View>

        <Text style={styles.title}>AI Calorie Tracker</Text>
        <Text style={styles.subtitle}>
          Meal scanning coming soon.
        </Text>

        {/* Dimmed Locked Preview Card */}
        <View style={styles.previewCard}>
          <View style={styles.previewRow}>
            <View style={styles.macroBox}>
              <Text style={styles.macroValue}>---</Text>
              <Text style={styles.macroLabel}>KCAL</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.macroBox}>
              <Text style={styles.macroValue}>--g</Text>
              <Text style={styles.macroLabel}>PROTEIN</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.macroBox}>
              <Text style={styles.macroValue}>--g</Text>
              <Text style={styles.macroLabel}>CARBS</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.macroBox}>
              <Text style={styles.macroValue}>--g</Text>
              <Text style={styles.macroLabel}>FATS</Text>
            </View>
          </View>
        </View>

        {/* Locked CTA */}
        <TouchableOpacity
          style={styles.lockedBtn}
          onPress={handleLockedTap}
          activeOpacity={0.75}
        >
          <Text style={styles.lockedBtnText}>Coming Soon</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 28,
    paddingBottom: 96,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '900',
  },
  lockPill: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  lockPillText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  lockCircleOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: 'rgba(255, 94, 30, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 30, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  lockCircleInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockEmoji: {
    fontSize: 30,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginBottom: 26,
    paddingHorizontal: 10,
  },
  previewCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 18,
    paddingHorizontal: 12,
    opacity: 0.55,
    marginBottom: 24,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  macroBox: {
    flex: 1,
    alignItems: 'center',
  },
  macroValue: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 3,
  },
  macroLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  lockedBtn: {
    width: '100%',
    height: 50,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedBtnText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});

export default CalorieTrackerScreen;
