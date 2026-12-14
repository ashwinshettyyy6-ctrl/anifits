import React, { useState, useContext, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  Dimensions,
  Image,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import characters, { Character, getCharacterImageSource } from '../../constants/characters';
import OnboardingContext, { useOnboarding } from '../../contexts/OnboardingContext';
import { useAgeBand } from '../../services/ageService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.84;
const CARD_MARGIN = 8;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;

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

interface CharacterSelectScreenProps {
  navigation?: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({ navigation }) => {
  const onboardingContext = useContext(OnboardingContext);
  const contextHook = useOnboarding ? useOnboarding() : undefined;
  const context = onboardingContext || contextHook;
  const { isMinor } = useAgeBand();

  const userGender = context?.data?.gender === 'female' ? 'female' : 'male';

  const characterList: Character[] = useMemo(() => {
    const rawList = Array.isArray(characters) ? characters : [];
    return rawList.filter((c: Character) => c.gender === userGender);
  }, [userGender]);

  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const selectedChar = characterList[activeIndex] || characterList[0];

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SNAP_INTERVAL);
    const clamped = Math.max(0, Math.min(index, characterList.length - 1));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const handleSelectCharacter = (char: Character) => {
    if (context?.setCharacter) {
      context.setCharacter(char.id);
    }
    if (isMinor && context?.skipPhoto) {
      context.skipPhoto();
    }
    if (context?.nextStep) context.nextStep();
    if (navigation?.navigate) {
      navigation.navigate('TransformationPlan');
    }
  };

  const renderCard = ({ item, index }: { item: Character; index: number }) => {
    const isSelected = index === activeIndex;

    return (
      <TouchableOpacity
        activeOpacity={0.92}
        onPress={() => {
          setActiveIndex(index);
          flatListRef.current?.scrollToIndex({ index, animated: true });
        }}
        style={[
          styles.card,
          isSelected && styles.cardActive,
        ]}
      >
        {/* Character Image with Gradient/Shadow */}
        <View style={styles.imageWrapper}>
          <Image
            source={getCharacterImageSource(item)}
            style={styles.characterImage}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{item.difficulty.toUpperCase()}</Text>
          </View>
        </View>

        {/* Character Info */}
        <View style={styles.cardContent}>
          <Text style={styles.animeTitle}>{item.anime.toUpperCase()}</Text>
          <Text style={styles.characterName}>{item.name}</Text>
          <Text style={styles.characterDescription} numberOfLines={2}>
            {item.description}
          </Text>

          {/* Minimal Stat Bars */}
          <View style={styles.statsContainer}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>POWER</Text>
              <View style={styles.statTrack}>
                <View style={[styles.statFill, { width: `${item.stats.power}%` }]} />
              </View>
              <Text style={styles.statValue}>{item.stats.power}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>SPEED</Text>
              <View style={styles.statTrack}>
                <View style={[styles.statFill, { width: `${item.stats.speed}%` }]} />
              </View>
              <Text style={styles.statValue}>{item.stats.speed}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>ENDURANCE</Text>
              <View style={styles.statTrack}>
                <View style={[styles.statFill, { width: `${item.stats.endurance}%` }]} />
              </View>
              <Text style={styles.statValue}>{item.stats.endurance}</Text>
            </View>
          </View>

          {/* Focus Pills */}
          <View style={styles.focusRow}>
            {item.workoutFocus.slice(0, 3).map((focus, i) => (
              <View key={i} style={styles.focusPill}>
                <Text style={styles.focusPillText}>{focus}</Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Step Indicator Header */}
        <View style={styles.header}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepBadgeText}>STEP 2 OF 3</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '66%' }]} />
          </View>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Pick Your Hero</Text>
          <Text style={styles.subTitle}>
            {activeIndex + 1} / {characterList.length} · Train like this character
          </Text>
        </View>

        {/* Horizontal Character Carousel */}
        <FlatList
          ref={flatListRef}
          data={characterList}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={SNAP_INTERVAL}
          decelerationRate="fast"
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={styles.listContainer}
        />

        {/* Footer Action Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => selectedChar && handleSelectCharacter(selectedChar)}
            style={styles.selectButton}
          >
            <Text style={styles.selectButtonText}>
              Train Like {selectedChar ? selectedChar.name.split(' ')[0] : 'Hero'}
            </Text>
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
    paddingTop: Platform.OS === 'android' ? 24 : 12,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 22,
    marginBottom: 14,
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
    paddingHorizontal: 22,
    marginBottom: 14,
  },
  mainTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  subTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  listContainer: {
    paddingHorizontal: (SCREEN_WIDTH - CARD_WIDTH) / 2 - CARD_MARGIN,
    alignItems: 'center',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    marginHorizontal: CARD_MARGIN,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardActive: {
    borderColor: COLORS.accent,
  },
  imageWrapper: {
    width: '100%',
    height: 220,
    position: 'relative',
    backgroundColor: '#0E0E12',
  },
  characterImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 10, 12, 0.25)',
  },
  difficultyBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  difficultyText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardContent: {
    padding: 18,
  },
  animeTitle: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  characterName: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.3,
    marginBottom: 6,
  },
  characterDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  statsContainer: {
    gap: 8,
    marginBottom: 14,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statLabel: {
    width: 80,
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  statTrack: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 3,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  statFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 3,
  },
  statValue: {
    width: 24,
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'right',
  },
  focusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  focusPill: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  focusPillText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  selectButton: {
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
  selectButtonText: {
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

export default CharacterSelectScreen;
