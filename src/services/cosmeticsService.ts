import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AURAS,
  ARENAS,
  EMOTES,
  TITLES,
  AuraUnlock,
  ArenaUnlock,
  EmoteUnlock,
  TitleUnlock,
} from '../constants/unlocks';
import { BOSSES } from '../constants/bosses';

export const COSMETICS_STORAGE_KEY = 'anifit.cosmetics.v1';

export function getAllAvailableTitles(earnedBossTitleIds: string[] = []): TitleUnlock[] {
  const bossTitles: TitleUnlock[] = BOSSES.filter((b) =>
    earnedBossTitleIds.includes(`${b.id}-slayer`)
  ).map((b) => ({
    id: `${b.id}-slayer`,
    name: `${b.name} Slayer`,
    unlockLevel: 1,
  }));
  return [...TITLES, ...bossTitles];
}

export interface EquippedCosmetics {
  auraId: string;
  arenaId: string;
  emoteId: EmoteUnlock['id'];
  titleId: string;
}

const DEFAULT_EQUIPPED: EquippedCosmetics = {
  auraId: AURAS[0].id,
  arenaId: ARENAS[0].id,
  emoteId: EMOTES[0].id,
  titleId: TITLES[0].id,
};

type CosmeticsListener = (eq: EquippedCosmetics) => void;
const listeners = new Set<CosmeticsListener>();

function notifyListeners(eq: EquippedCosmetics) {
  listeners.forEach((l) => {
    try {
      l(eq);
    } catch {}
  });
}

export async function getEquippedCosmetics(): Promise<EquippedCosmetics> {
  try {
    const raw = await AsyncStorage.getItem(COSMETICS_STORAGE_KEY);
    if (!raw) return DEFAULT_EQUIPPED;
    const parsed = JSON.parse(raw);
    return {
      auraId: typeof parsed.auraId === 'string' ? parsed.auraId : DEFAULT_EQUIPPED.auraId,
      arenaId: typeof parsed.arenaId === 'string' ? parsed.arenaId : DEFAULT_EQUIPPED.arenaId,
      emoteId:
        parsed.emoteId === 'flex' || parsed.emoteId === 'spin' || parsed.emoteId === 'leap'
          ? parsed.emoteId
          : DEFAULT_EQUIPPED.emoteId,
      titleId: typeof parsed.titleId === 'string' ? parsed.titleId : DEFAULT_EQUIPPED.titleId,
    };
  } catch {
    return DEFAULT_EQUIPPED;
  }
}

export async function setEquippedCosmetics(
  updates: Partial<EquippedCosmetics>
): Promise<EquippedCosmetics> {
  const current = await getEquippedCosmetics();
  const next: EquippedCosmetics = { ...current, ...updates };
  try {
    await AsyncStorage.setItem(COSMETICS_STORAGE_KEY, JSON.stringify(next));
    notifyListeners(next);
  } catch {}
  return next;
}

export function resolveCosmeticsForLevel(
  equipped: EquippedCosmetics,
  level: number,
  earnedBossTitleIds: string[] = []
): {
  aura: AuraUnlock;
  arena: ArenaUnlock;
  emote: EmoteUnlock;
  title: TitleUnlock;
} {
  const safeLvl = Math.max(1, Math.floor(level || 1));
  const allTitles = getAllAvailableTitles(earnedBossTitleIds);

  const auraFound = AURAS.find((a) => a.id === equipped.auraId && a.unlockLevel <= safeLvl);
  const arenaFound = ARENAS.find((a) => a.id === equipped.arenaId && a.unlockLevel <= safeLvl);
  const emoteFound = EMOTES.find((e) => e.id === equipped.emoteId && e.unlockLevel <= safeLvl);
  const titleFound = allTitles.find((t) => t.id === equipped.titleId && t.unlockLevel <= safeLvl);

  return {
    aura: auraFound ?? AURAS[0],
    arena: arenaFound ?? ARENAS[0],
    emote: emoteFound ?? EMOTES[0],
    title: titleFound ?? TITLES[0],
  };
}

export function useCosmetics(level: number, earnedBossTitleIds: string[] = []) {
  const [equipped, setEquippedState] = useState<EquippedCosmetics>(DEFAULT_EQUIPPED);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    getEquippedCosmetics().then((eq) => {
      if (active) {
        setEquippedState(eq);
        setLoading(false);
      }
    });

    const listener: CosmeticsListener = (next) => {
      if (active) setEquippedState(next);
    };
    listeners.add(listener);
    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  const equipCosmetic = useCallback(async (updates: Partial<EquippedCosmetics>) => {
    const next = await setEquippedCosmetics(updates);
    setEquippedState(next);
  }, []);

  const resolved = useMemo(
    () => resolveCosmeticsForLevel(equipped, level, earnedBossTitleIds),
    [equipped, level, earnedBossTitleIds]
  );

  return {
    equipped,
    resolved,
    equipCosmetic,
    loading,
  };
}
