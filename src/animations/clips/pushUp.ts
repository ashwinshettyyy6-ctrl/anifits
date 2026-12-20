import { ExerciseClip, MannequinPose, NEUTRAL_POSE } from '../types';

const PUSHUP_BASE: MannequinPose = {
  ...NEUTRAL_POSE,
  pelvisRotX: 1.24,
  torsoRotX: 0.04,
  headRotX: -0.82,
  shoulderLRotX: -1.32,
  shoulderLRotZ: 0.16,
  elbowLRotX: -0.08,
  shoulderRRotX: -1.32,
  shoulderRRotZ: -0.16,
  elbowRRotX: -0.08,
  hipLRotX: 0.04,
  hipLRotZ: 0.05,
  kneeLRotX: 0.06,
  ankleLRotX: 0.24,
  hipRRotX: 0.04,
  hipRRotZ: -0.05,
  kneeRRotX: 0.06,
  ankleRRotX: 0.24,
};

const MID_ECCENTRIC: Partial<MannequinPose> = {
  pelvisRotX: 1.36,
  headRotX: -0.92,
  shoulderLRotX: -0.96,
  shoulderLRotZ: 0.28,
  elbowLRotX: -0.92,
  shoulderRRotX: -0.96,
  shoulderRRotZ: -0.28,
  elbowRRotX: -0.92,
};

const BOTTOM_POSE: Partial<MannequinPose> = {
  pelvisRotX: 1.4,
  headRotX: -0.96,
  shoulderLRotX: -0.78,
  shoulderLRotZ: 0.36,
  elbowLRotX: -1.45,
  shoulderRRotX: -0.78,
  shoulderRRotZ: -0.36,
  elbowRRotX: -1.45,
};

const MID_CONCENTRIC: Partial<MannequinPose> = {
  pelvisRotX: 1.35,
  headRotX: -0.9,
  shoulderLRotX: -0.98,
  shoulderLRotZ: 0.26,
  elbowLRotX: -0.86,
  shoulderRRotX: -0.98,
  shoulderRRotZ: -0.26,
  elbowRRotX: -0.86,
};

