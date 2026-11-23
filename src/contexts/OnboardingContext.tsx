import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';
import { useAuth } from './AuthContext';
import { CustomCharacter, Gender, OnboardingData, Profile } from '../types/database';

export interface OnboardingContextType {
  step: number; // 1 to 4
  data: OnboardingData;
  setGender: (gender: Gender | string) => void;
  setCharacter: (characterId: string) => void;
  setCustomCharacter: (character: CustomCharacter) => void;
  setBodyPhoto: (photoUri: string) => void;
  skipPhoto: () => void;
  nextStep: () => void;
  prevStep: () => void;
  completeOnboarding: () => Promise<{ error: Error | null; profile?: Profile | null }>;
}

export const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export interface OnboardingProviderProps {
  children: ReactNode;
}

export const OnboardingProvider: React.FC<OnboardingProviderProps> = ({ children }) => {
  const { updateProfile } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [data, setData] = useState<OnboardingData>({
    gender: null,
    selected_character_id: null,
    custom_character: null,
    body_photo_url: null,
    photo_skipped: false,
  });

  const setGender = (gender: Gender | string) => {
    setData((prev) => ({ ...prev, gender }));
  };

  const setCharacter = (characterId: string) => {
    setData((prev) => ({
      ...prev,
      selected_character_id: characterId,
      custom_character: null,
    }));
  };

  const setCustomCharacter = (character: CustomCharacter) => {
    setData((prev) => ({
      ...prev,
      custom_character: character,
      selected_character_id: character.id || 'custom',
    }));
  };

  const setBodyPhoto = (photoUri: string) => {
    setData((prev) => ({
      ...prev,
      body_photo_url: photoUri,
      photo_skipped: false,
    }));
  };

  const skipPhoto = () => {
    setData((prev) => ({
      ...prev,
      body_photo_url: null,
      photo_skipped: true,
    }));
  };

  const nextStep = () => {
    setStep((prev) => (prev < 4 ? prev + 1 : prev));
  };

  const prevStep = () => {
    setStep((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const completeOnboarding = async (): Promise<{
    error: Error | null;
    profile?: Profile | null;
  }> => {
    try {
      const unlockedCharacters: string[] = [];
      if (data.selected_character_id) {
        unlockedCharacters.push(data.selected_character_id);
      }

      const updates: Partial<Profile> = {
        gender: data.gender ?? null,
        selected_character_id: data.selected_character_id ?? null,
        body_photo_url: data.body_photo_url ?? null,
        characters_unlocked: unlockedCharacters,
        onboarding_completed: true,
      };

      const result = await updateProfile(updates);

      if (result.error) {
        return { error: result.error };
      }

      return { error: null, profile: result.data };
    } catch (err: any) {
      return { error: err as Error };
    }
  };

  const value: OnboardingContextType = {
    step,
    data,
    setGender,
    setCharacter,
    setCustomCharacter,
    setBodyPhoto,
    skipPhoto,
    nextStep,
    prevStep,
    completeOnboarding,
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = (): OnboardingContextType => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

export default OnboardingContext;
