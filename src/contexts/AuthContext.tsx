import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { Profile } from '../types/database';

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (
    email: string,
    password: string,
    displayName?: string
  ) => Promise<{ error: Error | null; user?: User | null }>;
  signIn: (
    email: string,
    password: string
  ) => Promise<{ error: Error | null }>;
  signOut: () => Promise<{ error: Error | null }>;
  updateProfile: (
    updates: Partial<Profile>
  ) => Promise<{ error: Error | null; data?: Profile | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch or create profile for the given user ID
  const fetchProfile = async (currentUser: User): Promise<Profile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.warn('Error fetching profile:', error.message);
        return null;
      }

      if (data) {
        setProfile(data as Profile);
        return data as Profile;
      }

      // If no profile exists yet, create an initial default profile
      const defaultProfile: Partial<Profile> = {
        id: currentUser.id,
        email: currentUser.email || '',
        display_name:
          currentUser.user_metadata?.display_name ||
          currentUser.user_metadata?.full_name ||
          currentUser.email?.split('@')[0] ||
          'Hunter',
        avatar_url: currentUser.user_metadata?.avatar_url || null,
        gender: null,
        selected_character_id: null,
        current_level: 1,
        total_xp: 0,
        current_streak: 0,
        longest_streak: 0,
        total_workouts: 0,
        characters_unlocked: [],
        onboarding_completed: false,
        body_photo_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data: inserted, error: insertError } = await supabase
        .from('profiles')
        .insert(defaultProfile as any)
        .select()
        .single();

      if (insertError) {
        console.warn('Error creating default profile:', insertError.message);
        return null;
      }

      setProfile(inserted as Profile);
      return inserted as Profile;
    } catch (err: any) {
      console.warn('Unexpected profile error:', err.message);
      return null;
    }
  };

  const refreshProfile = async (): Promise<void> => {
    if (!user) {
      setProfile(null);
      return;
    }
    await fetchProfile(user);
  };

  // Initialize session and listen for auth state updates
  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const {
          data: { session: initialSession },
        } = await supabase.auth.getSession();

        if (!mounted) return;

        if (initialSession) {
          setSession(initialSession);
          setUser(initialSession.user);
          await fetchProfile(initialSession.user);
        } else {
          setSession(null);
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.warn('Error getting initial session:', err);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!mounted) return;

      setSession(newSession);
      const currentUser = newSession?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        await fetchProfile(currentUser);
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Sign up with email, password, and optional display name
  const signUp = async (
    email: string,
    password: string,
    displayName?: string
  ): Promise<{ error: Error | null; user?: User | null }> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            display_name: displayName?.trim() || undefined,
          },
        },
      });

      if (error) {
        return { error };
      }

      if (data.user) {
        // Attempt to create profile right away if session is immediately returned
        await fetchProfile(data.user);
      }

      return { error: null, user: data.user };
    } catch (err: any) {
      return { error: err as Error };
    }
  };

  // Sign in with email and password
  const signIn = async (
    email: string,
    password: string
  ): Promise<{ error: Error | null }> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        return { error };
      }

      if (data.user) {
        setUser(data.user);
        setSession(data.session);
        await fetchProfile(data.user);
      }

      return { error: null };
    } catch (err: any) {
      return { error: err as Error };
    }
  };

  // Sign out current user
  const signOut = async (): Promise<{ error: Error | null }> => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        return { error };
      }

      setUser(null);
      setSession(null);
      setProfile(null);

      return { error: null };
    } catch (err: any) {
      return { error: err as Error };
    }
  };

  // Update profile fields
  const updateProfile = async (
    updates: Partial<Profile>
  ): Promise<{ error: Error | null; data?: Profile | null }> => {
    try {
      if (!user) {
        return { error: new Error('User is not authenticated') };
      }

      const payload = {
        ...updates,
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('profiles')
        .update(payload as any)
        .eq('id', user.id)
        .select()
        .single();

      if (error) {
        return { error };
      }

      const updatedProfile = data as Profile;
      setProfile(updatedProfile);
      return { error: null, data: updatedProfile };
    } catch (err: any) {
      return { error: err as Error };
    }
  };

  const value: AuthContextType = {
    user,
    session,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
