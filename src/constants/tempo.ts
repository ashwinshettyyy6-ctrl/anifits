import { resolveWorkoutMovement, WorkoutMovementType } from '../components/Model3DViewer';

export type TempoOption = 'slow' | 'normal' | 'fast';

export const TEMPO_SECONDS: Record<TempoOption, number> = {
  slow: 4,
  normal: 3,
  fast: 2,
};

export const TEMPO_LABELS: Record<TempoOption, { label: string; sub: string }> = {
  slow: { label: 'Slow', sub: '4s / rep' },
  normal: { label: 'Normal', sub: '3s / rep' },
  fast: { label: 'Fast', sub: '2s / rep' },
};

export interface MovementTempoRule {
  allowed: TempoOption[];
  reason?: string;
}

export const MOVEMENT_TEMPO_RULES: Record<WorkoutMovementType, MovementTempoRule> = {
  idle: { allowed: [] },
  plank: { allowed: [] },
  jumpingjack: {
    allowed: ['slow', 'normal'],
    reason: 'Fast disabled for plyo & high-impact moves',
  },
  lunge: {
    allowed: ['slow', 'normal'],
    reason: 'Fast disabled for balance & joint control',
  },
  squat: { allowed: ['slow', 'normal', 'fast'] },
  pushup: { allowed: ['slow', 'normal', 'fast'] },
  situp: { allowed: ['slow', 'normal', 'fast'] },
  generic: { allowed: ['slow', 'normal', 'fast'] },
};

function isPlyometricExercise(exerciseName: string): boolean {
  const n = exerciseName.toLowerCase();
  return (
    n.includes('burpee') ||
    n.includes('plyo') ||
    n.includes('clap') ||
    n.includes('jump') ||
    n.includes('hop') ||
    n.includes('broad')
  );
}

export interface TempoPolicy {
  showControls: boolean;
  allowed: TempoOption[];
  disabledReason?: string;
}

export function getTempoPolicy(exerciseName: string, isHold: boolean): TempoPolicy {
  if (isHold) {
    return { showControls: false, allowed: [] };
  }

  const movement = resolveWorkoutMovement(exerciseName);
  const rule = MOVEMENT_TEMPO_RULES[movement] ?? MOVEMENT_TEMPO_RULES.generic;

  if (rule.allowed.length === 0) {
    return { showControls: false, allowed: [] };
  }

  if (isPlyometricExercise(exerciseName) && rule.allowed.includes('fast')) {
    return {
      showControls: true,
      allowed: rule.allowed.filter((t) => t !== 'fast'),
      disabledReason: 'Fast disabled for plyo moves',
    };
  }

  return {
    showControls: true,
    allowed: rule.allowed,
    disabledReason: rule.reason,
  };
}

export function getNearestAllowedTempo(
  preferred: TempoOption,
  allowed: TempoOption[]
): TempoOption {
  if (allowed.length === 0) return 'normal';
  if (allowed.includes(preferred)) return preferred;
  if (preferred === 'fast' && allowed.includes('normal')) return 'normal';
  return allowed[allowed.length - 1];
}
