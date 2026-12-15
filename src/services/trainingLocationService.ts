import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TrainingTrack } from '../constants/trainingPlans';

export type TrainingLocation = TrainingTrack; // 'home' | 'gym'

export const TRAINING_LOCATION_STORAGE_KEY = 'anifit.trainingLocation.v1';

type LocationListener = (loc: TrainingLocation) => void;
const listeners = new Set<LocationListener>();

function notifyListeners(loc: TrainingLocation) {
  listeners.forEach((l) => {
    try {
      l(loc);
    } catch {}
  });
}

export async function getTrainingLocation(): Promise<TrainingLocation> {
  try {
    const raw = await AsyncStorage.getItem(TRAINING_LOCATION_STORAGE_KEY);
    if (raw === 'gym' || raw === 'home') {
      return raw;
    }
    return 'home';
  } catch {
    return 'home';
  }
}

export async function setTrainingLocation(location: TrainingLocation): Promise<void> {
  try {
    await AsyncStorage.setItem(TRAINING_LOCATION_STORAGE_KEY, location);
    notifyListeners(location);
  } catch {}
}

export function useTrainingLocation() {
  const [trainingLocation, setLocationState] = useState<TrainingLocation>('home');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    getTrainingLocation().then((loc) => {
      if (active) {
        setLocationState(loc);
        setLoading(false);
      }
    });

    const listener: LocationListener = (next) => {
      if (active) setLocationState(next);
    };
    listeners.add(listener);
    return () => {
      active = false;
      listeners.delete(listener);
    };
  }, []);

  const saveTrainingLocation = useCallback(async (location: TrainingLocation) => {
    setLocationState(location);
    await setTrainingLocation(location);
  }, []);

  return {
    trainingLocation,
    saveTrainingLocation,
    loading,
  };
}
