import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  PanResponder,
  StatusBar,
  Alert,
} from 'react-native';
import {
  colors,
  MOCK_CHARACTERS,
  MOCK_WORKOUTS,
  MockCharacter,
  Workout,
} from '../../constants';

interface TrainScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

export const TrainScreen: React.FC<TrainScreenProps> = ({ navigation }) => {
  const [selectedCharacterIndex, setSelectedCharacterIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedWorkoutId, setExpandedWorkoutId] = useState<string | null>('wk-1');

  const character: MockCharacter = MOCK_CHARACTERS[selectedCharacterIndex] || MOCK_CHARACTERS[0];

  // 3D Simulated Interactive Viewer State & Animations
  const [rotationDeg, setRotationDeg] = useState(0);
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const sparkle1 = useRef(new Animated.Value(0.3)).current;
  const sparkle2 = useRef(new Animated.Value(0.7)).current;
  const sparkle3 = useRef(new Animated.Value(0.4)).current;

  // Swipe-to-rotate PanResponder for character model inspection
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_evt, gestureState) => {
        setRotationDeg((prev) => (prev + gestureState.dx * 0.3) % 360);
      },
    })
  ).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -8, duration: 1600, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 6, duration: 1600, useNativeDriver: true }),
      ])
    );
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.95, duration: 2000, useNativeDriver: true }),
      ])
    );
    const createSparkle = (anim: Animated.Value, duration: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 1, duration, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0.1, duration, useNativeDriver: true }),
        ])
      );

    const s1 = createSparkle(sparkle1, 900);
    const s2 = createSparkle(sparkle2, 1200);
    const s3 = createSparkle(sparkle3, 1050);

    floatLoop.start();
    pulseLoop.start();
    s1.start();
    s2.start();
    s3.start();

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
      s1.stop();
      s2.stop();
      s3.stop();
    };
  }, [floatAnim, pulseAnim, sparkle1, sparkle2, sparkle3]);

  const categories = ['All', 'Full Body', 'Core & Abs', 'Cardio', 'Strength'];
  const filteredWorkouts = MOCK_WORKOUTS.filter(
    (w) => selectedCategory === 'All' || w.category === selectedCategory
  );

  const toggleWorkoutAccordion = (id: string) => {
    setExpandedWorkoutId((prev) => (prev === id ? null : id));
  };

  const handleStartWorkout = (workout: Workout) => {
    if (navigation?.navigate) {
      navigation.navigate('WorkoutSession', { workoutId: workout.id });
    } else {
      Alert.alert(
        '⚔️ Awakening Initiated',
        `Commencing ${workout.name} (${workout.difficulty}).\nTarget: ${workout.repCount} reps across ${workout.exerciseCount} exercises.`,
        [{ text: 'Enter Battle', style: 'default' }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* TOP 40%: Character Viewer Area */}
        <View style={styles.viewerSection}>
          <View style={styles.characterTabsRow}>
            {MOCK_CHARACTERS.slice(0, 3).map((char, index) => {
              const isSelected = selectedCharacterIndex === index;
              return (
                <TouchableOpacity
                  key={char.id}
                  style={[styles.characterTabPill, isSelected && { borderColor: char.accentColor, backgroundColor: '#2A2840' }]}
                  onPress={() => { setSelectedCharacterIndex(index); setRotationDeg(0); }}
                  activeOpacity={0.8}
                >
                  <Text style={styles.tabEmoji}>{char.emoji}</Text>
                  <Text style={[styles.tabName, isSelected && { color: '#FFFFFF' }]}>{char.name.split(' ')[0]}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Interactive 3D Holographic Character Stage */}
          <View {...panResponder.panHandlers} style={styles.stageContainer}>
            <Animated.View style={[styles.auraOuter, { borderColor: `${character.accentColor}33`, transform: [{ scale: pulseAnim }] }]} />
            <View style={[styles.auraInner, { backgroundColor: `${character.accentColor}12`, borderColor: `${character.accentColor}66` }]} />

            <View style={[styles.gradientCore, { borderColor: character.accentColor }]}>
              <View style={[styles.glowBackdrop, { backgroundColor: `${character.accentColor}25` }]} />
              <Animated.View style={[styles.avatarWrapper, { transform: [{ translateY: floatAnim }, { rotateY: `${rotationDeg}deg` }] }]}>
                <Text style={styles.avatarEmoji}>{character.emoji}</Text>
              </Animated.View>
              <View style={[styles.floorShadow, { backgroundColor: `${character.accentColor}50` }]} />
            </View>

            <Animated.Text style={[styles.sparkle, styles.sp1, { opacity: sparkle1, color: character.accentColor }]}>✦</Animated.Text>
            <Animated.Text style={[styles.sparkle, styles.sp2, { opacity: sparkle2, color: '#4AFF8B' }]}>★</Animated.Text>
            <Animated.Text style={[styles.sparkle, styles.sp3, { opacity: sparkle3, color: '#FFFFFF' }]}>✦</Animated.Text>
          </View>

          <View style={styles.characterMeta}>
            <Text style={styles.characterName}>{character.name.toUpperCase()}</Text>
            <View style={[styles.archetypeBadge, { borderColor: `${character.accentColor}55` }]}>
              <Text style={[styles.archetypeText, { color: character.accentColor }]}>
                {character.archetype.toUpperCase()} • LVL {character.level}
              </Text>
            </View>
            <View style={styles.inspectHintRow}>
              <Text style={styles.inspectIcon}>⟲</Text>
              <Text style={styles.inspectText}>Rotate to inspect</Text>
            </View>
          </View>
        </View>

        {/* BOTTOM SECTION: Workout Selection */}
        <View style={styles.bottomSection}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>SELECT WORKOUT</Text>
            <Text style={styles.xpBonusBadge}>+XP SURGE ACTIVE</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                  onPress={() => setSelectedCategory(cat)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>{cat}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.workoutCardsWrapper}>
            {filteredWorkouts.map((workout) => {
              const isExpanded = expandedWorkoutId === workout.id;

              return (
                <View key={workout.id} style={[styles.workoutCard, { borderLeftColor: workout.characterAccent }]}>
                  <TouchableOpacity style={styles.cardHeader} onPress={() => toggleWorkoutAccordion(workout.id)} activeOpacity={0.85}>
                    <View style={styles.cardHeaderTop}>
                      <View style={styles.categoryBadge}><Text style={styles.categoryBadgeText}>{workout.category.toUpperCase()}</Text></View>
                      <View style={[styles.difficultyBadge, { backgroundColor: `${workout.characterAccent}20` }]}>
                        <Text style={[styles.difficultyText, { color: workout.characterAccent }]}>{workout.difficulty}</Text>
                      </View>
                      <View style={styles.emojiBubble}><Text style={styles.thumbnailEmoji}>{workout.thumbnailEmoji}</Text></View>
                    </View>

                    <Text style={styles.workoutName}>{workout.name}</Text>
                    <Text style={styles.workoutDesc}>{workout.description}</Text>

                    <View style={styles.metaRow}>
                      <Text style={styles.metaItem}>🎯 {workout.exerciseCount} Exercises</Text>
                      <Text style={styles.metaBullet}>•</Text>
                      <Text style={styles.metaItem}>⏱️ {workout.time}</Text>
                      <Text style={styles.metaBullet}>•</Text>
                      <Text style={styles.metaItem}>⚡ {workout.repCount} Reps</Text>
                    </View>

                    <View style={styles.expandTriggerRow}>
                      <Text style={styles.expandTriggerText}>
                        {isExpanded ? 'Hide Routine' : `View Routine (${workout.exercises.length} Exercises)`}
                      </Text>
                      <Text style={styles.expandChevron}>{isExpanded ? '▲' : '▼'}</Text>
                    </View>
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.expandedContent}>
                      <View style={styles.divider} />
                      <Text style={styles.routineHeader}>DRILLS & EXERCISES</Text>

                      {workout.exercises.map((ex, idx) => (
                        <View key={ex.id} style={styles.exerciseRow}>
                          <View style={styles.exerciseIndexBox}><Text style={styles.exerciseIndexText}>{idx + 1}</Text></View>
                          <View style={styles.exerciseInfo}>
                            <View style={styles.exerciseNameRow}>
                              <Text style={styles.exerciseName}>{ex.name}</Text>
                              <Text style={styles.repsPill}>{ex.sets} × {ex.reps}</Text>
                            </View>
                            <Text style={styles.exerciseTarget}>Target: {ex.target}</Text>
                            {ex.tip ? <Text style={styles.exerciseTip}>💡 {ex.tip}</Text> : null}
                          </View>
                        </View>
                      ))}

                      <TouchableOpacity
                        style={[styles.startButton, { backgroundColor: colors.accent }]}
                        onPress={() => handleStartWorkout(workout)}
                        activeOpacity={0.88}
                      >
                        <Text style={styles.startButtonText}>▶ START WORKOUT (+{workout.xpReward} XP)</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default TrainScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E0D16' },
  scrollContent: { paddingBottom: 40 },
  viewerSection: {
    backgroundColor: '#0E0D16', paddingTop: 44, paddingBottom: 16,
    alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  characterTabsRow: { flexDirection: 'row', gap: 8, marginBottom: 12, paddingHorizontal: 16 },
  characterTabPill: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1C2B',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16,
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tabEmoji: { fontSize: 13, marginRight: 6 },
  tabName: { color: '#9B99A9', fontSize: 11, fontWeight: '700' },
  stageContainer: { width: 190, height: 190, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  auraOuter: { position: 'absolute', width: 175, height: 175, borderRadius: 88, borderWidth: 1.5, borderStyle: 'dashed' },
  auraInner: { position: 'absolute', width: 150, height: 150, borderRadius: 75, borderWidth: 1 },
  gradientCore: {
    width: 120, height: 120, borderRadius: 60, backgroundColor: '#1E1C2B',
    borderWidth: 2, alignItems: 'center', justifyContent: 'center', position: 'relative',
    overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5, shadowRadius: 10, elevation: 6,
  },
  glowBackdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 60 },
  avatarWrapper: { zIndex: 2, alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 52 },
  floorShadow: { position: 'absolute', bottom: 8, width: 60, height: 6, borderRadius: 3, opacity: 0.8 },
  sparkle: { position: 'absolute', fontSize: 14, zIndex: 3 },
  sp1: { top: 20, left: 24 },
  sp2: { top: 16, right: 26 },
  sp3: { bottom: 24, left: 28 },
  characterMeta: { alignItems: 'center', marginTop: 10 },
  characterName: { color: '#FFFFFF', fontSize: 18, fontWeight: '900', letterSpacing: 0.8 },
  archetypeBadge: { marginTop: 4, paddingHorizontal: 10, paddingVertical: 2, borderRadius: 8, backgroundColor: '#1E1C2B', borderWidth: 1 },
  archetypeText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  inspectHintRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  inspectIcon: { color: '#FF6B4A', fontSize: 12, marginRight: 4 },
  inspectText: { color: '#9B99A9', fontSize: 10, fontWeight: '600', letterSpacing: 0.4 },
  bottomSection: { paddingHorizontal: 20, paddingTop: 18 },
  sectionTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 1.2 },
  xpBonusBadge: { color: '#FFC24A', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  categoryScroll: { gap: 8, paddingBottom: 14 },
  filterChip: {
    backgroundColor: '#1E1C2B', paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  filterChipActive: { backgroundColor: '#FF6B4A', borderColor: '#FF6B4A' },
  filterChipText: { color: '#9B99A9', fontSize: 11, fontWeight: '700' },
  filterChipTextActive: { color: '#FFFFFF', fontWeight: '800' },
  workoutCardsWrapper: { gap: 14 },
  workoutCard: {
    backgroundColor: '#1E1C2B', borderRadius: 16, borderLeftWidth: 5,
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)', overflow: 'hidden',
  },
  cardHeader: { padding: 16 },
  cardHeaderTop: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  categoryBadge: {
    backgroundColor: '#0E0D16', paddingHorizontal: 8, paddingVertical: 2,
    borderRadius: 6, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoryBadgeText: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 9, fontWeight: '700' },
  difficultyBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  difficultyText: { fontSize: 9, fontWeight: '800' },
  emojiBubble: { marginLeft: 'auto' },
  thumbnailEmoji: { fontSize: 18 },
  workoutName: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 4 },
  workoutDesc: { color: '#9B99A9', fontSize: 12, lineHeight: 16, marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  metaItem: { color: '#9B99A9', fontSize: 11, fontWeight: '600' },
  metaBullet: { color: 'rgba(255, 255, 255, 0.2)' },
  expandTriggerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  expandTriggerText: { color: '#FF6B4A', fontSize: 11, fontWeight: '700' },
  expandChevron: { color: '#FF6B4A', fontSize: 10 },
  expandedContent: { paddingHorizontal: 16, paddingBottom: 16, backgroundColor: '#1E1C2B' },
  divider: { height: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)', marginBottom: 12 },
  routineHeader: { color: '#9B99A9', fontSize: 10, fontWeight: '800', letterSpacing: 0.8, marginBottom: 10 },
  exerciseRow: {
    flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#0E0D16',
    borderRadius: 10, padding: 10, marginBottom: 8,
  },
  exerciseIndexBox: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: '#2A2840',
    alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 2,
  },
  exerciseIndexText: { color: '#FF6B4A', fontSize: 10, fontWeight: '800' },
  exerciseInfo: { flex: 1 },
  exerciseNameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exerciseName: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', flex: 1 },
  repsPill: { color: '#4AFF8B', fontSize: 11, fontWeight: '700' },
  exerciseTarget: { color: '#9B99A9', fontSize: 10, marginTop: 2 },
  exerciseTip: { color: '#FFC24A', fontSize: 10, marginTop: 3, fontStyle: 'italic' },
  startButton: {
    borderRadius: 12, paddingVertical: 14, alignItems: 'center',
    justifyContent: 'center', marginTop: 10, shadowColor: '#FF6B4A',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  startButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900', letterSpacing: 0.8 },
});
