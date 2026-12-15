import { ExerciseClip, MannequinPose, NEUTRAL_POSE } from '../types';

const HINGE_BASE: MannequinPose = {
  ...NEUTRAL_POSE,
  torsoRotX: 0.04,
  headRotX: -0.04,
  shoulderLRotX: -0.1,
  shoulderLRotZ: 0.08,
  elbowLRotX: -0.12,
  shoulderRRotX: -0.1,
  shoulderRRotZ: -0.08,
  elbowRRotX: -0.12,
  hipLRotX: -0.08,
  hipLRotZ: 0.06,
  kneeLRotX: 0.16,
  ankleLRotX: -0.08,
  hipRRotX: -0.08,
  hipRRotZ: -0.06,
  kneeRRotX: 0.16,
  ankleRRotX: -0.08,
};

const MID_ECCENTRIC: Partial<MannequinPose> = {
  pelvisPosZ: -0.05,
  torsoRotX: 0.56,
  headRotX: -0.4,
  shoulderLRotX: -0.62,
  elbowLRotX: -0.1,
  shoulderRRotX: -0.62,
  elbowRRotX: -0.1,
  hipLRotX: -0.7,
  kneeLRotX: 0.28,
  ankleLRotX: -0.06,
  hipRRotX: -0.7,
  kneeRRotX: 0.28,
  ankleRRotX: -0.06,
};

const BOTTOM_POSE: Partial<MannequinPose> = {
  pelvisPosZ: -0.09,
  torsoRotX: 1.06,
  headRotX: -0.74,
  shoulderLRotX: -1.08,
  elbowLRotX: -0.08,
  shoulderRRotX: -1.08,
  elbowRRotX: -0.08,
  hipLRotX: -1.26,
  kneeLRotX: 0.34,
  ankleLRotX: -0.06,
  hipRRotX: -1.26,
  kneeRRotX: 0.34,
  ankleRRotX: -0.06,
};

const MID_CONCENTRIC: Partial<MannequinPose> = {
  pelvisPosZ: -0.04,
  torsoRotX: 0.52,
  headRotX: -0.36,
  shoulderLRotX: -0.58,
  elbowLRotX: -0.1,
  shoulderRRotX: -0.58,
  elbowRRotX: -0.1,
  hipLRotX: -0.64,
  kneeLRotX: 0.26,
  ankleLRotX: -0.06,
  hipRRotX: -0.64,
  kneeRRotX: 0.26,
  ankleRRotX: -0.06,
};

export const hipHingeClip: ExerciseClip = {
  id: 'hip-hinge',
  name: 'Hip Hinge / RDL',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: HINGE_BASE,
  jointRangesSummary: 'Torso 0.04..1.06 rad | Hip -0.08..-1.26 rad | Knee 0.16..0.34 rad | Shoulder -0.10..-1.08 rad',
  keyframes: [
    // Rep 1
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: MID_ECCENTRIC, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: BOTTOM_POSE, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: BOTTOM_POSE, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: MID_CONCENTRIC, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    // Rep 2
    { t: 1.225, label: 'mid-eccentric-2', pose: MID_ECCENTRIC, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: BOTTOM_POSE, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: BOTTOM_POSE, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: MID_CONCENTRIC, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};

// Unilateral Single-Leg RDL (stance leg = Left, trail leg = Right; player mirrors for second side)
const SL_RDL_BASE: MannequinPose = {
  ...HINGE_BASE,
  hipRRotX: 0.06,
  kneeRRotX: 0.14,
  ankleRRotX: 0.1,
};

const SL_MID: Partial<MannequinPose> = {
  torsoRotX: 0.54,
  headRotX: -0.4,
  shoulderLRotX: -0.58,
  shoulderRRotX: -0.58,
  hipLRotX: -0.62,
  kneeLRotX: 0.22,
  ankleLRotX: -0.08,
  hipRRotX: 0.56,
  kneeRRotX: 0.08,
  ankleRRotX: 0.14,
};

const SL_BOTTOM: Partial<MannequinPose> = {
  torsoRotX: 1.05,
  headRotX: -0.76,
  shoulderLRotX: -1.06,
  shoulderRRotX: -1.06,
  hipLRotX: -1.12,
  kneeLRotX: 0.26,
  ankleLRotX: -0.08,
  hipRRotX: 1.04,
  kneeRRotX: 0.06,
  ankleRRotX: 0.18,
};

export const singleLegRdlClip: ExerciseClip = {
  id: 'hip-hinge',
  name: 'Single-Leg RDL',
  motionType: 'unilateral',
  unilateral: true,
  lockFootToFloor: true,
  basePose: SL_RDL_BASE,
  jointRangesSummary: 'Stance Hip -0.08..-1.12 rad | Trail Hip +0.06..+1.04 rad | Torso 0.04..1.05 rad | Pelvis level',
  keyframes: [
    // Rep 1
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: SL_MID, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: SL_BOTTOM, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: SL_BOTTOM, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: SL_MID, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    // Rep 2
    { t: 1.225, label: 'mid-eccentric-2', pose: SL_MID, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: SL_BOTTOM, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: SL_BOTTOM, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: SL_MID, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};
