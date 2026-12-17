import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ALL_CHARACTERS, DEFAULT_CHARACTER_ID, getCharacterById } from '../../constants/characters';
import {
  getExerciseRestInfo,
  getSplitDay,
  getSplitDayExercises,
  getTodaySplitIndex,
  getTrainingPlan,
  PlanExercise,
} from '../../constants/trainingPlans';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useAuth } from '../../contexts/AuthContext';
import { useTrainingLocation } from '../../services/trainingLocationService';
import Model3DViewer from '../../components/Model3DViewer';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const COLORS = {
  bg: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  accent: '#FF5E1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#585860',
  border: '#222228',
};

interface TrainScreenProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
    goBack?: () => void;
  };
  route?: {
    params?: {
      workoutId?: string;
      dayIndex?: number;
    };
  };
}

export const TrainScreen: React.FC<TrainScreenProps> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { profile, todayKey } = useAuth();
  const onboarding = useOnboarding?.();
  const characterId =
    profile?.selected_character_id ||
    onboarding?.data?.selected_character_id ||
    DEFAULT_CHARACTER_ID;
  const character = getCharacterById(characterId) || ALL_CHARACTERS[0];
  const plan = useMemo(() => getTrainingPlan(character.id), [character.id]);

  const { trainingLocation } = useTrainingLocation();
  const todaySplitIdx = useMemo(() => getTodaySplitIndex(), [todayKey]);
  const activeSplitIdx =
    typeof route?.params?.dayIndex === 'number' ? route.params.dayIndex : todaySplitIdx;

  const activeDay = useMemo(
    () => getSplitDay(plan, activeSplitIdx),
    [plan, activeSplitIdx]
  );

  const allExercises = useMemo(
    () => getSplitDayExercises(plan, activeSplitIdx, trainingLocation),
    [plan, activeSplitIdx, trainingLocation]
  );

  const handleStartTraining = (item?: PlanExercise) => {
    const queue = item ? [item] : allExercises;
    const title = item ? item.name : activeDay.splitTitle;
    if (navigation?.navigate) {
      navigation.navigate('WorkoutSession', {
        characterId: character.id,
        exercises: queue,
        splitTitle: title,
        initialExerciseIndex: 0,
        defaultTempo: 'normal',
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* TOP CENTER TITLE BAR */}
      <View
        style={[
          styles.topHeader,
          { paddingTop: Math.max(insets.top + 8, Platform.OS === 'ios' ? 48 : 16) },
        ]}
      >
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation?.goBack?.()}
          activeOpacity={0.75}
        >
          <Text style={styles.headerButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Physique Training</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* TOP 50%: 3D Character Model */}
      <View style={styles.topHalf}>
        <View style={styles.viewerWrap}>
          <Model3DViewer
            character={character}
            viewportHeight={Math.round(SCREEN_HEIGHT * 0.42)}
          />
        </View>
      </View>

      {/* BOTTOM 50%: Character Name, TODAY Split, Exercise List & Primary Start CTA */}
      <ScrollView
        style={styles.bottomHalf}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.workoutName}>{character.name}</Text>

          <Text style={styles.exercisesHeading}>
            TODAY · {activeDay.splitTitle.toUpperCase()}
          </Text>

          {allExercises.length === 0 ? (
            <View style={styles.restDayCard}>
              <Text style={styles.restDayTitle}>Rest & Recovery Day</Text>
              <Text style={styles.restDaySub}>
                No strength session today. Take a recovery stretch or check the Running tab.
              </Text>
            </View>
          ) : (
            <View style={styles.exerciseList}>
              {allExercises.map((item, idx) => {
                const rest = getExerciseRestInfo(item);
                return (
                  <TouchableOpacity
                    key={`${item.name}-${idx}`}
                    style={styles.exerciseItem}
                    activeOpacity={0.8}
                    onPress={() => handleStartTraining(item)}
                  >
                    <View style={styles.exerciseIconCircle}>
                      <Text style={styles.exerciseIndex}>
                        {String(idx + 1).padStart(2, '0')}
                      </Text>
                    </View>
                    <View style={styles.exerciseMeta}>
                      <Text style={styles.exerciseItemName}>{item.name}</Text>
                      <Text style={styles.exerciseItemDetails}>
                        {item.prescription} · {rest.label}
                      </Text>
                    </View>
                    <View style={styles.checkPill}>
                      <Text style={styles.checkText}>Start</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {allExercises.length > 0 && (
          <TouchableOpacity
            style={styles.startTrainingButton}
            onPress={() => handleStartTraining()}
            activeOpacity={0.88}
          >
            <Text style={styles.startTrainingButtonText}>Start {activeDay.splitTitle}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  topHalf: {
    flex: 1,
    justifyContent: 'center',
  },
  topHeader: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
    backgroundColor: COLORS.bg,
    zIndex: 10,
  },
  headerButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginTop: -2,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  viewerWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  bottomHalf: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  workoutName: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 14,
  },
  exercisesHeading: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  exerciseList: {
    gap: 10,
    marginBottom: 18,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#0A0A0C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseIndex: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  exerciseMeta: {
    flex: 1,
  },
  exerciseItemName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  exerciseItemDetails: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  checkPill: {
    backgroundColor: '#261208',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  checkText: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  startTrainingButton: {
    backgroundColor: COLORS.accent,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  startTrainingButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  restDayCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  restDayTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  restDaySub: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
});

export default TrainScreen;
