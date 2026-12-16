import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  RUNNING_CONFIG,
  RunningArcTier,
  RunningMode,
} from '../constants/running';
import { getLocalDateKey, parseLocalDateKey } from './streakService';

export const RUNNING_STORAGE_KEY = 'anifit.running.v1';

export interface RunningSessionRecord {
  id: string;
  dateKey: string;
  createdAt: string;
  durationSeconds: number;
  distanceKm: number;
  steps: number;
  mode: RunningMode;
  tier: RunningArcTier;
  xpEarned: number;
}

export interface PersistedRunningStore {
  sessions: RunningSessionRecord[];
  selectedTier: RunningArcTier | null;
  safetyTipSeen: boolean;
}

const DEFAULT_STORE: PersistedRunningStore = {
  sessions: [],
  selectedTier: null,
  safetyTipSeen: false,
};

export async function readRunningStore(): Promise<PersistedRunningStore> {
  try {
    const raw = await AsyncStorage.getItem(RUNNING_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STORE };
    const parsed = JSON.parse(raw);
    return {
      sessions: Array.isArray(parsed?.sessions) ? parsed.sessions : [],
      selectedTier: typeof parsed?.selectedTier === 'string' ? (parsed.selectedTier as RunningArcTier) : null,
      safetyTipSeen: Boolean(parsed?.safetyTipSeen),
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

async function writeRunningStore(store: PersistedRunningStore): Promise<void> {
  try {
    await AsyncStorage.setItem(RUNNING_STORAGE_KEY, JSON.stringify(store));
  } catch {}
}

export async function saveRunningSession(
  record: RunningSessionRecord
): Promise<PersistedRunningStore> {
  const store = await readRunningStore();
  const next: PersistedRunningStore = {
    ...store,
    sessions: [record, ...store.sessions].slice(0, 100),
  };
  await writeRunningStore(next);
  return next;
}

export async function saveSelectedRunningTier(tier: RunningArcTier): Promise<void> {
  const store = await readRunningStore();
  await writeRunningStore({ ...store, selectedTier: tier });
}

export async function markRunningSafetyTipSeen(): Promise<void> {
  const store = await readRunningStore();
  if (!store.safetyTipSeen) {
    await writeRunningStore({ ...store, safetyTipSeen: true });
  }
}

export function getWeeklyRunningStats(
  sessions: RunningSessionRecord[],
  todayKey: string = getLocalDateKey()
): { runDaysThisWeek: number; totalKmThisWeek: number; totalMinutesThisWeek: number } {
  const today = parseLocalDateKey(todayKey);
  const mondayOffset = (today.getDay() + 6) % 7;
  const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - mondayOffset);
  const weekStartKey = getLocalDateKey(weekStart);

  const uniqueDays = new Set<string>();
  let totalKm = 0;
  let totalSec = 0;

  for (const s of sessions) {
    if (s.dateKey >= weekStartKey && s.dateKey <= todayKey) {
      uniqueDays.add(s.dateKey);
      totalKm += s.distanceKm;
      totalSec += s.durationSeconds;
    }
  }

  return {
    runDaysThisWeek: uniqueDays.size,
    totalKmThisWeek: Number(totalKm.toFixed(2)),
    totalMinutesThisWeek: Math.round(totalSec / 60),
  };
}

export interface GpsFix {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestampMs: number;
}

export function haversineMeters(a: GpsFix, b: GpsFix): number {
  const R = 6371000;
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const lat1 = (a.latitude * Math.PI) / 180;
  const lat2 = (b.latitude * Math.PI) / 180;

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export interface SegmentEvaluation {
  accepted: boolean;
  deltaMeters: number;
  speedKmh: number;
  reason?: 'low_accuracy' | 'no_movement' | 'jump' | 'too_fast';
}

export function evaluateGpsSegment(prev: GpsFix | null, next: GpsFix): SegmentEvaluation {
  const acc = next.accuracy ?? 999;
  if (acc > RUNNING_CONFIG.antiCheat.maxAccuracyMeters) {
    return { accepted: false, deltaMeters: 0, speedKmh: 0, reason: 'low_accuracy' };
  }
  if (!prev) {
    return { accepted: true, deltaMeters: 0, speedKmh: 0 };
  }

  const dtSec = Math.max(0.5, (next.timestampMs - prev.timestampMs) / 1000);
  const dist = haversineMeters(prev, next);

  if (dist < RUNNING_CONFIG.antiCheat.minSegmentMeters) {
    return { accepted: false, deltaMeters: 0, speedKmh: 0, reason: 'no_movement' };
  }
  if (dist > RUNNING_CONFIG.antiCheat.maxJumpMeters) {
    return { accepted: false, deltaMeters: 0, speedKmh: 0, reason: 'jump' };
  }

  const speedKmh = (dist / dtSec) * 3.6;
  if (speedKmh > RUNNING_CONFIG.antiCheat.maxSpeedKmh) {
    return { accepted: false, deltaMeters: 0, speedKmh, reason: 'too_fast' };
  }

  return { accepted: true, deltaMeters: dist, speedKmh };
}

export function formatDurationClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatPaceMinPerKm(elapsedSec: number, distanceKm: number): string {
  if (distanceKm < 0.03 || elapsedSec <= 0) return '--:--';
  const paceMin = elapsedSec / 60 / distanceKm;
  if (!Number.isFinite(paceMin) || paceMin > 30) return '--:--';
  const wholeMin = Math.floor(paceMin);
  const secs = Math.round((paceMin - wholeMin) * 60);
  const adjMin = secs === 60 ? wholeMin + 1 : wholeMin;
  const adjSec = secs === 60 ? 0 : secs;
  return `${adjMin}:${String(adjSec).padStart(2, '0')}`;
}
