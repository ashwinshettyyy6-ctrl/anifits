import React, { useContext, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import characters, { getCharacterById, Character } from '../../constants/characters';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0E0D16',
  surface: '#1E1C2B',
  surfaceLight: '#2A2840',
  accent: '#FF6B4A',
  text: '#FFFFFF',
  textSecondary: '#9B99A9',
  border: '#2E2C3F',
  green: '#4AFF8B',
  blue: '#6FB4FF',
  purple: '#B98CFF',
  gold: '#FFC24A',
};

const PHASES = [
  { name: 'Foundation', weeks: [1, 2, 3, 4], color: '#6FB4FF', tag: 'BASE ADAPTATION' },
  { name: 'Build', weeks: [5, 6, 7, 8], color: '#B98CFF', tag: 'DENSITY & HYPERTROPHY' },
  { name: 'Peak', weeks: [9, 10, 11, 12], color: '#FF6B4A', tag: 'LIMIT BREAKER' },
];

const WEEK_THEMES = [
  'Kinetic Alignment & Mobility',
  'Compound Form & Torque',
  'Volume Acclimation',
  'Stamina & Work Capacity',
  'Mechanical Tension Overload',
  'Explosive Power Bursts',
  'Metabolic Stress Conditioning',
  'Progressive Threshold Surge',
  'Peak Muscle Density & Core',
  'High-Speed Finisher Complexes',
  'Limit Shattering Protocol',
  'Final Warrior Benchmark',
];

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

  const data = context?.data || {};
  const [loading, setLoading] = useState(false);
  const buttonScale = useRef(new Animated.Value(1)).current;

  // Resolve selected character
  const selectedCharId = data.selected_character_id || (data as any).selectedCharacterId;
  const character: Character | null =
    (selectedCharId && getCharacterById ? getCharacterById(selectedCharId) : null) ||
    (characters ? characters.find((c: any) => c.id === selectedCharId) : null) ||
    (characters ? characters[0] : null);

  const charName = data.custom_character?.name || (data as any).customCharacterName || character?.name || 'Anime Warrior';
  const charEmoji = character?.silhouetteEmoji || '⚔️';
  const charColor = character?.accentColor || COLORS.accent;
  const charArchetype = data.custom_character?.archetype || character?.archetype || 'The Sorcerer Killer';

  const userPhoto = data.body_photo_url || (data as any).bodyPhotoUri || null;

  const handleBegin = async () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(async () => {
      try {
        setLoading(true);
        if (context?.completeOnboarding) {
          const res = await context.completeOnboarding();
          if (res?.error) {
            Alert.alert('Onboarding Notice', 'Saved local progress! Moving forward.');
          }
        }
        if (navigation?.replace) {
          navigation.replace('Main');
        } else if (navigation?.navigate) {
          navigation.navigate('Main');
        }
      } catch (err: any) {
        if (navigation?.replace) {
          navigation.replace('Main');
        } else if (navigation?.navigate) {
          navigation.navigate('Main');
        }
      } finally {
        setLoading(false);
      }
    });
  };

  const renderWeekCard = ({ item: week }: { item: number }) => {
    const phase = PHASES.find((p) => p.weeks.includes(week)) || PHASES[0];
    const isFirst = week === 1;

    return (
      <View
        style={[
          styles.weekCard,
          { borderColor: phase.color + '44' },
          isFirst && { borderColor: phase.color, borderWidth: 2 },
        ]}
      >
        <View style={styles.weekCardHeader}>
          <Text style={[styles.weekNumberText, { color: phase.color }]}>WEEK {week}</Text>
          <View style={[styles.phaseMiniBadge, { backgroundColor: phase.color + '22' }]}>
            <Text style={[styles.phaseMiniText, { color: phase.color }]}>{phase.name}</Text>
          </View>
        </View>

        <Text style={styles.weekThemeTitle}>{WEEK_THEMES[week - 1]}</Text>

        <View style={styles.weekDivider} />

        <View style={styles.weekMetaRow}>
          <Text style={styles.weekMetaLabel}>PROTOCOL</Text>
          <Text style={styles.weekMetaValue}>{phase.tag}</Text>
        </View>

        {isFirst && (
          <View style={[styles.activeWeekBanner, { backgroundColor: phase.color }]}>
            <Text style={styles.activeWeekBannerText}>⚡ READY TO BEGIN</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Step Header */}
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>STEP 4 / 4</Text>
          </View>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: '100%' }]} />
          </View>
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.eyebrow}>AI-GENERATED BLUEPRINT</Text>
          <Text style={styles.mainTitle}>YOUR TRANSFORMATION PLAN</Text>
          <Text style={styles.subTitle}>
            Comprehensive 12-week kinetic adaptation designed to transform your baseline into {charName}.
          </Text>
        </View>

        {/* Before / After Comparison */}
        <View style={styles.comparisonContainer}>
          {/* User Baseline Card */}
          <View style={styles.comparisonCard}>
            <Text style={styles.comparisonLabel}>CURRENT BASELINE</Text>
            <View style={styles.comparisonFrame}>
              {userPhoto ? (
                <Image source={{ uri: userPhoto }} style={styles.comparisonImage} resizeMode="cover" />
              ) : (
                <View style={styles.comparisonPlaceholder}>
                  <Text style={styles.placeholderEmoji}>🧍</Text>
                  <Text style={styles.placeholderText}>Baseline Scanned</Text>
                </View>
              )}
              <View style={styles.baselineOverlayPill}>
                <Text style={styles.baselinePillText}>LEVEL 1</Text>
              </View>
            </View>
          </View>

          {/* Clash Badge */}
          <View style={styles.clashBadgeContainer}>
            <View style={styles.clashCircle}>
              <Text style={styles.clashText}>VS</Text>
            </View>
          </View>

          {/* Target Character Card */}
          <View style={styles.comparisonCard}>
            <Text style={[styles.comparisonLabel, { color: charColor }]}>TARGET AVATAR</Text>
            <View style={[styles.comparisonFrame, { borderColor: charColor + '66' }]}>
              <View style={[styles.targetAvatarBg, { backgroundColor: charColor + '15' }]}>
                <Text style={styles.targetEmoji}>{charEmoji}</Text>
                <Text style={[styles.targetNameText, { color: charColor }]} numberOfLines={1}>
                  {charName}
                </Text>
                <Text style={styles.targetArchetypeText} numberOfLines={1}>
                  {charArchetype}
                </Text>
              </View>
              <View style={[styles.targetOverlayPill, { backgroundColor: charColor }]}>
                <Text style={styles.targetPillText}>MAX AWAKEN</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Gap Analysis Cards */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>GAP ANALYSIS METRICS</Text>
          <Text style={styles.sectionAccentNotice}>3 KEY CALIBRATIONS</Text>
        </View>

        <View style={styles.gapGrid}>
          {/* Card 1 */}
          <View style={styles.gapCard}>
            <View style={styles.gapTopRow}>
              <Text style={styles.gapEmoji}>🔱</Text>
              <Text style={[styles.gapDeltaText, { color: COLORS.accent }]}>+35% OVERLOAD</Text>
            </View>
            <Text style={styles.gapHeading}>V-Taper & Deltoids</Text>
            <Text style={styles.gapBody}>
              Prioritizing weighted pull-ups and lateral torque sets to build your upper frame ratio.
            </Text>
          </View>

          {/* Card 2 */}
          <View style={styles.gapCard}>
            <View style={styles.gapTopRow}>
              <Text style={styles.gapEmoji}>⚡</Text>
              <Text style={[styles.gapDeltaText, { color: COLORS.green }]}>-8% TARGET SHRED</Text>
            </View>
            <Text style={styles.gapHeading}>Body Composition</Text>
            <Text style={styles.gapBody}>
              High-intensity explosive circuits to incinerate fat reserves and reveal razor-sharp core definition.
            </Text>
          </View>

          {/* Card 3 */}
          <View style={styles.gapCard}>
            <View style={styles.gapTopRow}>
              <Text style={styles.gapEmoji}>💥</Text>
              <Text style={[styles.gapDeltaText, { color: COLORS.purple }]}>+42% ENDURANCE</Text>
            </View>
            <Text style={styles.gapHeading}>Kinetic Power & Speed</Text>
            <Text style={styles.gapBody}>
              Plyometric sprints and core rotation complexes to replicate authentic anime reflexes.
            </Text>
          </View>
        </View>

        {/* 12-Week Plan Horizontal Scroll */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>12-WEEK TRAINING PROGRAM</Text>
          <Text style={styles.sectionAccentNotice}>3 STRATEGIC PHASES</Text>
        </View>

        {/* Phase Legend Pills */}
        <View style={styles.phaseLegendRow}>
          {PHASES.map((p) => (
            <View key={p.name} style={[styles.phaseLegendPill, { backgroundColor: p.color + '18' }]}>
              <View style={[styles.phaseLegendDot, { backgroundColor: p.color }]} />
              <Text style={[styles.phaseLegendText, { color: p.color }]}>
                {p.name.toUpperCase()} (W{p.weeks[0]}-{p.weeks[p.weeks.length - 1]})
              </Text>
            </View>
          ))}
        </View>

        {/* Horizontal FlatList */}
        <FlatList
          data={Array.from({ length: 12 }, (_, i) => i + 1)}
          renderItem={renderWeekCard}
          keyExtractor={(item) => `week-${item}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weeksListContent}
        />

        {/* Bottom CTA */}
        <View style={styles.footerSection}>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleBegin}
              disabled={loading}
              style={[styles.beginButton, { shadowColor: charColor }]}
            >
              {loading ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <Text style={styles.beginButtonText}>INITIALIZING TRAINING...</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.beginButtonText}>LET'S BEGIN ⚔️</Text>
                  <Text style={styles.beginButtonArrow}>➔</Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>
          <Text style={styles.footerSubtext}>12-week roadmap synced with your daily workouts</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 },
  header: { marginBottom: 16 },
  stepBadge: { alignSelf: 'flex-start', backgroundColor: COLORS.surfaceLight, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: '#383552' },
  stepBadgeText: { color: COLORS.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  progressBarTrack: { height: 6, backgroundColor: COLORS.surfaceLight, borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.accent, borderRadius: 3 },
  titleSection: { marginBottom: 20 },
  eyebrow: { color: COLORS.accent, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 4 },
  mainTitle: { color: COLORS.text, fontSize: 28, fontWeight: '900', letterSpacing: 0.5, marginBottom: 6 },
  subTitle: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18 },
  comparisonContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  comparisonCard: { width: (SCREEN_WIDTH - 76) / 2 },
  comparisonLabel: { color: COLORS.textSecondary, fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 6, textAlign: 'center' },
  comparisonFrame: { height: 160, backgroundColor: COLORS.surface, borderRadius: 18, borderWidth: 1.5, borderColor: COLORS.surfaceLight, overflow: 'hidden', position: 'relative' },
  comparisonImage: { width: '100%', height: '100%' },
  comparisonPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 12 },
  placeholderEmoji: { fontSize: 44, marginBottom: 4 },
  placeholderText: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '600' },
  baselineOverlayPill: { position: 'absolute', bottom: 8, alignSelf: 'center', backgroundColor: 'rgba(14, 13, 22, 0.85)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, borderWidth: 1, borderColor: '#37344E' },
  baselinePillText: { color: COLORS.text, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  clashBadgeContainer: { width: 36, alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  clashCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.5, shadowRadius: 6, elevation: 5 },
  clashText: { color: '#FFFFFF', fontSize: 11, fontWeight: '900' },
  targetAvatarBg: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 8 },
  targetEmoji: { fontSize: 42, marginBottom: 4 },
  targetNameText: { fontSize: 13, fontWeight: '800', textAlign: 'center' },
  targetArchetypeText: { color: COLORS.textSecondary, fontSize: 9, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  targetOverlayPill: { position: 'absolute', bottom: 8, alignSelf: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  targetPillText: { color: '#FFFFFF', fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { color: COLORS.text, fontSize: 13, fontWeight: '800', letterSpacing: 1.2 },
  sectionAccentNotice: { color: COLORS.accent, fontSize: 10, fontWeight: '700', letterSpacing: 0.8 },
  gapGrid: { gap: 10, marginBottom: 24 },
  gapCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.surfaceLight },
  gapTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  gapEmoji: { fontSize: 18 },
  gapDeltaText: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  gapHeading: { color: COLORS.text, fontSize: 15, fontWeight: '800', marginBottom: 3 },
  gapBody: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 16 },
  phaseLegendRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  phaseLegendPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  phaseLegendDot: { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  phaseLegendText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  weeksListContent: { gap: 10, paddingBottom: 6 },
  weekCard: { width: 160, backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.surfaceLight, marginRight: 10, position: 'relative' },
  weekCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  weekNumberText: { fontSize: 13, fontWeight: '900' },
  phaseMiniBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  phaseMiniText: { fontSize: 9, fontWeight: '800' },
  weekThemeTitle: { color: COLORS.text, fontSize: 13, fontWeight: '800', minHeight: 34, lineHeight: 17 },
  weekDivider: { height: 1, backgroundColor: COLORS.surfaceLight, marginVertical: 8 },
  weekMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  weekMetaLabel: { color: COLORS.textSecondary, fontSize: 9, fontWeight: '700' },
  weekMetaValue: { color: COLORS.text, fontSize: 9, fontWeight: '700' },
  activeWeekBanner: { marginTop: 10, borderRadius: 6, paddingVertical: 4, alignItems: 'center' },
  activeWeekBannerText: { color: '#FFFFFF', fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  footerSection: { marginTop: 22, alignItems: 'center' },
  beginButton: { backgroundColor: COLORS.accent, width: SCREEN_WIDTH - 40, height: 56, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.5, shadowRadius: 16, elevation: 7 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  beginButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', letterSpacing: 1.5, marginRight: 8 },
  beginButtonArrow: { color: '#FFFFFF', fontSize: 18, fontWeight: '900' },
  footerSubtext: { color: '#6A687D', fontSize: 12, marginTop: 10, textAlign: 'center' },
});

export default TransformationPlanScreen;
