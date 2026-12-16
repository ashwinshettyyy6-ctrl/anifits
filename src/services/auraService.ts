import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AURA_STORAGE_KEY = 'anifit.auraPoints.v1';
export const DAILY_AURA_POINTS = 10;
export const STREAK_BONUS_INTERVAL = 6;
export const STREAK_BONUS_POINTS = 25;

export interface PersistedAuraStore {
  totalPoints: number;
  lastAwardedDateKey: string | null;
  lastBonusDateKey: string | null;
}

const DEFAULT_STORE: PersistedAuraStore = {
  totalPoints: 0,
  lastAwardedDateKey: null,
  lastBonusDateKey: null,
};

type AuraListener = (store: PersistedAuraStore) => void;
const listeners = new Set<AuraListener>();

function notifyListeners(store: PersistedAuraStore) {
  listeners.forEach((fn) => {
    try {
      fn(store);
    } catch {}
  });
}

export async function readAuraStore(): Promise<PersistedAuraStore> {
  try {
    const raw = await AsyncStorage.getItem(AURA_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STORE };
    const parsed = JSON.parse(raw);
    return {
      totalPoints: typeof parsed?.totalPoints === 'number' && parsed.totalPoints >= 0 ? parsed.totalPoints : 0,
      lastAwardedDateKey: typeof parsed?.lastAwardedDateKey === 'string' ? parsed.lastAwardedDateKey : null,
      lastBonusDateKey: typeof parsed?.lastBonusDateKey === 'string' ? parsed.lastBonusDateKey : null,
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

async function writeAuraStore(store: PersistedAuraStore): Promise<void> {
  try {
    await AsyncStorage.setItem(AURA_STORAGE_KEY, JSON.stringify(store));
  } catch {}
}

export interface AuraAwardResult {
  dailyAdded: number;
  bonusAdded: number;
  totalAdded: number;
  totalPoints: number;
  alreadyAwardedToday: boolean;
}

/**
 * Awards +10 Aura Points once per calendar day on workout completion,
 * plus +25 bonus Aura Points whenever the user hits a 6-day continuous streak
 * (day 6, 12, 18, ...).
 */
export async function awardWorkoutAuraPoints(
  todayKey: string,
  trainingStreak: number
): Promise<AuraAwardResult> {
  const store = await readAuraStore();
  if (store.lastAwardedDateKey === todayKey) {
    return {
      dailyAdded: 0,
      bonusAdded: 0,
      totalAdded: 0,
      totalPoints: store.totalPoints,
      alreadyAwardedToday: true,
    };
  }

  const dailyAdded = DAILY_AURA_POINTS;
  const hitStreakMilestone =
    trainingStreak >= STREAK_BONUS_INTERVAL &&
    trainingStreak % STREAK_BONUS_INTERVAL === 0 &&
    store.lastBonusDateKey !== todayKey;
  const bonusAdded = hitStreakMilestone ? STREAK_BONUS_POINTS : 0;
  const totalAdded = dailyAdded + bonusAdded;

  const next: PersistedAuraStore = {
    totalPoints: store.totalPoints + totalAdded,
    lastAwardedDateKey: todayKey,
    lastBonusDateKey: hitStreakMilestone ? todayKey : store.lastBonusDateKey,
  };

  await writeAuraStore(next);
  notifyListeners(next);

  return {
    dailyAdded,
    bonusAdded,
    totalAdded,
    totalPoints: next.totalPoints,
    alreadyAwardedToday: false,
  };
}

export function getAuraFlameTier(points: number): { color: string; tierName: string } {
  if (points >= 500) return { color: '#BF5AF2', tierName: 'Void Violet' };
  if (points >= 300) return { color: '#5AC8FA', tierName: 'Frost Blue' };
  if (points >= 150) return { color: '#30D158', tierName: 'Emerald Aura' };
  if (points >= 50) return { color: '#FFD60A', tierName: 'Solar Gold' };
  return { color: '#FF5E1E', tierName: 'Ember Flame' };
}

export function useAuraPoints() {
  const [store, setStore] = useState<PersistedAuraStore>(DEFAULT_STORE);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    readAuraStore().then((s) => {
      if (active) {
        setStore(s);
        setLoading(false);
      }
    });

    const listener: AuraListener = (next) => {
      if (active) setStore(next);
    };
    listeners.add(listener);
    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  return {
    auraPoints: store.totalPoints,
    loading,
  };
}
