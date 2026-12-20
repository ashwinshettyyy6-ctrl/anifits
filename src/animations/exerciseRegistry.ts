import { CanonicalClipId, ExerciseClip, MotionType } from './types';
import { ExerciseEquipmentPlan, inferExerciseEquipment } from './equipment';
import { squatClip, gobletSquatClip, backSquatClip } from './clips/squat';
import { pushUpClip, inclinePushUpClip, ringPushUpClip, pikePushUpClip, diamondPushUpClip } from './clips/pushUp';
import { hipHingeClip, singleLegRdlClip, swingClip } from './clips/hipHinge';
import {
  splitSquatClip,
  stepUpClip,
  cossackSquatClip,
  lungeClip,
  sideLungeClip,
  gluteBridgeClip,
  calfRaiseClip,
  legExtensionClip,
  legCurlClip,
} from './clips/lowerBody';
import {
  benchPressClip,
  inclineDbPressClip,
  chestFlyClip,
  cableChestFlyClip,
  dipClip,
  overheadPressClip,
  arnoldPressClip,
  lateralRaiseClip,
} from './clips/upperPush';
import {
  rowClip,
  singleArmCableRowClip,
  chestSupportedRowClip,
  facePullClip,
  backpackRowClip,
  pulldownClip,
  pullUpClip,
  bicepCurlClip,
  tricepExtensionClip,
} from './clips/upperPull';
import {
  sitUpClip,
  cableCrunchClip,
  legRaiseClip,
  hangingKneeRaiseClip,
  mountainClimberClip,
  plankTapClip,
  birdDogClip,
  deadBugClip,
  flutterKicksClip,
  proneBackExtClip,
  abRolloutClip,
  rotationChopClip,
  pallofPressClip,
} from './clips/core';
import {
  jumpingJackClip,
  broadJumpClip,
  burpeeClip,
  rowingErgClip,
  sledPushClip,
  plankHoldClip,
  hollowHoldClip,
  wallSitHoldClip,
  stretchHoldClip,
  walkGaitClip,
  carryGaitClip,
  shadowboxingClip,
} from './clips/cardioAndHolds';

export interface ResolvedExerciseMotion {
  exerciseName: string;
  canonicalId: CanonicalClipId | null;
  motionType: MotionType;
  unilateral: boolean;
  clip: ExerciseClip | null;
  equipment: ExerciseEquipmentPlan;
}

const CLIP_LIBRARY: Partial<Record<CanonicalClipId, ExerciseClip>> = {
  squat: squatClip,
  'goblet-squat': gobletSquatClip,
  'back-squat': backSquatClip,
  'split-squat': splitSquatClip,
  'step-up': stepUpClip,
  'cossack-squat': cossackSquatClip,
  lunge: lungeClip,
  'side-lunge': sideLungeClip,
  'hip-hinge': hipHingeClip,
  swing: swingClip,
  'glute-bridge': gluteBridgeClip,
  'calf-raise': calfRaiseClip,
  'leg-extension': legExtensionClip,
  'leg-curl': legCurlClip,
  'push-up': pushUpClip,
  'incline-push-up': inclinePushUpClip,
  'ring-push-up': ringPushUpClip,
  'pike-push-up': pikePushUpClip,
  'diamond-push-up': diamondPushUpClip,
  'bench-press': benchPressClip,
  'incline-db-press': inclineDbPressClip,
  'chest-fly': chestFlyClip,
  'cable-chest-fly': cableChestFlyClip,
  dip: dipClip,
  'overhead-press': overheadPressClip,
  'arnold-press': arnoldPressClip,
  'lateral-raise': lateralRaiseClip,
  row: rowClip,
  'single-arm-cable-row': singleArmCableRowClip,
  'chest-supported-row': chestSupportedRowClip,
  'face-pull': facePullClip,
  'backpack-row': backpackRowClip,
  pulldown: pulldownClip,
  'pull-up': pullUpClip,
  'bicep-curl': bicepCurlClip,
  'tricep-extension': tricepExtensionClip,
  'sit-up': sitUpClip,
  'cable-crunch': cableCrunchClip,
  'leg-raise': legRaiseClip,
  'hanging-knee-raise': hangingKneeRaiseClip,
  'mountain-climber': mountainClimberClip,
  'plank-tap': plankTapClip,
  'bird-dog': birdDogClip,
  'dead-bug': deadBugClip,
  'flutter-kicks': flutterKicksClip,
  'prone-back-ext': proneBackExtClip,
  'ab-rollout': abRolloutClip,
  'rotation-chop': rotationChopClip,
  'pallof-press': pallofPressClip,
  'jumping-jack': jumpingJackClip,
  'broad-jump': broadJumpClip,
  burpee: burpeeClip,
  'rowing-erg': rowingErgClip,
  'sled-push': sledPushClip,
  'plank-hold': plankHoldClip,
  'hollow-hold': hollowHoldClip,
  'wall-sit-hold': wallSitHoldClip,
  'stretch-hold': stretchHoldClip,
  'walk-gait': walkGaitClip,
  'carry-gait': carryGaitClip,
  shadowboxing: shadowboxingClip,
};

