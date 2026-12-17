/**
 * AniFits 12-Week Character Plans (6 training days/week: Mon–Sat, Sunday rest)
 * Running is handled separately.
 */

import { DEFAULT_CHARACTER_ID } from './characters';
import { characterPlans, warmups, CharacterPlan, Day, Ex, Warmup } from './characterPlans';

export type TrainingTrack = 'gym' | 'home';
export type ExerciseCategory =
  | 'Chest & Shoulders'
  | 'Legs & Glutes'
  | 'Back & Arms'
  | 'Core'
  | 'Cardio';

export interface PlanExercise {
  name: string;
  prescription: string;
  sets: number;
  reps: number;
  category: ExerciseCategory;
}

export interface WeeklySplitDay {
  dayIndex: number; // 0 = Mon ... 6 = Sun
  shortDay: string;
  dayName: string;
  splitTitle: string;
  muscleFocus: string;
  warmupKey?: Warmup;
  isRecoveryDay: boolean;
  home: PlanExercise[];
  gym: PlanExercise[];
}

export interface CharacterTrainingPlan {
  characterId: string;
  focus: string;
  style: string;
  coachingNote: string;
  weeklySplit: WeeklySplitDay[];
}

const WEEK_DAYS = [
  { dayIndex: 0, shortDay: 'Mon', dayName: 'Monday' },
  { dayIndex: 1, shortDay: 'Tue', dayName: 'Tuesday' },
  { dayIndex: 2, shortDay: 'Wed', dayName: 'Wednesday' },
  { dayIndex: 3, shortDay: 'Thu', dayName: 'Thursday' },
  { dayIndex: 4, shortDay: 'Fri', dayName: 'Friday' },
  { dayIndex: 5, shortDay: 'Sat', dayName: 'Saturday' },
  { dayIndex: 6, shortDay: 'Sun', dayName: 'Sunday' },
];

function parseDose(dose: string): { sets: number; reps: number; prescription: string } {
  const clean = (dose || '').trim();
  // e.g. "3 x 10-12" or "4 x 6-10"
  const rangeMatch = clean.match(/^(\d+)\s*[x×]\s*(\d+)\s*-\s*(\d+)/i);
  if (rangeMatch) {
    const sets = parseInt(rangeMatch[1], 10);
    const maxReps = parseInt(rangeMatch[3], 10);
    return {
      sets,
      reps: maxReps,
      prescription: `${sets}×${rangeMatch[2]}-${rangeMatch[3]}`,
    };
  }
  // e.g. "20 s", "30 s", "40 s"
  const secMatch = clean.match(/^(\d+)\s*s\b/i);
  if (secMatch) {
    const secs = parseInt(secMatch[1], 10);
    return { sets: 3, reps: secs, prescription: `${secs}s` };
  }
  // e.g. "5 reps"
  const repMatch = clean.match(/^(\d+)\s*reps?/i);
  if (repMatch) {
    const reps = parseInt(repMatch[1], 10);
    return { sets: 3, reps, prescription: `3×${reps}` };
  }
  return { sets: 3, reps: 10, prescription: clean || '3×10' };
}

