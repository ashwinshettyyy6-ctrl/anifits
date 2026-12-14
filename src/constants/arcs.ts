import { PlanExercise, ExerciseCategory } from './trainingPlans';

export type ArcTrackId = 'consistency' | 'strength' | 'endurance';
export type ArcTierNumber = 1 | 2 | 3;
export type ArcDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ArcBodyGroup = 'lower' | 'upper' | 'core' | 'cardio';

export const ARC_CONFIG = {
  weeklyGoalSessions: 3,
  sessionsToUnlockNextTier: 6,
  baseRestSeconds: 60,
  tracks: {
    consistency: {
      label: 'Consistency',
      goal: 'Build a steady habit with manageable volume.',
      exerciseCount: 3,
      sets: 2,
      repMultiplier: 0.8,
      restMultiplier: 1.0,
    },
    strength: {
      label: 'Strength',
      goal: 'Controlled bodyweight strength with fuller rest.',
      exerciseCount: 4,
      sets: 3,
      repMultiplier: 1.0,
      restMultiplier: 1.2,
    },
    endurance: {
      label: 'Endurance',
      goal: 'Higher rep rhythm with shorter rests for stamina.',
      exerciseCount: 4,
      sets: 3,
      repMultiplier: 1.2,
      restMultiplier: 0.8,
    },
  },
  tiers: {
    1: {
      name: 'Rookie',
      roman: 'I',
      repMultiplier: 0.8,
      maxDifficulty: 'Beginner' as ArcDifficulty,
    },
    2: {
      name: 'Fighter',
      roman: 'II',
      repMultiplier: 1.0,
      maxDifficulty: 'Intermediate' as ArcDifficulty,
    },
    3: {
      name: 'Veteran',
      roman: 'III',
      repMultiplier: 1.2,
      maxDifficulty: 'Advanced' as ArcDifficulty,
    },
  },
  caps: {
    maxRepsAdult: 30,
    maxRepsMinor: 25,
    maxSets: 4,
    minRestSeconds: 30,
    maxPlankSeconds: 60,
    minReps: 5,
    minPlankSeconds: 15,
  },
} as const;

export interface ArcExerciseItem {
  name: string;
  difficulty: ArcDifficulty;
  category: ExerciseCategory;
  bodyGroup: ArcBodyGroup;
  baseAmount: number;
  isHold?: boolean;
}

export const ARC_EXERCISES: ArcExerciseItem[] = [
  {
    name: 'Bodyweight Squats',
    difficulty: 'Beginner',
    category: 'Legs & Glutes',
    bodyGroup: 'lower',
    baseAmount: 15,
  },
  {
    name: 'Walking Lunges',
    difficulty: 'Intermediate',
    category: 'Legs & Glutes',
    bodyGroup: 'lower',
    baseAmount: 12,
  },
  {
    name: 'Incline Push-ups',
    difficulty: 'Beginner',
    category: 'Chest & Shoulders',
    bodyGroup: 'upper',
    baseAmount: 12,
  },
  {
    name: 'Push-ups',
    difficulty: 'Advanced',
    category: 'Chest & Shoulders',
    bodyGroup: 'upper',
    baseAmount: 12,
  },
  {
    name: 'Jumping Jacks',
    difficulty: 'Beginner',
    category: 'Cardio',
    bodyGroup: 'cardio',
    baseAmount: 20,
  },
  {
    name: 'Sit-ups',
    difficulty: 'Intermediate',
    category: 'Core',
    bodyGroup: 'core',
    baseAmount: 15,
  },
  {
    name: 'Forearm Plank',
    difficulty: 'Beginner',
    category: 'Core',
    bodyGroup: 'core',
    baseAmount: 30,
    isHold: true,
  },
];

export interface TrainingArc {
  id: string;
  track: ArcTrackId;
  tier: ArcTierNumber;
  tierName: string;
  title: string;
  goal: string;
  weeklyGoalSessions: number;
}

