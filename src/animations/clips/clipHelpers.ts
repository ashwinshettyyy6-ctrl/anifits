import {
  CanonicalClipId,
  ExerciseClip,
  MannequinPose,
  MotionType,
  PoseKeyframe,
  WorldAnchor,
} from '../types';

export interface SimpleRepClipConfig {
  id: CanonicalClipId;
  name: string;
  motionType?: MotionType;
  unilateral?: boolean;
  lockFootToFloor?: boolean;
  worldAnchor?: WorldAnchor;
  breathingAmplitude?: number;
  basePose: MannequinPose;
  midEccentric: Partial<MannequinPose>;
  bottom: Partial<MannequinPose>;
  midConcentric?: Partial<MannequinPose>;
  jointRangesSummary: string;
}

/**
 * Builds a seamless 2-rep ExerciseClip (t=0..2) where t=0 and t=2 are identical
 * and key poses align with sampleTempoPhase's canonicalT milestones:
 * 0.00 start, 0.225 mid-eccentric, 0.45 bottom, 0.55 bottom-pause,
 * 0.725 mid-concentric, 0.90 finish, 1.00 top-pause.
 */
export function buildTwoRepClip(cfg: SimpleRepClipConfig): ExerciseClip {
  const midCon = cfg.midConcentric ?? cfg.midEccentric;
  const keyframes: PoseKeyframe[] = [
    { t: 0.0, label: 'start', pose: {}, ease: 'easeInOut' },
    { t: 0.225, label: 'mid-eccentric', pose: cfg.midEccentric, ease: 'easeInOut' },
    { t: 0.45, label: 'bottom', pose: cfg.bottom, ease: 'easeInOut' },
    { t: 0.55, label: 'bottom-pause', pose: cfg.bottom, ease: 'smoothstep' },
    { t: 0.725, label: 'mid-concentric', pose: midCon, ease: 'easeOut' },
    { t: 0.9, label: 'finish-rep1', pose: {}, ease: 'easeOut' },
    { t: 1.0, label: 'top-pause-rep1', pose: {}, ease: 'smoothstep' },
    { t: 1.225, label: 'mid-eccentric-2', pose: cfg.midEccentric, ease: 'easeInOut' },
    { t: 1.45, label: 'bottom-2', pose: cfg.bottom, ease: 'easeInOut' },
    { t: 1.55, label: 'bottom-pause-2', pose: cfg.bottom, ease: 'smoothstep' },
    { t: 1.725, label: 'mid-concentric-2', pose: midCon, ease: 'easeOut' },
    { t: 1.9, label: 'finish-rep2', pose: {}, ease: 'easeOut' },
    { t: 2.0, label: 'loop-end', pose: {}, ease: 'smoothstep' },
  ];

  return {
    id: cfg.id,
    name: cfg.name,
    motionType: cfg.motionType ?? 'reps',
    unilateral: cfg.unilateral,
    lockFootToFloor: cfg.lockFootToFloor ?? true,
    worldAnchor: cfg.worldAnchor ?? 'floorFeet',
    breathingAmplitude: cfg.breathingAmplitude,
    basePose: cfg.basePose,
    keyframes,
    jointRangesSummary: cfg.jointRangesSummary,
  };
}