function inferCategory(name: string, dayTitle: string): ExerciseCategory {
  const n = name.toLowerCase();
  const t = dayTitle.toLowerCase();
  if (
    n.includes('burpee') ||
    n.includes('jumping') ||
    n.includes('jump') ||
    n.includes('shadowboxing') ||
    n.includes('rowing') ||
    n.includes('sled') ||
    n.includes('prowler') ||
    n.includes('mountain climber')
  ) {
    return 'Cardio';
  }
  if (
    n.includes('plank') ||
    n.includes('sit-up') ||
    n.includes('crunch') ||
    n.includes('dead bug') ||
    n.includes('flutter') ||
    n.includes('hollow') ||
    n.includes('bird-dog') ||
    n.includes('rollout') ||
    n.includes('ab-roller') ||
    n.includes('pallof') ||
    n.includes('woodchopper') ||
    n.includes('anti-rotation') ||
    n.includes('hanging') ||
    n.includes('wiper')
  ) {
    return 'Core';
  }
  if (
    n.includes('squat') ||
    n.includes('lunge') ||
    n.includes('rdl') ||
    n.includes('deadlift') ||
    n.includes('bridge') ||
    n.includes('thrust') ||
    n.includes('calf') ||
    n.includes('step-up') ||
    n.includes('leg press') ||
    n.includes('hinge') ||
    n.includes('good-morning') ||
    n.includes('swing') ||
    t.includes('legs')
  ) {
    return 'Legs & Glutes';
  }
  if (
    n.includes('row') ||
    n.includes('pulldown') ||
    n.includes('pull-up') ||
    n.includes('chin-up') ||
    n.includes('curl') ||
    n.includes('shrug') ||
    n.includes('face pull') ||
    n.includes('dead hang') ||
    n.includes('farmer') ||
    n.includes('suitcase') ||
    n.includes('carry') ||
    n.includes('back extension') ||
    n.includes('straight-arm') ||
    n.includes('reverse pec-deck') ||
    t.includes('pull')
  ) {
    return 'Back & Arms';
  }
  return 'Chest & Shoulders';
}

function toPlanExercises(day?: Day): PlanExercise[] {
  if (!day) return [];
  return day.exercises.map((item: Ex) => {
    const parsed = parseDose(item.dose);
    return {
      name: item.name,
      prescription: parsed.prescription,
      sets: parsed.sets,
      reps: parsed.reps,
      category: inferCategory(item.name, day.title),
    };
  });
}

function buildPlanForCharacter(
  characterId: string,
  raw: CharacterPlan,
  phaseIndex: number = 0
): CharacterTrainingPlan {
  const safePhase = Math.max(0, Math.min(2, phaseIndex));
  const gymDays = raw.gym[safePhase]?.days || raw.gym[0]?.days || [];
  const homeDays = raw.home[safePhase]?.days || raw.home[0]?.days || [];

  const findDay = (days: Day[], short: string) =>
    days.find((d) => d.day.toLowerCase() === short.toLowerCase());

  const makeRestDay = (idx: number): WeeklySplitDay => ({
    dayIndex: WEEK_DAYS[idx].dayIndex,
    shortDay: WEEK_DAYS[idx].shortDay,
    dayName: WEEK_DAYS[idx].dayName,
    splitTitle: 'Rest & Recovery',
    muscleFocus: 'Rest day · Running is separate',
    isRecoveryDay: true,
    home: [],
    gym: [],
  });

  const makeTrainDay = (idx: number, short: string, fallbackTitle: string): WeeklySplitDay => {
    const g = findDay(gymDays, short);
    const h = findDay(homeDays, short);
    const title = (g?.title || h?.title || fallbackTitle).split('(')[0].trim();
    return {
      dayIndex: WEEK_DAYS[idx].dayIndex,
      shortDay: WEEK_DAYS[idx].shortDay,
      dayName: WEEK_DAYS[idx].dayName,
      splitTitle: title,
      muscleFocus: g?.title || h?.title || fallbackTitle,
      warmupKey: g?.warmup || h?.warmup,
      isRecoveryDay: false,
      home: toPlanExercises(h),
      gym: toPlanExercises(g),
    };
  };

  const makeWedDay = (): WeeklySplitDay => ({
    dayIndex: WEEK_DAYS[2].dayIndex,
    shortDay: WEEK_DAYS[2].shortDay,
    dayName: WEEK_DAYS[2].dayName,
    splitTitle: 'Core & Conditioning',
    muscleFocus: 'Core Stability & Conditioning',
    warmupKey: 'arms',
    isRecoveryDay: false,
    home: [
      { name: 'Plank Shoulder Taps', prescription: '3×10/side', sets: 3, reps: 10, category: 'Core' },
      { name: 'Mountain Climbers', prescription: '3×20', sets: 3, reps: 20, category: 'Cardio' },
      { name: 'Hollow Body Hold', prescription: '30s', sets: 3, reps: 30, category: 'Core' },
    ],
    gym: [
      { name: 'Hanging Knee Raises', prescription: '3×12', sets: 3, reps: 12, category: 'Core' },
      { name: 'Cable Woodchoppers', prescription: '3×12/side', sets: 3, reps: 12, category: 'Core' },
      { name: 'Rowing Intervals', prescription: '3×30s', sets: 3, reps: 30, category: 'Cardio' },
    ],
  });

  const makeSatDay = (): WeeklySplitDay => ({
    dayIndex: WEEK_DAYS[5].dayIndex,
    shortDay: WEEK_DAYS[5].shortDay,
    dayName: WEEK_DAYS[5].dayName,
    splitTitle: 'Full-Body Athletic',
    muscleFocus: 'Full-Body Strength & Carry',
    warmupKey: 'legs',
    isRecoveryDay: false,
    home: [
      { name: 'Bodyweight Squats', prescription: '3×12', sets: 3, reps: 12, category: 'Legs & Glutes' },
      { name: 'Incline Push-ups', prescription: '3×12', sets: 3, reps: 12, category: 'Chest & Shoulders' },
      { name: 'Bird-Dog', prescription: '3×10/side', sets: 3, reps: 10, category: 'Core' },
    ],
    gym: [
      { name: 'Goblet Squat', prescription: '3×10', sets: 3, reps: 10, category: 'Legs & Glutes' },
      { name: 'Lat Pulldown', prescription: '3×10', sets: 3, reps: 10, category: 'Back & Arms' },
      { name: 'Farmer Walks', prescription: '3×30s', sets: 3, reps: 30, category: 'Back & Arms' },
    ],
  });

  return {
    characterId,
    focus: raw.focus,
    style: raw.style,
    coachingNote: 'Stop each set with 2–3 good reps left. Rest 60–120s.',
    weeklySplit: [
      makeTrainDay(0, 'Mon', 'Push'),
      makeTrainDay(1, 'Tue', 'Legs'),
      makeWedDay(),
      makeTrainDay(3, 'Thu', 'Pull'),
      makeTrainDay(4, 'Fri', 'Signature'),
      makeSatDay(),
      makeRestDay(6),
    ],
  };
}

