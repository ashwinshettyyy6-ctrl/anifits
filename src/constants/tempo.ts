export type TempoOption = 'slow' | 'normal' | 'fast';

export type TempoPhaseName = 'eccentric' | 'bottomPause' | 'concentric' | 'topPause';

export interface TempoConfig {
  id: TempoOption;
  label: string;
  eccentric: number;
  bottomPause: number;
  concentric: number;
  topPause: number;
}

export const TEMPO_PRESETS: Record<TempoOption, TempoConfig> = {
  slow: {
    id: 'slow',
    label: 'Slow',
    eccentric: 2.0,
    bottomPause: 0.5,
    concentric: 1.2,
    topPause: 0.3,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    eccentric: 1.4,
    bottomPause: 0.3,
    concentric: 1.0,
    topPause: 0.3,
  },
  fast: {
    id: 'fast',
    label: 'Fast',
    eccentric: 0.9,
    bottomPause: 0.2,
    concentric: 0.7,
    topPause: 0.2,
  },
};

export const TEMPO_OPTIONS: TempoOption[] = ['slow', 'normal', 'fast'];

export function getTempoConfig(tempo: TempoOption = 'normal'): TempoConfig {
  return TEMPO_PRESETS[tempo] ?? TEMPO_PRESETS.normal;
}

export function getTempoRepSeconds(tempo: TempoOption = 'normal'): number {
  const cfg = getTempoConfig(tempo);
  return cfg.eccentric + cfg.bottomPause + cfg.concentric + cfg.topPause;
}

export interface TempoPhaseSample {
  phaseName: TempoPhaseName;
  /** Normalized progress within the current phase [0, 1] */
  phaseProgress: number;
  /** Normalized mechanical curve value [0, 1] where 0 = start/top, 1 = bottom/peak */
  depth: number;
  /** Rep-level normalized time [0, 1) mapped cleanly to keyframe timeline:
   * 0.00 = start, 0.45 = bottom, 0.55 = end of bottomPause, 0.90 = top, 1.00 = end of topPause */
  canonicalT: number;
}

/**
 * Maps a normalized rep clock [0, 1) through the tempo's eccentric / bottomPause /
 * concentric / topPause phase durations so animation timing matches the prescribed tempo.
 */
export function sampleTempoPhase(tempo: TempoOption, repProgress01: number): TempoPhaseSample {
  const cfg = getTempoConfig(tempo);
  const total = cfg.eccentric + cfg.bottomPause + cfg.concentric + cfg.topPause;
  const p = ((repProgress01 % 1) + 1) % 1;
  const elapsed = p * total;

  const t1 = cfg.eccentric;
  const t2 = t1 + cfg.bottomPause;
  const t3 = t2 + cfg.concentric;

  if (elapsed < t1) {
    const u = t1 > 0 ? elapsed / t1 : 1;
    return {
      phaseName: 'eccentric',
      phaseProgress: u,
      depth: u,
      canonicalT: u * 0.45,
    };
  }
  if (elapsed < t2) {
    const u = cfg.bottomPause > 0 ? (elapsed - t1) / cfg.bottomPause : 1;
    return {
      phaseName: 'bottomPause',
      phaseProgress: u,
      depth: 1,
      canonicalT: 0.45 + u * 0.1,
    };
  }
  if (elapsed < t3) {
    const u = cfg.concentric > 0 ? (elapsed - t2) / cfg.concentric : 1;
    return {
      phaseName: 'concentric',
      phaseProgress: u,
      depth: 1 - u,
      canonicalT: 0.55 + u * 0.35,
    };
  }
  const u = cfg.topPause > 0 ? (elapsed - t3) / cfg.topPause : 1;
  return {
    phaseName: 'topPause',
    phaseProgress: u,
    depth: 0,
    canonicalT: 0.9 + u * 0.1,
  };
}