export const pushUpClip: ExerciseClip = {
  id: 'push-up',
  name: 'Push-up',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: PUSHUP_BASE,
  jointRangesSummary: 'Pelvis pitch 1.24..1.48 rad | Elbow -0.08..-1.72 rad | Shoulder -1.32..-0.58 rad',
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

const RING_PUSHUP_BASE: MannequinPose = {
  ...NEUTRAL_POSE,
  pelvisRotX: 0.94,
  torsoRotX: 0.04,
  headRotX: -0.64,
  shoulderLRotX: -1.16,
  shoulderLRotZ: 0.18,
  elbowLRotX: -0.08,
  shoulderRRotX: -1.16,
  shoulderRRotZ: -0.18,
  elbowRRotX: -0.08,
  hipLRotX: 0.02,
  hipLRotZ: 0.05,
  kneeLRotX: 0.04,
  ankleLRotX: 0.18,
  hipRRotX: 0.02,
  hipRRotZ: -0.05,
  kneeRRotX: 0.04,
  ankleRRotX: 0.18,
};

const RING_MID: Partial<MannequinPose> = {
  pelvisRotX: 1.06,
  headRotX: -0.72,
  shoulderLRotX: -0.88,
  shoulderLRotZ: 0.32,
  elbowLRotX: -0.88,
  shoulderRRotX: -0.88,
  shoulderRRotZ: -0.32,
  elbowRRotX: -0.88,
};

const RING_BOTTOM: Partial<MannequinPose> = {
  pelvisRotX: 1.16,
  headRotX: -0.8,
  shoulderLRotX: -0.6,
  shoulderLRotZ: 0.42,
  elbowLRotX: -1.52,
  shoulderRRotX: -0.6,
  shoulderRRotZ: -0.42,
  elbowRRotX: -1.52,
};

export const ringPushUpClip: ExerciseClip = {
  id: 'ring-push-up',
  name: 'Ring Push-up',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: RING_PUSHUP_BASE,
  jointRangesSummary: 'Suspended Rings Push-up: Pelvis pitch 0.94..1.16 | Elbow -0.08..-1.52 rad',
  keyframes: [
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: RING_MID, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: RING_BOTTOM, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: RING_BOTTOM, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: RING_MID, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    { t: 1.225, label: 'mid-eccentric-2', pose: RING_MID, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: RING_BOTTOM, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: RING_BOTTOM, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: RING_MID, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};

const INCLINE_PUSHUP_BASE: MannequinPose = {
  ...NEUTRAL_POSE,
  pelvisRotX: 0.72,
  torsoRotX: 0.04,
  headRotX: -0.45,
  shoulderLRotX: -1.08,
  shoulderLRotZ: 0.16,
  elbowLRotX: -0.1,
  shoulderRRotX: -1.08,
  shoulderRRotZ: -0.16,
  elbowRRotX: -0.1,
  hipLRotX: 0.02,
  kneeLRotX: 0.04,
  ankleLRotX: 0.16,
  hipRRotX: 0.02,
  kneeRRotX: 0.04,
  ankleRRotX: 0.16,
};

const INCLINE_MID: Partial<MannequinPose> = {
  pelvisRotX: 0.84,
  headRotX: -0.54,
  shoulderLRotX: -0.82,
  shoulderLRotZ: 0.28,
  elbowLRotX: -0.88,
  shoulderRRotX: -0.82,
  shoulderRRotZ: -0.28,
  elbowRRotX: -0.88,
};

const INCLINE_BOTTOM: Partial<MannequinPose> = {
  pelvisRotX: 0.94,
  headRotX: -0.62,
  shoulderLRotX: -0.56,
  shoulderLRotZ: 0.36,
  elbowLRotX: -1.52,
  shoulderRRotX: -0.56,
  shoulderRRotZ: -0.36,
  elbowRRotX: -1.52,
};

export const inclinePushUpClip: ExerciseClip = {
  id: 'incline-push-up',
  name: 'Incline Push-up',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: INCLINE_PUSHUP_BASE,
  jointRangesSummary: 'Incline Table Push-up: Pelvis pitch 0.72..0.94 | Elbow -0.10..-1.52 rad',
  keyframes: [
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: INCLINE_MID, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: INCLINE_BOTTOM, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: INCLINE_BOTTOM, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: INCLINE_MID, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    { t: 1.225, label: 'mid-eccentric-2', pose: INCLINE_MID, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: INCLINE_BOTTOM, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: INCLINE_BOTTOM, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: INCLINE_MID, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};

const PIKE_BASE: MannequinPose = {
  ...NEUTRAL_POSE,
  pelvisRotX: 2.08,
  torsoRotX: 0.04,
  headRotX: -0.25,
  shoulderLRotX: -2.65,
  shoulderLRotZ: 0.16,
  elbowLRotX: -0.08,
  shoulderRRotX: -2.65,
  shoulderRRotZ: -0.16,
  elbowRRotX: -0.08,
  hipLRotX: -1.32,
  hipLRotZ: 0.06,
  kneeLRotX: 0.08,
  ankleLRotX: 0.18,
  hipRRotX: -1.32,
  hipRRotZ: -0.06,
  kneeRRotX: 0.08,
  ankleRRotX: 0.18,
};

const PIKE_MID: Partial<MannequinPose> = {
  pelvisRotX: 2.12,
  shoulderLRotX: -2.28,
  shoulderLRotZ: 0.28,
  elbowLRotX: -0.82,
  shoulderRRotX: -2.28,
  shoulderRRotZ: -0.28,
  elbowRRotX: -0.82,
};

const PIKE_BOTTOM: Partial<MannequinPose> = {
  pelvisRotX: 2.16,
  shoulderLRotX: -1.92,
  shoulderLRotZ: 0.36,
  elbowLRotX: -1.52,
  shoulderRRotX: -1.92,
  shoulderRRotZ: -0.36,
  elbowRRotX: -1.52,
};

export const pikePushUpClip: ExerciseClip = {
  id: 'pike-push-up',
  name: 'Pike Push-up',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: PIKE_BASE,
  jointRangesSummary: 'Inverted-V Pike (Pelvis 2.08, Hip -1.32) | Elbow -0.08..-1.52 rad',
  keyframes: [
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: PIKE_MID, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: PIKE_BOTTOM, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: PIKE_BOTTOM, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: PIKE_MID, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    { t: 1.225, label: 'mid-eccentric-2', pose: PIKE_MID, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: PIKE_BOTTOM, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: PIKE_BOTTOM, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: PIKE_MID, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};

const DIAMOND_BASE: MannequinPose = {
  ...PUSHUP_BASE,
  shoulderLRotX: -1.34,
  shoulderLRotZ: -0.26,
  elbowLRotX: -0.08,
  shoulderRRotX: -1.34,
  shoulderRRotZ: 0.26,
  elbowRRotX: -0.08,
};

const DIAMOND_MID: Partial<MannequinPose> = {
  pelvisRotX: 1.36,
  headRotX: -0.92,
  shoulderLRotX: -0.98,
  shoulderLRotY: -0.18,
  shoulderLRotZ: -0.32,
  elbowLRotX: -0.92,
  shoulderRRotX: -0.98,
  shoulderRRotY: 0.18,
  shoulderRRotZ: 0.32,
  elbowRRotX: -0.92,
};

const DIAMOND_BOTTOM: Partial<MannequinPose> = {
  pelvisRotX: 1.42,
  headRotX: -0.96,
  shoulderLRotX: -0.74,
  shoulderLRotY: -0.3,
  shoulderLRotZ: -0.38,
  elbowLRotX: -1.52,
  shoulderRRotX: -0.74,
  shoulderRRotY: 0.3,
  shoulderRRotZ: 0.38,
  elbowRRotX: -1.52,
};

export const diamondPushUpClip: ExerciseClip = {
  id: 'diamond-push-up',
  name: 'Diamond Push-up',
  motionType: 'reps',
  lockFootToFloor: true,
  basePose: DIAMOND_BASE,
  jointRangesSummary: 'Close-Grip Diamond Hands (ShoulderZ ∓0.26) | Elbow -0.08..-1.52 rad',
  keyframes: [
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: DIAMOND_MID, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: DIAMOND_BOTTOM, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: DIAMOND_BOTTOM, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: DIAMOND_MID, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    { t: 1.225, label: 'mid-eccentric-2', pose: DIAMOND_MID, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: DIAMOND_BOTTOM, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: DIAMOND_BOTTOM, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: DIAMOND_MID, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ],
};
