import { useEffect, useMemo, useRef, useState } from 'react';
import { TempoOption, getTempoRepSeconds, sampleTempoPhase } from '../constants/tempo';
import { resolveExerciseMotion, ResolvedExerciseMotion } from './exerciseRegistry';
import { evaluateClipInto } from './poseMath';
import { FALLBACK_STATIC_POSE, MannequinPose } from './types';

export interface UseExerciseAnimationParams {
  exerciseId: string;
  characterId: string;
  totalReps: number;
  tempo: TempoOption;
  isPlaying: boolean;
  isPaused: boolean;
  isTimed?: boolean;
  onRepIncrement?: (repsCompleted: number, side: 'left' | 'right' | null) => void;
  onHoldTick?: (secondsElapsed: number) => void;
  onComplete?: () => void;
}

export interface UseExerciseAnimationResult {
  poseRef: React.MutableRefObject<MannequinPose>;
  resolved: ResolvedExerciseMotion;
  hasImplementedClip: boolean;
  currentRep: number;
  activeSide: 'left' | 'right' | null;
  phaseLabel: string;
}

const warnedMissing = new Set<string>();

export function useExerciseAnimation({
  exerciseId,
  characterId,
  totalReps,
  tempo,
  isPlaying,
  isPaused,
  isTimed = false,
  onRepIncrement,
  onHoldTick,
  onComplete,
}: UseExerciseAnimationParams): UseExerciseAnimationResult {
  const resolved = useMemo(() => resolveExerciseMotion(exerciseId), [exerciseId]);
  const hasImplementedClip = resolved.clip !== null;

  const poseRef = useRef<MannequinPose>({ ...FALLBACK_STATIC_POSE });
  const [currentRep, setCurrentRep] = useState(0);
  const [activeSide, setActiveSide] = useState<'left' | 'right' | null>(
    resolved.unilateral ? 'left' : null
  );
  const [phaseLabel, setPhaseLabel] = useState<string>('ready');

  const callbacksRef = useRef({ onRepIncrement, onHoldTick, onComplete });
  callbacksRef.current = { onRepIncrement, onHoldTick, onComplete };

  // Preload / reset pose when exerciseId or characterId changes
  useEffect(() => {
    if (!resolved.clip && !warnedMissing.has(exerciseId)) {
      warnedMissing.add(exerciseId);
      console.warn(
        `[ExerciseAnimation] No animation clip implemented yet for "${exerciseId}" (canonical: ${
          resolved.canonicalId ?? 'unmatched'
        }). Using static fallback pose.`
      );
    }

    if (resolved.clip) {
      evaluateClipInto(resolved.clip, 0, poseRef.current, false, 0);
    } else {
      Object.assign(poseRef.current, FALLBACK_STATIC_POSE);
    }

    setCurrentRep(0);
    setActiveSide(resolved.unilateral ? 'left' : null);
    setPhaseLabel('ready');
  }, [exerciseId, characterId, resolved]);

  const tempoRef = useRef(tempo);
  tempoRef.current = tempo;
  const totalRepsRef = useRef(Math.max(1, totalReps));
  totalRepsRef.current = Math.max(1, totalReps);
  const isTimedRef = useRef(isTimed);
  isTimedRef.current = isTimed;
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  useEffect(() => {
    if (!isPlaying) return;

    let rafId: number | null = null;
    let lastMs = performance.now();
    let activeElapsedSec = 0;
    let repClockSec = 0;
    let completedReps = 0;
    let currentSide: 'left' | 'right' | null = resolved.unilateral ? 'left' : null;
    let lastHoldWholeSec = 0;
    let lastPhaseReported = '';
    let finished = false;

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastMs) / 1000));
      lastMs = now;

      if (!isPausedRef.current && !finished) {
        activeElapsedSec += dt;

        const treatAsTimed =
          isTimedRef.current || resolved.motionType === 'hold' || resolved.motionType === 'gait';

        if (treatAsTimed) {
          if (resolved.clip) {
            let loopT = 0;
            if (resolved.motionType === 'gait') {
              loopT = (activeElapsedSec * 0.85) % 2;
            } else if (resolved.motionType === 'reps') {
              const repDur = getTempoRepSeconds(tempoRef.current);
              loopT = ((activeElapsedSec / repDur) % 2);
            }
            evaluateClipInto(resolved.clip, loopT, poseRef.current, false, activeElapsedSec);
          } else {
            // Subtle breathing on static fallback pose
            Object.assign(poseRef.current, FALLBACK_STATIC_POSE);
            poseRef.current.torsoRotX += Math.sin(activeElapsedSec * 2.2) * 0.015;
          }

          const wholeSec = Math.floor(activeElapsedSec);
          if (wholeSec > lastHoldWholeSec) {
            lastHoldWholeSec = wholeSec;
            callbacksRef.current.onHoldTick?.(wholeSec);
            if (wholeSec >= totalRepsRef.current) {
              finished = true;
              callbacksRef.current.onComplete?.();
            }
          }
        } else {
          // Rep-based (bilateral or unilateral)
          const repDuration = getTempoRepSeconds(tempoRef.current);
          repClockSec += dt;

          while (repClockSec >= repDuration && !finished) {
            repClockSec -= repDuration;
            completedReps += 1;
            setCurrentRep(completedReps);
            callbacksRef.current.onRepIncrement?.(completedReps, currentSide);

            if (resolved.unilateral && completedReps >= totalRepsRef.current) {
              if (currentSide === 'left') {
                currentSide = 'right';
                completedReps = 0;
                setCurrentRep(0);
                setActiveSide('right');
              } else {
                finished = true;
                callbacksRef.current.onComplete?.();
              }
            } else if (!resolved.unilateral && completedReps >= totalRepsRef.current) {
              finished = true;
              callbacksRef.current.onComplete?.();
            }
          }

          if (!finished) {
            const repProgress01 = repDuration > 0 ? repClockSec / repDuration : 0;
            const tempoSample = sampleTempoPhase(tempoRef.current, repProgress01);

            if (tempoSample.phaseName !== lastPhaseReported) {
              lastPhaseReported = tempoSample.phaseName;
              setPhaseLabel(tempoSample.phaseName);
            }

            if (resolved.clip) {
              const repParity = completedReps % 2;
              const t2 = repParity + tempoSample.canonicalT;
              const mirror = resolved.unilateral && currentSide === 'right';
              evaluateClipInto(resolved.clip, t2, poseRef.current, mirror, activeElapsedSec);
            }
          }
        }
      }

      if (!finished) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, resolved]);

  return {
    poseRef,
    resolved,
    hasImplementedClip,
    currentRep,
    activeSide,
    phaseLabel,
  };
}