const TRACK_ORDER: ArcTrackId[] = ['consistency', 'strength', 'endurance'];
const TIER_ORDER: ArcTierNumber[] = [1, 2, 3];

export const TRAINING_ARCS: TrainingArc[] = TRACK_ORDER.flatMap((track) =>
  TIER_ORDER.map((tier) => {
    const tCfg = ARC_CONFIG.tracks[track];
    const tierCfg = ARC_CONFIG.tiers[tier];
    return {
      id: `${track}-${tier}`,
      track,
      tier,
      tierName: tierCfg.name,
      title: `${tCfg.label} Arc ${tierCfg.roman}: ${tierCfg.name}`,
      goal: tCfg.goal,
      weeklyGoalSessions: ARC_CONFIG.weeklyGoalSessions,
    };
  })
);

const DIFFICULTY_RANK: Record<ArcDifficulty, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

export function getArcRestSeconds(arc: TrainingArc): number {
  const trackCfg = ARC_CONFIG.tracks[arc.track];
  return Math.max(
    ARC_CONFIG.caps.minRestSeconds,
    Math.round(ARC_CONFIG.baseRestSeconds * trackCfg.restMultiplier)
  );
}

export function buildArcSession(
  arc: TrainingArc,
  options: { isMinor: boolean; sessionIndex: number }
): PlanExercise[] {
  const trackCfg = ARC_CONFIG.tracks[arc.track];
  const tierCfg = ARC_CONFIG.tiers[arc.tier];

  const maxAllowedRank = options.isMinor
    ? Math.min(DIFFICULTY_RANK[tierCfg.maxDifficulty], DIFFICULTY_RANK.Intermediate)
    : DIFFICULTY_RANK[tierCfg.maxDifficulty];

  const pool = ARC_EXERCISES.filter(
    (ex) => DIFFICULTY_RANK[ex.difficulty] <= maxAllowedRank
  );
  const safePool = pool.length > 0 ? pool : ARC_EXERCISES.filter((e) => e.difficulty === 'Beginner');

  const pickFromGroup = (group: ArcBodyGroup, offset: number): ArcExerciseItem | undefined => {
    const matches = safePool.filter((e) => e.bodyGroup === group);
    if (matches.length === 0) return undefined;
    return matches[Math.abs(offset) % matches.length];
  };

  const chosen: ArcExerciseItem[] = [];
  const lower = pickFromGroup('lower', options.sessionIndex);
  const upper = pickFromGroup('upper', options.sessionIndex);
  const core = pickFromGroup('core', options.sessionIndex);

  if (lower) chosen.push(lower);
  if (upper) chosen.push(upper);
  if (core) chosen.push(core);

  let cursor = Math.abs(options.sessionIndex);
  while (chosen.length < trackCfg.exerciseCount && safePool.length > 0) {
    const candidate = safePool[cursor % safePool.length];
    if (!chosen.some((c) => c.name === candidate.name) || chosen.length >= safePool.length) {
      chosen.push(candidate);
    }
    cursor += 1;
    if (cursor > Math.abs(options.sessionIndex) + safePool.length * 3) break;
  }

  const sets = Math.min(ARC_CONFIG.caps.maxSets, Math.max(1, trackCfg.sets));
  const repCap = options.isMinor ? ARC_CONFIG.caps.maxRepsMinor : ARC_CONFIG.caps.maxRepsAdult;

  return chosen.slice(0, trackCfg.exerciseCount).map((item) => {
    const rawAmount = Math.round(
      item.baseAmount * trackCfg.repMultiplier * tierCfg.repMultiplier
    );
    const amount = item.isHold
      ? Math.min(ARC_CONFIG.caps.maxPlankSeconds, Math.max(ARC_CONFIG.caps.minPlankSeconds, rawAmount))
      : Math.min(repCap, Math.max(ARC_CONFIG.caps.minReps, rawAmount));

    return {
      name: item.name,
      prescription: item.isHold ? `${sets}×${amount}s` : `${sets}×${amount}`,
      sets,
      reps: amount,
      category: item.category,
    };
  });
}
