/**
 * AniFit Workout & Exercise Constants
 */

import { getCharacterById } from './characters';

export type PoseType =
  | 'pushup'
  | 'squat'
  | 'lunge'
  | 'plank'
  | 'jumpingjack'
  | 'situp'
  | 'burpee'
  | 'mountainclimber';

export type WorkoutDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';

export type Exercise = {
  id: string;
  name: string;
  description: string;
  muscleGroups: string[];
  repsTarget: number;
  sets: number;
  restSeconds: number;
  difficulty: WorkoutDifficulty;
  poseType: PoseType;
  xpReward: number;
  icon: string;
};

export type DailyWorkout = {
  id: string;
  day: number;
  dayName: string;
  title: string;
  focus: string;
  description: string;
  characterId: string;
  difficulty: WorkoutDifficulty;
  estimatedDurationMinutes: number;
  totalXp: number;
  isRestDay: boolean;
  exercises: Exercise[];
};

/**
 * The 12 core calibrated exercises supported by the AniFit pose-tracking engine.
 */
export const EXERCISES: Exercise[] = [
  {
    id: 'standard-pushups',
    name: 'Standard Push-ups',
    description:
      'Classic chest, front delt, and tricep builder performed with rigid core alignment and controlled descent.',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders', 'Core'],
    repsTarget: 15,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Beginner',
    poseType: 'pushup',
    xpReward: 50,
    icon: '👊',
  },
  {
    id: 'diamond-pushups',
    name: 'Diamond Push-ups',
    description:
      'Close-grip push-up placing intense focal load directly onto the triceps and inner pectoral fibers.',
    muscleGroups: ['Triceps', 'Chest', 'Shoulders', 'Core'],
    repsTarget: 12,
    sets: 3,
    restSeconds: 60,
    difficulty: 'Intermediate',
    poseType: 'pushup',
    xpReward: 75,
    icon: '💎',
  },
  {
    id: 'bodyweight-squats',
    name: 'Bodyweight Squats',
    description:
      'Fundamental lower body strength movement targeting quads and glutes through a full, deep hip crease.',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
    repsTarget: 20,
    sets: 4,
    restSeconds: 45,
    difficulty: 'Beginner',
    poseType: 'squat',
    xpReward: 50,
    icon: '🦵',
  },
  {
    id: 'explosive-jump-squats',
    name: 'Explosive Jump Squats',
    description:
      'Plyometric lower body blast driving upward off the floor to develop fast-twitch leaping power.',
    muscleGroups: ['Quadriceps', 'Glutes', 'Calves', 'Cardio'],
    repsTarget: 12,
    sets: 4,
    restSeconds: 60,
    difficulty: 'Advanced',
    poseType: 'squat',
    xpReward: 90,
    icon: '⚡',
  },
  {
    id: 'walking-lunges',
    name: 'Walking Lunges',
    description:
      'Unilateral leg strengthening movement improving hip stability, quad balance, and glute activation.',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
    repsTarget: 16,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Beginner',
    poseType: 'lunge',
    xpReward: 60,
    icon: '🏃',
  },
  {
    id: 'jumping-split-lunges',
    name: 'Jumping Split Lunges',
    description:
      'Dynamic jumping lunge switches that demand high explosive power, balance, and cardiac stamina.',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
    repsTarget: 14,
    sets: 3,
    restSeconds: 60,
    difficulty: 'Advanced',
    poseType: 'lunge',
    xpReward: 100,
    icon: '💥',
  },
  {
    id: 'forearm-plank',
    name: 'Forearm Plank',
    description:
      'Isometric abdominal stability hold locking the anterior core, shoulders, and glutes in one rigid line.',
    muscleGroups: ['Abs', 'Transverse Abdominis', 'Shoulders', 'Lower Back'],
    repsTarget: 45,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Beginner',
    poseType: 'plank',
    xpReward: 55,
    icon: '🛡️',
  },
  {
    id: 'shoulder-tap-plank',
    name: 'Shoulder Tap Plank',
    description:
      'Anti-rotational high plank variant resisting torso rotation while alternating hand touches to shoulders.',
    muscleGroups: ['Abs', 'Obliques', 'Shoulders', 'Core'],
    repsTarget: 20,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Intermediate',
    poseType: 'plank',
    xpReward: 70,
    icon: '🧱',
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    description:
      'Full-body aerobic conditioning drill elevating core temperature, heart rate, and coordination.',
    muscleGroups: ['Cardio', 'Calves', 'Shoulders', 'Full Body'],
    repsTarget: 30,
    sets: 3,
    restSeconds: 30,
    difficulty: 'Beginner',
    poseType: 'jumpingjack',
    xpReward: 40,
    icon: '⭐',
  },
  {
    id: 'tactical-situps',
    name: 'Tactical Sit-ups',
    description:
      'Strict abdominal flexion engaging rectus abdominis through a full controlled range from floor to knees.',
    muscleGroups: ['Abs', 'Hip Flexors', 'Core'],
    repsTarget: 20,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Beginner',
    poseType: 'situp',
    xpReward: 50,
    icon: '🥋',
  },
  {
    id: 'full-body-burpees',
    name: 'Full Body Burpees',
    description:
      'The ultimate total-body functional conditioning exercise combining a chest-to-floor push-up with a vertical leap.',
    muscleGroups: ['Full Body', 'Chest', 'Quadriceps', 'Cardio'],
    repsTarget: 10,
    sets: 4,
    restSeconds: 60,
    difficulty: 'Elite',
    poseType: 'burpee',
    xpReward: 120,
    icon: '💣',
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    description:
      'High-cadence knee driving sprint performed in plank position to torch core and cardiovascular endurance.',
    muscleGroups: ['Abs', 'Hip Flexors', 'Shoulders', 'Cardio'],
    repsTarget: 24,
    sets: 3,
    restSeconds: 45,
    difficulty: 'Intermediate',
    poseType: 'mountainclimber',
    xpReward: 65,
    icon: '🏔️',
  },
];

