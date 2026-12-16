export type RunningArcTier = 'beginner' | 'warrior' | 'speed' | 'beast' | 'master';
export type RunningMode = 'walk' | 'jog' | 'intervals';

export interface RunningTierGoal {
  id: RunningArcTier;
  label: string;
  targetMinutes: number;
  maxMinutes: number;
  targetKm: number;
  description: string;
}

export const RUNNING_CONFIG = {
  weeklyTargetMinDays: 3,
  weeklyTargetMaxDays: 4,
  antiCheat: {
    /** Discard GPS segments faster than ~20 km/h (vehicle protection) */
    maxSpeedKmh: 20,
    /** Discard GPS fixes with horizontal accuracy worse than 35m */
    maxAccuracyMeters: 35,
    /** Ignore tiny jitter under 3m between consecutive accepted fixes */
    minSegmentMeters: 3,
    /** Discard single-step unrealistic jumps */
    maxJumpMeters: 120,
    /** Never record distance if total movement is below 10m */
    minSessionDistanceMeters: 10,
  },
  xp: {
    xpPerActiveMinute: 3,
    goalCompletionBonusXp: 30,
    maxSessionXp: 150,
  },
  tiers: {
    beginner: {
      id: 'beginner',
      label: 'Beginner',
      targetMinutes: 15,
      maxMinutes: 20,
      targetKm: 1.5,
      description: '1.5–2 km walk or walk/jog intervals (~15–20 min)',
    },
    warrior: {
      id: 'warrior',
      label: 'Warrior',
      targetMinutes: 25,
      maxMinutes: 30,
      targetKm: 3.0,
      description: '3 km steady walk or jog (~25–30 min)',
    },
    speed: {
      id: 'speed',
      label: 'Speed',
      targetMinutes: 25,
      maxMinutes: 30,
      targetKm: 3.5,
      description: '3–4 km with short fast intervals (~25–30 min)',
    },
    beast: {
      id: 'beast',
      label: 'Beast',
      targetMinutes: 35,
      maxMinutes: 45,
      targetKm: 5.0,
      description: '5 km endurance run or brisk walk (~35–45 min)',
    },
    master: {
      id: 'master',
      label: 'Master',
      targetMinutes: 40,
      maxMinutes: 45,
      targetKm: 5.0,
      description: '5 km + optional longer weekend run (~35–45 min)',
    },
  } as Record<RunningArcTier, RunningTierGoal>,
} as const;

export const RUNNING_TIER_LIST: RunningTierGoal[] = [
  RUNNING_CONFIG.tiers.beginner,
  RUNNING_CONFIG.tiers.warrior,
  RUNNING_CONFIG.tiers.speed,
  RUNNING_CONFIG.tiers.beast,
  RUNNING_CONFIG.tiers.master,
];

export const RUNNING_MODES: Array<{ id: RunningMode; label: string }> = [
  { id: 'walk', label: 'Walk' },
  { id: 'jog', label: 'Jog' },
  { id: 'intervals', label: 'Intervals' },
];

export function getSuggestedRunningTier(userLevel: number): RunningArcTier {
  if (userLevel >= 15) return 'master';
  if (userLevel >= 10) return 'beast';
  if (userLevel >= 6) return 'speed';
  if (userLevel >= 3) return 'warrior';
  return 'beginner';
}

export function calculateRunningXp(
  activeSeconds: number,
  distanceKm: number,
  steps: number,
  tier: RunningArcTier
): number {
  const activeMinutes = Math.floor(Math.max(0, activeSeconds) / 60);
  const hasRealMovement =
    distanceKm * 1000 >= RUNNING_CONFIG.antiCheat.minSessionDistanceMeters || steps >= 30;
  if (activeMinutes <= 0 || !hasRealMovement) return 0;

  const goal = RUNNING_CONFIG.tiers[tier];
  const base = activeMinutes * RUNNING_CONFIG.xp.xpPerActiveMinute;
  const bonus = activeMinutes >= goal.targetMinutes ? RUNNING_CONFIG.xp.goalCompletionBonusXp : 0;
  return Math.min(RUNNING_CONFIG.xp.maxSessionXp, base + bonus);
}
