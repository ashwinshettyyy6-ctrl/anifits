import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ARC_CONFIG, TrainingArc } from '../constants/arcs';
import { getIsoWeekInfo } from '../constants/bosses';

export const ARCS_STORAGE_KEY = 'anifit.arcs.v1';

export interface PersistedArcStore {
  activeArcId: string | null;
  completedByArc: Record<string, number>;
  weeklySessions: Record<string, number>;
}

const DEFAULT_STORE: PersistedArcStore = {
  activeArcId: null,
  completedByArc: {},
  weeklySessions: {},
};

type ArcListener = (store: PersistedArcStore) => void;
const listeners = new Set<ArcListener>();

function notifyListeners(store: PersistedArcStore) {
  listeners.forEach((l) => {
    try {
      l(store);
    } catch {}
  });
}

export async function readArcStore(): Promise<PersistedArcStore> {
  try {
    const raw = await AsyncStorage.getItem(ARCS_STORAGE_KEY);
    if (!raw) return DEFAULT_STORE;
    const parsed = JSON.parse(raw);
    return {
      activeArcId: typeof parsed?.activeArcId === 'string' ? parsed.activeArcId : null,
      completedByArc:
        parsed && typeof parsed.completedByArc === 'object' && parsed.completedByArc
          ? parsed.completedByArc
          : {},
      weeklySessions:
        parsed && typeof parsed.weeklySessions === 'object' && parsed.weeklySessions
          ? parsed.weeklySessions
          : {},
    };
  } catch {
    return DEFAULT_STORE;
  }
}

async function writeArcStore(store: PersistedArcStore): Promise<void> {
  try {
    await AsyncStorage.setItem(ARCS_STORAGE_KEY, JSON.stringify(store));
    notifyListeners(store);
  } catch {}
}

export function isArcUnlocked(
  arc: TrainingArc,
  completedByArc: Record<string, number>
): boolean {
  if (arc.tier <= 1) return true;
  const prevArcId = `${arc.track}-${arc.tier - 1}`;
  const prevCompleted = completedByArc[prevArcId] ?? 0;
  return prevCompleted >= ARC_CONFIG.sessionsToUnlockNextTier;
}

export async function recordArcSessionCompletion(
  arcId: string,
  now: Date = new Date()
): Promise<PersistedArcStore> {
  const store = await readArcStore();
  const weekKey = getIsoWeekInfo(now).key;
  const next: PersistedArcStore = {
    activeArcId: arcId,
    completedByArc: {
      ...store.completedByArc,
      [arcId]: (store.completedByArc[arcId] ?? 0) + 1,
    },
    weeklySessions: {
      ...store.weeklySessions,
      [weekKey]: (store.weeklySessions[weekKey] ?? 0) + 1,
    },
  };
  await writeArcStore(next);
  return next;
}

export function useArcProgress() {
  const [store, setStore] = useState<PersistedArcStore>(DEFAULT_STORE);

  useEffect(() => {
    let active = true;
    readArcStore().then((s) => {
      if (active) setStore(s);
    });
    const listener: ArcListener = (next) => {
      if (active) setStore(next);
    };
    listeners.add(listener);
    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  const setActiveArc = useCallback(async (arcId: string) => {
    const current = await readArcStore();
    const next: PersistedArcStore = { ...current, activeArcId: arcId };
    await writeArcStore(next);
  }, []);

  const currentWeekKey = getIsoWeekInfo().key;
  const sessionsThisWeek = store.weeklySessions[currentWeekKey] ?? 0;

  return {
    activeArcId: store.activeArcId,
    completedByArc: store.completedByArc,
    sessionsThisWeek,
    setActiveArc,
  };
}
