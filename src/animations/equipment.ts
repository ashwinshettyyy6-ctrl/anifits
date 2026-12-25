import { CanonicalClipId } from './types';

export type EquipmentType =
  | 'none'
  | 'dumbbell_pair'
  | 'dumbbell_single'
  | 'bottle_pair'
  | 'barbell'
  | 'ez_bar'
  | 'kettlebell'
  | 'trap_bar'
  | 'plate'
  | 'medicine_ball'
  | 'backpack'
  | 'bench_flat'
  | 'bench_incline'
  | 'table'
  | 'box'
  | 'step_box'
  | 'pullup_bar'
  | 'dip_bars'
  | 'gym_rings'
  | 'cable_station'
  | 'dual_cable_station'
  | 'lat_bar'
  | 'rowing_machine'
  | 'ab_wheel'
  | 'resistance_band'
  | 'jump_rope'
  | 'mat';

export type AttachPoint =
  | 'leftHand'
  | 'rightHand'
  | 'twoHandsBar'
  | 'twoHandsCenter'
  | 'upperBack'
  | 'chest'
  | 'waist'
  | 'feet'
  | 'worldFloor';

export interface PropSpec {
  type: EquipmentType;
  attachTo: AttachPoint;
}

export interface ExerciseEquipmentPlan {
  props: PropSpec[];
  primaryLabel: string;
  isAmbiguous: boolean;
}

