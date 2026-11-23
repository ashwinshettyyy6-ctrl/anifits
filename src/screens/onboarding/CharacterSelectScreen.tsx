import React, { useState, useContext, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  FlatList,
  Dimensions,
  TextInput,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Animated,
} from 'react-native';
import characters, { Character } from '../../constants/characters';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.82;
const CARD_MARGIN = 10;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;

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
  crimson: '#FF4A6B',
};

interface CharacterSelectScreenProps {
  navigation?: { navigate: (screen: string) => void; goBack?: () => void };
}

interface CustomCharacterItem {
  isCustom: true;
  id: 'custom';
  name: string;
  archetype: string;
  silhouetteEmoji: string;
  unlockLevel: 0;
}

type CharacterCardItem = (Character & { isCustom?: false }) | CustomCharacterItem;

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({ navigation }) => {
  const onboardingContext = useContext(OnboardingContext);
  const contextHook = useOnboarding ? useOnboarding() : undefined;
  const context = onboardingContext || contextHook;

  const userGender = context?.data?.gender === 'female' ? 'female' : 'male';

  const cardList: CharacterCardItem[] = useMemo(() => {
    const rawList = Array.isArray(characters) ? characters : [];
    const matched = rawList.filter((c: Character) => c.gender === userGender);
    const others = rawList.filter((c: Character) => c.gender !== userGender);
    const curated = [...matched, ...others].slice(0, 7);

    const customItem: CustomCharacterItem = {
      isCustom: true,
      id: 'custom',
      name: 'Custom Warrior',
      archetype: 'Limit Breaker',
      silhouetteEmoji: '⚡',
      unlockLevel: 0,
    };

    return [...curated, customItem];
  }, [userGender]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [customName, setCustomName] = useState('');
  const [customArchetype, setCustomArchetype] = useState('Unshackled Potential');
  const flatListRef = useRef<FlatList>(null);
  const buttonScale = useRef(new Animated.Value(1)).current;

  const activeItem = cardList[activeIndex] || cardList[0];
  const isCustomCard = activeItem?.isCustom === true;
  const isCardLocked = !isCustomCard && (activeItem as Character).unlockLevel > 0;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SNAP_INTERVAL);
    if (index >= 0 && index < cardList.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleChoose = () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(() => {
      if (isCustomCard) {
        const finalName = customName.trim() || 'Custom Warrior';
        if (context?.setCustomCharacter) {
          context.setCustomCharacter({
            id: 'custom-warrior',
            name: finalName,
            archetype: customArchetype,
            description: 'Custom warrior forged through discipline and will',
          });
        }
      } else {
        const char = activeItem as Character;
        if (context?.setCharacter) {
          context.setCharacter(char.id);
        }
      }
      if (context?.nextStep) context.nextStep();
      if (navigation?.navigate) navigation.navigate('PhotoUpload');
    });
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return COLORS.green;
      case 'Intermediate': return COLORS.blue;
      case 'Advanced': return COLORS.purple;
      case 'Elite': return COLORS.crimson;
      default: return COLORS.gold;
    }
  };

  const renderStatBar = (label: string, value: number, fillCol: string) => (
    <View style={styles.statRow} key={label}>
      <View style={styles.statLabelRow}>
        <Text style={styles.statLabelText}>{label}</Text>
        <Text style={[styles.statValueText, { color: fillCol }]}>{value}</Text>
      </View>
      <View style={styles.statTrack}>
        <View style={[styles.statFill, { width: `${Math.min(value, 100)}%`, backgroundColor: fillCol }]} />
      </View>
    </View>
  );

  const renderCard = ({ item }: { item: CharacterCardItem }) => {
    if (item.isCustom) {
      return (
        <View style={[styles.card, styles.customCard]}>
          <View style={styles.cardHeaderRow}>
            <View style={[styles.archetypePill, { backgroundColor: '#3D1B1B', borderColor: COLORS.accent }]}>
              <Text style={[styles.archetypeText, { color: COLORS.accent }]}>⚡ FORGE CUSTOM</Text>
            </View>
            <View style={[styles.diffBadge, { borderColor: COLORS.accent }]}>
              <Text style={[styles.diffText, { color: COLORS.accent }]}>ORIGINAL</Text>
            </View>
          </View>

          <View style={[styles.gradientBanner, { backgroundColor: '#2E1A22' }]}>
            <Text style={styles.bannerEmoji}>⚡</Text>
            <View style={[styles.bannerHalo, { backgroundColor: 'rgba(255, 107, 74, 0.25)' }]} />
          </View>

          <Text style={styles.customHeadline}>Create Custom Warrior</Text>
          <Text style={styles.customPrompt}>Define your avatar identity and custom stats.</Text>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>CHARACTER NAME</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Shadow Monarch, Kage..."
              placeholderTextColor={COLORS.textSecondary}
              value={customName}
              onChangeText={setCustomName}
              maxLength={22}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>ARCHETYPE / DISCIPLINE</Text>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Relentless Brawler"
              placeholderTextColor={COLORS.textSecondary}
              value={customArchetype}
              onChangeText={setCustomArchetype}
              maxLength={26}
            />
          </View>

          <View style={styles.statSection}>
            {renderStatBar('Power', 90, COLORS.accent)}
            {renderStatBar('Speed', 88, COLORS.gold)}
            {renderStatBar('Build', 84, COLORS.purple)}
            {renderStatBar('Endurance', 92, COLORS.green)}
          </View>
        </View>
      );
    }

    const char = item as Character;
    const accent = char.accentColor || COLORS.accent;
    const diffColor = getDifficultyColor(char.difficulty);

    return (
      <View style={[styles.card, { borderColor: accent + '66' }]}>
        <View style={styles.cardHeaderRow}>
          <View style={[styles.archetypePill, { backgroundColor: accent + '22', borderColor: accent }]}>
            <Text style={[styles.archetypeText, { color: accent }]}>{char.archetype.toUpperCase()}</Text>
          </View>
          <View style={[styles.diffBadge, { borderColor: diffColor }]}>
            <Text style={[styles.diffText, { color: diffColor }]}>{char.difficulty}</Text>
          </View>
        </View>

        <View style={[styles.gradientBanner, { backgroundColor: accent + '18' }]}>
          <Text style={styles.bannerEmoji}>{char.silhouetteEmoji || '🗡️'}</Text>
          <View style={[styles.bannerHalo, { backgroundColor: accent + '30' }]} />
        </View>

        <View style={styles.nameBlock}>
          <Text style={styles.characterName}>{char.name}</Text>
          <Text style={styles.animeSubtitle}>{char.anime}</Text>
        </View>

        <View style={styles.statSection}>
          {renderStatBar('Power', char.stats.power, COLORS.crimson)}
          {renderStatBar('Speed', char.stats.speed, COLORS.gold)}
          {renderStatBar('Build', char.stats.build, COLORS.purple)}
          {renderStatBar('Endurance', char.stats.endurance, COLORS.green)}
        </View>

        {char.unlockLevel > 0 && (
          <View style={styles.lockOverlay}>
            <View style={styles.lockContent}>
              <Text style={styles.lockEmoji}>🔒</Text>
              <Text style={styles.lockHeading}>WARRIOR LOCKED</Text>
              <Text style={styles.lockLevelNotice}>Requires Level {char.unlockLevel}</Text>
            </View>
          </View>
        )}
      </View>
    );
  };

  const getButtonLabel = () => {
    if (isCustomCard) {
      return customName.trim() ? `CHOOSE ${customName.toUpperCase()}` : 'CHOOSE CUSTOM';
    }
    const char = activeItem as Character;
    return `CHOOSE ${char?.name?.toUpperCase() || 'AVATAR'}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={styles.mainContainer}>
        <View style={styles.header}>
          <View style={styles.stepBadge}><Text style={styles.stepBadgeText}>STEP 2 / 4</Text></View>
          <View style={styles.progressBarTrack}><View style={[styles.progressBarFill, { width: '50%' }]} /></View>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Who do you want to become?</Text>
          <Text style={styles.subTitle}>Select your spirit avatar to forge a targeted physique and routine.</Text>
        </View>

        <FlatList
          ref={flatListRef}
          data={cardList}
          renderItem={renderCard}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          snapToInterval={SNAP_INTERVAL}
          snapToAlignment="center"
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />

        <View style={styles.paginationDotsContainer}>
          {cardList.map((_, i) => (
            <View key={i} style={[styles.dot, i === activeIndex ? styles.activeDot : styles.inactiveDot]} />
          ))}
        </View>

        <View style={styles.footer}>
          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleChoose}
              disabled={isCardLocked}
              style={[styles.chooseButton, isCardLocked && styles.chooseButtonLocked]}
            >
              <Text style={styles.chooseButtonText}>
                {isCardLocked ? 'LOCKED • ADVANCE LEVEL' : getButtonLabel()}
              </Text>
              {!isCardLocked && <Text style={styles.buttonArrow}>➔</Text>}
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  mainContainer: { flex: 1, paddingVertical: 12 },
  header: { paddingHorizontal: 20, marginBottom: 12 },
  stepBadge: { alignSelf: 'flex-start', backgroundColor: COLORS.surfaceLight, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: '#383552' },
  stepBadgeText: { color: COLORS.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  progressBarTrack: { height: 6, backgroundColor: COLORS.surfaceLight, borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.accent, borderRadius: 3 },
  titleSection: { paddingHorizontal: 20, marginBottom: 12 },
  mainTitle: { color: COLORS.text, fontSize: 25, fontWeight: '900', letterSpacing: 0.3, marginBottom: 4 },
  subTitle: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18 },
  listContent: { paddingHorizontal: 16, alignItems: 'center' },
  card: { width: CARD_WIDTH, backgroundColor: COLORS.surface, borderRadius: 22, padding: 16, marginHorizontal: CARD_MARGIN, borderWidth: 1.5, borderColor: COLORS.surfaceLight, position: 'relative', overflow: 'hidden' },
  customCard: { borderColor: COLORS.accent + '99', backgroundColor: '#1A1826' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  archetypePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  archetypeText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, borderWidth: 1 },
  diffText: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  gradientBanner: { height: 76, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginVertical: 3, position: 'relative' },
  bannerEmoji: { fontSize: 44, zIndex: 2 },
  bannerHalo: { position: 'absolute', width: 70, height: 70, borderRadius: 35, zIndex: 1 },
  nameBlock: { marginVertical: 4 },
  characterName: { color: COLORS.text, fontSize: 22, fontWeight: '900', letterSpacing: 0.4 },
  animeSubtitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '600', marginTop: 1 },
  statSection: { marginTop: 4, gap: 5 },
  statRow: { marginBottom: 1 },
  statLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  statLabelText: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '700' },
  statValueText: { fontSize: 11, fontWeight: '900' },
  statTrack: { height: 5, backgroundColor: COLORS.surfaceLight, borderRadius: 3, overflow: 'hidden' },
  statFill: { height: '100%', borderRadius: 3 },
  lockOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(14, 13, 22, 0.88)', justifyContent: 'center', alignItems: 'center', borderRadius: 22 },
  lockContent: { alignItems: 'center', backgroundColor: COLORS.surfaceLight, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 16, borderWidth: 1, borderColor: '#4A466A' },
  lockEmoji: { fontSize: 24, marginBottom: 4 },
  lockHeading: { color: COLORS.text, fontSize: 14, fontWeight: '900', letterSpacing: 1.5 },
  lockLevelNotice: { color: COLORS.accent, fontSize: 12, marginTop: 4, fontWeight: '600' },
  customHeadline: { color: COLORS.text, fontSize: 19, fontWeight: '900', marginTop: 2 },
  customPrompt: { color: COLORS.textSecondary, fontSize: 11, lineHeight: 15, marginVertical: 3 },
  fieldContainer: { marginTop: 5 },
  fieldLabel: { color: COLORS.textSecondary, fontSize: 10, fontWeight: '800', letterSpacing: 0.8, marginBottom: 2 },
  textInput: { backgroundColor: COLORS.surfaceLight, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, color: COLORS.text, fontSize: 13, borderWidth: 1, borderColor: '#393652' },
  paginationDotsContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 12, gap: 6 },
  dot: { height: 6, borderRadius: 3 },
  activeDot: { width: 22, backgroundColor: COLORS.accent },
  inactiveDot: { width: 6, backgroundColor: COLORS.surfaceLight },
  footer: { paddingHorizontal: 20, marginTop: 12 },
  chooseButton: { backgroundColor: COLORS.accent, height: 52, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 14, elevation: 6 },
  chooseButtonLocked: { backgroundColor: '#383548', shadowOpacity: 0 },
  chooseButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900', letterSpacing: 1.2, marginRight: 8 },
  buttonArrow: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
});

export default CharacterSelectScreen;
