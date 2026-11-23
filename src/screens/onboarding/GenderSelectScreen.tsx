import React, { useState, useContext, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Animated,
  ScrollView,
  Dimensions,
} from 'react-native';
import characters, { ALL_CHARACTERS } from '../../constants/characters';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0E0D16',
  surface: '#1E1C2B',
  surfaceLight: '#2A2840',
  accent: '#FF6B4A',
  text: '#FFFFFF',
  textSecondary: '#9B99A9',
  purpleGlow: '#A855F7',
  purpleGlowLight: '#C084FC',
  pinkGlow: '#EC4899',
  pinkGlowLight: '#F472B6',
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

  const maleScale = useRef(new Animated.Value(initialGender === 'male' ? 1.02 : 0.98)).current;
  const femaleScale = useRef(new Animated.Value(initialGender === 'female' ? 1.02 : 0.98)).current;
  const maleGlow = useRef(new Animated.Value(initialGender === 'male' ? 1 : 0)).current;
  const femaleGlow = useRef(new Animated.Value(initialGender === 'female' ? 1 : 0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    animateCards(selectedGender);
    if (context?.setGender) {
      context.setGender(selectedGender);
    }
  }, [selectedGender]);

  const animateCards = (gender: 'male' | 'female') => {
    Animated.parallel([
      Animated.spring(maleScale, {
        toValue: gender === 'male' ? 1.03 : 0.97,
        useNativeDriver: true,
        friction: 6,
        tension: 40,
      }),
      Animated.spring(femaleScale, {
        toValue: gender === 'female' ? 1.03 : 0.97,
        useNativeDriver: true,
        friction: 6,
        tension: 40,
      }),
      Animated.timing(maleGlow, {
        toValue: gender === 'male' ? 1 : 0,
        duration: 220,
        useNativeDriver: false,
      }),
      Animated.timing(femaleGlow, {
        toValue: gender === 'female' ? 1 : 0,
        duration: 220,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleContinue = () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.96, duration: 90, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 90, useNativeDriver: true }),
    ]).start(() => {
      if (context?.setGender) context.setGender(selectedGender);
      if (context?.nextStep) context.nextStep();
      if (navigation?.navigate) navigation.navigate('CharacterSelect');
    });
  };

  const maleBorderColor = maleGlow.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.surfaceLight, COLORS.purpleGlow],
  });

  const femaleBorderColor = femaleGlow.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.surfaceLight, COLORS.pinkGlow],
  });

  const maleCount = characters ? characters.filter((c: any) => c.gender === 'male').length : 12;
  const femaleCount = characters ? characters.filter((c: any) => c.gender === 'female').length : 8;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Step Indicator Header */}
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>STEP 1 / 4</Text>
          </View>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: '25%' }]} />
          </View>
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>AWAKEN YOUR VESSEL</Text>
          <Text style={styles.mainTitle}>Choose Your Path</Text>
          <Text style={styles.subTitle}>
            Select your physiology profile to calibrate your anime transformations, caloric demands, and strength curves.
          </Text>
        </View>

        {/* Cards Section */}
        <View style={styles.cardsContainer}>
          {/* MALE WARRIOR CARD */}
          <TouchableOpacity activeOpacity={0.9} onPress={() => setSelectedGender('male')} style={styles.cardTouchWrapper}>
            <Animated.View
              style={[
                styles.card,
                styles.maleShadow,
                selectedGender === 'male' && styles.maleSelectedShadow,
                { transform: [{ scale: maleScale }], borderColor: maleBorderColor },
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.archetypeBadge, { backgroundColor: '#381652' }]}>
                  <Text style={styles.maleArchetypeText}>🗡️ WARRIOR</Text>
                </View>
                <View style={[styles.radioCircle, selectedGender === 'male' ? { borderColor: COLORS.purpleGlow, backgroundColor: COLORS.purpleGlow } : { borderColor: COLORS.textSecondary }]}>
                  {selectedGender === 'male' && <View style={styles.radioInnerDot} />}
                </View>
              </View>

              <View style={styles.iconHeroContainer}>
                <Text style={styles.heroEmoji}>🗡️</Text>
                <View style={styles.maleAuraRing} />
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>Male Warrior</Text>
                <Text style={styles.cardDescription}>
                  V-Taper aesthetics, upper-body density, explosive compound strength, and athletic mass.
                </Text>
                <View style={styles.tagRow}>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>Hypertrophy</Text></View>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>Power Calisthenics</Text></View>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>{maleCount}+ Avatars</Text></View>
                </View>
              </View>
            </Animated.View>
          </TouchableOpacity>

          {/* FEMALE WARRIOR CARD */}
          <TouchableOpacity activeOpacity={0.9} onPress={() => setSelectedGender('female')} style={styles.cardTouchWrapper}>
            <Animated.View
              style={[
                styles.card,
                styles.femaleShadow,
                selectedGender === 'female' && styles.femaleSelectedShadow,
                { transform: [{ scale: femaleScale }], borderColor: femaleBorderColor },
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.archetypeBadge, { backgroundColor: '#4C1838' }]}>
                  <Text style={styles.femaleArchetypeText}>⚡ WARRIOR</Text>
                </View>
                <View style={[styles.radioCircle, selectedGender === 'female' ? { borderColor: COLORS.pinkGlow, backgroundColor: COLORS.pinkGlow } : { borderColor: COLORS.textSecondary }]}>
                  {selectedGender === 'female' && <View style={styles.radioInnerDot} />}
                </View>
              </View>

              <View style={styles.iconHeroContainer}>
                <Text style={styles.heroEmoji}>⚡</Text>
                <View style={styles.femaleAuraRing} />
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>Female Warrior</Text>
                <Text style={styles.cardDescription}>
                  Hourglass agility, lightning kinetic speed, lean functional muscle, and high-burn conditioning.
                </Text>
                <View style={styles.tagRow}>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>Agile Shred</Text></View>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>Core Reflexes</Text></View>
                  <View style={styles.attributePill}><Text style={styles.attributeText}>{femaleCount}+ Avatars</Text></View>
                </View>
              </View>
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* Motivational Banner */}
        <View style={styles.quoteBox}>
          <Text style={styles.quoteIcon}>⛩️</Text>
          <Text style={styles.quoteText}>
            "Every legend began with a single decision to step past human boundaries."
          </Text>
        </View>

        {/* Bottom Continue Section */}
        <View style={styles.footerSection}>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity activeOpacity={0.85} onPress={handleContinue} style={styles.continueButton}>
              <Text style={styles.continueButtonText}>CONTINUE TO AVATAR</Text>
              <Text style={styles.arrowIcon}>➔</Text>
            </TouchableOpacity>
          </Animated.View>
          <Text style={styles.footerNote}>You can calibrate custom attributes anytime in your profile</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  scrollContainer: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36 },
  header: { marginBottom: 20 },
  stepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#383552',
  },
  stepBadgeText: { color: COLORS.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  progressBarTrack: { height: 6, backgroundColor: COLORS.surfaceLight, borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.accent, borderRadius: 3 },
  titleSection: { marginBottom: 24 },
  eyebrow: { color: COLORS.accent, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 6 },
  mainTitle: { color: COLORS.text, fontSize: 32, fontWeight: '900', letterSpacing: 0.5, marginBottom: 8 },
  subTitle: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 21 },
  cardsContainer: { gap: 18, marginBottom: 22 },
  cardTouchWrapper: { width: '100%' },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.surfaceLight,
    position: 'relative',
    overflow: 'hidden',
  },
  maleShadow: { shadowColor: COLORS.purpleGlow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 3 },
  maleSelectedShadow: { shadowOpacity: 0.8, shadowRadius: 22, elevation: 9 },
  femaleShadow: { shadowColor: COLORS.pinkGlow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 3 },
  femaleSelectedShadow: { shadowOpacity: 0.8, shadowRadius: 22, elevation: 9 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  archetypeBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 },
  maleArchetypeText: { color: COLORS.purpleGlowLight, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  femaleArchetypeText: { color: COLORS.pinkGlowLight, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  radioCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
  radioInnerDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFFFFF' },
  iconHeroContainer: { alignItems: 'center', justifyContent: 'center', height: 66, marginVertical: 4, position: 'relative' },
  heroEmoji: { fontSize: 44, zIndex: 2 },
  maleAuraRing: { position: 'absolute', width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(168, 85, 247, 0.22)', zIndex: 1 },
  femaleAuraRing: { position: 'absolute', width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(236, 72, 153, 0.22)', zIndex: 1 },
  cardBody: { marginTop: 4 },
  cardTitle: { color: COLORS.text, fontSize: 22, fontWeight: '800', marginBottom: 6 },
  cardDescription: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18, marginBottom: 12 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  attributePill: { backgroundColor: COLORS.surfaceLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#37344D' },
  attributeText: { color: '#D1CFDF', fontSize: 11, fontWeight: '600' },
  quoteBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, marginBottom: 22, borderWidth: 1, borderColor: COLORS.surfaceLight },
  quoteIcon: { fontSize: 20, marginRight: 12 },
  quoteText: { color: COLORS.textSecondary, fontSize: 12, fontStyle: 'italic', flex: 1, lineHeight: 18 },
  footerSection: { alignItems: 'center' },
  continueButton: {
    backgroundColor: COLORS.accent,
    width: SCREEN_WIDTH - 40,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 6,
  },
  continueButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', letterSpacing: 1.5, marginRight: 8 },
  arrowIcon: { color: '#FFFFFF', fontSize: 18, fontWeight: '900' },
  footerNote: { color: '#656377', fontSize: 12, marginTop: 10, textAlign: 'center' },
});

export default GenderSelectScreen;