export function inferExerciseEquipment(
  exerciseName: string,
  canonicalId: CanonicalClipId | null
): ExerciseEquipmentPlan {
  const n = (exerciseName || '').trim().toLowerCase();
  const props: PropSpec[] = [];
  let isAmbiguous = false;

  const isSingleArm = n.includes('one-arm') || n.includes('single-arm');
  const isSeated = n.includes('seated') || n.includes('bench') || n.includes('preacher');
  const isIncline = n.includes('incline') && !n.includes('incline push');

  // 1. Static / World Props first
  if (n.includes('incline push')) {
    props.push({ type: 'table', attachTo: 'worldFloor' });
  } else if (n.includes('ring') && n.includes('push')) {
    props.push({ type: 'gym_rings', attachTo: 'twoHandsBar' });
  } else if (n.includes('pull-up') || n.includes('pullup') || n.includes('chin-up') || n.includes('chinup') || n.includes('toes-to-bar') || n.includes('hanging') || n.includes('dead hang') || n.includes('doorframe')) {
    props.push({ type: 'pullup_bar', attachTo: 'worldFloor' });
  } else if (n.includes('dip') || n.includes('parallel bar')) {
    props.push({ type: 'dip_bars', attachTo: 'worldFloor' });
  } else if (n.includes('step-up') || n.includes('step up') || canonicalId === 'step-up') {
    props.push({ type: 'step_box', attachTo: 'worldFloor' });
  } else if (n.includes('box') || n.includes('bulgarian')) {
    props.push({ type: 'box', attachTo: 'worldFloor' });
  }

  if (canonicalId === 'rowing-erg' || n.includes('rowing')) {
    props.push({ type: 'rowing_machine', attachTo: 'worldFloor' });
  }

  if (isIncline && !n.includes('treadmill') && !n.includes('walk')) {
    props.push({ type: 'bench_incline', attachTo: 'worldFloor' });
  } else if (n.includes('chest-supported') || n.includes('chest supported')) {
    props.push({ type: 'bench_incline', attachTo: 'worldFloor' });
  } else if (
    n.includes('bench') ||
    n.includes('arnold') ||
    canonicalId === 'arnold-press' ||
    canonicalId === 'bench-press' ||
    (canonicalId === 'chest-fly' && !n.includes('cable')) ||
    canonicalId === 'leg-extension' ||
    canonicalId === 'leg-curl' ||
    canonicalId === 'pulldown' ||
    n.includes('pulldown') ||
    (isSeated && !n.includes('bike') && !n.includes('row'))
  ) {
    if (!n.includes('floor press') && !props.some((p) => p.type === 'bench_incline')) {
      props.push({ type: 'bench_flat', attachTo: 'worldFloor' });
    }
  }

  if (
    n.includes('floor') ||
    n.includes('mat') ||
    canonicalId === 'plank-hold' ||
    canonicalId === 'hollow-hold' ||
    canonicalId === 'plank-tap' ||
    canonicalId === 'bird-dog' ||
    canonicalId === 'dead-bug' ||
    canonicalId === 'flutter-kicks' ||
    canonicalId === 'prone-back-ext' ||
    canonicalId === 'sit-up' ||
    canonicalId === 'cable-crunch' ||
    canonicalId === 'glute-bridge' ||
    canonicalId === 'stretch-hold' ||
    canonicalId === 'ab-rollout' ||
    (canonicalId === 'leg-raise' && !props.some((p) => p.type === 'pullup_bar'))
  ) {
    props.push({ type: 'mat', attachTo: 'worldFloor' });
  }

  // 2. Handheld / Worn Props
  if (n.includes('trap-bar') || n.includes('hex')) {
    props.push({ type: 'trap_bar', attachTo: 'twoHandsBar' });
  } else if (n.includes('ez-bar')) {
    props.push({ type: 'ez_bar', attachTo: 'twoHandsBar' });
  } else if (n.includes('barbell') || n.includes('pendlay') || n.includes('t-bar') || n.includes('skullcrusher') || n.includes('deadlift') || n.includes('good-morning') || n.includes('front squat') || n.includes('back squat')) {
    props.push({ type: 'barbell', attachTo: 'twoHandsBar' });
  } else if (n.includes('kettlebell') || n.includes('kb ')) {
    props.push({ type: 'kettlebell', attachTo: isSingleArm ? 'rightHand' : 'twoHandsCenter' });
  } else if (n.includes('goblet')) {
    props.push({ type: 'dumbbell_single', attachTo: 'twoHandsCenter' });
  } else if (n.includes('bottle')) {
    props.push({ type: 'bottle_pair', attachTo: isSingleArm ? 'rightHand' : 'leftHand' });
  } else if (n.includes('db') || n.includes('dumbbell') || n.includes('arnold') || n.includes('hammer curl') || n.includes('kickback')) {
    if (isSingleArm) {
      props.push({ type: 'dumbbell_single', attachTo: 'rightHand' });
    } else {
      props.push({ type: 'dumbbell_pair', attachTo: 'leftHand' });
    }
  } else if (n.includes('backpack') || (n.includes('bag') && !n.includes('heavy bag'))) {
    if (canonicalId === 'squat' || canonicalId === 'carry-gait' || canonicalId === 'walk-gait' || canonicalId === 'lunge' || canonicalId === 'split-squat' || canonicalId === 'push-up') {
      props.push({ type: 'backpack', attachTo: 'upperBack' });
    } else {
      props.push({ type: 'backpack', attachTo: isSingleArm ? 'rightHand' : 'twoHandsCenter' });
    }
  } else if (n.includes('med-ball') || n.includes('medicine')) {
    props.push({ type: 'medicine_ball', attachTo: 'twoHandsCenter' });
  } else if (n.includes('plate')) {
    props.push({ type: 'plate', attachTo: 'twoHandsCenter' });
  } else if (n.includes('band') || n.includes('pull-apart')) {
    props.push({ type: 'resistance_band', attachTo: 'twoHandsBar' });
  } else if (n.includes('pulldown') || canonicalId === 'pulldown') {
    props.push({ type: 'cable_station', attachTo: 'worldFloor' });
    props.push({ type: 'lat_bar', attachTo: 'twoHandsBar' });
  } else if (n.includes('cable') && (n.includes('fly') || n.includes('crossover'))) {
    props.push({ type: 'dual_cable_station', attachTo: 'worldFloor' });
  } else if (n.includes('cable') || n.includes('pushdown') || n.includes('face pull') || n.includes('pec-deck') || n.includes('landmine') || n.includes('pallof') || n.includes('woodchopper')) {
    props.push({
      type: 'cable_station',
      attachTo: isSingleArm || canonicalId === 'single-arm-cable-row' ? 'leftHand' : 'worldFloor',
    });
  } else if (canonicalId === 'ab-rollout' || n.includes('rollout') || n.includes('ab-wheel') || n.includes('ab wheel')) {
    props.push({ type: 'ab_wheel', attachTo: 'twoHandsCenter' });
  } else if (n.includes('jump rope') || (n.includes('rope') && !n.includes('pushdown') && !n.includes('curl') && !n.includes('extension'))) {
    props.push({ type: 'jump_rope', attachTo: 'twoHandsBar' });
  } else if (n.includes('farmer') || n.includes('suitcase') || n.includes('carry')) {
    props.push({
      type: n.includes('suitcase') ? 'dumbbell_single' : 'dumbbell_pair',
      attachTo: n.includes('suitcase') ? 'rightHand' : 'leftHand',
    });
  } else if (
    canonicalId === 'overhead-press' ||
    canonicalId === 'bicep-curl' ||
    canonicalId === 'lateral-raise' ||
    canonicalId === 'tricep-extension' ||
    canonicalId === 'row' ||
    canonicalId === 'chest-supported-row'
  ) {
    // Implicit gym/home free-weight movements default to dumbbells unless bodyweight-only
    if (!n.includes('bodyweight') && !n.includes('inverted') && !n.includes('pike') && !n.includes('shadow')) {
      props.push({
        type: isSingleArm ? 'dumbbell_single' : 'dumbbell_pair',
        attachTo: isSingleArm ? 'rightHand' : 'leftHand',
      });
      isAmbiguous = true;
    }
  }

  if (props.length === 0) {
    props.push({ type: 'none', attachTo: 'worldFloor' });
  }

  const primary = props.find((p) => p.type !== 'none')?.type ?? 'none';
  return {
    props,
    primaryLabel: primary,
    isAmbiguous,
  };
}
