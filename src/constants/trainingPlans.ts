/**
 * Clean 30-Character 7-Day Split Training Plans (Home & Gym)
 * Simple, practical exercise names customized to each character's build and focus,
 * rotating daily muscle-group splits across Monday–Sunday.
 */

import { DEFAULT_CHARACTER_ID } from './characters';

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
  isRecoveryDay: boolean;
  home: PlanExercise[];
  gym: PlanExercise[];
}

export interface CharacterTrainingPlan {
  characterId: string;
  focus: string;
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

const ex = (
  name: string,
  prescription: string,
  sets: number,
  reps: number,
  category: ExerciseCategory
): PlanExercise => ({
  name,
  prescription,
  sets,
  reps,
  category,
});

type CharacterBlueprint = {
  id: string;
  focus: string;
  note: string;
  chestHome: [string, string, string];
  chestGym: [string, string, string];
  legsHome: [string, string, string];
  legsGym: [string, string, string];
  backHome: [string, string, string];
  backGym: [string, string, string];
  coreHome: [string, string, string];
  coreGym: [string, string, string];
  upperFriHome: [string, string, string];
  upperFriGym: [string, string, string];
  lowerSatHome: [string, string, string];
  lowerSatGym: [string, string, string];
  sunHome: [string, string];
  sunGym: [string, string];
  heavy?: boolean;
};

const BP_LIST: CharacterBlueprint[] = [
  {
    id: 'toji-zenin',
    focus: 'Explosive power & grip',
    note: 'Clean explosive reps with full rest.',
    heavy: true,
    chestHome: ['Diamond Push-ups', 'Pike Push-ups', 'Plyo Push-ups'],
    chestGym: ['DB Floor Press', 'Incline Barbell Press', 'Weighted Dips'],
    legsHome: ['Bulgarian Split Squats', 'Broad Jumps', 'Single-Leg RDL'],
    legsGym: ['Front Squat', 'Trap-Bar Deadlift', 'Weighted Walking Lunges'],
    backHome: ['One-Arm Backpack Row', 'Towel Inverted Row', 'Towel Hammer Curls'],
    backGym: ['Weighted Chin-ups', 'Chest-Supported Row', 'Heavy Hammer Curls'],
    coreHome: ['Hollow Body Hold', 'Mountain Climbers', 'Suitcase Carry Hold'],
    coreGym: ['Hanging Toes-to-Bar', 'Farmer Carry', 'Assault Bike Sprint'],
    upperFriHome: ['Decline Push-ups', 'Band Face Pulls', 'Close-Grip Floor Press'],
    upperFriGym: ['Barbell Bench Press', 'Standing Overhead Press', 'Rope Tricep Pushdown'],
    lowerSatHome: ['Jumping Split Lunges', 'Jump Squats', 'Burpees'],
    lowerSatGym: ['Box Jumps', 'Barbell Split Squats', 'Bike Max Sprints'],
    sunHome: ['Brisk Walk', 'Forearm Plank'],
    sunGym: ['Incline Walk', 'Dead Hang Hold'],
  },
  {
    id: 'saitama',
    focus: 'Simple full-body base',
    note: 'Consistent daily fundamentals.',
    chestHome: ['Standard Push-ups', 'Wide Push-ups', 'Incline Push-ups'],
    chestGym: ['Flat Barbell Bench', 'Strict Overhead Press', 'DB Lateral Raises'],
    legsHome: ['Bodyweight Squats', 'Walking Lunges', 'Standing Calf Raises'],
    legsGym: ['Barbell Back Squat', 'Romanian Deadlift', 'Standing Calf Raises'],
    backHome: ['Bent-Over Bag Row', 'Band Pull-Aparts', 'Prone Back Extensions'],
    backGym: ['Wide Lat Pulldown', 'Seated Cable Row', 'EZ-Bar Bicep Curls'],
    coreHome: ['Sit-ups', 'Forearm Plank', 'Jumping Jacks'],
    coreGym: ['Decline Sit-ups', 'Treadmill Run', 'Pallof Press'],
    upperFriHome: ['Decline Push-ups', 'Bag Upright Row', 'Shoulder Tap Plank'],
    upperFriGym: ['Incline DB Press', 'T-Bar Row', 'Cable Overhead Extension'],
    lowerSatHome: ['Reverse Lunges', 'Tempo Goblet Squats', 'Mountain Climbers'],
    lowerSatGym: ['45° Leg Press', 'Step-ups', 'Rowing Machine'],
    sunHome: ['Brisk Walk', 'Bird-Dog Hold'],
    sunGym: ['Easy Stationary Bike', 'Side Plank'],
  },
  {
    id: 'sung-jin-woo',
    focus: 'Lean strength & speed',
    note: 'Progressive strength + sprint cardio.',
    chestHome: ['Archer Push-ups', 'Pike Shoulder Press', 'Tempo Push-ups'],
    chestGym: ['DB Bench Press', 'Standing Barbell Press', 'Cable Chest Flyes'],
    legsHome: ['Jump Squats', 'Split Squats', 'Backpack Single-Leg RDL'],
    legsGym: ['Trap-Bar Deadlift', 'Goblet Squat', 'DB Reverse Lunges'],
    backHome: ['Single-Arm Bag Row', 'Inverted Table Row', 'Bag Bicep Curls'],
    backGym: ['Pull-ups', 'Neutral Cable Row', 'Incline DB Curls'],
    coreHome: ['Jumping Jacks', 'Sit-ups', 'Forearm Plank'],
    coreGym: ['Hanging Knee Raises', 'Bike Intervals', 'Suitcase Carry'],
    upperFriHome: ['Bottle Lateral Raises', 'Close-Grip Push-ups', 'Band Rear-Delt Fly'],
    upperFriGym: ['Seated DB Shoulder Press', 'Lat Pulldown', 'Lateral Raise Machine'],
    lowerSatHome: ['Burpees', 'Alternating Lunges', 'Paused Squats'],
    lowerSatGym: ['Speed Back Squat', 'Barbell Hip Thrust', 'Stair Climber'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Elliptical Spin', 'Forearm Plank'],
  },
  {
    id: 'goku',
    focus: 'Balanced strength & stamina',
    note: 'Build full-range mobility and cardio.',
    chestHome: ['Pseudo-Planche Push-ups', 'Pike Push-ups', 'Wide Push-ups'],
    chestGym: ['Barbell Bench Press', 'Military Press', 'Incline DB Flyes'],
    legsHome: ['Explosive Squats', 'Forward Lunges', 'Single-Leg Calf Raises'],
    legsGym: ['High-Bar Back Squat', 'Conventional Deadlift', 'Standing Calf Raises'],
    backHome: ['Heavy Bag Row', 'Band Lat Pulldown', 'Backpack Curls'],
    backGym: ['Weighted Pull-ups', 'Seated Cable Row', 'Preacher Curls'],
    coreHome: ['Hollow Body Hold', 'Jumping Jacks', 'Mountain Climbers'],
    coreGym: ['Hanging Leg Wipers', 'Rowing Machine', 'Cable Woodchoppers'],
    upperFriHome: ['Clap Push-ups', 'Bag Overhead Press', 'Diamond Push-ups'],
    upperFriGym: ['DB Arnold Press', 'Weighted Dips', 'Cable Pullovers'],
    lowerSatHome: ['Split Lunges', 'Squat Pulses', 'Burpees'],
    lowerSatGym: ['Front Squat', 'DB Split Squats', 'Sled Push'],
    sunHome: ['Light Jog', 'Bird-Dog'],
    sunGym: ['Easy Cycling', 'Forearm Plank'],
  },
  {
    id: 'vegeta',
    focus: 'Heavy density & power',
    note: 'Strict heavy form with full recovery.',
    heavy: true,
    chestHome: ['Decline Push-ups', 'Elevated Pike Press', 'Isometric Push Hold'],
    chestGym: ['Heavy Barbell Bench', 'Seated Heavy DB Press', 'Barbell Front Raise'],
    legsHome: ['Paused Squats', 'Bulgarian Split Squats', 'Bag Good-Mornings'],
    legsGym: ['Low-Bar Back Squat', 'Deficit Deadlift', 'Hack Squat'],
    backHome: ['Heavy Bag Row', 'Towel Chin Row', 'Diamond Tricep Push'],
    backGym: ['Pendlay Barbell Row', 'Strict Chin-ups', 'EZ-Bar Skullcrushers'],
    coreHome: ['Extended Plank Hold', 'V-Sit Sit-ups', 'Fast Burpees'],
    coreGym: ['Weighted Crunch', 'Ab-Wheel Rollouts', 'Sprint Bike Intervals'],
    upperFriHome: ['Tempo Push-ups', 'Bottle Lateral Raises', 'Chair Dips'],
    upperFriGym: ['Incline DB Press', 'Reverse Pec-Deck Fly', 'Rope Tricep Pushdown'],
    lowerSatHome: ['Split Lunges', 'Weighted Hip Bridges', 'Mountain Climbers'],
    lowerSatGym: ['Barbell Hip Thrust', 'Walking DB Lunges', 'Heavy Farmer Walk'],
    sunHome: ['Easy Walk', 'Side Plank'],
    sunGym: ['Incline Treadmill Walk', 'Thoracic Stretch'],
  },
  {
    id: 'baki',
    focus: 'Combat agility & bodyweight',
    note: 'Fluid speed with crisp control.',
    chestHome: ['Plyo Push-ups', 'Hindu Push-ups', 'Close-Grip Push-ups'],
    chestGym: ['Explosive DB Bench', 'Incline Barbell Press', 'Ring Chest Dips'],
    legsHome: ['Shrimp Squats', 'Jump Lunges', 'Reverse Lunges'],
    legsGym: ['Speed Front Squat', 'Heavy Bulgarian Lunges', 'Box Jumps'],
    backHome: ['Towel Inverted Row', 'Band Pull-Aparts', 'Bag Bicep Curls'],
    backGym: ['Wide Chin-ups', 'T-Bar Row', 'Hammer Curls'],
    coreHome: ['Neck & Core Plank', 'Sit-up Combos', 'Shadowboxing'],
    coreGym: ['Hanging Leg Raises', 'Cable Rotations', 'Sled Sprints'],
    upperFriHome: ['Archer Push-ups', 'Shadow Overhead Press', 'Tricep Floor Extensions'],
    upperFriGym: ['Seated Barbell Press', 'Dumbbell Pullover', 'Rope Tricep Extensions'],
    lowerSatHome: ['Split Jumps', 'Horse-Stance Squats', 'Burpees'],
    lowerSatGym: ['Trap-Bar Pulls', 'DB Cossack Squats', 'Heavy Bag Conditioning'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Light Walk', 'Bird-Dog'],
  },
  {
    id: 'yujiro',
    focus: 'Max strength & carries',
    note: 'Heavy compounds with controlled tempo.',
    heavy: true,
    chestHome: ['Deficit Push-ups', 'Heavy Pike Press', 'Chest Squeeze Push-ups'],
    chestGym: ['Max Barbell Bench', 'Standing Military Press', 'Weighted Dips'],
    legsHome: ['Heavy Backpack Squats', 'Slow Split Squats', 'Single-Leg Bridges'],
    legsGym: ['Heavy Back Squat', 'Conventional Deadlift', '45° Leg Press'],
    backHome: ['One-Arm Bag Row', 'Thick-Grip Bag Curls', 'Band Lat Pulldown'],
    backGym: ['Heavy Barbell Row', 'Weighted Pull-ups', 'Barbell Shrugs'],
    coreHome: ['Extended Plank', 'Suitcase Carry Hold', 'Weighted Sit-ups'],
    coreGym: ['Heavy Farmer Walks', 'Ab-Wheel Rollouts', 'Incline Power Walk'],
    upperFriHome: ['Decline Push-ups', 'Bottle Lateral Raises', 'Close-Grip Press'],
    upperFriGym: ['Incline DB Press', 'Seated Arnold Press', 'Close-Grip Bench'],
    lowerSatHome: ['Bag Romanian Deadlift', 'Wide Tempo Squats', 'Jumping Jacks'],
    lowerSatGym: ['Trap-Bar Deadlift', 'Barbell Walking Lunges', 'Prowler Push'],
    sunHome: ['Outdoor Walk', 'Forearm Plank'],
    sunGym: ['Easy Row Recovery', 'Mobility Flow'],
  },
  {
    id: 'levi',
    focus: 'Pulling power & core control',
    note: 'Fast, crisp, high-tension bodyweight.',
    chestHome: ['Pseudo-Planche Push-ups', 'Pike Shoulder Press', 'Tight-Grip Push-ups'],
    chestGym: ['Ring Push-ups', 'Seated DB Military Press', 'Parallel Bar Dips'],
    legsHome: ['Box Jump Squats', 'Alternating Lunges', 'Single-Leg RDL'],
    legsGym: ['Front Squat', 'Barbell Split Squats', 'Broad Jumps'],
    backHome: ['Doorframe Pull-ups', 'One-Arm Band Pulldown', 'Inverted Scapula Row'],
    backGym: ['Chest-to-Bar Pull-ups', 'Dual Cable Pulldown', 'Straight-Arm Pulls'],
    coreHome: ['Hollow Body Hold', 'Side Plank Reach', 'Mountain Climbers'],
    coreGym: ['Hanging Wipers', 'Hanging Knee Raises', 'Rowing Sprints'],
    upperFriHome: ['Dive-Bomber Push-ups', 'Towel Bicep Curls', 'Bottle Shoulder Press'],
    upperFriGym: ['Incline DB Bench', 'Strict Chin-ups', 'Cable Face Pulls'],
    lowerSatHome: ['Jumping Jacks', 'Bulgarian Squats', 'Shuttle Burpees'],
    lowerSatGym: ['Romanian Deadlift', 'DB Walking Lunges', 'Sprint Bike Intervals'],
    sunHome: ['Easy Walk', 'Bird-Dog'],
    sunGym: ['Light Elliptical', 'Dead Hang Hold'],
  },
  {
    id: 'eren',
    focus: 'Balanced strength & stamina',
    note: 'Steady progressive weekly overload.',
    chestHome: ['Floor Push-ups', 'Incline Shoulder Press', 'Diamond Push-ups'],
    chestGym: ['Barbell Bench Press', 'Incline DB Press', 'Cable Chest Press'],
    legsHome: ['Backpack Squats', 'Walking Lunges', 'Hip Bridges'],
    legsGym: ['Barbell Back Squat', 'Barbell Hip Thrust', 'Standing Calf Raises'],
    backHome: ['Band Rows', 'Towel Chin Row', 'Isometric Bag Hold'],
    backGym: ['Lat Pulldown', 'Seated Cable Row', 'Hammer DB Curls'],
    coreHome: ['Forearm Plank', 'Sit-ups', 'Jumping Jacks'],
    coreGym: ['Cable Crunches', 'Pallof Press', 'Treadmill Run'],
    upperFriHome: ['Wide Push-ups', 'Lateral Shoulder Raises', 'Bench Dips'],
    upperFriGym: ['DB Bench Press', 'Barbell Overhead Press', 'Barbell Bicep Curls'],
    lowerSatHome: ['Jump Squats', 'Reverse Lunges', 'Mountain Climbers'],
    lowerSatGym: ['Romanian Deadlift', 'Leg Press', 'Incline Walk'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Stationary Bike', 'Mobility Stretch'],
  },
  {
    id: 'asta',
    focus: 'High-volume calisthenics',
    note: 'Steady grit and clean lockout reps.',
    chestHome: ['Wide Chest Push-ups', 'Pike Deltoid Press', 'Tempo Push-ups'],
    chestGym: ['Barbell Bench Press', 'Standing Overhead Press', 'Weighted Dips'],
    legsHome: ['Jump Squats', 'Walking Lunges', 'Single-Leg RDL'],
    legsGym: ['Front Squat', 'Trap-Bar Deadlift', 'Walking Lunges'],
    backHome: ['Inverted Table Row', 'Heavy Backpack Row', 'Bag Bicep Curls'],
    backGym: ['Weighted Chin-ups', 'T-Bar Row', 'Preacher Curls'],
    coreHome: ['Forearm Plank', 'Sit-ups', 'Mountain Climbers'],
    coreGym: ['Farmer Walks', 'Ab-Wheel Rollouts', 'Bike Sprint Intervals'],
    upperFriHome: ['Clap Push-ups', 'Bottle Lateral Raises', 'Floor Tricep Extensions'],
    upperFriGym: ['Incline DB Press', 'DB Arnold Press', 'Rope Tricep Pushdown'],
    lowerSatHome: ['Split Lunges', 'Burpees', 'Deep Goblet Squats'],
    lowerSatGym: ['Barbell Back Squat', 'Leg Curl & Extension', 'Sled Sprints'],
    sunHome: ['Morning Walk', 'Bird-Dog'],
    sunGym: ['Easy Walk', 'Shoulder Stretch'],
  },
  {
    id: 'tanjiro',
    focus: 'Endurance, legs & posture',
    note: 'Smooth nasal breathing each set.',
    chestHome: ['Tempo Push-ups', 'Elevated Pike Press', 'Close Push-ups'],
    chestGym: ['Dumbbell Chest Press', 'Seated DB Press', 'Cable Chest Flyes'],
    legsHome: ['Deep Walking Lunges', 'Backpack Squats', 'Split Squats'],
    legsGym: ['Tempo Back Squat', 'Romanian Deadlift', 'Weighted Step-ups'],
    backHome: ['Two-Arm Bag Row', 'Band Lat Pulldown', 'Reverse Flyes'],
    backGym: ['Cable Lat Pulldown', 'Chest-Supported DB Row', 'Face Pulls'],
    coreHome: ['Forearm Plank', 'Dead Bug', 'Jumping Jacks'],
    coreGym: ['Pallof Press', 'Hanging Knee Raises', 'Treadmill Run'],
    upperFriHome: ['Standard Push-ups', 'Bottle Overhead Press', 'Band Bicep Curls'],
    upperFriGym: ['Incline DB Bench', 'Machine Shoulder Press', 'Tricep Pushdown'],
    lowerSatHome: ['Jump Lunges', 'Tempo Squats', 'Mountain Climbers'],
    lowerSatGym: ['DB Split Squats', 'Leg Press', 'Rowing Machine'],
    sunHome: ['Recovery Walk', 'Bird-Dog'],
    sunGym: ['Easy Bike Spin', 'Hip Stretch'],
  },
  {
    id: 'rengoku',
    focus: 'Upper power & leg drive',
    note: 'Crisp concentric drive every rep.',
    heavy: true,
    chestHome: ['Wide Push-ups', 'Overhead Pike Press', 'Decline Push-ups'],
    chestGym: ['Heavy Barbell Bench', 'Standing Military Press', 'Incline DB Press'],
    legsHome: ['Heavy Bag Squats', 'Reverse Lunges', 'Jump Squats'],
    legsGym: ['Trap-Bar Deadlift', 'High-Bar Back Squat', 'Walking Lunges'],
    backHome: ['One-Arm Heavy Row', 'Band Chest Row', 'Bag Hammer Curls'],
    backGym: ['Barbell Bent-Over Row', 'Weighted Pull-ups', 'EZ-Bar Curls'],
    coreHome: ['Forearm Plank', 'Tactical Sit-ups', 'Jumping Jacks'],
    coreGym: ['Loaded Suitcase Carry', 'Hanging Leg Raises', 'Bike Sprints'],
    upperFriHome: ['Clap Push-ups', 'Bottle Lateral Raises', 'Close-Grip Press'],
    upperFriGym: ['Dumbbell Bench Press', 'Cable Upright Row', 'Overhead Cable Extension'],
    lowerSatHome: ['Split Lunges', 'Broad Jumps', 'Burpees'],
    lowerSatGym: ['Front Squat', 'Barbell Hip Thrust', 'Assault Bike Intervals'],
    sunHome: ['Morning Walk', 'Forearm Plank'],
    sunGym: ['Easy Treadmill Walk', 'Mobility Flow'],
  },
  {
    id: 'gojo',
    focus: 'Shoulders, balance & core',
    note: 'Smooth balance and overhead stability.',
    chestHome: ['Pike Push-ups', 'Plank Shoulder Taps', 'Tempo Push-ups'],
    chestGym: ['Landmine Press', 'Cable Crossover', 'Incline DB Press'],
    legsHome: ['Single-Leg RDL', 'Explosive Lunges', 'Pistol Squats'],
    legsGym: ['Barbell Split Squat', 'Romanian Deadlift', 'Standing Calf Raises'],
    backHome: ['Band Lat Pulldown', 'Single-Arm Bag Row', 'Wall-Slide Hold'],
    backGym: ['Wide Lat Pulldown', 'Single-Arm Cable Row', 'Rope Face Pulls'],
    coreHome: ['Hollow Body Hold', 'Side Plank Reach', 'Jumping Jacks'],
    coreGym: ['Hanging Leg Lifts', 'Anti-Rotation Holds', 'Rowing Machine'],
    upperFriHome: ['Diamond Push-ups', 'Bottle Overhead Press', 'Curl-to-Press'],
    upperFriGym: ['Arnold DB Press', 'Weighted Dips', 'EZ-Bar Curls'],
    lowerSatHome: ['Skater Lunges', 'Step-up Squats', 'Burpees'],
    lowerSatGym: ['Goblet Squat', 'Hamstring Curls', 'Track Sprints'],
    sunHome: ['Mobility Flow', 'Dead Bug'],
    sunGym: ['Easy Bike Spin', 'Shoulder Stretch'],
  },
  {
    id: 'garou',
    focus: 'Unilateral power & martial flow',
    note: 'Quick transitions and clean rotation.',
    chestHome: ['Archer Push-ups', 'Hindu Push-ups', 'Tight-Grip Push-ups'],
    chestGym: ['Alternating DB Bench', 'Single-Arm Landmine Press', 'Ring Chest Dips'],
    legsHome: ['Side Lunges', 'Skater Squats', 'Split Jumps'],
    legsGym: ['Front Squat', 'Cossack Squats', 'Romanian Deadlift'],
    backHome: ['Towel Inverted Row', 'Band Pull-Aparts', 'Bag Bicep Curls'],
    backGym: ['Strict Chin-ups', 'Single-Arm DB Row', 'Rope Hammer Curls'],
    coreHome: ['Rotational Sit-ups', 'Forearm Plank', 'Shadowboxing'],
    coreGym: ['Hanging Oblique Raises', 'Med-Ball Slams', 'Bike Sprints'],
    upperFriHome: ['Clap Push-ups', 'Bottle Lateral Raises', 'Floor Tricep Press'],
    upperFriGym: ['Speed Barbell Bench', 'Standing DB Press', 'Skullcrushers'],
    lowerSatHome: ['Alternating Lunges', 'Jump Squats', 'Mountain Climbers'],
    lowerSatGym: ['Trap-Bar Deadlift', 'Walking DB Lunges', 'Rowing Sprints'],
    sunHome: ['Easy Walk', 'Mobility Flow'],
    sunGym: ['Light Jog', 'Bird-Dog'],
  },
  {
    id: 'all-might',
    focus: 'Chest width & heavy lifts',
    note: 'Big compound lifts with tall posture.',
    heavy: true,
    chestHome: ['Wide Chest Push-ups', 'Pike Deltoid Press', 'Decline Push-ups'],
    chestGym: ['Heavy Barbell Bench', 'Overhead Military Press', 'Incline DB Fly'],
    legsHome: ['Backpack Squats', 'Split Lunges', 'Weighted Hip Bridges'],
    legsGym: ['Heavy Barbell Squat', 'Conventional Deadlift', '45° Leg Press'],
    backHome: ['Heavy Bag Row', 'Wide Band Pulldown', 'Bag Bicep Curls'],
    backGym: ['Bent-Over Barbell Row', 'Weighted Pull-ups', 'Trap-Bar Shrugs'],
    coreHome: ['Forearm Plank', 'Loaded Carry Hold', 'Sit-ups'],
    coreGym: ['Heavy Farmer Carry', 'Hanging Leg Raises', 'Easy Cycling'],
    upperFriHome: ['Incline Push-ups', 'Shoulder Lateral Raises', 'Close-Grip Push-ups'],
    upperFriGym: ['Seated Heavy DB Press', 'Weighted Dips', 'Barbell Curls'],
    lowerSatHome: ['Goblet Squats', 'Reverse Lunges', 'Jumping Jacks'],
    lowerSatGym: ['Romanian Deadlift', 'Dumbbell Step-ups', 'Prowler Push'],
    sunHome: ['Brisk Walk', 'Forearm Plank'],
    sunGym: ['Zone-2 Bike Spin', 'Shoulder Stretch'],
  },
  {
    id: 'rock-lee',
    focus: 'Leg stamina & speed',
    note: 'High cadence with clean joint depth.',
    chestHome: ['Dive-Bomber Push-ups', 'Elevated Pike Press', 'Knuckle Push-ups'],
    chestGym: ['Barbell Bench Press', 'Standing High-Rep DB Press', 'Cable Chest Flyes'],
    legsHome: ['Wide Squats', 'Jump Lunges', 'Split Squats'],
    legsGym: ['High-Rep Back Squat', 'Walking DB Lunges', 'Barbell Jump Squats'],
    backHome: ['Single-Arm Bag Row', 'Band Pulldown', 'Towel Forearm Curls'],
    backGym: ['High-Rep Pull-ups', 'Seated Cable Row', 'Hammer Curls'],
    coreHome: ['High Knees', 'Flutter Kicks', 'Forearm Plank'],
    coreGym: ['Hanging Knee Tucks', 'Treadmill Sprints', 'Cable Woodchoppers'],
    upperFriHome: ['Clap Push-ups', 'Bottle Lateral Raises', 'Diamond Push-ups'],
    upperFriGym: ['DB Arnold Press', 'Cable Crossover', 'Rope Tricep Pushdown'],
    lowerSatHome: ['Explosive Jump Squats', 'Tempo Goblet Squats', 'Burpees'],
    lowerSatGym: ['Trap-Bar Pulls', 'Leg Extensions', 'Sled Sprints'],
    sunHome: ['Recovery Walk', 'Flexibility Flow'],
    sunGym: ['Easy Stationary Bike', 'Leg Stretch'],
  },
  {
    id: 'kenshiro',
    focus: 'Trunk strength & dense strikes',
    note: 'Tight bracing through full range.',
    heavy: true,
    chestHome: ['Knuckle Push-ups', 'Elevated Pike Press', 'Wide Push-ups'],
    chestGym: ['Flat Barbell Bench', 'Standing Military Press', 'Weighted Dips'],
    legsHome: ['Front Backpack Squat', 'Walking Lunges', 'Bag Hip Hinges'],
    legsGym: ['Front Squat', 'Conventional Deadlift', 'Bulgarian Split Squats'],
    backHome: ['Towel Chin Row', 'Backpack Bent Row', 'Towel Bicep Curls'],
    backGym: ['Weighted Chin-ups', 'T-Bar Row', 'Barbell Strict Curls'],
    coreHome: ['Forearm Plank', 'Sit-ups', 'Suitcase Carry Hold'],
    coreGym: ['Heavy Farmer Walks', 'Ab-Wheel Rollouts', 'Incline Walk'],
    upperFriHome: ['Tempo Chest Push-ups', 'Lateral Raises', 'Close Tricep Extensions'],
    upperFriGym: ['Incline DB Press', 'Seated Barbell Press', 'Rope Extensions'],
    lowerSatHome: ['Split Squats', 'Jump Squats', 'Jumping Jacks'],
    lowerSatGym: ['Romanian Deadlift', '45° Leg Press', 'Rowing Endurance'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Easy Bike Spin', 'Spine Stretch'],
  },
  {
    id: 'ichigo',
    focus: 'Speed endurance & athleticism',
    note: 'Crisp power paired with fast recovery.',
    chestHome: ['Explosive Push-ups', 'Pike Shoulder Press', 'Archer Push-ups'],
    chestGym: ['Barbell Bench Press', 'Single-Arm Landmine Press', 'Cable Chest Press'],
    legsHome: ['Bulgarian Split Squats', 'Speed Backpack RDL', 'Jump Squats'],
    legsGym: ['Trap-Bar Deadlift', 'Athletic Back Squat', 'DB Split Jumps'],
    backHome: ['Renegade Bag Row', 'Band Lat Pulldown', 'Two-Hand Bag Curls'],
    backGym: ['Explosive Pull-ups', 'Single-Arm Cable Row', 'Barbell Curls'],
    coreHome: ['Mountain Climbers', 'V-Sit Sit-ups', 'Side Plank'],
    coreGym: ['Hanging Knee Wipers', 'Bike Sprints', 'Pallof Core Hold'],
    upperFriHome: ['Decline Push-ups', 'Bottle Lateral Raises', 'Diamond Push-ups'],
    upperFriGym: ['Incline DB Bench', 'Seated Arnold Press', 'Rope Tricep Pushdown'],
    lowerSatHome: ['Skater Lunges', 'Tempo Squats', 'Burpees'],
    lowerSatGym: ['Front Squat', 'Walking DB Lunges', 'Treadmill Intervals'],
    sunHome: ['Recovery Walk', 'Mobility Flow'],
    sunGym: ['Easy Elliptical', 'Hip Flexor Stretch'],
  },
  {
    id: 'escanor',
    focus: 'Upper hypertrophy & pride posture',
    note: 'Slow controlled reps with steady posture.',
    heavy: true,
    chestHome: ['Incline Push-ups', 'Pike Deltoid Press', 'Squeeze Push-ups'],
    chestGym: ['Incline DB Bench', 'Seated Heavy DB Press', 'Pec-Deck Fly'],
    legsHome: ['Pause Squats', 'Backpack Hinges', 'Reverse Lunges'],
    legsGym: ['Back Squat', '45° Leg Press', 'Dumbbell RDL'],
    backHome: ['Heavy Bag Row', 'Wide Band Pulldown', 'Bag Hammer Curls'],
    backGym: ['Wide Lat Pulldown', 'Chest-Supported Row', 'Incline DB Curls'],
    coreHome: ['Forearm Plank', 'Sit-ups', 'Brisk Marching Jacks'],
    coreGym: ['Suitcase Carry', 'Cable Crunches', 'Incline Walk'],
    upperFriHome: ['Wide Push-ups', 'Bottle Lateral Raises', 'Overhead Tricep Extensions'],
    upperFriGym: ['Machine Chest Press', 'Lateral Delt Machine', 'EZ-Bar Skullcrushers'],
    lowerSatHome: ['Goblet Squats', 'Walking Lunges', 'Glute Bridges'],
    lowerSatGym: ['Barbell Hip Thrust', 'Seated Leg Curls', 'Stationary Bike'],
    sunHome: ['Easy Walk', 'Posture Stretch'],
    sunGym: ['Easy Cycling', 'Light Stretch'],
  },
  {
    id: 'zoro',
    focus: 'Back thickness, grip & legs',
    note: 'Heavy controlled pulls and rigid trunk.',
    heavy: true,
    chestHome: ['Decline Push-ups', 'Elevated Pike Press', 'Wide Push-ups'],
    chestGym: ['Heavy Barbell Bench', 'Heavy DB Overhead Press', 'Weighted Dips'],
    legsHome: ['Front Backpack Squat', 'Deep Split Squats', 'Jump Squats'],
    legsGym: ['Barbell Front Squat', 'Conventional Deadlift', 'Bulgarian DB Squats'],
    backHome: ['Heavy Towel Row', 'Band Grip Pulldown', 'Towel Bicep Curls'],
    backGym: ['Weighted Pull-ups', 'Barbell Bent-Over Row', 'Fat-Bar Curls'],
    coreHome: ['Forearm Plank', 'Suitcase Hold', 'Tactical Sit-ups'],
    coreGym: ['Heavy Farmer Walks', 'Ab-Wheel Rollouts', 'Cable Woodchoppers'],
    upperFriHome: ['Diamond Push-ups', 'Bottle Rear-Delt Raises', 'Band Tricep Extensions'],
    upperFriGym: ['Incline DB Press', 'Cable Face Pulls', 'Weighted Chin-ups'],
    lowerSatHome: ['Forward Lunges', 'Tempo Squats', 'Burpees'],
    lowerSatGym: ['Trap-Bar Pulls', 'DB Walking Lunges', 'Rowing Sprints'],
    sunHome: ['Recovery Walk', 'Bird-Dog'],
    sunGym: ['Incline Walk', 'Grip Mobility'],
  },
  {
    id: 'mikasa',
    focus: 'Pulling ratio, legs & tight core',
    note: 'Crisp full range with zero wasted motion.',
    chestHome: ['Pike Shoulder Press', 'Tight-Grip Push-ups', 'Incline Push-ups'],
    chestGym: ['Incline DB Press', 'Strict Shoulder Press', 'Cable Crossovers'],
    legsHome: ['Bulgarian Split Squats', 'Jump Lunges', 'Single-Leg RDL'],
    legsGym: ['Barbell Back Squat', 'Barbell Hip Thrust', 'Walking DB Lunges'],
    backHome: ['Band Pull-ups', 'One-Arm Bag Row', 'Pull-Aparts'],
    backGym: ['Strict Pull-ups', 'Chest-Supported Row', 'Cable Face Pulls'],
    coreHome: ['Hollow Body Hold', 'Side Plank Reach', 'Mountain Climbers'],
    coreGym: ['Hanging Leg Raises', 'Ab-Wheel Rollouts', 'Bike Sprint Intervals'],
    upperFriHome: ['Diamond Push-ups', 'Bottle Lateral Raises', 'Towel Hammer Curls'],
    upperFriGym: ['Weighted Chin-ups', 'DB Arnold Press', 'Rope Tricep Pushdowns'],
    lowerSatHome: ['Jump Squats', 'Reverse Lunges', 'Jumping Jacks'],
    lowerSatGym: ['Romanian Deadlift', 'Leg Press', 'Rowing Endurance'],
    sunHome: ['Calm Walk', 'Dead Bug'],
    sunGym: ['Incline Walk', 'Mobility Flow'],
  },
  {
    id: 'maki-zenin',
    focus: 'Full-body functional strength',
    note: 'Strong compound lifts with crisp rests.',
    heavy: true,
    chestHome: ['Deficit Push-ups', 'Pike Presses', 'Close-Grip Push-ups'],
    chestGym: ['Flat Barbell Bench', 'Standing Overhead Press', 'Incline DB Press'],
    legsHome: ['Backpack Swings', 'Bulgarian Squats', 'Single-Leg Bridges'],
    legsGym: ['Front Squat', 'Trap-Bar Deadlift', 'Barbell Hip Thrusts'],
    backHome: ['Heavy Bag Row', 'Towel Inverted Pull-ups', 'Bag Hammer Curls'],
    backGym: ['Weighted Chin-ups', 'Pendlay Rows', 'Heavy Lat Pulldown'],
    coreHome: ['Farmer Carry Hold', 'V-Sit Sit-ups', 'Forearm Plank'],
    coreGym: ['Heavy Farmer Walks', 'Hanging Toes-to-Bar', 'Sled Push'],
    upperFriHome: ['Clap Push-ups', 'Bottle Lateral Raises', 'Floor Tricep Extensions'],
    upperFriGym: ['Weighted Dips', 'Seated DB Shoulder Press', 'EZ-Bar Curls'],
    lowerSatHome: ['Jump Squats', 'Split Lunges', 'Burpees'],
    lowerSatGym: ['Conventional Deadlift', 'Dumbbell Step-ups', 'Assault Bike Sprints'],
    sunHome: ['Mobility Walk', 'Bird-Dog'],
    sunGym: ['Easy Cycling', 'Shoulder Stretch'],
  },
  {
    id: 'nobara',
    focus: 'Balanced strength & glutes',
    note: 'Smooth controlled tempo on every rep.',
    chestHome: ['Tempo Push-ups', 'Pike Presses', 'Incline Push-ups'],
    chestGym: ['DB Flat Bench', 'Seated DB Overhead Press', 'Cable Chest Flyes'],
    legsHome: ['Glute Bridges', 'Reverse Lunges', 'Goblet Bag Squats'],
    legsGym: ['Barbell Hip Thrusts', 'Goblet Squat', 'Walking DB Lunges'],
    backHome: ['Band Pull-Aparts', 'One-Arm Bag Row', 'Towel Bicep Curls'],
    backGym: ['Wide Lat Pulldown', 'Seated Cable Row', 'Cable Face Pulls'],
    coreHome: ['Forearm Plank', 'Dead Bug', 'Jumping Jacks'],
    coreGym: ['Cable Woodchoppers', 'Hanging Knee Tucks', 'Incline Walk'],
    upperFriHome: ['Close Push-ups', 'Bottle Lateral Raises', 'Chair Dips'],
    upperFriGym: ['Incline DB Press', 'Machine Shoulder Press', 'Rope Pushdowns'],
    lowerSatHome: ['Step-up Squats', 'Curtsy Lunges', 'Mountain Climbers'],
    lowerSatGym: ['Dumbbell RDL', 'Seated Hamstring Curls', 'Elliptical Intervals'],
    sunHome: ['Easy Walk', 'Stretch Flow'],
    sunGym: ['Easy Spin', 'Forearm Plank'],
  },
  {
    id: 'yoruichi',
    focus: 'Sprint speed & agile legs',
    note: 'Light, bouncy, explosive movement.',
    chestHome: ['Explosive Push-ups', 'Pike Presses', 'Archer Push-ups'],
    chestGym: ['Speed Barbell Bench', 'Landmine Press', 'Cable Chest Flyes'],
    legsHome: ['Plyo Jump Squats', 'Skater Lunges', 'Single-Leg RDL'],
    legsGym: ['Box Jumps', 'Speed Squats', 'Split Jumps'],
    backHome: ['Band Pull-Downs', 'Inverted Table Row', 'Bag Hammer Curls'],
    backGym: ['Fast Pull-ups', 'Single-Arm Cable Pull', 'Rear-Delt Cable Flyes'],
    coreHome: ['Rapid Knee Drives', 'Side Plank Holds', 'Jumping Jacks'],
    coreGym: ['Hanging Knee Raises', 'Treadmill Sprints', 'Med-Ball Throws'],
    upperFriHome: ['Diamond Push-ups', 'Bottle Shoulder Press', 'Tricep Kickbacks'],
    upperFriGym: ['Incline DB Press', 'Dumbbell Lateral Raises', 'Rope Tricep Extensions'],
    lowerSatHome: ['Split Lunges', 'Glute Bridge Pulses', 'Burpees'],
    lowerSatGym: ['Trap-Bar Pulls', 'Dumbbell Step-ups', 'Bike Short Sprints'],
    sunHome: ['Brisk Walk', 'Hip Mobility'],
    sunGym: ['Easy Cycling', 'Stretch Flow'],
  },
  {
    id: 'mirko',
    focus: 'Explosive legs & glutes',
    note: 'Powerful hip drive and springy hops.',
    heavy: true,
    chestHome: ['Close Push-ups', 'Pike Presses', 'Wide Push-ups'],
    chestGym: ['DB Bench Press', 'Seated Barbell Press', 'Cable Crossovers'],
    legsHome: ['Plyo Jump Squats', 'Split Lunges', 'Single-Leg Bridges'],
    legsGym: ['Heavy Hip Thrusts', 'Heavy Back Squats', '45° Leg Press'],
    backHome: ['Backpack Bent Row', 'Band Pulldown', 'Bag Curls'],
    backGym: ['Weighted Chin-ups', 'Chest-Supported Row', 'Cable Face Pulls'],
    coreHome: ['Flutter Sit-ups', 'Forearm Plank', 'Mountain Climbers'],
    coreGym: ['Hanging Leg Raises', 'Suitcase Carry', 'Stair Climber'],
    upperFriHome: ['Decline Push-ups', 'Bottle Lateral Raises', 'Chair Dips'],
    upperFriGym: ['Incline DB Bench', 'Arnold Shoulder Press', 'Rope Pushdowns'],
    lowerSatHome: ['Bulgarian Squats', 'Calf Hop Raises', 'Broad Jumps'],
    lowerSatGym: ['Romanian Deadlift', 'Walking Lunges', 'Box Jumps'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Easy Elliptical', 'Hip Mobility'],
  },
  {
    id: 'erza',
    focus: 'Posture, core & full strength',
    note: 'Stand tall with controlled posture.',
    chestHome: ['Chest Push-ups', 'Pike Deltoid Press', 'Tempo Push-ups'],
    chestGym: ['Flat Barbell Bench', 'Standing Military Press', 'Incline DB Flyes'],
    legsHome: ['Backpack Squats', 'Walking Lunges', 'Glute Bridges'],
    legsGym: ['Barbell Back Squat', 'Romanian Deadlift', 'Bulgarian Split Squat'],
    backHome: ['Heavy Bag Row', 'Band Lat Pulldown', 'Towel Bicep Curls'],
    backGym: ['Wide Pull-ups', 'Barbell Bent-Over Row', 'Preacher Curls'],
    coreHome: ['Forearm Plank', 'Suitcase Carry Hold', 'Sit-ups'],
    coreGym: ['Farmer Walks', 'Ab-Wheel Rollouts', 'Rowing Intervals'],
    upperFriHome: ['Close Push-ups', 'Bottle Lateral Raises', 'Floor Extensions'],
    upperFriGym: ['Incline DB Bench', 'Seated Arnold Press', 'Rope Pushdowns'],
    lowerSatHome: ['Jump Squats', 'Split Lunges', 'Jumping Jacks'],
    lowerSatGym: ['Barbell Hip Thrust', '45° Leg Press', 'Sled Push'],
    sunHome: ['Recovery Walk', 'Bird-Dog'],
    sunGym: ['Easy Bike Spin', 'Back Stretch'],
  },
  {
    id: 'tsunade',
    focus: 'Compound strength & bracing',
    note: 'Lift strong with protected recovery.',
    heavy: true,
    chestHome: ['Impact Push-ups', 'Pike Shoulder Press', 'Wide Push-ups'],
    chestGym: ['Heavy Barbell Bench', 'Seated Heavy DB Press', 'Weighted Dips'],
    legsHome: ['Hip Thrusts', 'Sumo Bag Squats', 'Split Squats'],
    legsGym: ['Sumo Deadlift', 'Heavy Hip Thrusts', 'Barbell Back Squat'],
    backHome: ['Heavy Bag Row', 'Band Pulldown', 'Bag Curls'],
    backGym: ['Chest-Supported Row', 'Wide Lat Pulldown', 'Hammer DB Curls'],
    coreHome: ['Loaded Carry Hold', 'Dead Bug', 'Forearm Plank'],
    coreGym: ['Trap-Bar Farmer Carry', 'Cable Crunches', 'Incline Walk'],
    upperFriHome: ['Decline Push-ups', 'Bottle Lateral Raises', 'Close-Grip Push-ups'],
    upperFriGym: ['Incline Barbell Press', 'Machine Shoulder Press', 'Cable Extensions'],
    lowerSatHome: ['Bag Hinges', 'Walking Lunges', 'Marching Jacks'],
    lowerSatGym: ['Front Squat', 'Seated Hamstring Curls', 'Rowing Machine'],
    sunHome: ['Easy Walk', 'Hip Mobility'],
    sunGym: ['Easy Stationary Bike', 'Stretch Flow'],
  },
  {
    id: 'android-18',
    focus: 'Lean resistance & intervals',
    note: 'Consistent reps paired with clean intervals.',
    chestHome: ['Tempo Push-ups', 'Pike Shoulder Press', 'Close-Grip Push-ups'],
    chestGym: ['DB Flat Bench', 'Lateral Raise Machine', 'Incline Cable Flyes'],
    legsHome: ['Reverse Lunges', 'Split Squats', 'Glute Bridges'],
    legsGym: ['Romanian Deadlift', '45° Leg Press', 'Walking DB Lunges'],
    backHome: ['Band Rows', 'Lat Band Pulldown', 'Bottle Bicep Curls'],
    backGym: ['Seated Cable Row', 'Wide Lat Pulldown', 'Cable Face Pulls'],
    coreHome: ['Flutter & Plank', 'Side Plank Hold', 'Jumping Jacks'],
    coreGym: ['Hanging Leg Raises', 'Ab-Roller Reps', 'Bike Intervals'],
    upperFriHome: ['Standard Push-ups', 'Bottle Lateral Raises', 'Tricep Kickbacks'],
    upperFriGym: ['Seated DB Press', 'Cable Tricep Pushdowns', 'Alternating DB Curls'],
    lowerSatHome: ['Jump Squats', 'Curtsy Lunges', 'Mountain Climbers'],
    lowerSatGym: ['Goblet Squat', 'Barbell Hip Thrust', 'Treadmill Intervals'],
    sunHome: ['Recovery Walk', 'Dead Bug'],
    sunGym: ['Low-Impact Bike', 'Full-Body Stretch'],
  },
  {
    id: 'mereoleona',
    focus: 'High work capacity & legs',
    note: 'High output with restorative Sundays.',
    heavy: true,
    chestHome: ['Heavy Push-ups', 'Pike Presses', 'Decline Push-ups'],
    chestGym: ['Heavy Barbell Bench', 'Standing Military Press', 'DB Chest Press'],
    legsHome: ['Deep Squats', 'Walking Lunges', 'Single-Leg RDL'],
    legsGym: ['Heavy Back Squat', 'Romanian Deadlift', 'Weighted Step-ups'],
    backHome: ['Heavy Bag Row', 'Band Pulldown', 'Bag Hammer Curls'],
    backGym: ['Neutral Pull-ups', 'Pendlay Rows', 'Seated Cable Rows'],
    coreHome: ['Burpees', 'Extended Plank Hold', 'Suitcase Carry Hold'],
    coreGym: ['Suitcase Carry', 'Hanging Wipers', 'Rowing Rounds'],
    upperFriHome: ['Explosive Push-ups', 'Bottle Overhead Press', 'Close-Grip Extensions'],
    upperFriGym: ['Incline DB Bench', 'Seated Arnold Press', 'Skullcrushers'],
    lowerSatHome: ['Jump Squats', 'Split Lunges', 'Mountain Climbers'],
    lowerSatGym: ['Trap-Bar Deadlift', 'Barbell Hip Thrusts', 'Sled Sprint Push'],
    sunHome: ['Recovery Walk', 'Hip Flow'],
    sunGym: ['Easy Spin', 'Shoulder Stretch'],
  },
  {
    id: 'sakura',
    focus: 'Impact strength & glute base',
    note: 'Grounded lower power + clean strikes.',
    chestHome: ['Floor Push-ups', 'Pike Presses', 'Tempo Push-ups'],
    chestGym: ['Dumbbell Chest Press', 'Seated Barbell Press', 'Pec-Deck Fly'],
    legsHome: ['Glute Bridges', 'Split Lunges', 'Single-Leg RDL'],
    legsGym: ['Barbell Hip Thrusts', 'Goblet Squat', 'Barbell Walking Lunges'],
    backHome: ['Band Pulldown', 'One-Arm Bag Row', 'Bottle Bicep Curls'],
    backGym: ['Wide Lat Pulldown', 'Chest-Supported DB Row', 'Rope Curls'],
    coreHome: ['Dead Bug', 'Forearm Plank', 'Jumping Jacks'],
    coreGym: ['Pallof Press', 'Hanging Knee Raises', 'Treadmill Intervals'],
    upperFriHome: ['Close Push-ups', 'Lateral Shoulder Raises', 'Bench Dips'],
    upperFriGym: ['Incline DB Bench', 'DB Arnold Press', 'Rope Tricep Pushdowns'],
    lowerSatHome: ['Jump Squats', 'Reverse Lunges', 'Mountain Climbers'],
    lowerSatGym: ['Dumbbell RDL', '45° Leg Press', 'Stationary Bike'],
    sunHome: ['Easy Walk', 'Bird-Dog'],
    sunGym: ['Easy Elliptical', 'Back Stretch'],
  },
];

export const TRAINING_PLANS: Record<string, CharacterTrainingPlan> = {};

for (const bp of BP_LIST) {
  const heavyReps = bp.heavy ? 6 : 8;
  const heavySet = bp.heavy ? '4×6' : '4×8';
  const bodyReps = bp.heavy ? 12 : 14;
  const bodySet = bp.heavy ? '4×12' : '3×14';

  TRAINING_PLANS[bp.id] = {
    characterId: bp.id,
    focus: bp.focus,
    coachingNote: bp.note,
    weeklySplit: [
      {
        dayIndex: WEEK_DAYS[0].dayIndex,
        shortDay: WEEK_DAYS[0].shortDay,
        dayName: WEEK_DAYS[0].dayName,
        splitTitle: 'Chest & Shoulders',
        muscleFocus: 'Chest & Front Delts',
        isRecoveryDay: false,
        home: [
          ex(bp.chestHome[0], bodySet, 4, bodyReps, 'Chest & Shoulders'),
          ex(bp.chestHome[1], '3×10', 3, 10, 'Chest & Shoulders'),
          ex(bp.chestHome[2], '3×12', 3, 12, 'Chest & Shoulders'),
        ],
        gym: [
          ex(bp.chestGym[0], heavySet, 4, heavyReps, 'Chest & Shoulders'),
          ex(bp.chestGym[1], '4×8', 4, 8, 'Chest & Shoulders'),
          ex(bp.chestGym[2], '3×12', 3, 12, 'Chest & Shoulders'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[1].dayIndex,
        shortDay: WEEK_DAYS[1].shortDay,
        dayName: WEEK_DAYS[1].dayName,
        splitTitle: 'Legs & Glutes',
        muscleFocus: 'Quads, Glutes & Hamstrings',
        isRecoveryDay: false,
        home: [
          ex(bp.legsHome[0], '4×14', 4, 14, 'Legs & Glutes'),
          ex(bp.legsHome[1], '3×12/leg', 3, 12, 'Legs & Glutes'),
          ex(bp.legsHome[2], '3×15', 3, 15, 'Legs & Glutes'),
        ],
        gym: [
          ex(bp.legsGym[0], heavySet, 4, heavyReps, 'Legs & Glutes'),
          ex(bp.legsGym[1], '3×8', 3, 8, 'Legs & Glutes'),
          ex(bp.legsGym[2], '3×12', 3, 12, 'Legs & Glutes'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[2].dayIndex,
        shortDay: WEEK_DAYS[2].shortDay,
        dayName: WEEK_DAYS[2].dayName,
        splitTitle: 'Back & Arms',
        muscleFocus: 'Lats, Mid-Back & Biceps',
        isRecoveryDay: false,
        home: [
          ex(bp.backHome[0], '4×12/arm', 4, 12, 'Back & Arms'),
          ex(bp.backHome[1], '4×12', 4, 12, 'Back & Arms'),
          ex(bp.backHome[2], '3×14', 3, 14, 'Back & Arms'),
        ],
        gym: [
          ex(bp.backGym[0], '4×8', 4, 8, 'Back & Arms'),
          ex(bp.backGym[1], '4×10', 4, 10, 'Back & Arms'),
          ex(bp.backGym[2], '3×12', 3, 12, 'Back & Arms'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[3].dayIndex,
        shortDay: WEEK_DAYS[3].shortDay,
        dayName: WEEK_DAYS[3].dayName,
        splitTitle: 'Core & Cardio',
        muscleFocus: 'Abs, Bracing & Stamina',
        isRecoveryDay: false,
        home: [
          ex(bp.coreHome[0], '3×45s', 3, 45, 'Core'),
          ex(bp.coreHome[1], '3×18', 3, 18, 'Core'),
          ex(bp.coreHome[2], '4×25', 4, 25, 'Cardio'),
        ],
        gym: [
          ex(bp.coreGym[0], '4×12', 4, 12, 'Core'),
          ex(bp.coreGym[1], '3×12', 3, 12, 'Core'),
          ex(bp.coreGym[2], '6×20s', 6, 20, 'Cardio'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[4].dayIndex,
        shortDay: WEEK_DAYS[4].shortDay,
        dayName: WEEK_DAYS[4].dayName,
        splitTitle: 'Upper Body',
        muscleFocus: 'Chest, Shoulders & Arms',
        isRecoveryDay: false,
        home: [
          ex(bp.upperFriHome[0], '4×12', 4, 12, 'Chest & Shoulders'),
          ex(bp.upperFriHome[1], '3×14', 3, 14, 'Chest & Shoulders'),
          ex(bp.upperFriHome[2], '3×12', 3, 12, 'Back & Arms'),
        ],
        gym: [
          ex(bp.upperFriGym[0], '4×8', 4, 8, 'Chest & Shoulders'),
          ex(bp.upperFriGym[1], '3×10', 3, 10, 'Chest & Shoulders'),
          ex(bp.upperFriGym[2], '3×12', 3, 12, 'Back & Arms'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[5].dayIndex,
        shortDay: WEEK_DAYS[5].shortDay,
        dayName: WEEK_DAYS[5].dayName,
        splitTitle: 'Lower Power',
        muscleFocus: 'Explosive Legs & Conditioning',
        isRecoveryDay: false,
        home: [
          ex(bp.lowerSatHome[0], '4×14', 4, 14, 'Legs & Glutes'),
          ex(bp.lowerSatHome[1], '3×15', 3, 15, 'Legs & Glutes'),
          ex(bp.lowerSatHome[2], '3×12', 3, 12, 'Cardio'),
        ],
        gym: [
          ex(bp.lowerSatGym[0], '4×6', 4, 6, 'Legs & Glutes'),
          ex(bp.lowerSatGym[1], '3×12/leg', 3, 12, 'Legs & Glutes'),
          ex(bp.lowerSatGym[2], '5×20s', 5, 20, 'Cardio'),
        ],
      },
      {
        dayIndex: WEEK_DAYS[6].dayIndex,
        shortDay: WEEK_DAYS[6].shortDay,
        dayName: WEEK_DAYS[6].dayName,
        splitTitle: 'Recovery',
        muscleFocus: 'Mobility & Light Flow',
        isRecoveryDay: true,
        home: [
          ex(bp.sunHome[0], '1×20 min', 1, 20, 'Cardio'),
          ex(bp.sunHome[1], '2×12/side', 2, 12, 'Core'),
        ],
        gym: [
          ex(bp.sunGym[0], '1×25 min', 1, 25, 'Cardio'),
          ex(bp.sunGym[1], '2×35s', 2, 35, 'Core'),
        ],
      },
    ],
  };
}

export function getTrainingPlan(characterId: string): CharacterTrainingPlan {
  return TRAINING_PLANS[characterId] || TRAINING_PLANS[DEFAULT_CHARACTER_ID] || Object.values(TRAINING_PLANS)[0];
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
