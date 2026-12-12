import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E', // Athletic Yellow
  accentDark: '#E6A500',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

interface GenderSelectScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
}

export const GenderSelectScreen: React.FC<GenderSelectScreenProps> = ({ navigation }) => {
  const onboardingContext = useContext(OnboardingContext);
  const contextHook = useOnboarding ? useOnboarding() : undefined;
  const context = onboardingContext || contextHook;

  const initialGender = context?.data?.gender === 'female' ? 'female' : 'male';
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>(initialGender);

  const handleSelect = (gender: 'male' | 'female') => {
    setSelectedGender(gender);
    if (context?.setGender) {
      context.setGender(gender);
    }
  };

  const handleContinue = () => {
    if (context?.setGender) context.setGender(selectedGender);
    if (context?.nextStep) context.nextStep();
    if (navigation?.navigate) navigation.navigate('CharacterSelect');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Step Indicator */}
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>STEP 1 OF 3</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '33%' }]} />
          </View>
        </View>

        {/* Minimal Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Select Body Type</Text>
        </View>

        {/* 2 Clean Minimal Cards */}
        <View style={styles.cardsRow}>
          {/* MALE OPTION */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => handleSelect('male')}
            style={[
              styles.card,
              selectedGender === 'male' && styles.cardActive,
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTag}>M</Text>
              <View
                style={[
                  styles.radioDot,
                  selectedGender === 'male' && styles.radioDotActive,
                ]}
              >
                {selectedGender === 'male' && <View style={styles.radioInner} />}
              </View>
            </View>
            <Text style={styles.cardTitle}>Male</Text>
            <Text style={styles.cardMeta}>20 Characters</Text>
            <View style={styles.tagsContainer}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Toji</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Zoro</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Saitama</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Goku</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* FEMALE OPTION */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => handleSelect('female')}
            style={[
              styles.card,
              selectedGender === 'female' && styles.cardActive,
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTag}>F</Text>
              <View
                style={[
                  styles.radioDot,
                  selectedGender === 'female' && styles.radioDotActive,
                ]}
              >
                {selectedGender === 'female' && <View style={styles.radioInner} />}
              </View>
            </View>
            <Text style={styles.cardTitle}>Female</Text>
            <Text style={styles.cardMeta}>10 Characters</Text>
            <View style={styles.tagsContainer}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Maki</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Yoruichi</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Mirko</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Yor</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Footer Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleContinue}
            style={styles.continueButton}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
            <Text style={styles.arrowIcon}>➔</Text>
          </TouchableOpacity>
        </View>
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
    paddingHorizontal: 22,
    paddingTop: Platform.OS === 'android' ? 24 : 12,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  header: {
    marginBottom: 20,
  },
  stepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    marginBottom: 10,
  },
  stepBadgeText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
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
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  cardsRow: {
    gap: 16,
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 20,
  },
  cardActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#19110B',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTag: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '900',
  },
  radioDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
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
  cardTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  cardMeta: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 14,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    paddingTop: 16,
  },
  continueButton: {
    backgroundColor: COLORS.accent,
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  continueButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginRight: 8,
  },
  arrowIcon: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
  },
});

export default GenderSelectScreen;
