import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { ALL_CHARACTERS, Character, getCharacterImageSource } from '../../constants/characters';
import { useAuth } from '../../contexts/AuthContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E', // Athletic Yellow
  accentDark: '#E6A500',
  accentOrange: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

export const StoreScreen: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const [selectedId, setSelectedId] = useState<string>(
    profile?.selected_character_id || 'toji-zenin'
  );
  const [filter, setFilter] = useState<'All' | 'Male' | 'Female'>('All');

  const filteredCharacters = ALL_CHARACTERS.filter((c) => {
    if (filter === 'Male') return c.gender === 'male';
    if (filter === 'Female') return c.gender === 'female';
    return true;
  });

  const handleSelect = (char: Character) => {
    setSelectedId(char.id);
    updateProfile({
      selected_character_id: char.id,
      characters_unlocked: ALL_CHARACTERS.map((c) => c.id),
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.topHeader}>
          <View>
            <Text style={styles.headerTitle}>Physique Roster</Text>
            <Text style={styles.headerSubtitle}>Pick any anime physique to train toward</Text>
          </View>
          <View style={styles.xpBadge}>
            <Text style={styles.xpBadgeText}>{ALL_CHARACTERS.length} OPEN</Text>
          </View>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          {(['All', 'Male', 'Female'] as const).map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterPill, filter === cat && styles.filterPillActive]}
              onPress={() => setFilter(cat)}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Character Grid */}
        <View style={styles.grid}>
          {filteredCharacters.map((char) => {
            const isSelected = selectedId === char.id;

            return (
              <View key={char.id} style={styles.card}>
                <View style={styles.imageContainer}>
                  <Image
                    source={getCharacterImageSource(char)}
                    style={styles.charImage}
                    resizeMode="cover"
                  />
                  <View style={styles.imageOverlay} />
                  <View style={styles.badgeTop}>
                    <Text style={styles.badgeTopText}>{char.anime.toUpperCase()}</Text>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.charName} numberOfLines={1}>{char.name}</Text>
                  <Text style={styles.charMeta}>{char.difficulty} • {char.archetype}</Text>

                  {isSelected ? (
                    <View style={styles.unlockedPill}>
                      <Text style={styles.unlockedText}>ACTIVE PHYSIQUE</Text>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.unlockButton}
                      onPress={() => handleSelect(char)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.unlockButtonText}>Train Like {char.name.split(' ')[0]}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 28,
    paddingBottom: 96,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '900',
  },
  headerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  xpBadge: {
    backgroundColor: '#261208',
    borderWidth: 1,
    borderColor: '#4D220F',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  xpBadgeText: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  filterPill: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#000000',
    fontWeight: '800',
  },
  grid: {
    gap: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    flexDirection: 'row',
    height: 120,
  },
  imageContainer: {
    width: 100,
    height: '100%',
    position: 'relative',
    backgroundColor: '#0E0E12',
  },
  charImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 10, 12, 0.2)',
  },
  badgeTop: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeTopText: {
    color: COLORS.accent,
    fontSize: 8,
    fontWeight: '800',
  },
  cardBody: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },
  charName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 2,
  },
  charMeta: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 10,
  },
  unlockedPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#162215',
    borderWidth: 1,
    borderColor: '#243C22',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  unlockedText: {
    color: '#34C759',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  unlockButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  unlockButtonText: {
    color: '#000000',
    fontSize: 11,
    fontWeight: '900',
  },
});

export default StoreScreen;
