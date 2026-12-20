export type MotionType = 'reps' | 'unilateral' | 'hold' | 'gait';

export type WorldAnchor =
  | 'floorFeet'
  | 'benchSupine'
  | 'benchSeated'
  | 'matSupine'
  | 'pullupBar'
  | 'dipBars';

export type EasingName = 'easeInOut' | 'easeOut' | 'easeIn' | 'smoothstep';

export type CanonicalClipId =
  | 'squat'
  | 'goblet-squat'
  | 'back-squat'
  | 'split-squat'
  | 'step-up'
  | 'cossack-squat'
  | 'lunge'
  | 'side-lunge'
  | 'hip-hinge'
  | 'swing'
  | 'glute-bridge'
  | 'calf-raise'
  | 'leg-extension'
  | 'leg-curl'
  | 'push-up'
  | 'incline-push-up'
  | 'ring-push-up'
  | 'pike-push-up'
  | 'diamond-push-up'
  | 'bench-press'
  | 'incline-db-press'
  | 'chest-fly'
  | 'cable-chest-fly'
  | 'dip'
  | 'overhead-press'
  | 'arnold-press'
  | 'lateral-raise'
  | 'row'
  | 'single-arm-cable-row'
  | 'chest-supported-row'
  | 'face-pull'
  | 'backpack-row'
  | 'pulldown'
  | 'pull-up'
  | 'bicep-curl'
  | 'tricep-extension'
  | 'sit-up'
  | 'cable-crunch'
  | 'leg-raise'
  | 'hanging-knee-raise'
  | 'mountain-climber'
  | 'plank-tap'
  | 'bird-dog'
  | 'dead-bug'
  | 'flutter-kicks'
  | 'prone-back-ext'
  | 'ab-rollout'
  | 'rotation-chop'
  | 'pallof-press'
  | 'jumping-jack'
  | 'burpee'
  | 'broad-jump'
  | 'rowing-erg'
  | 'sled-push'
  | 'plank-hold'
  | 'hollow-hold'
  | 'wall-sit-hold'
  | 'carry-gait'
  | 'walk-gait'
  | 'stretch-hold'
  | 'shadowboxing';

export interface Vec3Pose {
  x: number;
  y: number;
  z: number;
}

/**
 * Character-independent joint rotation & root pose for the shared procedural skeleton.
 * All angles are in radians; pelvis.y/z are in mannequin height units (total height ~1.72m).
 *
 * Sign conventions (right-handed, character facing +Z):
 * - torso.x > 0 leans torso forward; torso.x < 0 extends back
 * - head.x < 0 tilts head up to maintain forward gaze when torso leans forward
 * - shoulder.x < 0 raises arm forward/overhead; shoulder.x > 0 extends arm behind
 * - shoulderL.z > 0 abducts left arm outward; shoulderR.z < 0 abducts right arm outward
 * - elbow.x < 0 flexes forearm toward upper arm
 * - hip.x < 0 flexes thigh forward/up; hip.x > 0 extends leg behind
 * - knee.x > 0 flexes lower leg backward
 * - ankle.x < 0 dorsiflexes foot upward; ankle.x > 0 plantarflexes toes down
 */
export interface MannequinPose {
  pelvisPosX: number;
  pelvisPosY: number;
  pelvisPosZ: number;
  pelvisRotX: number;
  pelvisRotY: number;
  pelvisRotZ: number;

  torsoRotX: number;
  torsoRotY: number;
  torsoRotZ: number;

  headRotX: number;
  headRotY: number;
  headRotZ: number;

  shoulderLRotX: number;
  shoulderLRotY: number;
  shoulderLRotZ: number;
  elbowLRotX: number;

  shoulderRRotX: number;
  shoulderRRotY: number;
  shoulderRRotZ: number;
  elbowRRotX: number;

  hipLRotX: number;
  hipLRotY: number;
  hipLRotZ: number;
  kneeLRotX: number;
  ankleLRotX: number;

  hipRRotX: number;
  hipRRotY: number;
  hipRRotZ: number;
  kneeRRotX: number;
  ankleRRotX: number;
}

export const NEUTRAL_POSE: MannequinPose = {
  pelvisPosX: 0,
  pelvisPosY: 0,
  pelvisPosZ: 0,
  pelvisRotX: 0,
  pelvisRotY: 0,
  pelvisRotZ: 0,
  torsoRotX: 0,
  torsoRotY: 0,
  torsoRotZ: 0,
  headRotX: 0,
  headRotY: 0,
  headRotZ: 0,
  shoulderLRotX: -0.06,
  shoulderLRotY: 0,
  shoulderLRotZ: 0.1,
  elbowLRotX: -0.14,
  shoulderRRotX: -0.06,
  shoulderRRotY: 0,
  shoulderRRotZ: -0.1,
  elbowRRotX: -0.14,
  hipLRotX: -0.04,
  hipLRotY: 0,
  hipLRotZ: 0.04,
  kneeLRotX: 0.06,
  ankleLRotX: -0.02,
  hipRRotX: -0.04,
  hipRRotY: 0,
  hipRRotZ: -0.04,
  kneeRRotX: 0.06,
  ankleRRotX: -0.02,
};

export interface PoseKeyframe {
  /** Normalized time in [0, 2] for 2-rep clips (where t=0 and t=2 are identical).
   * For single-rep canonical timeline [0, 1], rep 1 is [0, 1] and rep 2 is [1, 2]. */
  t: number;
  label: string;
  pose: Partial<MannequinPose>;
  ease?: EasingName;
}

export interface ExerciseClip {
  id: CanonicalClipId;
  name: string;
  motionType: MotionType;
  /** True if the clip expects unilateral side-switching (left/right mirror) */
  unilateral?: boolean;
  /** Whether the floor contact solver should pin the lowest foot at y = 0 */
  lockFootToFloor?: boolean;
  /** World contact/anchor mode for lying, seated, or bar-suspended exercises */
  worldAnchor?: WorldAnchor;
  /** For holds: subtle breathing amplitude (0..0.05) */
  breathingAmplitude?: number;
  /** Base stance pose (used as default for omitted joints and static fallback) */
  basePose: MannequinPose;
  /** Ordered keyframes spanning t = 0 .. 2 (t = 0 and t = 2 must match) */
  keyframes: PoseKeyframe[];
  /** Metadata for verification table */
  jointRangesSummary: string;
}

export const FALLBACK_STATIC_POSE: MannequinPose = {
  ...NEUTRAL_POSE,
  torsoRotX: 0.04,
  shoulderLRotX: -0.18,
  shoulderLRotZ: 0.14,
  elbowLRotX: -0.35,
  shoulderRRotX: -0.18,
  shoulderRRotZ: -0.14,
  elbowRRotX: -0.35,
  hipLRotX: -0.06,
  kneeLRotX: 0.1,
  ankleLRotX: -0.04,
  hipRRotX: -0.06,
  kneeRRotX: 0.1,
  ankleRRotX: -0.04,
};
