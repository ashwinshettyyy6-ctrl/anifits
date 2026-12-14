import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AgeBand = 'under13' | 'teen' | 'adult';

export const AGE_BAND_STORAGE_KEY = 'anifit.ageBand.v1';

type AgeBandListener = (band: AgeBand | null) => void;
const listeners = new Set<AgeBandListener>();

function notifyListeners(band: AgeBand | null) {
  listeners.forEach((listener) => {
    try {
      listener(band);
    } catch {}
  });
}

export function bandFromAge(age: number): AgeBand {
  if (!Number.isFinite(age) || age < 13) {
    return 'under13';
  }
  if (age < 18) {
    return 'teen';
  }
  return 'adult';
}

export async function getAgeBand(): Promise<AgeBand | null> {
  try {
    const raw = await AsyncStorage.getItem(AGE_BAND_STORAGE_KEY);
    if (raw === 'under13' || raw === 'teen' || raw === 'adult') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export async function setAgeBand(band: AgeBand): Promise<void> {
  try {
    await AsyncStorage.setItem(AGE_BAND_STORAGE_KEY, band);
    notifyListeners(band);
  } catch {}
}

export async function clearAgeBand(): Promise<void> {
  try {
    await AsyncStorage.removeItem(AGE_BAND_STORAGE_KEY);
    notifyListeners(null);
  } catch {}
}

export interface UseAgeBandResult {
  ageBand: AgeBand | null;
  isMinor: boolean;
  loading: boolean;
  saveAgeBand: (band: AgeBand) => Promise<void>;
}

export function useAgeBand(): UseAgeBandResult {
  const [ageBand, setAgeBandState] = useState<AgeBand | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const stored = await getAgeBand();
      if (active) {
        setAgeBandState(stored);
        setLoading(false);
      }
    };

    load();

    const listener: AgeBandListener = (nextBand) => {
      if (active) {
        setAgeBandState(nextBand);
        setLoading(false);
      }
    };
    listeners.add(listener);

    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  const saveAgeBand = useCallback(async (band: AgeBand) => {
    setAgeBandState(band);
    await setAgeBand(band);
  }, []);

  const isMinor = ageBand === 'under13' || ageBand === 'teen';

  return {
    ageBand,
    isMinor,
    loading,
    saveAgeBand,
  };
}
