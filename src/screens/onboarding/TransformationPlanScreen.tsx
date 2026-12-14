import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCharacterById, getCharacterImageSource, ALL_CHARACTERS } from '../../constants/characters';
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

interface TransformationPlanScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    replace?: (screen: string) => void;
  };
}

export const TransformationPlanScreen: React.FC<TransformationPlanScreenProps> = ({ navigation }) => {
  const onboardingContext = useContext(OnboardingContext);
  const contextHook = useOnboarding ? useOnboarding() : undefined;
  const context = onboardingContext || contextHook;

  const [saving, setSaving] = useState(false);

  const characterId = context?.data?.selected_character_id || 'toji-zenin';
  const character = getCharacterById(characterId) || ALL_CHARACTERS[0];

  const handleStart = async () => {
    try {
      setSaving(true);
      // completeOnboarding sets profile.onboarding_completed = true
      // RootNavigator then auto-navigates to TabNavigator — no manual navigate needed
      if (context?.completeOnboarding) {
        await context.completeOnboarding();
      }
      // Fallback: if navigator is available try to navigate (guest / offline mode)
      if (navigation?.navigate) {
        navigation.navigate('MainTabs' as any);
      }
    } catch (e) {
      // Even on error, try to continue
      if (navigation?.navigate) navigation.navigate('MainTabs' as any);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Step Indicator Header */}
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>STEP 3 OF 3</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>12-Week Plan</Text>
          <Text style={styles.subtitle}>
            Built around {character.name}'s training style.
          </Text>
        </View>

        {/* Selected Character Hero Card */}
        <View style={styles.heroCard}>
          <Image
            source={getCharacterImageSource(character)}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{character.anime.toUpperCase()}</Text>
            </View>
            <Text style={styles.heroName}>{character.name}</Text>
            <Text style={styles.heroArchetype}>{character.archetype}</Text>
          </View>
        </View>

        {/* 3 Metric Pills */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>12</Text>
            <Text style={styles.metricLabel}>WEEKS</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>4</Text>
            <Text style={styles.metricLabel}>DAYS / WK</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>DAY 1</Text>
            <Text style={styles.metricLabel}>START</Text>
          </View>
        </View>

        {/* 3 Training Phases */}
        <View style={styles.phasesSection}>
          <Text style={styles.sectionHeader}>ROADMAP</Text>

          <View style={styles.phaseItem}>
            <View style={styles.phaseNumberBadge}>
              <Text style={styles.phaseNumber}>01</Text>
            </View>
            <View style={styles.phaseInfo}>
              <Text style={styles.phaseName}>Foundation</Text>
              <Text style={styles.phaseDetails}>Weeks 1–4 · Form & joints</Text>
            </View>
          </View>

          <View style={styles.phaseItem}>
            <View style={[styles.phaseNumberBadge, styles.phaseActiveBadge]}>
              <Text style={[styles.phaseNumber, styles.phaseActiveNumber]}>02</Text>
            </View>
            <View style={styles.phaseInfo}>
              <Text style={styles.phaseName}>Volume</Text>
              <Text style={styles.phaseDetails}>Weeks 5–8 · Strength overload</Text>
            </View>
          </View>

          <View style={styles.phaseItem}>
            <View style={styles.phaseNumberBadge}>
              <Text style={styles.phaseNumber}>03</Text>
            </View>
            <View style={styles.phaseInfo}>
              <Text style={styles.phaseName}>Peak</Text>
              <Text style={styles.phaseDetails}>Weeks 9–12 · Speed & power</Text>
            </View>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleStart}
          disabled={saving}
          style={styles.startButton}
        >
          {saving ? (
            <ActivityIndicator color="#000000" size="small" />
          ) : (
            <>
              <Text style={styles.startButtonText}>Begin Regimen</Text>
              <Text style={styles.arrowIcon}>➔</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: Platform.OS === 'android' ? 24 : 12,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 16,
  },
  stepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    marginBottom: 8,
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
  titleSection: {
    marginBottom: 20,
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  heroCard: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 18,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 10, 12, 0.45)',
  },
  heroContent: {
    position: 'absolute',
    bottom: 16,
    left: 18,
    right: 18,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.accent,
    marginBottom: 4,
  },
  heroBadgeText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroName: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '900',
  },
  heroArchetype: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  metricCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    alignItems: 'center',
  },
  metricValue: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 2,
  },
  metricLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  phasesSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginBottom: 24,
  },
  sectionHeader: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  phaseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  phaseNumberBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  phaseActiveBadge: {
    backgroundColor: '#261208',
    borderColor: '#4D220F',
  },
  phaseNumber: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '800',
  },
  phaseActiveNumber: {
    color: COLORS.accent,
  },
  phaseInfo: {
    flex: 1,
  },
  phaseName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  phaseDetails: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  startButton: {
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
  startButtonText: {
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

export default TransformationPlanScreen;
