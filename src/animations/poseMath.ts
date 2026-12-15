import { EasingName, ExerciseClip, MannequinPose, NEUTRAL_POSE } from './types';

export function applyEasing(u: number, ease: EasingName = 'easeInOut'): number {
  const x = Math.max(0, Math.min(1, u));
  switch (ease) {
    case 'easeIn':
      return x * x * (2 - x * 0.5) / 1.5; // smooth quadratic-ish entry
    case 'easeOut':
      return 1 - Math.pow(1 - x, 3);
    case 'smoothstep':
      return x * x * (3 - 2 * x);
    case 'easeInOut':
    default:
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
}

const POSE_KEYS = Object.keys(NEUTRAL_POSE) as (keyof MannequinPose)[];

/**
 * Evaluates a clip at normalized 2-rep time t2 in [0, 2] directly into `outPose`
 * without allocating objects on the render thread.
 */
export function evaluateClipInto(
  clip: ExerciseClip,
  t2: number,
  outPose: MannequinPose,
  mirrorSides: boolean = false,
  breathingTimeSec: number = 0
): void {
  const kfs = clip.keyframes;
  const base = clip.basePose;

  if (!kfs || kfs.length === 0) {
    for (let i = 0; i < POSE_KEYS.length; i++) {
      const k = POSE_KEYS[i];
      outPose[k] = base[k];
    }
  } else {
    const wrapped = ((t2 % 2) + 2) % 2;
    let idxA = 0;
    let idxB = kfs.length - 1;

    if (wrapped <= kfs[0].t) {
      idxA = 0;
      idxB = 0;
    } else if (wrapped >= kfs[kfs.length - 1].t) {
      idxA = kfs.length - 1;
      idxB = kfs.length - 1;
    } else {
      for (let i = 0; i < kfs.length - 1; i++) {
        if (wrapped >= kfs[i].t && wrapped <= kfs[i + 1].t) {
          idxA = i;
          idxB = i + 1;
          break;
        }
      }
    }

    const kfA = kfs[idxA];
    const kfB = kfs[idxB];
    const span = kfB.t - kfA.t;
    const rawU = span > 1e-5 ? (wrapped - kfA.t) / span : 0;
    const alpha = applyEasing(rawU, kfB.ease ?? 'easeInOut');

    for (let i = 0; i < POSE_KEYS.length; i++) {
      const key = POSE_KEYS[i];
      const a = kfA.pose[key] ?? base[key];
      const b = kfB.pose[key] ?? base[key];
      outPose[key] = a + (b - a) * alpha;
    }
  }

  // Subtle breathing for holds/stretches or top pauses
  if (clip.motionType === 'hold' && clip.breathingAmplitude) {
    const breath = Math.sin(breathingTimeSec * 2.2) * clip.breathingAmplitude;
    outPose.torsoRotX += breath * 0.4;
    outPose.shoulderLRotZ += breath * 0.35;
    outPose.shoulderRRotZ -= breath * 0.35;
  }

  if (mirrorSides) {
    swapPoseSidesInPlace(outPose);
  }
}

function swapPair(p: MannequinPose, a: keyof MannequinPose, b: keyof MannequinPose, negate: boolean = false) {
  const tmp = p[a];
  p[a] = negate ? -p[b] : p[b];
  p[b] = negate ? -tmp : tmp;
}

export function swapPoseSidesInPlace(p: MannequinPose): void {
  p.pelvisPosX = -p.pelvisPosX;
  p.pelvisRotY = -p.pelvisRotY;
  p.pelvisRotZ = -p.pelvisRotZ;
  p.torsoRotY = -p.torsoRotY;
  p.torsoRotZ = -p.torsoRotZ;
  p.headRotY = -p.headRotY;
  p.headRotZ = -p.headRotZ;

  swapPair(p, 'shoulderLRotX', 'shoulderRRotX', false);
  swapPair(p, 'shoulderLRotY', 'shoulderRRotY', true);
  swapPair(p, 'shoulderLRotZ', 'shoulderRRotZ', true);
  swapPair(p, 'elbowLRotX', 'elbowRRotX', false);

  swapPair(p, 'hipLRotX', 'hipRRotX', false);
  swapPair(p, 'hipLRotY', 'hipRRotY', true);
  swapPair(p, 'hipLRotZ', 'hipRRotZ', true);
  swapPair(p, 'kneeLRotX', 'kneeRRotX', false);
  swapPair(p, 'ankleLRotX', 'ankleRRotX', false);
}
