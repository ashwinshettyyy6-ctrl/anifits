import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocalDateKey } from './streakService';

export const XP_TODAY_STORAGE_KEY = 'anifit.xpToday.v1';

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
  /** Daily XP cap across all capped XP sources */
  dailyXpCap: 400,
  /** Daily XP cap for minors (under 18) */
  dailyXpCapMinor: 300,
  /** Flat XP awarded once per recovery day (not counted toward daily cap) */
  recoveryCheckInXp: 20,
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

export function getDailyXpCap(isMinor: boolean): number {
  return isMinor ? PROGRESSION_CONFIG.dailyXpCapMinor : PROGRESSION_CONFIG.dailyXpCap;
}

export async function getTodayXpEarned(todayKey: string = getLocalDateKey()): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(XP_TODAY_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.day === todayKey && typeof parsed.xp === 'number') {
      return Math.max(0, Math.floor(parsed.xp));
    }
    return 0;
  } catch {
    return 0;
  }
}

export async function applyDailyXpCap(
  rawXp: number,
  isMinor: boolean,
  todayKey: string = getLocalDateKey()
): Promise<{ awardedXp: number; xpCapped: boolean; todayXpAfter: number }> {
  const safeRaw = Math.max(0, Math.floor(rawXp || 0));
  const cap = getDailyXpCap(isMinor);
  const todayXp = await getTodayXpEarned(todayKey);
  const remaining = Math.max(0, cap - todayXp);
  const awardedXp = Math.min(safeRaw, remaining);
  const xpCapped = safeRaw > 0 && (awardedXp < safeRaw || todayXp + awardedXp >= cap);
  const todayXpAfter = todayXp + awardedXp;

  if (awardedXp > 0) {
    try {
      await AsyncStorage.setItem(
        XP_TODAY_STORAGE_KEY,
        JSON.stringify({ day: todayKey, xp: todayXpAfter })
      );
    } catch {}
  }

  return { awardedXp, xpCapped, todayXpAfter };
}
