import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AgeBand, bandFromAge, useAgeBand } from '../../services/ageService';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
  error: '#FF453A',
};

interface AgeSelectScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
  onComplete?: (band: AgeBand) => void;
}

export const AgeSelectScreen: React.FC<AgeSelectScreenProps> = ({
  navigation,
  onComplete,
}) => {
  const { saveAgeBand } = useAgeBand();
  const [ageInput, setAgeInput] = useState('');
  const [blockedUnder13, setBlockedUnder13] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleChangeText = (text: string) => {
    const digitsOnly = text.replace(/[^0-9]/g, '');
    setAgeInput(digitsOnly);
    setBlockedUnder13(false);
    setErrorText(null);
  };

  const handleContinue = async () => {
    const parsed = parseInt(ageInput, 10);
    if (!ageInput || Number.isNaN(parsed) || parsed < 1 || parsed > 120) {
      setErrorText('Please enter a valid age.');
      return;
    }

    const band = bandFromAge(parsed);
    if (band === 'under13') {
      setBlockedUnder13(true);
      setErrorText(null);
      return;
    }

    try {
      setSaving(true);
      await saveAgeBand(band);
      if (onComplete) {
        onComplete(band);
      } else if (navigation?.navigate) {
        navigation.navigate('CharacterSelect');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>AGE CHECK</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '50%' }]} />
            </View>
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.title}>How old are you?</Text>
            <Text style={styles.subtitle}>
              Stored on this device only so AniFit can tailor training options safely.
            </Text>
          </View>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>AGE (YEARS)</Text>
            <TextInput
              style={styles.input}
              value={ageInput}
              onChangeText={handleChangeText}
              keyboardType="number-pad"
              maxLength={3}
              placeholder="e.g. 16"
              placeholderTextColor={COLORS.textMuted}
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />

            {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

            {blockedUnder13 ? (
              <View style={styles.under13Box}>
                <Text style={styles.under13Title}>Ages 13 and up</Text>
                <Text style={styles.under13Body}>
                  AniFit is designed for ages 13 and up. Please come back when you are 13 or older.
                </Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            style={[
              styles.continueButton,
              (!ageInput || saving) && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            activeOpacity={0.88}
            disabled={!ageInput || saving}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 24,
  },
  stepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#261208',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4D220F',
  },
  stepBadgeText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  progressTrack: {
    height: 4,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  titleContainer: {
    marginBottom: 24,
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  inputCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 20,
    marginBottom: 20,
  },
  inputLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  input: {
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '800',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },
  under13Box: {
    marginTop: 14,
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    borderRadius: 14,
    padding: 14,
  },
  under13Title: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  under13Body: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  continueButton: {
    marginTop: 'auto',
    backgroundColor: COLORS.accent,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  continueButtonDisabled: {
    opacity: 0.45,
  },
  continueText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
  },
});

export default AgeSelectScreen;