export function getTrainingPlan(
  characterId: string,
  phaseIndex: number = 0
): CharacterTrainingPlan {
  const raw =
    characterPlans[characterId] ||
    characterPlans[DEFAULT_CHARACTER_ID] ||
    Object.values(characterPlans)[0];
  const resolvedId = characterPlans[characterId] ? characterId : DEFAULT_CHARACTER_ID;
  return buildPlanForCharacter(resolvedId, raw, phaseIndex);
}

export function getTodaySplitIndex(): number {
  return (new Date().getDay() + 6) % 7;
}

export function getSplitDay(plan: CharacterTrainingPlan, dayIndex: number): WeeklySplitDay {
  const safe = ((dayIndex % 7) + 7) % 7;
  return plan.weeklySplit[safe] || plan.weeklySplit[0];
}

export function getSplitDayExercises(
  plan: CharacterTrainingPlan,
  dayIndex: number,
  track: TrainingTrack
): PlanExercise[] {
  return getSplitDay(plan, dayIndex)[track];
}

export function getWarmupItems(day: WeeklySplitDay): string[] {
  if (!day.warmupKey) return [];
  return warmups[day.warmupKey] || [];
}

export function getUnifiedExercises(
  plan: CharacterTrainingPlan,
  track: TrainingTrack
): PlanExercise[] {
  const combined = plan.weeklySplit.flatMap((d) => d[track]);
  const seen = new Set<string>();
  return combined.filter((item) => {
    const key = item.name.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getExerciseRestInfo(item: PlanExercise): { label: string; seconds: number } {
  const n = item.name.toLowerCase();
  if (
    item.category === 'Legs & Glutes' ||
    n.includes('bench') ||
    n.includes('press') ||
    n.includes('pull-up') ||
    n.includes('chin-up') ||
    n.includes('row') ||
    n.includes('dip') ||
    n.includes('deadlift') ||
    n.includes('squat')
  ) {
    return { label: '2m rest', seconds: 120 };
  }
  if (item.category === 'Cardio') {
    return { label: '45s rest', seconds: 45 };
  }
  return { label: '75s rest', seconds: 75 };
}
