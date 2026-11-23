export interface MockExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  target: string;
  restSeconds: number;
  tip?: string;
}

export interface Workout {
  id: string;
  name: string;
  category: string;
  difficulty: 'E-Rank' | 'D-Rank' | 'C-Rank' | 'B-Rank' | 'A-Rank' | 'S-Rank';
  thumbnailEmoji: string;
  exerciseCount: number;
  time: string;
  repCount: number;
  progress: number;
  characterAccent: string;
  description: string;
  xpReward: number;
  exercises: MockExercise[];
}

export interface MockCharacter {
  id: string;
  name: string;
  archetype: string;
  emoji: string;
  accentColor: string;
  level: number;
  currentXp: number;
  nextLevelXp: number;
  unlockLevel: number;
  priceXp: number;
  isUnlocked: boolean;
  quote: string;
  stats: {
    str: number;
    agi: number;
    end: number;
    pwr: number;
  };
}

export interface QuickStat {
  id: string;
  label: string;
  value: string | number;
  unit?: string;
  icon: string;
  accentColor: string;
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  avatarEmoji: string;
  level: number;
  xp: number;
  streak: number;
  archetype: string;
  isCurrentUser?: boolean;
}

export const MOCK_CHARACTERS: MockCharacter[] = [
  {
    id: 'char-1',
    name: 'Shadow Monarch',
    archetype: 'Shadow Necromancer',
    emoji: '⚔️',
    accentColor: '#B98CFF',
    level: 7,
    currentXp: 3450,
    nextLevelXp: 5000,
    unlockLevel: 1,
    priceXp: 0,
    isUnlocked: true,
    quote: 'Arise and conquer your physical limits.',
    stats: { str: 88, agi: 94, end: 82, pwr: 96 },
  },
  {
    id: 'char-2',
    name: 'Super Saiyan',
    archetype: 'God-Tier Brawler',
    emoji: '🔥',
    accentColor: '#FFC24A',
    level: 6,
    currentXp: 2100,
    nextLevelXp: 4000,
    unlockLevel: 1,
    priceXp: 0,
    isUnlocked: true,
    quote: 'There is always another wall to break through!',
    stats: { str: 98, agi: 80, end: 92, pwr: 99 },
  },
  {
    id: 'char-3',
    name: 'Flame Hashira',
    archetype: 'Inferno Swordsman',
    emoji: '🗡️',
    accentColor: '#FF6B4A',
    level: 5,
    currentXp: 1500,
    nextLevelXp: 3000,
    unlockLevel: 3,
    priceXp: 1200,
    isUnlocked: true,
    quote: 'Set your heart ablaze with every repetition!',
    stats: { str: 84, agi: 86, end: 90, pwr: 89 },
  },
  {
    id: 'char-4',
    name: 'Limitless Void',
    archetype: 'Sorcery Prodigy',
    emoji: '👁️',
    accentColor: '#6FB4FF',
    level: 10,
    currentXp: 0,
    nextLevelXp: 7500,
    unlockLevel: 5,
    priceXp: 2500,
    isUnlocked: false,
    quote: 'Throughout heaven and earth, you alone are shredded.',
    stats: { str: 92, agi: 97, end: 88, pwr: 100 },
  },
  {
    id: 'char-5',
    name: 'Dark Sovereign',
    archetype: 'Overlord Titan',
    emoji: '👑',
    accentColor: '#FF4A6B',
    level: 12,
    currentXp: 0,
    nextLevelXp: 10000,
    unlockLevel: 5,
    priceXp: 3500,
    isUnlocked: false,
    quote: 'Bow before the throne of unbreakable discipline.',
    stats: { str: 99, agi: 78, end: 95, pwr: 97 },
  },
  {
    id: 'char-6',
    name: 'Gale Speedster',
    archetype: 'Wind Tempest',
    emoji: '🌪️',
    accentColor: '#4AFFD4',
    level: 8,
    currentXp: 0,
    nextLevelXp: 5500,
    unlockLevel: 6,
    priceXp: 4200,
    isUnlocked: false,
    quote: 'Swift as thunder, sharper than winter gales.',
    stats: { str: 76, agi: 100, end: 85, pwr: 82 },
  },
];

