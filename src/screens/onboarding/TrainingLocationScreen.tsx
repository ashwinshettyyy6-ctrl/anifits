import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  TrainingLocation,
  useTrainingLocation,
} from '../../services/trainingLocationService';

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#222228',
};

interface TrainingLocationScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
}

export const TrainingLocationScreen: React.FC<TrainingLocationScreenProps> = ({
  navigation,
}) => {
  const { trainingLocation, saveTrainingLocation } = useTrainingLocation();
  const [selected, setSelected] = useState<TrainingLocation>(trainingLocation);
  const [saving, setSaving] = useState(false);

  const handleContinue = async () => {
    try {
      setSaving(true);
      await saveTrainingLocation(selected);
      if (navigation?.navigate) {
        navigation.navigate('TransformationPlan');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>TRAINING LOCATION</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '85%' }]} />
          </View>
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Where do you train?</Text>
          <Text style={styles.subtitle}>
            Pick your main workout environment. You can change this anytime in Profile.
          </Text>
        </View>

        <View style={styles.cardsColumn}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => setSelected('home')}
            style={[styles.card, selected === 'home' && styles.cardActive]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>🏠 House / Home</Text>
              <View style={[styles.radioDot, selected === 'home' && styles.radioDotActive]}>
                {selected === 'home' && <View style={styles.radioInner} />}
              </View>
            </View>
            <Text style={styles.cardDesc}>
              Bodyweight and minimal-space workouts designed for training at home.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => setSelected('gym')}
            style={[styles.card, selected === 'gym' && styles.cardActive]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>🏋️ Gym</Text>
              <View style={[styles.radioDot, selected === 'gym' && styles.radioDotActive]}>
                {selected === 'gym' && <View style={styles.radioInner} />}
              </View>
            </View>
            <Text style={styles.cardDesc}>
              Equipment and strength-focused exercises built for a gym setup.
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.continueButton, saving && styles.continueButtonDisabled]}
          onPress={handleContinue}
          activeOpacity={0.88}
          disabled={saving}
        >
          <Text style={styles.continueText}>Continue</Text>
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
  cardsColumn: {
    gap: 14,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 20,
  },
  cardActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#1B110D',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '900',
  },
  cardDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  radioDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDotActive: {
    borderColor: COLORS.accent,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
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
    opacity: 0.5,
  },
  continueText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
  },
});

export default TrainingLocationScreen;
