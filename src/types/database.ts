export type Gender = 'male' | 'female' | 'other';

export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  gender: Gender | string | null;
  selected_character_id: string | null;
  current_level: number;
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  total_workouts: number;
  characters_unlocked: string[];
  onboarding_completed: boolean;
  body_photo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface WorkoutLog {
  id: string;
  user_id: string;
  character_id: string;
  workout_name: string;
  exercises_completed: number;
  total_reps: number;
  total_xp_earned: number;
  duration_seconds: number;
  completed_at: string;
}

export interface LeaderboardEntry {
  id: string;
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  current_level: number;
  total_xp: number;
  rank?: number;
  selected_character_id?: string | null;
  current_streak?: number;
}

export interface CustomCharacter {
  id?: string;
  name: string;
  avatar_url?: string;
  archetype?: string;
  description?: string;
  [key: string]: any;
}

export interface OnboardingData {
  gender?: Gender | string | null;
  selected_character_id?: string | null;
  custom_character?: CustomCharacter | null;
  body_photo_url?: string | null;
  photo_skipped?: boolean;
  display_name?: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { id: string; email: string };
        Update: Partial<Profile>;
      };
      workout_logs: {
        Row: WorkoutLog;
        Insert: Omit<WorkoutLog, 'id' | 'completed_at'> & {
          id?: string;
          completed_at?: string;
        };
        Update: Partial<WorkoutLog>;
      };
      leaderboard: {
        Row: LeaderboardEntry;
        Insert: LeaderboardEntry;
        Update: Partial<LeaderboardEntry>;
      };
    };
  };
}
