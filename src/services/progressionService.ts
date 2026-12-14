export const PROGRESSION_CONFIG = {
  /** XP awarded per completed set (rep-based or isometric hold) */
  xpPerCompletedSet: 15,
  /** Bonus XP awarded per fully completed exercise */
  xpPerCompletedExercise: 25,
  /** Streak bonus XP per active streak day, capped at maxStreakBonus */
  streakBonusPerDay: 5,
  maxStreakBonus: 25,
  /** Maximum XP earnable from a single workout session */
  maxWorkoutXp: 250,
  /** Quadratic level curve scale: cumulative XP for level L = baseXpPerLevel * (L - 1)^2 */
  baseXpPerLevel: 100,
} as const;

export interface WorkoutEffortInput {
  exercisesCompleted: number;
  completedSets: number;
  currentStreak?: number;
}

export interface LevelProgress {
  level: number;
  totalXp: number;
  currentLevelFloorXp: number;
  nextLevelTotalXp: number;
  xpIntoLevel: number;
  xpNeededForNextLevel: number;
  xpRemaining: number;
  progressRatio: number;
}

/**
 * Calculates XP earned from completed sets and exercises (never from animation cycles or elapsed time alone).
 * Returns 0 if no sets or exercises were completed (e.g. cancelled or all skipped).
 */
export function calculateWorkoutXp(effort: WorkoutEffortInput): number {
  const completedSets = Math.max(0, Math.floor(effort.completedSets || 0));
  const exercisesCompleted = Math.max(0, Math.floor(effort.exercisesCompleted || 0));

  if (completedSets === 0 && exercisesCompleted === 0) {
    return 0;
  }

  const setXp = completedSets * PROGRESSION_CONFIG.xpPerCompletedSet;
  const exerciseXp = exercisesCompleted * PROGRESSION_CONFIG.xpPerCompletedExercise;
  const streakDays = Math.max(0, Math.floor(effort.currentStreak || 0));
  const streakBonus = Math.min(
    PROGRESSION_CONFIG.maxStreakBonus,
    streakDays * PROGRESSION_CONFIG.streakBonusPerDay
  );

  return Math.min(PROGRESSION_CONFIG.maxWorkoutXp, setXp + exerciseXp + streakBonus);
}

/**
 * Computes level and progress toward the next level from cumulative XP.
 * Curve: cumulative XP required for level L is baseXpPerLevel * (L - 1)^2.
 */
export function getLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, Math.floor(totalXp || 0));
  const base = PROGRESSION_CONFIG.baseXpPerLevel;

  const level = Math.floor(Math.sqrt(safeXp / base)) + 1;
  const currentLevelFloorXp = base * (level - 1) * (level - 1);
  const nextLevelTotalXp = base * level * level;

  const xpIntoLevel = safeXp - currentLevelFloorXp;
  const xpNeededForNextLevel = Math.max(1, nextLevelTotalXp - currentLevelFloorXp);
  const xpRemaining = Math.max(0, nextLevelTotalXp - safeXp);
  const progressRatio = Math.min(1, Math.max(0, xpIntoLevel / xpNeededForNextLevel));

  return {
    level,
    totalXp: safeXp,
    currentLevelFloorXp,
    nextLevelTotalXp,
    xpIntoLevel,
    xpNeededForNextLevel,
    xpRemaining,
    progressRatio,
  };
}