export const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'wk-1',
    name: 'Shadow Monarch Calisthenics',
    category: 'Full Body',
    difficulty: 'S-Rank',
    thumbnailEmoji: '⚔️',
    exerciseCount: 5,
    time: '25 min',
    repCount: 150,
    progress: 0.75,
    characterAccent: '#B98CFF',
    description: 'Explosive bodyweight routine designed to forge lean shadow assassin muscle.',
    xpReward: 350,
    exercises: [
      { id: 'ex-1', name: 'Explosive Archer Push-ups', sets: 4, reps: '15 reps', target: 'Chest & Triceps', restSeconds: 45, tip: 'Keep core locked, push explosively from bottom' },
      { id: 'ex-2', name: 'Shadow Pistol Squats', sets: 4, reps: '10 / leg', target: 'Quads & Glutes', restSeconds: 60, tip: 'Maintain vertical posture, descend smoothly' },
      { id: 'ex-3', name: 'Hollow Body Blade Hold', sets: 3, reps: '45 sec', target: 'Core & Lower Back', restSeconds: 30, tip: 'Press lower back hard against floor' },
      { id: 'ex-4', name: 'Decline Diamond Push-ups', sets: 3, reps: '15 reps', target: 'Inner Chest & Triceps', restSeconds: 45, tip: 'Feet elevated on bench or couch' },
      { id: 'ex-5', name: 'Dragon Flag Raises', sets: 3, reps: '8 reps', target: 'Abs & Stabilizers', restSeconds: 60, tip: 'Ascend with straight bodyline' },
    ],
  },
  {
    id: 'wk-2',
    name: '100x Gravity Core Protocol',
    category: 'Core & Abs',
    difficulty: 'A-Rank',
    thumbnailEmoji: '🔥',
    exerciseCount: 4,
    time: '18 min',
    repCount: 120,
    progress: 0.4,
    characterAccent: '#FFC24A',
    description: 'High-intensity abdominal endurance circuit under simulated 100x gravity.',
    xpReward: 280,
    exercises: [
      { id: 'ex-6', name: 'Ki-Blast Bicycle Crunches', sets: 4, reps: '25 reps', target: 'Obliques & Abs', restSeconds: 30, tip: 'Rotate elbow fully to opposite knee' },
      { id: 'ex-7', name: 'Super Saiyan Plank Marches', sets: 4, reps: '20 reps', target: 'Deep Core', restSeconds: 45, tip: 'Do not sway hips from side to side' },
      { id: 'ex-8', name: 'Hanging Leg Elevators', sets: 3, reps: '12 reps', target: 'Lower Abdominals', restSeconds: 45, tip: 'Avoid swinging momentum' },
      { id: 'ex-9', name: 'Russian Kamehameha Twists', sets: 3, reps: '30 reps', target: 'Rotational Power', restSeconds: 30, tip: 'Keep heels hovering 2 inches off ground' },
    ],
  },
  {
    id: 'wk-3',
    name: 'Titan Slashing High-Speed HIIT',
    category: 'Cardio',
    difficulty: 'B-Rank',
    thumbnailEmoji: '⚡',
    exerciseCount: 4,
    time: '20 min',
    repCount: 180,
    progress: 1.0,
    characterAccent: '#4AFF8B',
    description: 'ODM-gear inspired interval sprints and burpees for relentless battlefield stamina.',
    xpReward: 300,
    exercises: [
      { id: 'ex-10', name: 'ODM Scout Burpees', sets: 4, reps: '15 reps', target: 'Full Body Cardio', restSeconds: 45, tip: 'Jump straight up with blades raised high' },
      { id: 'ex-11', name: 'Grip Slasher Mountain Climbers', sets: 4, reps: '40 reps', target: 'Core & Hip Flexors', restSeconds: 30, tip: 'Drive knees forcefully toward chest' },
      { id: 'ex-12', name: 'High-Velocity High Knees', sets: 4, reps: '45 sec', target: 'Cardiovascular Output', restSeconds: 30, tip: 'Keep cadence above 160 bpm' },
      { id: 'ex-13', name: 'Lateral Speed Skaters', sets: 3, reps: '20 reps', target: 'Glutes & Lateral Agility', restSeconds: 30, tip: 'Absorb landing softly on single leg' },
    ],
  },
  {
    id: 'wk-4',
    name: 'One Punch God Strength Routine',
    category: 'Strength',
    difficulty: 'S-Rank',
    thumbnailEmoji: '👊',
    exerciseCount: 4,
    time: '22 min',
    repCount: 160,
    progress: 0.1,
    characterAccent: '#FF6B4A',
    description: 'The legendary hundred-repetition regimen for absolute superhuman physical dominance.',
    xpReward: 400,
    exercises: [
      { id: 'ex-14', name: 'Iron Fist Standard Push-ups', sets: 5, reps: '20 reps', target: 'Pectorals & Triceps', restSeconds: 45, tip: 'Chest touches floor every rep' },
      { id: 'ex-15', name: 'Hero Deep Air Squats', sets: 5, reps: '20 reps', target: 'Quads & Glutes', restSeconds: 45, tip: 'Crease of hip below knee joint' },
      { id: 'ex-16', name: 'Titan Full Range Sit-ups', sets: 5, reps: '20 reps', target: 'Abdominals', restSeconds: 45, tip: 'No pulling on the neck' },
      { id: 'ex-17', name: 'Hero 100m Dash Explosions', sets: 4, reps: '4 rounds', target: 'Sprint Conditioning', restSeconds: 60, tip: 'Max effort acceleration from dead stop' },
    ],
  },
];

