import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BossDefinition, getIsoWeekInfo } from '../constants/bosses';
import { applyDailyXpCap } from './progressionService';
import { setEquippedCosmetics } from './cosmeticsService';
import { getLocalDateKey } from './streakService';

export const BOSS_STORAGE_KEY = 'anifit.boss.v1';
export const BOSS_VICTORY_XP = 100;

export interface PersistedBossStore {
  defeatedByWeek: Record<string, string[]>;
  earnedTitles: string[];
}

const DEFAULT_STORE: PersistedBossStore = {
  defeatedByWeek: {},
  earnedTitles: [],
};

type BossListener = (store: PersistedBossStore) => void;
const listeners = new Set<BossListener>();

function notifyListeners(store: PersistedBossStore) {
  listeners.forEach((l) => {
    try {
      l(store);
    } catch {}
  });
}

export async function readBossStore(): Promise<PersistedBossStore> {
  try {
    const raw = await AsyncStorage.getItem(BOSS_STORAGE_KEY);
    if (!raw) return DEFAULT_STORE;
    const parsed = JSON.parse(raw);
    return {
      defeatedByWeek:
        parsed && typeof parsed.defeatedByWeek === 'object' && parsed.defeatedByWeek
          ? parsed.defeatedByWeek
          : {},
      earnedTitles: Array.isArray(parsed?.earnedTitles) ? parsed.earnedTitles : [],
    };
  } catch {
    return DEFAULT_STORE;
  }
}

async function writeBossStore(store: PersistedBossStore): Promise<void> {
  try {
    await AsyncStorage.setItem(BOSS_STORAGE_KEY, JSON.stringify(store));
    notifyListeners(store);
  } catch {}
}

export async function recordBossVictory(
  boss: BossDefinition,
  isMinor: boolean,
  todayKey: string = getLocalDateKey(),
  now: Date = new Date()
): Promise<{
  alreadyRewardedThisWeek: boolean;
  awardedXp: number;
  xpCapped: boolean;
  titleUnlocked?: string;
}> {
  const store = await readBossStore();
  const weekKey = getIsoWeekInfo(now).key;
  const weekList = store.defeatedByWeek[weekKey] || [];

  if (weekList.includes(boss.id)) {
    return {
      alreadyRewardedThisWeek: true,
      awardedXp: 0,
      xpCapped: false,
    };
  }

  const titleId = `${boss.id}-slayer`;
  const titleName = `${boss.name} Slayer`;
  const isNewTitle = !store.earnedTitles.includes(titleId);

  const nextStore: PersistedBossStore = {
    defeatedByWeek: {
      ...store.defeatedByWeek,
      [weekKey]: [...weekList, boss.id],
    },
    earnedTitles: isNewTitle ? [...store.earnedTitles, titleId] : store.earnedTitles,
  };
  await writeBossStore(nextStore);

  // Save "<Boss> Slayer" title via cosmeticsService
  await setEquippedCosmetics({ titleId });

  // Flat +100 XP subject to daily cap
  const { awardedXp, xpCapped } = await applyDailyXpCap(
    BOSS_VICTORY_XP,
    isMinor,
    todayKey
  );

  return {
    alreadyRewardedThisWeek: false,
    awardedXp,
    xpCapped,
    titleUnlocked: isNewTitle ? titleName : undefined,
  };
}

export function useBossState() {
  const [store, setStore] = useState<PersistedBossStore>(DEFAULT_STORE);

  useEffect(() => {
    let active = true;
    readBossStore().then((s) => {
      if (active) setStore(s);
    });
    const listener: BossListener = (next) => {
      if (active) setStore(next);
    };
    listeners.add(listener);
    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  const currentWeekKey = getIsoWeekInfo().key;
  const defeatedThisWeek = store.defeatedByWeek[currentWeekKey] || [];

  return {
    defeatedThisWeek,
    earnedTitles: store.earnedTitles,
  };
}
