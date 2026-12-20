// 12-week plans, 4 days/week (Wed, Sat, Sun rest). Running is handled separately.
export type Warmup = "chest" | "legs" | "arms";
export interface Ex { name: string; dose: string }
export interface Day { day: string; title: string; warmup: Warmup; exercises: Ex[] }
export interface Phase { weeks: string; days: Day[] }
export interface CharacterPlan { name: string; style: string; focus: string; gym: Phase[]; home: Phase[] }
export const warmups: Record<Warmup, string[]> = {
  "chest": [
    "Marching Jacks (60 s)",
    "Incline Push-ups (10 easy reps)",
    "Wall-Slide Hold (30 s)",
    "Plank Shoulder Taps (10 per side)"
  ],
  "legs": [
    "Jumping Jacks (60 s)",
    "Hip Mobility (45 s)",
    "Bodyweight Squats (12 reps)",
    "Glute Bridges (12 reps)"
  ],
  "arms": [
    "Marching Jacks (60 s)",
    "Mobility Flow (45 s)",
    "Bird-Dog (8 per side)",
    "Incline Push-ups (8 easy reps)"
  ]
};
export const characterPlans: Record<string, CharacterPlan> = {
 "saitama": {
  "name": "Saitama",
  "style": "Athletic Conditioning",
  "focus": "all-round basics",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Back Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Crunches",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Crunches",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Crunches",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Sit-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Sit-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: all-round basics",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bodyweight Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "sung-jin-woo": {
  "name": "Sung Jinwoo",
  "style": "Lean V-Taper",
  "focus": "shoulders and core",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Seated Arnold Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Strict Chin-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ab-Wheel Rollouts",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Seated Arnold Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Strict Chin-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ab-Wheel Rollouts",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Seated Arnold Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Chin-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Ab-Wheel Rollouts",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pike Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "toji-zenin": {
  "name": "Toji Fushiguro",
  "style": "Lean V-Taper",
  "focus": "upper back and chest",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Weighted Pull-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Farmer Walks",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Farmer Walks",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Walks",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Suitcase Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper back and chest",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Suitcase Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "goku": {
  "name": "Goku",
  "style": "Mass & Power",
  "focus": "total-body power",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 10-12"
       },
       {
        "name": "Flat Barbell Bench",
        "dose": "3 x 10-12"
       },
       {
        "name": "Farmer Walks",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flat Barbell Bench",
        "dose": "3 x 8-12"
       },
       {
        "name": "Farmer Walks",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Flat Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Walks",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "3 x 5"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Horse-Stance Squats",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "3 x 6"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 8-12"
       },
       {
        "name": "Horse-Stance Squats",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: total-body power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Backpack Swings",
        "dose": "4 x 6-10"
       },
       {
        "name": "Horse-Stance Squats",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "vegeta": {
  "name": "Vegeta",
  "style": "Mass & Power",
  "focus": "chest and arms",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "EZ-Bar Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "EZ-Bar Skullcrushers",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "EZ-Bar Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "EZ-Bar Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "EZ-Bar Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "EZ-Bar Skullcrushers",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Chest Squeeze Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Towel Hammer Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Chest Squeeze Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Towel Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and arms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Chest Squeeze Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "baki": {
  "name": "Baki Hanma",
  "style": "Lean V-Taper",
  "focus": "back and grip",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "3 x 20 s"
       },
       {
        "name": "Hanging Wipers",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "3 x 30 s"
       },
       {
        "name": "Hanging Wipers",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "4 x 40 s"
       },
       {
        "name": "Hanging Wipers",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Knuckle Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Towel Forearm Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tactical Sit-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Knuckle Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Towel Forearm Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Tactical Sit-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back and grip",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Knuckle Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Forearm Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Tactical Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "yujiro": {
  "name": "Yujiro Hanma",
  "style": "Mass & Power",
  "focus": "back width and traps",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "T-Bar Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Trap-Bar Shrugs",
        "dose": "3 x 10-12"
       },
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "T-Bar Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Trap-Bar Shrugs",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Shrugs",
        "dose": "4 x 6-10"
       },
       {
        "name": "Wide Lat Pulldown",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Towel Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Isometric Bag Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Towel Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Isometric Bag Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back width and traps",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Towel Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Hinges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Isometric Bag Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "levi": {
  "name": "Levi Ackerman",
  "style": "Athletic Conditioning",
  "focus": "relative strength and core",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Chin-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 10-12"
       },
       {
        "name": "Anti-Rotation Holds",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Chin-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       },
       {
        "name": "Anti-Rotation Holds",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Chin-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       },
       {
        "name": "Anti-Rotation Holds",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 20 s"
       },
       {
        "name": "Explosive Lunges",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 30 s"
       },
       {
        "name": "Explosive Lunges",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: relative strength and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       },
       {
        "name": "Explosive Lunges",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ]
 },
 "eren": {
  "name": "Eren Yeager",
  "style": "Athletic Conditioning",
  "focus": "general strength",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pull-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prowler Push",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Prowler Push",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Prowler Push",
        "dose": "4 x 30 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Burpees",
        "dose": "3 x 5"
       },
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Sit-up Combos",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Burpees",
        "dose": "3 x 6"
       },
       {
        "name": "Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Sit-up Combos",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: general strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Burpees",
        "dose": "4 x 8"
       },
       {
        "name": "Backpack Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sit-up Combos",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "asta": {
  "name": "Asta",
  "style": "Athletic Conditioning",
  "focus": "grip, shoulders, trunk",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Carry",
        "dose": "3 x 20 s"
       },
       {
        "name": "Military Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Weighted Crunch",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Carry",
        "dose": "3 x 30 s"
       },
       {
        "name": "Military Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Crunch",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       },
       {
        "name": "Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Crunch",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Sit-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Bag Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Sit-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Bag Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, shoulders, trunk",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Sit-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bag Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "tanjiro": {
  "name": "Tanjiro Kamado",
  "style": "Athletic Conditioning",
  "focus": "legs and work capacity",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rowing Intervals",
        "dose": "3 x 20 s"
       },
       {
        "name": "Cable Rotations",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rowing Intervals",
        "dose": "3 x 30 s"
       },
       {
        "name": "Cable Rotations",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rowing Intervals",
        "dose": "4 x 30 s"
       },
       {
        "name": "Cable Rotations",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Horse-Stance Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shuttle Burpees",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Horse-Stance Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Shuttle Burpees",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and work capacity",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Horse-Stance Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shuttle Burpees",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ]
 },
 "rengoku": {
  "name": "Kyojuro Rengoku",
  "style": "Athletic Conditioning",
  "focus": "rotation and shoulders",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Landmine Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rowing Rounds",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rowing Rounds",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rowing Rounds",
        "dose": "4 x 30 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Pike Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Deep Squats",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Squats",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: rotation and shoulders",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Deep Squats",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "gojo": {
  "name": "Satoru Gojo",
  "style": "Lean V-Taper",
  "focus": "shoulders and posture",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Cable Upright Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Pec-Deck Fly",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Core Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Cable Upright Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Reverse Pec-Deck Fly",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pallof Core Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Cable Upright Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Reverse Pec-Deck Fly",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pallof Core Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wall-Slide Hold",
        "dose": "3 x 20 s"
       },
       {
        "name": "Shoulder Tap Plank",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Plank Holds",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wall-Slide Hold",
        "dose": "3 x 30 s"
       },
       {
        "name": "Shoulder Tap Plank",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Holds",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and posture",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wall-Slide Hold",
        "dose": "4 x 40 s"
       },
       {
        "name": "Shoulder Tap Plank",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank Holds",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "garou": {
  "name": "Garou",
  "style": "Lean V-Taper",
  "focus": "back, obliques, hips",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pendlay Rows",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Oblique Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pendlay Rows",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Oblique Raises",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pendlay Rows",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Oblique Raises",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cossack Squats",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 20 s"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: back, obliques, hips",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank Reach",
        "dose": "4 x 40 s"
       },
       {
        "name": "Skater Squats",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "all-might": {
  "name": "All Might",
  "style": "Mass & Power",
  "focus": "upper chest and shoulders",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy DB Overhead Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Crossovers",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy DB Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Crossovers",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy DB Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Crossovers",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Wide Chest Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Isometric Push Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Wide Chest Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Isometric Push Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper chest and shoulders",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Wide Chest Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Isometric Push Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "rock-lee": {
  "name": "Rock Lee",
  "style": "Athletic Conditioning",
  "focus": "legs and jumping",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Arnold DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ring Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cossack Squats",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Arm Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Box Jumps",
        "dose": "3 x 5"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Landmine Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ring Chest Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Athletic Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Split Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Woodchoppers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Box Jumps",
        "dose": "3 x 6"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Speed Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Arm Landmine Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Throws",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Speed Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Pull-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "Walking Lunges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shadowboxing",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Swings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 5"
       },
       {
        "name": "Broad Jumps",
        "dose": "3 x 5"
       },
       {
        "name": "Single-Leg Calf Raises",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Hindu Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Mountain Climbers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skater Squats",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hinges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Reach",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Broad Jumps",
        "dose": "3 x 6"
       },
       {
        "name": "Single-Leg Calf Raises",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "Dive-Bomber Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Burpees",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Plyo Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Jumping Split Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Speed Backpack RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and jumping",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Broad Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "Single-Leg Calf Raises",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "kenshiro": {
  "name": "Kenshiro",
  "style": "Mass & Power",
  "focus": "chest, back, forearms",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Fat-Bar Curls",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Fat-Bar Curls",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Fat-Bar Curls",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Clap Push-ups",
        "dose": "3 x 5"
       },
       {
        "name": "One-Arm Heavy Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Clap Push-ups",
        "dose": "3 x 6"
       },
       {
        "name": "One-Arm Heavy Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest, back, forearms",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Clap Push-ups",
        "dose": "4 x 8"
       },
       {
        "name": "One-Arm Heavy Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "ichigo": {
  "name": "Ichigo Kurosaki",
  "style": "Lean V-Taper",
  "focus": "shoulders and back",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Flyes",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Chest-Supported Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standing Overhead Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Straight-Arm Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Leg Lifts",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Raises",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Incline DB Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standing Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Straight-Arm Pulls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Leg Lifts",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Barbell Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Arnold DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Toes-to-Bar",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Wide Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hammer Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Standing Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Straight-Arm Pulls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Leg Lifts",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Shoulder Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 10-12"
       },
       {
        "name": "Flutter Sit-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Wide Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Split Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Inverted Scapula Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "3 x 8-12"
       },
       {
        "name": "Flutter Sit-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Decline Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pseudo-Planche Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "V-Sit Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Renegade Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Towel Bicep Curls",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Prone Back Extensions",
        "dose": "4 x 6-10"
       },
       {
        "name": "Flutter Sit-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "escanor": {
  "name": "Escanor",
  "style": "Mass & Power",
  "focus": "chest and pressing",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Barbell Bench",
        "dose": "3 x 10-12"
       },
       {
        "name": "Weighted Dips",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pec-Deck Fly",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Barbell Bench",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Dips",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pec-Deck Fly",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Barbell Bench",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pec-Deck Fly",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close-Grip Floor Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Impact Push-ups",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Floor Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Impact Push-ups",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: chest and pressing",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Close-Grip Floor Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Impact Push-ups",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ]
 },
 "zoro": {
  "name": "Roronoa Zoro",
  "style": "Mass & Power",
  "focus": "grip, forearms, back",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Bench Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tricep Pushdown",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Walk",
        "dose": "3 x 20 s"
       },
       {
        "name": "Rope Hammer Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Barbell Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Skullcrushers",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Lat Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bent-Over Barbell Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Shrugs",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Walk",
        "dose": "3 x 30 s"
       },
       {
        "name": "Rope Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bulgarian Lunges",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pendlay Barbell Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Farmer Walk",
        "dose": "4 x 40 s"
       },
       {
        "name": "Rope Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Dead Hang Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Hinges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Towel Forearm Curls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Heavy Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Heavy Backpack Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Romanian Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "Deep Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Towel Forearm Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Deficit Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Thick-Grip Bag Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: grip, forearms, back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Towel Forearm Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "mikasa": {
  "name": "Mikasa Ackerman",
  "style": "Strong & Defined",
  "focus": "core and pulling",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Chin-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Ab-Roller Reps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Box Jumps",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Chin-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Ab-Roller Reps",
        "dose": "3 x 8-12"
       },
       {
        "name": "Box Jumps",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Weighted Chin-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Ab-Roller Reps",
        "dose": "4 x 6-10"
       },
       {
        "name": "Box Jumps",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 20 s"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 10-12"
       },
       {
        "name": "Plyo Push-ups",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Hollow Body Hold",
        "dose": "3 x 30 s"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "3 x 8-12"
       },
       {
        "name": "Plyo Push-ups",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: core and pulling",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Hollow Body Hold",
        "dose": "4 x 40 s"
       },
       {
        "name": "Plank Shoulder Taps",
        "dose": "4 x 6-10"
       },
       {
        "name": "Plyo Push-ups",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ]
 },
 "maki-zenin": {
  "name": "Maki Zenin",
  "style": "Strong & Defined",
  "focus": "athletic power",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Barbell Hip Thrusts",
        "dose": "3 x 10-12"
       },
       {
        "name": "Sled Push",
        "dose": "3 x 20 s"
       },
       {
        "name": "Strict Pull-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Barbell Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Sled Push",
        "dose": "3 x 30 s"
       },
       {
        "name": "Strict Pull-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Barbell Hip Thrusts",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sled Push",
        "dose": "4 x 30 s"
       },
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Jump Lunges",
        "dose": "3 x 5"
       },
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Plank Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Jump Lunges",
        "dose": "3 x 6"
       },
       {
        "name": "One-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: athletic power",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Jump Lunges",
        "dose": "4 x 8"
       },
       {
        "name": "One-Arm Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "nobara": {
  "name": "Nobara Kugisaki",
  "style": "Toned & Athletic",
  "focus": "shoulders and core",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Machine Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Machine Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Crunches",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Raise Machine",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Pullovers",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Rotations",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dual Cable Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Neutral Cable Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Raise Machine",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Pullovers",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Rotations",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Overhead Cable Extension",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Barbell Split Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Chest-Supported DB Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Raise Machine",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Pullovers",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Rotations",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forward Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Good-Mornings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Band Face Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Shoulder Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Extended Plank",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Floor Tricep Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Bag Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Curtsy Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Two-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 8-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Shoulder Raises",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Extended Plank",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Tempo Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pike Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Close Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Tempo Goblet Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hip Thrusts",
        "dose": "4 x 6-10"
       },
       {
        "name": "Split Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Single-Arm Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bottle Bicep Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lateral Shoulder Raises",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rotational Sit-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Extended Plank",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "yoruichi": {
  "name": "Yoruichi Shihouin",
  "style": "Strong & Defined",
  "focus": "legs and agility",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "DB Split Jumps",
        "dose": "3 x 5"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 10-12"
       },
       {
        "name": "Hanging Knee Tucks",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "DB Split Jumps",
        "dose": "3 x 6"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hanging Knee Tucks",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "DB Split Jumps",
        "dose": "4 x 8"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Knee Tucks",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Skater Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Explosive Squats",
        "dose": "3 x 5"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Skater Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Explosive Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Flutter Kicks",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and agility",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Skater Lunges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Explosive Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Flutter Kicks",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "mirko": {
  "name": "Mirko",
  "style": "Strong & Defined",
  "focus": "glutes, quads, calves",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Hack Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Hip Thrusts",
        "dose": "3 x 10-12"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Hack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Hack Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Hip Thrusts",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing Calf Raises",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Pistol Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Calf Hop Raises",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Pistol Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Calf Hop Raises",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: glutes, quads, calves",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Pistol Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Calf Hop Raises",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "erza": {
  "name": "Erza Scarlet",
  "style": "Strong & Defined",
  "focus": "shoulders and carries",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Military Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Farmer Carry",
        "dose": "3 x 20 s"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Military Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Farmer Carry",
        "dose": "3 x 30 s"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Overhead Military Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       },
       {
        "name": "Trap-Bar Deadlift",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: shoulders and carries",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Single-Leg RDL",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Loaded Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "tsunade": {
  "name": "Tsunade",
  "style": "Strong & Defined",
  "focus": "overall strength",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Deadlift",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Arnold Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Chest Press",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Deadlift",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Arnold Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Cable Chest Press",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "DB Arnold Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Cable Chest Press",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Bag Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Bag Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: overall strength",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Sumo Bag Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Heavy Bag Row",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 },
 "android-18": {
  "name": "Android 18",
  "style": "Toned & Athletic",
  "focus": "legs and posture",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Machine Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Machine Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Crunches",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Face Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Plank",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dual Cable Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Neutral Cable Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Face Pulls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Overhead Cable Extension",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Barbell Split Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Chest-Supported DB Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Rope Face Pulls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forward Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Good-Mornings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Band Face Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Curtsy Lunges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Side Plank Hold",
        "dose": "3 x 20 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Floor Tricep Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Bag Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Curtsy Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Two-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 8-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Curtsy Lunges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Side Plank Hold",
        "dose": "3 x 30 s"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Tempo Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pike Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Close Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Tempo Goblet Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hip Thrusts",
        "dose": "4 x 6-10"
       },
       {
        "name": "Split Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Single-Arm Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bottle Bicep Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: legs and posture",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Curtsy Lunges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank Hold",
        "dose": "4 x 40 s"
       }
      ]
     }
    ]
   }
  ]
 },
 "mereoleona": {
  "name": "Mereoleona Vermillion",
  "style": "Strong & Defined",
  "focus": "power and back",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Lateral Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 10-12"
       },
       {
        "name": "DB Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Face Pulls",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "T-Bar Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "DB Bench Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Tricep Extensions",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking DB Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Arm DB Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hammer Curls",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Pulls",
        "dose": "3 x 8-12"
       },
       {
        "name": "T-Bar Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Barbell Bench Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Strict Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Parallel Bar Dips",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Back Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Sumo Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bulgarian DB Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Strict Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Barbell Bent-Over Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Trap-Bar Pulls",
        "dose": "4 x 6-10"
       },
       {
        "name": "T-Bar Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Med-Ball Slams",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Pike Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Close Tricep Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Backpack Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Reverse Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Backpack Bent Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog Hold",
        "dose": "3 x 20 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Jump Squats",
        "dose": "3 x 5"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Explosive Push-ups",
        "dose": "3 x 5"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pike Shoulder Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Close-Grip Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Front Backpack Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Hip Thrusts",
        "dose": "3 x 8-12"
       },
       {
        "name": "Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "One-Arm Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Backpack Curls",
        "dose": "3 x 8-12"
       },
       {
        "name": "Suitcase Carry Hold",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Jump Squats",
        "dose": "3 x 6"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Explosive Push-ups",
        "dose": "3 x 6"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Standard Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Elevated Pike Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Diamond Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bulgarian Split Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Hip Bridges",
        "dose": "4 x 6-10"
       },
       {
        "name": "Shrimp Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bag Hammer Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Farmer Carry Hold",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: power and back",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Explosive Jump Squats",
        "dose": "4 x 8"
       },
       {
        "name": "Heavy Backpack Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Explosive Push-ups",
        "dose": "4 x 8"
       }
      ]
     }
    ]
   }
  ]
 },
 "sakura": {
  "name": "Sakura Haruno",
  "style": "Toned & Athletic",
  "focus": "upper body and core",
  "gym": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Machine Chest Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Machine Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Extensions",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Leg Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Barbell Hip Thrust",
        "dose": "3 x 10-12"
       },
       {
        "name": "Step-ups",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Lat Pulldown",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated Cable Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Cable Crunches",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Pullover",
        "dose": "3 x 10-12"
       },
       {
        "name": "Seated DB Overhead Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bird-Dog",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Dumbbell Chest Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Rope Pushdowns",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Squat",
        "dose": "3 x 8-12"
       },
       {
        "name": "Dumbbell RDL",
        "dose": "3 x 8-12"
       },
       {
        "name": "DB Walking Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dual Cable Pulldown",
        "dose": "3 x 8-12"
       },
       {
        "name": "Neutral Cable Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Pallof Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Pullover",
        "dose": "3 x 8-12"
       },
       {
        "name": "Seated DB Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bird-Dog",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Standing DB Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Overhead Cable Extension",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Barbell Split Squat",
        "dose": "4 x 6-10"
       },
       {
        "name": "Romanian Deadlift",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Step-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Neutral Pull-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Chest-Supported DB Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hanging Knee Raises",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Dumbbell Pullover",
        "dose": "4 x 6-10"
       },
       {
        "name": "Seated DB Overhead Press",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bird-Dog",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ],
  "home": [
   {
    "weeks": "1-4",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Incline Push-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Shoulder Press",
        "dose": "3 x 10-12"
       },
       {
        "name": "Bottle Lateral Raises",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Bodyweight Squats",
        "dose": "3 x 10-12"
       },
       {
        "name": "Glute Bridges",
        "dose": "3 x 10-12"
       },
       {
        "name": "Forward Lunges",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Good-Mornings",
        "dose": "3 x 10-12"
       },
       {
        "name": "Band Face Pulls",
        "dose": "3 x 10-12"
       },
       {
        "name": "Dead Bug",
        "dose": "3 x 10-12"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Upright Row",
        "dose": "3 x 10-12"
       },
       {
        "name": "Weighted Sit-ups",
        "dose": "3 x 10-12"
       },
       {
        "name": "Tempo Chest Push-ups",
        "dose": "3 x 10-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "5-8",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Floor Push-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bag Overhead Press",
        "dose": "3 x 8-12"
       },
       {
        "name": "Floor Tricep Press",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Goblet Bag Squats",
        "dose": "3 x 8-12"
       },
       {
        "name": "Single-Leg Bridges",
        "dose": "3 x 8-12"
       },
       {
        "name": "Curtsy Lunges",
        "dose": "3 x 8-12"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Two-Arm Bag Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Bottle Rear-Delt Raises",
        "dose": "3 x 8-12"
       },
       {
        "name": "Forearm Plank",
        "dose": "3 x 30 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Upright Row",
        "dose": "3 x 8-12"
       },
       {
        "name": "Weighted Sit-ups",
        "dose": "3 x 8-12"
       },
       {
        "name": "Tempo Chest Push-ups",
        "dose": "3 x 8-12"
       }
      ]
     }
    ]
   },
   {
    "weeks": "9-12",
    "days": [
     {
      "day": "Mon",
      "title": "Push (chest, shoulders, triceps)",
      "warmup": "chest",
      "exercises": [
       {
        "name": "Tempo Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Pike Push-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Close Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Tue",
      "title": "Legs and core",
      "warmup": "legs",
      "exercises": [
       {
        "name": "Tempo Goblet Squats",
        "dose": "4 x 6-10"
       },
       {
        "name": "Hip Thrusts",
        "dose": "4 x 6-10"
       },
       {
        "name": "Split Squats",
        "dose": "4 x 6-10"
       }
      ]
     },
     {
      "day": "Thu",
      "title": "Pull (back, arms)",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Single-Arm Bag Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Bottle Bicep Curls",
        "dose": "4 x 6-10"
       },
       {
        "name": "Side Plank",
        "dose": "4 x 40 s"
       }
      ]
     },
     {
      "day": "Fri",
      "title": "Signature: upper body and core",
      "warmup": "arms",
      "exercises": [
       {
        "name": "Bag Upright Row",
        "dose": "4 x 6-10"
       },
       {
        "name": "Weighted Sit-ups",
        "dose": "4 x 6-10"
       },
       {
        "name": "Tempo Chest Push-ups",
        "dose": "4 x 6-10"
       }
      ]
     }
    ]
   }
  ]
 }
};
