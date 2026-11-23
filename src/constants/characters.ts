/**
 * AniFit Anime Characters & Roster Constants
 */

import { characterColors } from './theme';

export type CharacterStats = {
  power: number;
  speed: number;
  build: number;
  endurance: number;
};

export type CharacterDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';

export type Character = {
  id: string;
  name: string;
  anime: string;
  gender: 'male' | 'female';
  archetype: string;
  description: string;
  accentColor: string;
  stats: {
    power: number;
    speed: number;
    build: number;
    endurance: number;
  };
  workoutFocus: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
  unlockLevel: number;
  silhouetteEmoji: string;
};

export const MALE_CHARACTERS: Character[] = [
  {
    id: 'toji-zenin',
    name: 'Toji Zenin',
    anime: 'Jujutsu Kaisen',
    gender: 'male',
    archetype: 'The Sorcerer Killer',
    description:
      'Blessed with Heavenly Restriction, Toji traded cursed energy for absolute biological perfection and lethal instincts. His ruthless calisthenic routine sharpens blistering full-body speed, supreme functional strength, and predatory reflexes.',
    accentColor: characterColors.purple,
    stats: {
      power: 92,
      speed: 95,
      build: 85,
      endurance: 80,
    },
    workoutFocus: [
      'Explosive Agility & Speed',
      'Functional Calisthenics',
      'Rotational Torso Power',
      'Deadly Reflex Conditioning',
    ],
    difficulty: 'Advanced',
    unlockLevel: 0,
    silhouetteEmoji: '⚔️',
  },
  {
    id: 'zoro',
    name: 'Roronoa Zoro',
    anime: 'One Piece',
    gender: 'male',
    archetype: 'Iron Will Swordsman',
    description:
      'The three-sword master who pushes his physique through relentless heavy volume, intense suffering, and unbreakable resolve. His grueling daily regimen builds colossal upper body density, unbreakable grip strength, and iron endurance.',
    accentColor: characterColors.emerald,
    stats: {
      power: 95,
      speed: 70,
      build: 95,
      endurance: 90,
    },
    workoutFocus: [
      'Upper Body Hypertrophy',
      'Grip & Forearm Steel',
      'Iron Core Stability',
      'High-Volume Overload',
    ],
    difficulty: 'Elite',
    unlockLevel: 5,
    silhouetteEmoji: '🗡️',
  },
  {
    id: 'saitama',
    name: 'Saitama',
    anime: 'One Punch Man',
    gender: 'male',
    archetype: 'Peak Limiter Breaker',
    description:
      'The unassuming hero who shattered his human limiter through sheer unyielding everyday discipline and sheer repetition. His legendary high-volume calisthenics routine builds unstoppable cardio endurance, supreme stamina, and matchless striking force.',
    accentColor: characterColors.gold,
    stats: {
      power: 100,
      speed: 85,
      build: 80,
      endurance: 100,
    },
    workoutFocus: [
      '100-Rep Bodyweight Volume',
      'Cardiovascular Stamina',
      'Full Body Conditioning',
      'Limiter-Breaking Willpower',
    ],
    difficulty: 'Elite',
    unlockLevel: 0,
    silhouetteEmoji: '👊',
  },
  {
    id: 'goku',
    name: 'Son Goku',
    anime: 'Dragon Ball Z',
    gender: 'male',
    archetype: 'Limitless Saiyan Warrior',
    description:
      'A legendary Saiyan warrior dedicated entirely to transcending physical limits through intense high-gravity conditioning. His explosive routines demand maximum full-body power output, cardiovascular threshold work, and relentless fighting spirit.',
    accentColor: characterColors.orange,
    stats: {
      power: 100,
      speed: 95,
      build: 90,
      endurance: 100,
    },
    workoutFocus: [
      'Explosive Power Output',
      'Full Body Hypertrophy',
      'High-Intensity Conditioning',
      'Limitless Anaerobic Stamina',
    ],
    difficulty: 'Elite',
    unlockLevel: 8,
    silhouetteEmoji: '💫',
  },
  {
    id: 'asta',
    name: 'Asta',
    anime: 'Black Clover',
    gender: 'male',
    archetype: 'Relentless Anti-Magic Striker',
    description:
      'Born without a single drop of magic, Asta forged an impenetrable muscular physique through thousands of daily handstands and push-ups. His training emphasizes dense pulling strength, core fortitude, and an attitude of never giving up.',
    accentColor: characterColors.crimson,
    stats: {
      power: 85,
      speed: 80,
      build: 85,
      endurance: 95,
    },
    workoutFocus: [
      'Handstand & Calisthenics',
      'Dense Upper Body Mass',
      'High-Rep Stamina Grind',
      'Unbreakable Midsection',
    ],
    difficulty: 'Intermediate',
    unlockLevel: 0,
    silhouetteEmoji: '⚔️',
  },
  {
    id: 'sung-jin-woo',
    name: 'Sung Jin-Woo',
    anime: 'Solo Leveling',
    gender: 'male',
    archetype: 'Shadow Monarch',
    description:
      'From the weakest E-Rank hunter to the supreme Shadow Monarch through ruthless daily system quest completion. His regimen develops razor-sharp assassin speed, functional lean muscle, and lightning-fast evasion.',
    accentColor: characterColors.purple,
    stats: {
      power: 95,
      speed: 100,
      build: 80,
      endurance: 90,
    },
    workoutFocus: [
      'Daily System Quests',
      'Blinding Sprint Speed',
      'Lean Muscle Definition',
      'Reflex & Agility Conditioning',
    ],
    difficulty: 'Advanced',
    unlockLevel: 3,
    silhouetteEmoji: '🌑',
  },
  {
    id: 'gojo-satoru',
    name: 'Satoru Gojo',
    anime: 'Jujutsu Kaisen',
    gender: 'male',
    archetype: 'The Limitless Sorcerer',
    description:
      'The strongest modern sorcerer, combining effortless grace with blinding speed and absolute spatial dominance. His workout regimen emphasizes fluid athletic mobility, explosive core rotation, and neuromuscular balance.',
    accentColor: characterColors.blue,
    stats: {
      power: 90,
      speed: 95,
      build: 75,
      endurance: 85,
    },
    workoutFocus: [
      'Athletic Balance & Flow',
      'Neuromuscular Velocity',
      'Dynamic Core Rotation',
      'Spatial Agility Drills',
    ],
    difficulty: 'Advanced',
    unlockLevel: 0,
    silhouetteEmoji: '💠',
  },
  {
    id: 'garou',
    name: 'Garou',
    anime: 'One Punch Man',
    gender: 'male',
    archetype: 'The Human Monster',
    description:
      'A prodigal martial artist who continuously evolves through physical combat and lethal bodyweight mastery. His workouts blend elastic muscular power, explosive kinetic striking, and extreme cardiovascular pain tolerance.',
    accentColor: characterColors.crimson,
    stats: {
      power: 90,
      speed: 95,
      build: 85,
      endurance: 90,
    },
    workoutFocus: [
      'Martial Arts Calisthenics',
      'Explosive Striking Plyometrics',
      'Elastic Joint Mobility',
      'High-Stamina Combat Flow',
    ],
    difficulty: 'Elite',
    unlockLevel: 6,
    silhouetteEmoji: '🐺',
  },
  {
    id: 'escanor',
    name: 'Escanor',
    anime: 'The Seven Deadly Sins',
    gender: 'male',
    archetype: 'Lion Sin of Pride',
    description:
      'Radiating unmatched pride as the noon sun approaches, Escanor achieves terrifying physical proportions and monstrous strength. His routine focuses on maximal compound power, colossal shoulder development, and immense chest hypertrophy.',
    accentColor: characterColors.gold,
    stats: {
      power: 100,
      speed: 60,
      build: 100,
      endurance: 75,
    },
    workoutFocus: [
      'Maximum Compound Strength',
      'Colossal Shoulder Mass',
      'Pectoral Power & Density',
      'Heavy Overload Capacity',
    ],
    difficulty: 'Elite',
    unlockLevel: 7,
    silhouetteEmoji: '☀️',
  },
  {
    id: 'baki-hanma',
    name: 'Baki Hanma',
    anime: 'Baki the Grappler',
    gender: 'male',
    archetype: 'Primal Champion',
    description:
      'The underground arena champion who masters animalistic combat mechanics and demon-back muscular activation. His routine fuses primal ground movement, rotational torque, and explosive hip drives.',
    accentColor: characterColors.orange,
    stats: {
      power: 90,
      speed: 90,
      build: 90,
      endurance: 85,
    },
    workoutFocus: [
      'Demon Back Scapular Control',
      'Primal Kinetic Mobility',
      'Hip Drive Explosiveness',
      'Anaerobic Combat Circuits',
    ],
    difficulty: 'Advanced',
    unlockLevel: 4,
    silhouetteEmoji: '🥊',
  },
  {
    id: 'ippo-makunouchi',
    name: 'Ippo Makunouchi',
    anime: 'Hajime no Ippo',
    gender: 'male',
    archetype: 'Wind God Boxer',
    description:
      'A dedicated pugilist who built explosive knockout power through relentless roadwork and heavy fishing boat labor. His workouts develop rhythmic rotational core torque for the Dempsey Roll, iron legs, and deep cardio endurance.',
    accentColor: characterColors.blue,
    stats: {
      power: 85,
      speed: 85,
      build: 80,
      endurance: 90,
    },
    workoutFocus: [
      'Rotational Core Torque',
      'Tireless Roadwork Conditioning',
      'Lower Body Driving Power',
      'High-Tempo Boxing Stamina',
    ],
    difficulty: 'Intermediate',
    unlockLevel: 0,
    silhouetteEmoji: '🥊',
  },
  {
    id: 'ichigo-kurosaki',
    name: 'Ichigo Kurosaki',
    anime: 'Bleach',
    gender: 'male',
    archetype: 'Substitute Shinigami Hybrid',
    description:
      'Possessing a formidable hybrid soul and unmatched instinct, Ichigo moves with overwhelming speed and slashing power. His training targets high-velocity sprint bursts, rigid midline stability, and agile multi-directional pivots.',
    accentColor: characterColors.orange,
    stats: {
      power: 90,
      speed: 90,
      build: 80,
      endurance: 85,
    },
    workoutFocus: [
      'Bankai Burst Acceleration',
      'Core & Midline Stabilization',
      'Functional Upper Body Drive',
      'Rapid Footwork & Agility',
    ],
    difficulty: 'Intermediate',
    unlockLevel: 2,
    silhouetteEmoji: '⚡',
  },
  {
    id: 'tanjiro-kamado',
    name: 'Tanjiro Kamado',
    anime: 'Demon Slayer',
    gender: 'male',
    archetype: 'Total Concentration Breath',
    description:
      'An earnest swordsman whose endurance flows from rhythmic breathing, balanced posture, and compassionate discipline. His beginner-friendly routine builds steady lung capacity, supple lower body mobility, and harmonious core alignment.',
    accentColor: characterColors.teal,
    stats: {
      power: 80,
      speed: 85,
      build: 75,
      endurance: 95,
    },
    workoutFocus: [
      'Total Concentration Breathing',
      'Aerobic Base Endurance',
      'Fluid Leg Drive & Squats',
      'Core Equilibrium & Posture',
    ],
    difficulty: 'Beginner',
    unlockLevel: 0,
    silhouetteEmoji: '🌊',
  },
  {
    id: 'tengen-uzui',
    name: 'Tengen Uzui',
    anime: 'Demon Slayer',
    gender: 'male',
    archetype: 'Flashy Sound Shinobi',
    description:
      'A former shinobi and Sound Hashira who elevates physical conditioning into an extravagant, high-tempo art form. His workouts forge chiseled aesthetic shoulders, explosive vertical leaps, and blistering sound-speed cadence.',
    accentColor: characterColors.pink,
    stats: {
      power: 85,
      speed: 95,
      build: 85,
      endurance: 80,
    },
    workoutFocus: [
      'Aesthetic Deltoid Sculpting',
      'Shinobi Agility & Plyos',
      'Explosive Vertical Leaps',
      'Flashy High-Cadence Intervals',
    ],
    difficulty: 'Advanced',
    unlockLevel: 3,
    silhouetteEmoji: '💎',
  },
  {
    id: 'deku',
    name: 'Izuku Midoriya (Deku)',
    anime: 'My Hero Academia',
    gender: 'male',
    archetype: 'Rising Hero Successor',
    description:
      'Through tireless analytical dedication and systematic effort, Deku forged an iron body capable of wielding One For All. His beginner-accessible regimen develops dynamic kick strength, calisthenic foundations, and indomitable courage.',
    accentColor: characterColors.emerald,
    stats: {
      power: 85,
      speed: 85,
      build: 75,
      endurance: 90,
    },
    workoutFocus: [
      'Shoot Style Lower Body Power',
      'Calisthenic Foundations',
      'Full Cowling Agility',
      'Midsection Core Fortitude',
    ],
    difficulty: 'Beginner',
    unlockLevel: 0,
    silhouetteEmoji: '💪',
  },
];

