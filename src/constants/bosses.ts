import { PlanExercise } from './trainingPlans';

export type BossDifficulty = 'easy' | 'standard';

export interface BossStep {
  name: string;
  amount: number;
}

export interface BossDefinition {
  id: string;
  name: string;
  title: string;
  emoji: string;
  accent: string;
  description: string;
  unlockLevel: number;
  steps: BossStep[];
}

export const BOSSES: BossDefinition[] = [
  {
    id: 'iron-beast',
    name: 'Iron Beast',
    title: 'Foundational Trial',
    emoji: '🦾',
    accent: '#FF5E1E',
    description: 'A balanced full-body gauntlet built for steady form.',
    unlockLevel: 1,
    steps: [
      { name: 'Bodyweight Squats', amount: 15 },
      { name: 'Push-ups', amount: 10 },
      { name: 'Jumping Jacks', amount: 20 },
      { name: 'Forearm Plank', amount: 30 },
    ],
  },
  {
    id: 'storm-wraith',
    name: 'Storm Wraith',
    title: 'Tempest Pace',
    emoji: '⚡',
    accent: '#5AC8FA',
    description: 'Fast-footed cardio paired with crisp upper-body control.',
    unlockLevel: 3,
    steps: [
      { name: 'Bodyweight Squats', amount: 12 },
      { name: 'Jumping Jacks', amount: 20 },
      { name: 'Push-ups', amount: 8 },
      { name: 'Forearm Plank', amount: 20 },
    ],
  },
  {
    id: 'stone-colossus',
    name: 'Stone Colossus',
    title: 'Endurance Wall',
    emoji: '🗿',
    accent: '#FFD60A',
    description: 'High-volume fundamentals and an extended core hold.',
    unlockLevel: 5,
    steps: [
      { name: 'Bodyweight Squats', amount: 20 },
      { name: 'Push-ups', amount: 12 },
      { name: 'Jumping Jacks', amount: 15 },
      { name: 'Forearm Plank', amount: 40 },
    ],
  },
];

export function getBossById(id: string): BossDefinition | undefined {
  return BOSSES.find((b) => b.id === id);
}

/**
 * Computes ISO 8601 week number and year key (e.g. "2026-W51").
 */
export function getIsoWeekInfo(date: Date = new Date()): {
  year: number;
  week: number;
  key: string;
} {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  const year = utc.getUTCFullYear();
  return {
    year,
    week,
    key: `${year}-W${String(week).padStart(2, '0')}`,
  };
}

export function getWeeklyBoss(level: number, date: Date = new Date()): BossDefinition {
  const safeLvl = Math.max(1, Math.floor(level || 1));
  const unlocked = BOSSES.filter((b) => b.unlockLevel <= safeLvl);
  const pool = unlocked.length > 0 ? unlocked : [BOSSES[0]];
  const { week } = getIsoWeekInfo(date);
  return pool[week % pool.length];
}

function isPlankStep(name: string): boolean {
  return name.toLowerCase().includes('plank');
}

function inferCategory(name: string): PlanExercise['category'] {
  const n = name.toLowerCase();
  if (n.includes('squat')) return 'Legs & Glutes';
  if (n.includes('push-up')) return 'Chest & Shoulders';
  if (n.includes('plank')) return 'Core';
  return 'Cardio';
}

export function buildBossExercises(
  boss: BossDefinition,
  mode: BossDifficulty
): { exercises: PlanExercise[]; totalHp: number } {
  let totalHp = 0;
  const exercises: PlanExercise[] = boss.steps.map((step) => {
    const isHold = isPlankStep(step.name);
    let amount = step.amount;
    let stepName = step.name;

    if (mode === 'easy') {
      const scaled = Math.round(step.amount * 0.6);
      amount = isHold ? Math.max(15, scaled) : Math.max(5, scaled);
      if (stepName.toLowerCase() === 'push-ups') {
        stepName = 'Knee Push-ups';
      }
    }

    totalHp += amount;
    return {
      name: stepName,
      prescription: isHold ? `1×${amount}s` : `1×${amount}`,
      sets: 1,
      reps: amount,
      category: inferCategory(stepName),
    };
  });

  return { exercises, totalHp };
}