// Quick index mapping for clean daily routine building
const EX = {
  pushup: EXERCISES[0],
  diamondPushup: EXERCISES[1],
  squat: EXERCISES[2],
  jumpSquat: EXERCISES[3],
  lunge: EXERCISES[4],
  splitLunge: EXERCISES[5],
  plank: EXERCISES[6],
  shoulderTapPlank: EXERCISES[7],
  jumpingJack: EXERCISES[8],
  situp: EXERCISES[9],
  burpee: EXERCISES[10],
  mountainClimber: EXERCISES[11],
};

type ThemedDayTemplate = {
  title: string;
  focus: string;
  description: string;
  exercises: Exercise[];
  isRestDay: boolean;
};

/**
 * Character-specific weekly routines tailored to their canonical lore, style, and fighting focus.
 */
const CHARACTER_WEEKLY_THEMES: Record<string, ThemedDayTemplate[]> = {
  'toji-zenin': [
    {
      title: 'Heavenly Restriction: Physical Awakening',
      focus: 'Upper Body Pushing & Core Armor',
      description: 'Lethal bodyweight pushing volume with zero cursed energy reliance.',
      exercises: [EX.pushup, EX.diamondPushup, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Playful Cloud: Agile Speed Drive',
      focus: 'Lower Body Velocity & Sprint Agility',
      description: 'Blinding kinetic leg power to dominate any cursed spirit in close quarters.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Sorcerer Killer: Steel Core Fortress',
      focus: 'Rotational Strength & Midline Power',
      description: 'Forging a chiseled torso that can withstand point-blank jujutsu strikes.',
      exercises: [EX.situp, EX.shoulderTapPlank, EX.mountainClimber, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Cursed Inventory: Strategic Stalker Walk',
      focus: 'Active Mobility & Recovery',
      description: 'Prowling through the shadows while rejuvenating joint mobility and breath.',
      exercises: [EX.jumpingJack, EX.lunge, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Inverted Spear: Lethal Impact',
      focus: 'Full Body Explosiveness',
      description: 'Unrelenting compound bodyweight power designed to dismantle divine barriers.',
      exercises: [EX.diamondPushup, EX.jumpSquat, EX.burpee, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Apex Predator: The Zenin Exterminator',
      focus: 'Maximum Threshold Combat Circuit',
      description: 'Total exhaustion circuit sharpening lethal reflexes and raw physical dominance.',
      exercises: [EX.burpee, EX.splitLunge, EX.pushup, EX.jumpSquat, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Zero Cursed Energy: Regeneration',
      focus: 'Full Rest & Muscle Rebuilding',
      description: 'Deep rest, nutritional replenishment, and mental preparation for the next contract.',
      exercises: [],
      isRestDay: true,
    },
  ],

  zoro: [
    {
      title: 'Santoryu: Heavy Blade Press',
      focus: 'Chest, Triceps & Forearms',
      description: 'Brutal pushing volume to build arms capable of swinging three heavy swords.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Dragon Twister: Footwork & Foundation',
      focus: 'Lower Body Anchorage & Quad Drive',
      description: 'Sturdy samurai stance and explosive quad drive for cutting through steel.',
      exercises: [EX.squat, EX.lunge, EX.jumpSquat, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Lion’s Song: Iron Torso Fortitude',
      focus: 'Core Rotational Torque & Density',
      description: 'A chiseled midsection that anchors rapid unsheathing and sudden strikes.',
      exercises: [EX.situp, EX.shoulderTapPlank, EX.plank, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Waterfall Meditation & Active Recovery',
      focus: 'Mindful Recovery & Stretches',
      description: 'Active recovery meditating under the roaring cascade to align focus.',
      exercises: [EX.jumpingJack, EX.squat, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Billion-Fold World: Full Body Overload',
      focus: 'Total Body Hypertrophy',
      description: 'Pushing through agonizing muscular burn to cut the impossible.',
      exercises: [EX.pushup, EX.jumpSquat, EX.burpee, EX.splitLunge],
      isRestDay: false,
    },
    {
      title: 'Asura Nine-Sword: Extreme Gauntlet',
      focus: 'High-Volume Willpower Trial',
      description: 'Testing the spirit against exhaustion with ferocious high-rep circuits.',
      exercises: [EX.burpee, EX.diamondPushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Nothing Happened: Complete Rest & Heal',
      focus: 'Deep Tissue Recovery',
      description: 'Enduring all damage in absolute silence while muscle fibers rebuild stronger.',
      exercises: [],
      isRestDay: true,
    },
  ],

  saitama: [
    {
      title: 'Limiter Breaker: 100 Push-ups Protocol',
      focus: 'Upper Body Bodyweight Volume',
      description: 'No air conditioner, no excuses. Pure push-up mastery one rep at a time.',
      exercises: [EX.pushup, EX.diamondPushup, EX.jumpingJack, EX.plank],
      isRestDay: false,
    },
    {
      title: 'City-Z Roadwork: 100 Squats Trial',
      focus: 'Lower Body Endurance & Strength',
      description: 'Deep squats and lunges to build unbreakable leg stamina for everyday hero work.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Core of Steel: 100 Sit-ups Crucible',
      focus: 'Abdominal & Hip Flexor Conditioning',
      description: 'Direct core training to forge a midsection that never bends or yields.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Supermarket Bargain Sprint: Active Recovery',
      focus: 'Light Aerobic Movement',
      description: 'Quick sprint to catch the grocery discount sale before all the beef is gone.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Consecutive Normal Punches: Cardio Blitz',
      focus: 'Rapid High-Cadence Full Body',
      description: 'Relentless bodyweight bursts mimicking an endless volley of normal punches.',
      exercises: [EX.pushup, EX.mountainClimber, EX.jumpSquat, EX.burpee],
      isRestDay: false,
    },
    {
      title: 'Serious Series: Total Limiter Shatter',
      focus: 'Max Effort Total Body Calisthenics',
      description: 'Unleashing serious effort when a casual workout is simply not enough.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Banana Breakfast: Absolute Rest Day',
      focus: 'Nutrition & Limiter Reset',
      description: 'Eating a banana, catching up on manga, and letting your muscles supercompensate.',
      exercises: [],
      isRestDay: true,
    },
  ],

  goku: [
    {
      title: '100x Gravity: Hypertrophy Press',
      focus: 'Chest, Triceps & Anterior Deltoids',
      description: 'Pressing through crushing simulated gravitational weight on the spaceship.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Instant Transmission: Explosive Legs',
      focus: 'Fast-Twitch Plyometric Power',
      description: 'High-altitude explosive jumping squats and lunges for lightning footwork.',
      exercises: [EX.jumpSquat, EX.squat, EX.splitLunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Kamehameha: Core Compression & Kinetic Line',
      focus: 'Deep Abdominal Compression',
      description: 'Channeling spirit energy through a rigid, unyielding muscular core.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Sacred Water: Active Recovery Stride',
      focus: 'Mobility & Light Calisthenics',
      description: 'Running up Korin Tower with steady rhythmic breathing and agile strides.',
      exercises: [EX.jumpingJack, EX.lunge, EX.squat],
      isRestDay: false,
    },
    {
      title: 'Super Saiyan: Full Body Ki Surge',
      focus: 'Explosive Compound Power',
      description: 'Surging golden aura powering every repetition beyond mortal stamina.',
      exercises: [EX.burpee, EX.diamondPushup, EX.jumpSquat, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Ultra Instinct: Reflex & Plyo Overdrive',
      focus: 'High-Velocity Neuromuscular Flow',
      description: 'Moving without thinking, letting autonomic muscle memory drive every rep.',
      exercises: [EX.burpee, EX.splitLunge, EX.pushup, EX.jumpSquat, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Senzu Feast: Deep Saiyan Sleep',
      focus: 'Restoration & Zenkai Boost',
      description: 'Devouring a mountain of hearty food and sleeping deeply for the next challenge.',
      exercises: [],
      isRestDay: true,
    },
  ],

  asta: [
    {
      title: 'Demon-Slayer Sword: Upper Body Density',
      focus: 'Chest & Heavy Tricep Calisthenics',
      description: 'Pumping out reps to effortlessly wield the massive anti-magic greatsword.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Black Hurricane: Relentless Leg Drive',
      focus: 'Lower Body Endurance & Spring',
      description: 'Continuous spinning leg drive that never tires no matter how long the battle.',
      exercises: [EX.squat, EX.lunge, EX.jumpSquat, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Anti-Magic Shield: Rock-Hard Core',
      focus: 'Abdominal Toughness & Compression',
      description: 'An iron midsection to absorb magic spells and counterattack instantly.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Hage Village Run: Active Recovery',
      focus: 'Aerobic Base Conditioning',
      description: 'Running through the hills of the clover kingdom to keep joints supple.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Black Divider: Full Body Cleave',
      focus: 'Compound Calisthenic Power',
      description: 'Channelling anti-magic into explosive full-body burpees and deep push-ups.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Not Giving Up Is My Magic: 1000 Reps',
      focus: 'Extreme Willpower Gauntlet',
      description: 'Pushing past failure when your muscles scream, screaming louder than the pain.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Nomotato Feast: Deep Recovery',
      focus: 'Nutritional Rebuild & Rest',
      description: 'Satisfying a ferocious appetite with hearty spuds and replenishing energy.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'sung-jin-woo': [
    {
      title: 'Daily Quest: Upper Body Protocol',
      focus: 'Push-up Quests & Tricep Power',
      description: 'System-mandated push-up quota to avoid the dreaded penalty zone.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Shadow Step: High-Speed Sprint & Squats',
      focus: 'Agility, Speed & Quad Drive',
      description: 'Sprinting through dungeon corridors and striking with lethal footwork.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Ruler’s Authority: Core Telekinesis',
      focus: 'Isometric Core Compression',
      description: 'Anchoring telekinetic force with an unbreakable abdominal wall.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Inventory Check: Active Recovery',
      focus: 'Mobility & Light Calisthenics',
      description: 'Reviewing status window stats while loosening up tight muscle groups.',
      exercises: [EX.jumpingJack, EX.lunge, EX.squat],
      isRestDay: false,
    },
    {
      title: 'Monarch’s Domain: Full Body Calisthenics',
      focus: 'Explosive Bodyweight Mastery',
      description: 'Buffing your entire body with enhanced stat multipliers across all movements.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Arise: Red Gate Survival Trial',
      focus: 'High-Difficulty Dungeon Raid',
      description: 'Facing elite dungeon bosses with maximum-intensity bodyweight combinations.',
      exercises: [EX.burpee, EX.jumpSquat, EX.pushup, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Status Rest: System Recovery Day',
      focus: 'Complete Regeneration',
      description: 'Full HP and MP restoration to prepare for S-Rank dungeon raids.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'gojo-satoru': [
    {
      title: 'Limitless Push: Upper Body Acceleration',
      focus: 'Chest, Triceps & Spatial Agility',
      description: 'Effortless pushing mechanics keeping enemies at an infinite distance.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Blue Attraction: Dynamic Lower Body',
      focus: 'Speed Leaps & Kinetic Leg Drive',
      description: 'Drawing yourself into space with supernatural velocity and sharp squats.',
      exercises: [EX.jumpSquat, EX.squat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Infinity Void: Supreme Core Stability',
      focus: 'Isometric Abdominal Endurance',
      description: 'Locking down your center of gravity so nothing in the world can shake you.',
      exercises: [EX.plank, EX.situp, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Sweet Tooth Stroll: Active Recovery',
      focus: 'Light Aerobic Walk & Balance',
      description: 'Grabbing sweet treats around Tokyo while keeping your kinetic chain loose.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Red Repulsion: Explosive Plyometrics',
      focus: 'Fast-Twitch Repulsion Force',
      description: 'Repelling fatigue and gravity with explosive burpees and split lunges.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.jumpSquat],
      isRestDay: false,
    },
    {
      title: 'Hollow Purple: Ultimate Full Body Blitz',
      focus: 'Peak Sorcerer Performance',
      description: 'Combining convergence and divergence into an unstoppable workout blitz.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Six Eyes Reset: Deep Rest',
      focus: 'Neuromuscular & Sensory Recovery',
      description: 'Blindfold on, sensory processing offline, allowing total physical regeneration.',
      exercises: [],
      isRestDay: true,
    },
  ],

  garou: [
    {
      title: 'Water Stream Rock Smashing: Upper Chains',
      focus: 'Deflective Pushing Power & Triceps',
      description: 'Flowing like water while striking with the solid force of shattered rock.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Beast Stance: Explosive Squats & Lunges',
      focus: 'Predatory Footwork & Leg Spring',
      description: 'Low-slung predatory stances building immense quad tension and leaping snap.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Abandonment: Relentless Core Tension',
      focus: 'Torso Compression & Rotation',
      description: 'Releasing subconscious mental limiters to recruit maximum core muscle fibers.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Dojo Respite: Joint Mobility & Flow',
      focus: 'Active Dynamic Recovery',
      description: 'Stretching tendon lines and loosening tight fascia for optimal flexibility.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Whirlwind Iron Cutting: Full Body Striking',
      focus: 'Explosive Plyometrics & Power',
      description: 'Ferocious full body combinations that slice through fatigue and exhaustion.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.jumpSquat],
      isRestDay: false,
    },
    {
      title: 'Monster Evolution: Peak Calisthenic Trial',
      focus: 'Surpassing Human Limits Circuit',
      description: 'Evolving amidst the brutal fire of high-heart-rate full body conditioning.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Survival Slumber: Rest & Muscle Adaptation',
      focus: 'Total Biological Supercompensation',
      description: 'Resting the body so damaged tissues re-fuse stronger, denser, and faster.',
      exercises: [],
      isRestDay: true,
    },
  ],

  escanor: [
    {
      title: 'Morning Sun: Overload Press & Shoulders',
      focus: 'Maximum Chest & Deltoid Power',
      description: 'As the sun ascends, so does the weight of your unyielding push-up volume.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Divine Pillar: Heavy Squat Foundation',
      focus: 'Massive Quad & Glute Hypertrophy',
      description: 'Pillars of absolute strength supporting an ever-expanding colossus.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Cruel Sun: Burning Core Tension',
      focus: 'Torso Heat & Midsection Armor',
      description: 'Incinerating core weakness with blazing planks and strict sit-up cadences.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Bar Master’s Respite: Gentle Mobility',
      focus: 'Humble Active Recovery',
      description: 'Tending the tavern in modest form to allow massive muscle recovery.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Rhitta’s Swing: Colossal Full Body Power',
      focus: 'Heavy Dynamic Compound Movements',
      description: 'Unleashing compound momentum capable of leveling volcanic mountain ranges.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'The One: Peak Noon Invincibility',
      focus: 'Colossal 60-Second Peak Overload',
      description: 'Embodying absolute physical perfection for one supreme minute of triumph.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Twilight Rest: Prideful Regeneration',
      focus: 'Deep Restoration',
      description: 'Resting peacefully in the evening glow knowing none can equal your strength.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'baki-hanma': [
    {
      title: 'Demon Back: Scapular & Chest Power',
      focus: 'Chest Pressing & Back Tension',
      description: 'Flexing the demon face into the latissimus while locking down push-up reps.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Cockroach Dash: Burst Sprint Squats',
      focus: 'Zero-to-Hundred Acceleration Legs',
      description: 'Liquid relaxation turned instantaneous acceleration through explosive squats.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Whip Strike: Fluid Core Rotation',
      focus: 'Relaxed Elastic Core Torque',
      description: 'Snapping the body like a wet towel with fast, kinetic core movements.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Shadow Sparring: Active Recovery Flow',
      focus: 'Mental Imagery & Mobility',
      description: 'Shadow fighting giant praying mantises in your mind to hone coordination.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Triceratops Fist: Heavy Full Body Grappling',
      focus: 'Primal Ground Bodyweight Power',
      description: 'Grounding yourself like an ancient beast to overpower human limits.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Hanma Bloodline: Exhaustion Threshold',
      focus: 'Endless Fighting Spirit Gauntlet',
      description: 'Pushing through extreme hypoxia with relentless high-rep calisthenics.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Sugar Water & Feast: Complete Muscle Rebuild',
      focus: 'Anabolic Nutrition & Rest',
      description: 'Refueling with simple sugars and hearty food to prepare for the Ogre.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'ippo-makunouchi': [
    {
      title: 'Gazelle Punch: Upper Body Drive',
      focus: 'Upper Body Thrust & Push Strength',
      description: 'Springing upward from a low crouch to deliver crushing push-up volume.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Kamogawa Roadwork: Tireless Lower Body',
      focus: 'Roadwork Stamina & Squats',
      description: 'Pounding the asphalt at sunrise to build calves that never quit.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Dempsey Roll: Rotational Core Torque',
      focus: 'Figure-Eight Midsection Weaving',
      description: 'Weaving the torso in smooth infinity patterns with strict sit-ups and planks.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Fishing Boat Chores: Active Recovery',
      focus: 'Functional Movement & Grip Recovery',
      description: 'Carrying heavy fish crates while letting muscle soreness drain away.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Liver Blow Combo: Full Body Stamina',
      focus: 'High-Tempo Boxing Conditioning',
      description: 'Connecting lower body drive through the core to full-power burpees.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Championship Round: 12-Round Burn',
      focus: 'Title Fight High-Intensity Gauntlet',
      description: 'Leaving everything in the ring with nonstop calisthenic rounds.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Corner Stool: Deep Muscle Recovery',
      focus: 'Corner Care & Full Rest',
      description: 'Sitting on the corner stool, catching your breath, and preparing for the bell.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'ichigo-kurosaki': [
    {
      title: 'Zangetsu Slash: Upper Body Explosiveness',
      focus: 'Pectorals, Triceps & Blade Leverage',
      description: 'Building dense arms to swing the oversized cleaver with effortless speed.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Shunpo Sprint: High-Speed Lower Body',
      focus: 'Burst Sprinting & Plyo Squats',
      description: 'Flash-stepping across rooftops with responsive, spring-loaded quads.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Getsuga Tensho: Core Compression',
      focus: 'Abdominal Tension & Force Line',
      description: 'Releasing concentrated crescent waves through a rock-hard core.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Karakura Patrol: Active Recovery',
      focus: 'Light Aerobic Patrolling',
      description: 'A light jog around town checking for spiritual disturbances.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Bankai Unleashed: Dynamic Full Body',
      focus: 'High-Velocity Bodyweight Surge',
      description: 'Compressing immense spiritual power into blindingly swift calisthenics.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Hollow Mask Surge: Maximum Capacity',
      focus: 'Aggressive Threshold Circuit',
      description: 'Tapping into inner instinct for a ferocious full-body stamina burn.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Spiritual Recharge: Rest & Restoration',
      focus: 'Spiritual Energy & Tissue Repair',
      description: 'Resting in the living world so your body and reiatsu recover completely.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'tanjiro-kamado': [
    {
      title: 'Water Surface Slash: Smooth Upper Rhythm',
      focus: 'Controlled Push Mechanics & Posture',
      description: 'Smooth, unbroken push-up cadence like steady river currents.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Drop Ripple Thrust: Agility & Balance',
      focus: 'Quad Control & Single-Leg Balance',
      description: 'Fluid squatting and lunging with serene lower body stability.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Total Concentration: Steady Core Flow',
      focus: 'Deep Diaphragmatic Core Control',
      description: 'Inhaling deeply into the abdomen to fortify core endurance.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Mountain Hike: Active Breathing Recovery',
      focus: 'Aerobic Forest Stride',
      description: 'Gentle hiking through misty mountain air to expand lung stamina.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Hinokami Kagura: Fluid Full Body Circuit',
      focus: 'Seamless Dynamic Movement',
      description: 'Dancing from dusk until dawn without breaking breathing form.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Final Selection: Mountain Survival Trial',
      focus: 'High-Rep Fortitude Gauntlet',
      description: 'Seven days of perseverance distilled into a rigorous calisthenic test.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Butterfly Mansion: Healing & Rest',
      focus: 'Medicinal Tea & Deep Sleep',
      description: 'Recovering under the care of the Butterfly Mansion to heal all fatigue.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'tengen-uzui': [
    {
      title: 'Flashy Muscle Sculpt: Delts & Chest',
      focus: 'Sculpted Deltoid & Arm Aesthetics',
      description: 'Flamboyant pushing volume to forge broad, aesthetic shoulders.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Sound Breaker: High-Speed Shinobi Legs',
      focus: 'Explosive Leaping & Speed Footwork',
      description: 'Bounding across rooftops with flashy agility and explosive quads.',
      exercises: [EX.jumpSquat, EX.squat, EX.splitLunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Score Technique: Steel Midsection',
      focus: 'Rhythmic Core Timing & Tension',
      description: 'Deconstructing fight rhythm through rhythmic abdominal crunches.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Festival Promenade: Extravagant Recovery',
      focus: 'Flashy Active Mobility',
      description: 'Striding with swagger through the entertainment district.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Roaring String: Explosive Full Body Power',
      focus: 'Acrobatic Shinobi Calisthenics',
      description: 'Detonating bombs and bodyweight circuits with theatrical flair.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'God of Festivals: High-Tempo Blitz',
      focus: 'Blistering Flamboyant Conditioning',
      description: 'Performing like a deity of festivities at maximum heart-rate intensity.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Flamboyant Relaxation: Total Body Rest',
      focus: 'Pampering, Feast & Rest',
      description: 'Relaxing in supreme comfort with hot springs, good food, and deep sleep.',
      exercises: [],
      isRestDay: true,
    },
  ],

  deku: [
    {
      title: 'One For All 5%: Calisthenic Push Foundations',
      focus: 'Foundational Pushing & Tricep Form',
      description: 'Strict push-up form ensuring the body vessel can withstand vessel strain.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Shoot Style: Kinetic Lower Body Drive',
      focus: 'Leg Power, Quad Spring & Lunges',
      description: 'Switching to kick-based combat with deep lunges and springy jump squats.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Iron Soles: Core Stability & Control',
      focus: 'Midline Tension & Balance',
      description: 'Anchoring heavy kicks with stable abdominal holds and plank shoulder taps.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Hero Notebook Analysis: Active Recovery',
      focus: 'Mobility & Tactical Walk',
      description: 'Reviewing hero combat notes while loosening up tight muscle fibers.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Full Cowling: Dynamic Full Body Flow',
      focus: 'Total Body Kinematic Coordination',
      description: 'Distributing One For All evenly across the entire frame during burpees.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Plus Ultra: High-Rep Calisthenic Challenge',
      focus: 'Overcoming Limits Circuit',
      description: 'Smashing past exhaustion to protect everyone with maximum dedication.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Dormitory Rest: Muscle Recovery & Growth',
      focus: 'Healthy Sleep & Regeneration',
      description: 'Resting sore muscles in the Heights Alliance dorms for tomorrow’s training.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'maki-zenin': [
    {
      title: 'Dragon Bone: Upper Body Weapon Leverage',
      focus: 'Chest, Arms & Heavy Grip',
      description: 'Unforgiving push-up volume to wield cursed tools with devastating force.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Split Soul: Lower Body Explosiveness',
      focus: 'Quad Power & Stance Agility',
      description: 'Dashing across obstacle-ridden terrain with powerful squats and leaps.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Cursed Tool Mastery: Unshakable Core',
      focus: 'Abdominal Toughness & Rotation',
      description: 'A rock-solid midsection that maintains weapon balance during high-speed swings.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Jujutsu High Grounds: Active Recovery Walk',
      focus: 'Light Aerobic Strides',
      description: 'Walking the temple grounds of Jujutsu High to clear lactic acid.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Heavenly Freedom: Full Body Annihilation',
      focus: 'Dynamic Calisthenic Power',
      description: 'Unlocking complete biological perfection through explosive burpees.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Slaughterhouse Circuit: Combat Conditioning',
      focus: 'Max Intensity Combat Drill',
      description: 'Merciless high-cadence gauntlet testing raw speed and endurance.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Absolute Precision: Rest & Recovery',
      focus: 'Tendon Rebuilding & Rest',
      description: 'Calm recovery to keep the blade sharp and the body in peak condition.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'yoruichi-shihoin': [
    {
      title: 'Shunko Primer: Upper Body Lightning',
      focus: 'Chest, Triceps & High-Velocity Palms',
      description: 'Quick-firing push-up reps channeling high-pressure spirit energy.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Flash Goddess: Blistering Footwork & Squats',
      focus: 'Fast-Twitch Glute & Quad Drive',
      description: 'Blinding footwork drills that leave afterimages in the room.',
      exercises: [EX.jumpSquat, EX.squat, EX.splitLunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Cat-Like Reflexes: Core & Hip Flow',
      focus: 'Feline Core Agility & Flexion',
      description: 'Supple abdominal flexibility that allows impossible mid-air contortions.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Hot Spring Soak: Active Mobility Recovery',
      focus: 'Fascial Relaxation & Stretches',
      description: 'A soothing soak in thermal hot springs to completely reset tight muscles.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Raijin Senkei: High-Velocity Full Body',
      focus: 'Acrobatic Explosive Power',
      description: 'High-speed burpees and dynamic switches with pure feline ferocity.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.jumpSquat],
      isRestDay: false,
    },
    {
      title: 'Thunder Beast Blitz: Maximum Plyo Burn',
      focus: 'Full-Speed Endurance Overdrive',
      description: 'Unleashing untamed thunder beast energy across a merciless circuit.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Stealth Slumber: Rest & Recharging',
      focus: 'Deep Restful Sleep',
      description: 'Curling up in peaceful slumber to regenerate full agility and stamina.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'ghislaine-dedoldia': [
    {
      title: 'Sword King Strike: Raw Upper Force',
      focus: 'Upper Body Cleaving Power',
      description: 'Heavy pressing power to swing giant two-handed blades with one paw.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Predator Leap: Heavy Quad & Glute Power',
      focus: 'Thick Leg Density & Leaping',
      description: 'Exploding forward like a hunting beast on the Great Forest plains.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Beast Senses: Low-Plank Core Fortitude',
      focus: 'Primal Core Stability',
      description: 'Rock-solid core engagement holding steady against all counter-attacks.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Roam the Plains: Active Recovery Stride',
      focus: 'Aerobic Wilderness Movement',
      description: 'Strolling through open terrain while scanning the horizon.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Longsword Cleave: Full Body Ferocity',
      focus: 'High-Impact Compound Calisthenics',
      description: 'Combining predatory leaps with powerful push-ups and core rotation.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Savage Instinct: High-Heart-Rate Circuit',
      focus: 'Predatory Stamina Gauntlet',
      description: 'Running the beast-blood hot with nonstop high-volume bodyweight drills.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Beast Feast: Deep Rest & Repair',
      focus: 'Hearty Meat Feast & Rest',
      description: 'Feasting on roasted wild boar and sleeping deeply until sunrise.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'mikasa-ackerman': [
    {
      title: 'Blade Slash Cadence: Sculpted Upper Body',
      focus: 'Chest, Triceps & Blade Control',
      description: 'Controlled push-ups sculpting lean, precise upper body musculature.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'ODM Gear Propulsion: Lower Body Endurance',
      focus: 'Quads, Glutes & Landing Absorbance',
      description: 'Building strong knees and explosive quads for high-G cable swings.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Ackerman Core: Chiseled Tactical Abs',
      focus: 'Midsection Precision & Compression',
      description: 'The legendary Ackerman abdominal washboard forged through strict crunches.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Wall Scouting: Active Recovery Walk',
      focus: 'Light Aerobic Pacing',
      description: 'Pacing the top of Wall Rose with steady breathing and loose muscles.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Thunder Spear: Full Body Explosiveness',
      focus: 'Fast-Twitch Tactical Power',
      description: 'Explosive burpees and lunges mimicking a precision thunder spear strike.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Surpassing the Limit: High-Rep Gauntlet',
      focus: 'Elite Soldier Endurance',
      description: 'Refusing to yield in the face of titans through pure mental steel.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Campfire Rest: Rest & Muscle Recovery',
      focus: 'Warmth, Recovery & Calm',
      description: 'Resting by the garrison fire wrapped in your favorite red scarf.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'maki-oze': [
    {
      title: 'Fire Soldier Drills: Shoulder & Bicep Sculpt',
      focus: 'Deltoid Sculpting & Push Strength',
      description: 'Military push-up drills celebrating beautifully sculpted arm muscles.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Sputter & Flare: Leg Tone & Cadence',
      focus: 'Bouncy Squats & Lower Tone',
      description: 'Energetic lower body drills that keep the fire soldier agile and light.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Witch’s Shield: Core Tightening Hold',
      focus: 'Isometric Torso Defense',
      description: 'Tightening abdominal armor to withstand blistering heat and infernal blasts.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Company 8 Stroll: Gentle Active Recovery',
      focus: 'Light Aerobic Walk',
      description: 'Jogging around the cathedral with friendly banter and relaxed joints.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Iron Firefighting: Full Body Circuit',
      focus: 'Functional Full Body Stamina',
      description: 'Handling heavy firefighting gear with explosive burpees and lunges.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Special Fire Force Trial: Energetic HIIT',
      focus: 'High-Tempo Calisthenics Burn',
      description: 'Proving that muscles are both adorable and overwhelmingly strong!',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Matchbox Slumber: Complete Muscle Rest',
      focus: 'Cozy Recovery & Sleep',
      description: 'Snuggling up for a cozy night of deep sleep to let muscles rebuild.',
      exercises: [],
      isRestDay: true,
    },
  ],

  mirko: [
    {
      title: 'Luna Fall: Explosive Chest & Shoulder Push',
      focus: 'Upper Body Pushing Support',
      description: 'Fast-paced push-up sets keeping the upper frame lean, agile, and ready.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Luna Ring: Thigh-Crushing Squats & Lunges',
      focus: 'Massive Quad & Glute Power',
      description: 'Unapologetic lower-body overload to build thighs that shatter steel.',
      exercises: [EX.squat, EX.jumpSquat, EX.splitLunge, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Iron Thump: Core Compression & Planks',
      focus: 'Abdominal Wall Armor',
      description: 'Locking down a concrete midsection that transmits instant kick torque.',
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Carrot Snack Stroll: Active Recovery',
      focus: 'Light Jog & Mobility',
      description: 'Munching on crunchy carrots while shaking out the legs on a sunny walk.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Luna Tijeras: Full Body Plyometric Rampage',
      focus: 'Wild Lower-Body Plyometrics',
      description: 'Violent jump squats, burpees, and split lunges in a feral kicking frenzy.',
      exercises: [EX.burpee, EX.splitLunge, EX.jumpSquat, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Solo Hero Rush: Max Effort Calisthenic Burn',
      focus: 'No-Regrets Fighting Intensity',
      description: 'Living each rep as if it were your last with unrelenting heart rate burn.',
      exercises: [EX.burpee, EX.jumpSquat, EX.pushup, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Burrow Rest: Full Muscular Recovery',
      focus: 'High-Protein Fuel & Sleep',
      description: 'Resting like a champion to let torn muscle fibers fuse back thicker than ever.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'yor-forger': [
    {
      title: 'Stiletto Thrust: Graceful Upper Tension',
      focus: 'Chest, Triceps & Poise',
      description: 'Disciplined push-up reps performed with flawless posture and stealthy breath.',
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Needle Dance: High-Kick Leg Balance',
      focus: 'Glute Agility, Balance & Flexibility',
      description: 'Elevating legs into high kicks with controlled squats and graceful lunges.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Silent Assassin: Tight Core Control',
      focus: 'Stealth Abdominal Control',
      description: 'Engaging deep core muscles so silent footsteps carry lethal kinetic weight.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Berlint Market Errand: Active Recovery',
      focus: 'Aerobic Stroll & Stretches',
      description: 'Walking home with grocery bags while admiring the quiet afternoon.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Thorn Princess Strike: Full Body Agility',
      focus: 'Deceptive Functional Strength',
      description: 'Sudden bursts of explosive burpees hidden beneath calm composure.',
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Lethal Precision: Rapid Calisthenics Circuit',
      focus: 'High-Speed Reflex & Muscle Tone',
      description: 'A spotless, efficient circuit executing every repetition with perfection.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Family Dinner: Complete Peaceful Rest',
      focus: 'Warm Heart & Restful Sleep',
      description: 'Enjoying a quiet evening at home with loved ones and resting peacefully.',
      exercises: [],
      isRestDay: true,
    },
  ],

  'mereoleona-vermillion': [
    {
      title: 'Calidos Brachium: Blazing Upper Body Strike',
      focus: 'Chest, Triceps & Scorching Punches',
      description: 'Unleashing heavy pushing volume as if hammering raw volcanic rock.',
      exercises: [EX.pushup, EX.diamondPushup, EX.shoulderTapPlank, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Volcano Step: Scorching Leg Conditioning',
      focus: 'Quad Power & Volcano Sprints',
      description: 'Leaping through magma trails with spring-loaded, relentless quads.',
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: 'Mana Skin: Flame-Tempered Core Planks',
      focus: 'Isometric Core Armor',
      description: 'Tempering the abdominal wall so even natural disasters bounce right off.',
      exercises: [EX.situp, EX.plank, EX.mountainClimber, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: 'Natural Hot Springs: Active Recovery',
      focus: 'High-Heat Relaxation & Mobility',
      description: 'Soaking in blistering hot springs to flush fatigue and loosen ligaments.',
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: 'Ignis Columna: Full Body Inferno',
      focus: 'Explosive Plyometric Combos',
      description: 'Erupting like a geyser of flame with aggressive burpees and split lunges.',
      exercises: [EX.burpee, EX.splitLunge, EX.diamondPushup, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: 'Surpass Your Limits Right Here: Savage Burn',
      focus: 'Extreme Willpower Gauntlet',
      description: 'Dragging your muscles kicking and screaming through pure caloric fire.',
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: 'Wilderness Rest: Deep Regeneration',
      focus: 'Primal Sleep & Rebirth',
      description: 'Resting under the open stars in the wild, ready to conquer tomorrow.',
      exercises: [],
      isRestDay: true,
    },
  ],
};

const DAY_NAMES = [
  'Day 1 - Monday',
  'Day 2 - Tuesday',
  'Day 3 - Wednesday',
  'Day 4 - Thursday',
  'Day 5 - Friday',
  'Day 6 - Saturday',
  'Day 7 - Sunday',
];

/**
 * Generates an adaptive, character-themed 7-day workout routine scaled progressively by week number.
 *
 * @param characterId Unique ID of the character (e.g. 'toji-zenin', 'zoro', 'saitama')
 * @param weekNumber Current training week (1-indexed, applies progressive overload)
 * @returns Array of 7 DailyWorkout objects
 */
export function generateDailyWorkouts(
  characterId: string,
  weekNumber: number = 1
): DailyWorkout[] {
  const character = getCharacterById(characterId);
  const characterName = character ? character.name : 'Warrior';
  const difficulty: WorkoutDifficulty = character ? character.difficulty : 'Intermediate';

  const week = Math.max(1, Math.floor(weekNumber || 1));
  // Progressive overload scaling multipliers
  const repMultiplier = 1 + (week - 1) * 0.05;
  const xpMultiplier = 1 + (week - 1) * 0.05;
  const setBonus = Math.min(2, Math.floor((week - 1) / 3));

  // Retrieve customized character templates or fallback to dynamic generation
  const templates = CHARACTER_WEEKLY_THEMES[characterId] || [
    {
      title: `${characterName}'s Upper Body Ignition`,
      focus: 'Push-ups & Chest Hypertrophy',
      description: `Targeting upper body pushing power inspired by ${characterName}'s training discipline.`,
      exercises: [EX.pushup, EX.diamondPushup, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Lower Body Velocity`,
      focus: 'Quads, Glutes & Jumping Agility',
      description: `Explosive lower body conditioning tailored to match ${characterName}'s battlefield agility.`,
      exercises: [EX.squat, EX.jumpSquat, EX.lunge, EX.jumpingJack],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Iron Core Fortitude`,
      focus: 'Abdominal Tension & Midline Stability',
      description: `Chiseled core work locking down stability and functional torque.`,
      exercises: [EX.situp, EX.mountainClimber, EX.plank, EX.shoulderTapPlank],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Active Recovery Stride`,
      focus: 'Mobility & Light Aerobic Calisthenics',
      description: `Active recovery to promote blood flow, joint lubrication, and muscle tissue repair.`,
      exercises: [EX.jumpingJack, EX.squat, EX.lunge],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Full Body Power Surge`,
      focus: 'Dynamic Compound Bodyweight Blast',
      description: `Comprehensive full body calisthenics unleashing high athletic power output.`,
      exercises: [EX.burpee, EX.diamondPushup, EX.splitLunge, EX.mountainClimber],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Limitless Endurance Gauntlet`,
      focus: 'High-Intensity Calisthenics Circuit',
      description: `Max effort circuit testing cardiovascular limits and mental resilience.`,
      exercises: [EX.burpee, EX.pushup, EX.jumpSquat, EX.situp, EX.plank],
      isRestDay: false,
    },
    {
      title: `${characterName}'s Deep Rest & Growth`,
      focus: 'Total Muscular Regeneration',
      description: `Complete physiological rest allowing muscular hypertrophy and nervous system recovery.`,
      exercises: [],
      isRestDay: true,
    },
  ];

  return templates.map((tmpl, index) => {
    const dayNumber = index + 1;
    const isRest = tmpl.isRestDay || tmpl.exercises.length === 0;

    // Scale exercises based on progressive overload for this week
    const scaledExercises: Exercise[] = isRest
      ? []
      : tmpl.exercises.map((ex) => {
          const scaledReps = Math.round(ex.repsTarget * repMultiplier);
          const scaledSets = ex.sets + setBonus;
          const scaledXp = Math.round(ex.xpReward * xpMultiplier);

          return {
            ...ex,
            repsTarget: scaledReps,
            sets: scaledSets,
            xpReward: scaledXp,
          };
        });

    // Compute total XP for the day
    const totalXp = isRest
      ? 50 // Passive recovery reward
      : scaledExercises.reduce((sum, ex) => sum + ex.xpReward * ex.sets, 0);

    // Compute estimated duration in minutes
    const estimatedDurationMinutes = isRest
      ? 0
      : Math.max(
          15,
          Math.round(
            scaledExercises.reduce((totalSec, ex) => {
              // 3 seconds per rep + rest seconds per set
              return totalSec + ex.sets * (ex.repsTarget * 3 + ex.restSeconds);
            }, 0) / 60
          )
        );

    return {
      id: `${characterId}-w${week}-d${dayNumber}`,
      day: dayNumber,
      dayName: DAY_NAMES[index] || `Day ${dayNumber}`,
      title: tmpl.title,
      focus: tmpl.focus,
      description: tmpl.description,
      characterId,
      difficulty,
      estimatedDurationMinutes,
      totalXp,
      isRestDay: isRest,
      exercises: scaledExercises,
    };
  });
}

export default generateDailyWorkouts;