export const MOCK_QUICK_STATS: QuickStat[] = [
  { id: 'qs-1', label: 'Streak', value: '14', unit: 'days', icon: '🔥', accentColor: '#FF6B4A' },
  { id: 'qs-2', label: 'Burned', value: '480', unit: 'kcal', icon: '⚡', accentColor: '#FFC24A' },
  { id: 'qs-3', label: 'Active', value: '45', unit: 'mins', icon: '⏱️', accentColor: '#4AFF8B' },
  { id: 'qs-4', label: 'Rank', value: 'S-Rank', icon: '🎖️', accentColor: '#B98CFF' },
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { id: 'lb-1', rank: 1, name: 'Sung_JinWoo', avatarEmoji: '⚔️', level: 18, xp: 24500, streak: 32, archetype: 'Shadow Monarch' },
  { id: 'lb-2', rank: 2, name: 'Levi_Ackerman', avatarEmoji: '🗡️', level: 15, xp: 19800, streak: 28, archetype: 'Survey Captain' },
  { id: 'lb-3', rank: 3, name: 'Son_Goku', avatarEmoji: '🔥', level: 14, xp: 18200, streak: 21, archetype: 'Super Saiyan' },
  { id: 'lb-4', rank: 4, name: 'Roronoa_Zoro', avatarEmoji: '⚔️', level: 12, xp: 14600, streak: 18, archetype: 'Sword Master' },
  { id: 'lb-5', rank: 5, name: 'Mikasa_Ack', avatarEmoji: '⚡', level: 10, xp: 12100, streak: 16, archetype: 'Elite Scout' },
  { id: 'lb-6', rank: 6, name: 'Gojo_Satoru', avatarEmoji: '👁️', level: 9, xp: 9900, streak: 15, archetype: 'Limitless' },
  { id: 'lb-7', rank: 7, name: 'You (Hunter_Kage)', avatarEmoji: '⚡', level: 7, xp: 8450, streak: 14, archetype: 'Shadow Striker', isCurrentUser: true },
  { id: 'lb-8', rank: 8, name: 'Bakugo_K', avatarEmoji: '💥', level: 6, xp: 7200, streak: 11, archetype: 'Explosion Lord' },
];

export const DEFAULT_USER_PROFILE = {
  name: 'Hunter_Kage',
  title: 'Shadow Monarch Disciple',
  avatarEmoji: '⚡',
  level: 7,
  totalXp: 8450,
  currentStreak: 14,
  longestStreak: 21,
  totalWorkouts: 42,
  charactersUnlocked: 3,
  totalCharacters: 6,
  memberSince: 'Hunter since Oct 2024',
};