const KEYWORD_RULES: Array<{
  canonicalId: CanonicalClipId;
  motionType: MotionType;
  unilateral?: boolean;
  keywords: string[];
}> = [
  {
    canonicalId: 'plank-tap',
    motionType: 'reps',
    keywords: ['shoulder tap'],
  },
  {
    canonicalId: 'bird-dog',
    motionType: 'reps',
    keywords: ['bird-dog'],
  },
  {
    canonicalId: 'dead-bug',
    motionType: 'reps',
    keywords: ['dead bug'],
  },
  {
    canonicalId: 'flutter-kicks',
    motionType: 'reps',
    keywords: ['flutter kick'],
  },
  {
    canonicalId: 'prone-back-ext',
    motionType: 'reps',
    keywords: ['prone back extension'],
  },
  {
    canonicalId: 'rowing-erg',
    motionType: 'reps',
    keywords: ['rowing interval', 'rowing round', 'rowing machine'],
  },
  {
    canonicalId: 'sled-push',
    motionType: 'gait',
    keywords: ['sled push', 'prowler push'],
  },
  {
    canonicalId: 'hollow-hold',
    motionType: 'hold',
    keywords: ['hollow body'],
  },
  {
    canonicalId: 'shadowboxing',
    motionType: 'reps',
    keywords: ['shadowbox'],
  },
  {
    canonicalId: 'incline-push-up',
    motionType: 'reps',
    keywords: ['incline push-up', 'incline pushup'],
  },
  {
    canonicalId: 'ring-push-up',
    motionType: 'reps',
    keywords: ['ring push-up', 'ring pushup', 'ring push-ups', 'ring pushups'],
  },
  {
    canonicalId: 'swing',
    motionType: 'reps',
    keywords: ['swing'],
  },
  {
    canonicalId: 'side-lunge',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['side lunge'],
  },
  // Holds & Stretches (static pose + subtle breathing)
  {
    canonicalId: 'wall-sit-hold',
    motionType: 'hold',
    keywords: ['wall sit', 'wall-slide hold', 'wall slide'],
  },
  {
    canonicalId: 'plank-hold',
    motionType: 'hold',
    keywords: ['plank', 'hollow body', 'dead hang', 'anti-rotation', 'pallof core hold', 'isometric bag hold', 'isometric push hold'],
  },
  {
    canonicalId: 'stretch-hold',
    motionType: 'hold',
    keywords: ['stretch', 'mobility', 'flexibility', 'flow'],
  },

  // Gait (carries, walks, sleds, cycling/elliptical/running)
  {
    canonicalId: 'carry-gait',
    motionType: 'gait',
    keywords: ['farmer', 'suitcase', 'carry', 'prowler', 'sled'],
  },
  {
    canonicalId: 'walk-gait',
    motionType: 'gait',
    keywords: ['walk', 'jog', 'run', 'sprint', 'bike', 'cycling', 'spin', 'elliptical', 'stair climber', 'high knees', 'treadmill', 'knee drive'],
  },

  // Explosive / Plyo
  {
    canonicalId: 'broad-jump',
    motionType: 'reps',
    keywords: ['broad jump', 'box jump', 'jump squat', 'split jump', 'jump lunge'],
  },
  {
    canonicalId: 'burpee',
    motionType: 'reps',
    keywords: ['burpee'],
  },
  {
    canonicalId: 'jumping-jack',
    motionType: 'reps',
    keywords: ['jumping jack', 'marching jack'],
  },

  // Lower body
  {
    canonicalId: 'step-up',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['step-up', 'step up'],
  },
  {
    canonicalId: 'cossack-squat',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['cossack'],
  },
  {
    canonicalId: 'split-squat',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['bulgarian', 'split squat', 'pistol squat', 'shrimp squat', 'skater squat'],
  },
  {
    canonicalId: 'lunge',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['lunge'],
  },
  {
    canonicalId: 'hip-hinge',
    motionType: 'reps',
    keywords: ['rdl', 'deadlift', 'good-morning', 'hinge', 'swing', 'back extension', 'trap-bar pull'],
  },
  {
    canonicalId: 'glute-bridge',
    motionType: 'reps',
    keywords: ['glute bridge', 'hip bridge', 'hip thrust', 'single-leg bridge'],
  },
  {
    canonicalId: 'leg-extension',
    motionType: 'reps',
    keywords: ['leg extension', 'leg curl & extension'],
  },
  {
    canonicalId: 'leg-curl',
    motionType: 'reps',
    keywords: ['hamstring curl', 'leg curl'],
  },
  {
    canonicalId: 'calf-raise',
    motionType: 'reps',
    keywords: ['calf raise', 'calf hop'],
  },
  {
    canonicalId: 'goblet-squat',
    motionType: 'reps',
    keywords: ['goblet'],
  },
  {
    canonicalId: 'back-squat',
    motionType: 'reps',
    keywords: ['back squat'],
  },
  {
    canonicalId: 'squat',
    motionType: 'reps',
    keywords: ['squat', 'leg press'],
  },

  // Upper push
  {
    canonicalId: 'tricep-extension',
    motionType: 'reps',
    keywords: ['tricep', 'skullcrusher', 'pushdown', 'kickback', 'floor extension', 'close-grip extension', 'cable extension', 'rope extension', 'overhead extension'],
  },
  {
    canonicalId: 'pike-push-up',
    motionType: 'reps',
    keywords: ['pike push', 'pike deltoid'],
  },
  {
    canonicalId: 'diamond-push-up',
    motionType: 'reps',
    keywords: ['diamond push'],
  },
  {
    canonicalId: 'push-up',
    motionType: 'reps',
    keywords: ['push-up', 'pushup', 'tricep push'],
  },
  {
    canonicalId: 'dip',
    motionType: 'reps',
    keywords: ['dip'],
  },
  {
    canonicalId: 'cable-chest-fly',
    motionType: 'reps',
    keywords: ['cable fly', 'cable chest fly', 'cable flye', 'crossover'],
  },
  {
    canonicalId: 'chest-fly',
    motionType: 'reps',
    keywords: ['fly', 'flye'],
  },
  {
    canonicalId: 'incline-db-press',
    motionType: 'reps',
    keywords: ['incline db press', 'incline db bench', 'incline dumbbell press', 'incline barbell press', 'incline bench press', 'incline press'],
  },
  {
    canonicalId: 'bench-press',
    motionType: 'reps',
    keywords: ['bench', 'floor press', 'chest press', 'close-grip press'],
  },
  {
    canonicalId: 'lateral-raise',
    motionType: 'reps',
    keywords: ['lateral raise', 'lateral shoulder raise', 'front raise', 'rear-delt', 'pull-apart', 'lateral delt'],
  },
  {
    canonicalId: 'arnold-press',
    motionType: 'reps',
    keywords: ['arnold'],
  },
  {
    canonicalId: 'overhead-press',
    motionType: 'reps',
    keywords: ['overhead press', 'shoulder press', 'military press', 'landmine press', 'pike press', 'pike deltoid', 'barbell press', 'db press'],
  },

  // Upper pull & arms
  {
    canonicalId: 'pull-up',
    motionType: 'reps',
    keywords: ['pull-up', 'pullup', 'chin-up', 'chinup'],
  },
  {
    canonicalId: 'pulldown',
    motionType: 'reps',
    keywords: ['pulldown', 'pull-down', 'pullover', 'straight-arm pull'],
  },
  {
    canonicalId: 'single-arm-cable-row',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['single-arm cable row', 'one-arm cable row', 'single arm cable row'],
  },
  {
    canonicalId: 'chest-supported-row',
    motionType: 'reps',
    keywords: ['chest-supported', 'chest supported'],
  },
  {
    canonicalId: 'face-pull',
    motionType: 'reps',
    keywords: ['face pull'],
  },
  {
    canonicalId: 'backpack-row',
    motionType: 'reps',
    keywords: ['backpack row', 'backpack bent row', 'bag row', 'bag bent row'],
  },
  {
    canonicalId: 'row',
    motionType: 'reps',
    keywords: ['row', 'shrug', 't-bar', 'cable pull'],
  },
  {
    canonicalId: 'bicep-curl',
    motionType: 'reps',
    keywords: ['curl'],
  },

  // Core
  {
    canonicalId: 'mountain-climber',
    motionType: 'reps',
    keywords: ['mountain climber'],
  },
  {
    canonicalId: 'ab-rollout',
    motionType: 'reps',
    keywords: ['rollout', 'ab-roller', 'ab-wheel'],
  },
  {
    canonicalId: 'hanging-knee-raise',
    motionType: 'reps',
    keywords: ['hanging knee', 'hanging leg', 'toes-to-bar', 'hanging wiper'],
  },
  {
    canonicalId: 'leg-raise',
    motionType: 'reps',
    keywords: ['leg raise', 'leg lift', 'knee raise', 'knee tuck', 'knee wiper', 'leg wiper', 'oblique raise', 'flutter'],
  },
  {
    canonicalId: 'pallof-press',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['pallof press', 'pallof'],
  },
  {
    canonicalId: 'rotation-chop',
    motionType: 'unilateral',
    unilateral: true,
    keywords: ['woodchopper', 'cable rotation'],
  },
  {
    canonicalId: 'cable-crunch',
    motionType: 'reps',
    keywords: ['cable crunch'],
  },
  {
    canonicalId: 'sit-up',
    motionType: 'reps',
    keywords: ['sit-up', 'crunch', 'v-sit', 'dead bug', 'bird-dog'],
  },
];

export function resolveExerciseMotion(exerciseName: string): ResolvedExerciseMotion {
  const n = (exerciseName || '').trim().toLowerCase();
  const isSingleLeg =
    n.includes('single-leg') ||
    n.includes('single leg') ||
    n.includes('one-arm') ||
    n.includes('single-arm');

  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => n.includes(kw))) {
      const unilateral = Boolean(rule.unilateral || (rule.canonicalId === 'hip-hinge' && isSingleLeg));
      let clip: ExerciseClip | null = CLIP_LIBRARY[rule.canonicalId] ?? null;

      if (rule.canonicalId === 'hip-hinge' && isSingleLeg) {
        clip = singleLegRdlClip;
      }

      return {
        exerciseName,
        canonicalId: rule.canonicalId,
        motionType: unilateral ? 'unilateral' : rule.motionType,
        unilateral,
        clip,
        equipment: inferExerciseEquipment(exerciseName, rule.canonicalId),
      };
    }
  }

  return {
    exerciseName,
    canonicalId: null,
    motionType: 'reps',
    unilateral: false,
    clip: null,
    equipment: inferExerciseEquipment(exerciseName, null),
  };
}