export const FEMALE_CHARACTERS: Character[] = [
  {
    id: 'maki-zenin',
    name: 'Maki Zenin',
    anime: 'Jujutsu Kaisen',
    gender: 'female',
    archetype: 'Heavenly Restriction Warrior',
    description:
      'Discarding cursed energy for absolute physical perfection, Maki dominates any battlefield with cold precision and raw strength. Her training regimen develops ferocious full-body power, iron forearm grip, and unbreakable combat posture.',
    accentColor: characterColors.purple,
    stats: {
      power: 90,
      speed: 85,
      build: 80,
      endurance: 85,
    },
    workoutFocus: [
      'Grip & Forearm Steel',
      'Devastating Functional Power',
      'Athletic Combat Stamina',
      'Lethal Precision Drills',
    ],
    difficulty: 'Advanced',
    unlockLevel: 0,
    silhouetteEmoji: '🔱',
  },
  {
    id: 'yoruichi-shihoin',
    name: 'Yoruichi Shihoin',
    anime: 'Bleach',
    gender: 'female',
    archetype: 'Goddess of Flash',
    description:
      'The legendary former covert-ops commander celebrated across the realms as the unrivaled Goddess of Flash. Her routine prioritizes maximum sprinting acceleration, acrobatic hip mobility, and elite plyometric burst work.',
    accentColor: characterColors.purple,
    stats: {
      power: 85,
      speed: 100,
      build: 70,
      endurance: 85,
    },
    workoutFocus: [
      'Shunpo Burst Sprints',
      'Acrobatic Plyometrics',
      'Hip & Core Mobility',
      'High-Frequency Footwork',
    ],
    difficulty: 'Advanced',
    unlockLevel: 0,
    silhouetteEmoji: '⚡',
  },
  {
    id: 'ghislaine-dedoldia',
    name: 'Ghislaine Dedoldia',
    anime: 'Mushoku Tensei',
    gender: 'female',
    archetype: 'Sword King Beast Warrior',
    description:
      'A beast-race sword king whose terrifying physical power and predatory instincts can slice down any opponent in an instant. Her workouts build dense muscular mass, heavy quad and glute power, and relentless high-impact stamina.',
    accentColor: characterColors.crimson,
    stats: {
      power: 95,
      speed: 80,
      build: 90,
      endurance: 85,
    },
    workoutFocus: [
      'Heavy Quad & Glute Power',
      'Predatory Reflex Acceleration',
      'Muscular Mass & Density',
      'High-Impact Combat Stamina',
    ],
    difficulty: 'Elite',
    unlockLevel: 4,
    silhouetteEmoji: '⚔️',
  },
  {
    id: 'mikasa-ackerman',
    name: 'Mikasa Ackerman',
    anime: 'Attack on Titan',
    gender: 'female',
    archetype: 'Tactical Ackerman Soldier',
    description:
      'Gifted with awakened Ackerman combat bloodlines, Mikasa displays tactical perfection and formidable strength under pressure. Her workouts sculpt razor-sharp abdominal definition, aerial rotational balance, and enduring stamina.',
    accentColor: characterColors.blue,
    stats: {
      power: 85,
      speed: 90,
      build: 80,
      endurance: 90,
    },
    workoutFocus: [
      'Chiseled Abdominal Definition',
      'Omni-Directional Stability',
      'Lean Upper Body Tone',
      'High-Endurance Intervals',
    ],
    difficulty: 'Intermediate',
    unlockLevel: 0,
    silhouetteEmoji: '🗡️',
  },
  {
    id: 'maki-oze',
    name: 'Maki Oze',
    anime: 'Fire Force',
    gender: 'female',
    archetype: 'Athletic Fire Soldier',
    description:
      'A former military soldier who takes immense pride in her hard-earned, beautifully sculpted muscles and athletic conditioning. Her accessible routine blends calisthenic arm sculpting, cardio boxing combinations, and total body fitness.',
    accentColor: characterColors.pink,
    stats: {
      power: 75,
      speed: 85,
      build: 75,
      endurance: 85,
    },
    workoutFocus: [
      'Deltoid & Bicep Sculpting',
      'Military Calisthenics',
      'Cardio Boxing Intervals',
      'Full Body Conditioning',
    ],
    difficulty: 'Beginner',
    unlockLevel: 0,
    silhouetteEmoji: '🔥',
  },
  {
    id: 'mirko',
    name: 'Rumi Usagiyama (Mirko)',
    anime: 'My Hero Academia',
    gender: 'female',
    archetype: 'Explosive Rabbit Hero',
    description:
      'The fearless Number 5 hero who dominates the front lines with unmatched lower-body power and ferocious tenacity. Her intense routine develops earth-shattering jumping ability, muscular legs, and relentless explosive cardio.',
    accentColor: characterColors.crimson,
    stats: {
      power: 90,
      speed: 95,
      build: 85,
      endurance: 80,
    },
    workoutFocus: [
      'Explosive Vertical Leaping',
      'Thigh & Glute Power Drive',
      'Aggressive HIIT Conditioning',
      'Dynamic Kick Calisthenics',
    ],
    difficulty: 'Advanced',
    unlockLevel: 3,
    silhouetteEmoji: '🐰',
  },
  {
    id: 'yor-forger',
    name: 'Yor Forger',
    anime: 'Spy x Family',
    gender: 'female',
    archetype: 'Thorn Princess Assassin',
    description:
      'Concealing lethal superhuman power behind polite gentleness, the Thorn Princess moves with supreme balance and poise. Her workouts forge high-kick flexibility, single-point rotational power, and deceptive lean muscular strength.',
    accentColor: characterColors.pink,
    stats: {
      power: 90,
      speed: 90,
      build: 70,
      endurance: 80,
    },
    workoutFocus: [
      'Graceful High-Kick Balance',
      'Rotational Torque & Thrust',
      'Deceptive Lean Strength',
      'Precision Agility Drills',
    ],
    difficulty: 'Intermediate',
    unlockLevel: 2,
    silhouetteEmoji: '🌹',
  },
  {
    id: 'mereoleona-vermillion',
    name: 'Mereoleona Vermillion',
    anime: 'Black Clover',
    gender: 'female',
    archetype: 'Uncrowned Inferno Lioness',
    description:
      'A ferocious royal warrior who surpassed all limits by battling untamed beasts in blistering volcanic terrain. Her elite training demands explosive combat combinations, maximum pain threshold, and tireless high-intensity calisthenics.',
    accentColor: characterColors.orange,
    stats: {
      power: 95,
      speed: 85,
      build: 85,
      endurance: 90,
    },
    workoutFocus: [
      'Wilderness High-Rep Volume',
      'Blazing Striking Power',
      'Extreme Heat Endurance',
      'Explosive Full Body Circuits',
    ],
    difficulty: 'Elite',
    unlockLevel: 5,
    silhouetteEmoji: '🦁',
  },
];

export const ALL_CHARACTERS: Character[] = [
  ...MALE_CHARACTERS,
  ...FEMALE_CHARACTERS,
];

/**
 * Returns starter characters (unlockLevel === 0), optionally filtered by gender.
 */
export function getStarterCharacters(gender?: 'male' | 'female'): Character[] {
  if (gender) {
    return ALL_CHARACTERS.filter(
      (char) => char.gender === gender && char.unlockLevel === 0
    );
  }
  return ALL_CHARACTERS.filter((char) => char.unlockLevel === 0);
}

/**
 * Retrieves a character by their unique ID.
 */
export function getCharacterById(id: string): Character | undefined {
  return ALL_CHARACTERS.find((char) => char.id === id);
}

export default ALL_CHARACTERS;
