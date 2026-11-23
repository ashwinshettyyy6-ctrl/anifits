import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
} from 'react-native';
import ProgressBar from './ProgressBar';

export interface WorkoutData {
  id: string;
  name: string;
  exerciseCount: number;
  time: string | number;
  repCount: number;
  category?: string;
  difficulty?: string;
  description?: string;
  thumbnailEmoji?: string;
}

export interface WorkoutCardProps {
  /** Workout data payload */
  workout: WorkoutData;
  /** Current user completion progress (0 - 1) */
  progress: number;
  /** Action handler when card is pressed */
  onPress: () => void;
  /** Character theme accent color (defaults to #FF6B4A) */
  characterAccent?: string;
  /** Custom wrapper style */
  style?: StyleProp<ViewStyle>;
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({
  workout,
  progress,
  onPress,
  characterAccent = '#FF6B4A',
  style,
}) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const isCompleted = clampedProgress >= 1;
  const formattedTime =
    typeof workout.time === 'number' ? `${workout.time} min` : workout.time;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.cardContainer,
        { borderLeftColor: characterAccent },
        style,
      ]}
    >
      {/* Top Meta Header */}
      <View style={styles.headerRow}>
        <View style={styles.badgeRow}>
          {workout.category ? (
            <View
              style={[
                styles.categoryBadge,
                { borderColor: 'rgba(255, 255, 255, 0.12)' },
              ]}
            >
              <Text style={styles.categoryBadgeText}>
                {workout.category.toUpperCase()}
              </Text>
            </View>
          ) : null}

          {workout.difficulty ? (
            <View
              style={[
                styles.difficultyBadge,
                { backgroundColor: `${characterAccent}22` },
              ]}
            >
              <Text
                style={[styles.difficultyBadgeText, { color: characterAccent }]}
              >
                {workout.difficulty}
              </Text>
            </View>
          ) : null}
        </View>

        {isCompleted ? (
          <View style={styles.completedPill}>
            <Text style={styles.completedPillText}>✓ COMPLETE</Text>
          </View>
        ) : (
          <Text style={styles.cardEmoji}>
            {workout.thumbnailEmoji || '⚡'}
          </Text>
        )}
      </View>

      {/* Workout Title */}
      <Text style={styles.workoutName} numberOfLines={2}>
        {workout.name}
      </Text>

      {/* Meta Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statValue}>
            {workout.exerciseCount}{' '}
            <Text style={styles.statLabel}>exercises</Text>
          </Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statIcon}>⏱️</Text>
          <Text style={styles.statValue}>
            {formattedTime}
          </Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statIcon}>⚡</Text>
          <Text style={styles.statValue}>
            {workout.repCount} <Text style={styles.statLabel}>reps</Text>
          </Text>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>PROGRESS</Text>
          <Text
            style={[
              styles.progressPercent,
              { color: isCompleted ? '#4AFF8B' : '#FFFFFF' },
            ]}
          >
            {Math.round(clampedProgress * 100)}%
          </Text>
        </View>

        <ProgressBar
          progress={clampedProgress}
          color={isCompleted ? '#4AFF8B' : characterAccent}
          height={6}
          trackColor="#0E0D16"
          animated={true}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#1E1C2B',
    borderRadius: 14,
    borderLeftWidth: 5,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryBadge: {
    backgroundColor: '#0E0D16',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  categoryBadgeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  difficultyBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  cardEmoji: {
    fontSize: 18,
  },
  completedPill: {
    backgroundColor: 'rgba(74, 255, 139, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#4AFF8B',
  },
  completedPillText: {
    color: '#4AFF8B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  workoutName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#0E0D16',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 14,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '500',
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginHorizontal: 10,
  },
  progressContainer: {
    marginTop: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});

export default WorkoutCard;
