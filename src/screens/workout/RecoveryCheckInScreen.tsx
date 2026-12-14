import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

const RECOVERY_DURATION_SEC = 60;

const RECOVERY_CUES = [
  'Slow deep belly breathing',
  'Neck & shoulder rolls',
  'Gentle quad & hamstring stretch',
  'Child’s pose & spine release',
];

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  success: '#34C759',
  border: '#222228',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
};

export interface RecoveryCheckInScreenProps {
  onBack?: () => void;
  onComplete?: () => void;
}

export const RecoveryCheckInScreen: React.FC<RecoveryCheckInScreenProps> = ({
  onBack,
  onComplete,
}) => {
  const [remaining, setRemaining] = useState<number>(RECOVERY_DURATION_SEC);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const completedRef = useRef<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    if (remaining <= 0) {
      if (!completedRef.current) {
        completedRef.current = true;
        if (Platform.OS !== 'web') {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        }
        onComplete?.();
      }
      return;
    }
    const t = setTimeout(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearTimeout(t);
  }, [remaining, isPaused, onComplete]);

  const cueIdx = Math.min(
    RECOVERY_CUES.length - 1,
    Math.floor((RECOVERY_DURATION_SEC - remaining) / 15)
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => onBack?.()} activeOpacity={0.75}>
          <Text style={styles.iconBtnText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recovery Check-in</Text>
        <View style={{ width: 38 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>60s MOBILITY & REST</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cueLabel}>CURRENT STRETCH</Text>
          <Text style={styles.cueTitle}>{RECOVERY_CUES[cueIdx]}</Text>
          <Text style={styles.timerText}>{remaining}s</Text>
          <Text style={styles.subText}>
            Take it easy. Completing this 60-second stretch records your recovery day and awards +20 XP.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.pauseBtn}
          onPress={() => setIsPaused((p) => !p)}
          activeOpacity={0.85}
        >
          <Text style={styles.pauseBtnText}>{isPaused ? 'Resume' : 'Pause'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 16,
  },
  badgeText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  cueLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  cueTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 12,
  },
  timerText: {
    color: COLORS.accent,
    fontSize: 44,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    marginBottom: 12,
  },
  subText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  pauseBtn: {
    backgroundColor: COLORS.accent,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseBtnText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '900',
  },
});

export default RecoveryCheckInScreen;
