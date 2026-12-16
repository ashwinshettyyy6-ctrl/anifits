import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { AppState } from 'react-native';
import { Session, User } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Profile } from '../types/database';
import { ALL_CHARACTERS } from '../constants/characters';
import {
  StreakState,
  deriveStreakState,
  getLocalDateKey,
  recordDailyVisit,
  recordWorkoutCompletion,
  recordRecoveryCheckIn,
  clearStreakData,
} from '../services/streakService';
import {
  PROGRESSION_CONFIG,
  applyDailyXpCap,
  calculateWorkoutXp,
  getLevelProgress,
} from '../services/progressionService';
import { getAgeBand } from '../services/ageService';
import { calculateRunningXp, RunningArcTier } from '../constants/running';

export interface CompleteWorkoutOptions {
  exercisesCompleted?: number;
  completedSets?: number;
  sessionId?: string;
}

export interface WorkoutCompletionResult extends StreakState {
  xpEarned: number;
  xpCapped: boolean;
  totalXp: number;
  previousLevel: number;
  currentLevel: number;
  leveledUp: boolean;
  persistenceFailed: boolean;
}

export interface RecoveryCheckInResult {
  streak: StreakState;
  xpEarned: number;
  alreadyRested: boolean;
  totalXp: number;
  currentLevel: number;
  leveledUp: boolean;
  persistenceFailed: boolean;
}

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  todayKey: string;
  streakData: StreakState;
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
  deleteAccount: () => Promise<{ error: Error | null }>;
  continueAsGuest: (displayName?: string) => Promise<void>;
  updateProfile: (
    updates: Partial<Profile>
  ) => Promise<{ error: Error | null; data?: Profile | null }>;
  completeWorkoutSession: (
    reps: number,
    options?: CompleteWorkoutOptions
  ) => Promise<WorkoutCompletionResult>;
  completeRecoveryCheckIn: () => Promise<RecoveryCheckInResult>;
  completeRunningSession: (input: {
    activeSeconds: number;
    distanceKm: number;
    steps: number;
    tier: RunningArcTier;
  }) => Promise<{
    xpEarned: number;
    xpCapped: boolean;
    totalXp: number;
    currentLevel: number;
    leveledUp: boolean;
  }>;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_USER_KEY = '@anifit_local_user';
const LOCAL_SESSION_KEY = '@anifit_local_session';
const LOCAL_PROFILE_KEY = '@anifit_local_profile';
const PROFILES_MAP_KEY = '@anifit_profiles_by_email';
const CREDENTIALS_MAP_KEY = '@anifit_credentials_by_email';

function hashLocalPassword(email: string, password: string): string {
  const input = `anifit_salt_v1:${email.trim().toLowerCase()}:${password}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + ((h2 << 6) + (h2 >>> 2));
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}_${input.length}`;
}

async function getStoredCredentialsMap(): Promise<Record<string, string>> {
  try {
    const raw = await AsyncStorage.getItem(CREDENTIALS_MAP_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function saveLocalCredential(email: string, password: string): Promise<void> {
  try {
    const key = email.trim().toLowerCase();
    const map = await getStoredCredentialsMap();
    map[key] = hashLocalPassword(key, password);
    await AsyncStorage.setItem(CREDENTIALS_MAP_KEY, JSON.stringify(map));
  } catch {}
}

function isNetworkFailure(msg?: string): boolean {
  const lower = (msg || '').toLowerCase();
  return (
    lower.includes('network') ||
    lower.includes('fetch') ||
    lower.includes('timeout') ||
    lower.includes('connect')
  );
}

/**
 * Storage helpers for persisting multiple profiles by email
 */
async function getStoredProfileMap(): Promise<Record<string, Profile>> {
  try {
    const raw = await AsyncStorage.getItem(PROFILES_MAP_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function saveStoredProfile(email: string, prof: Profile): Promise<void> {
  try {
    const key = email.trim().toLowerCase();
    const map = await getStoredProfileMap();
    map[key] = prof;
    await AsyncStorage.setItem(PROFILES_MAP_KEY, JSON.stringify(map));
  } catch (e) {
    console.warn('Failed to save profile by email:', e);
  }
}

function createLocalAuthBundle(
  email: string,
  displayName?: string,
  isExistingUser: boolean = false,
  savedProfile?: Profile | null
) {
  const normEmail = email.trim().toLowerCase();
  const id = savedProfile?.id || 'hunter_' + normEmail.replace(/[^a-z0-9]/g, '_');
  const now = new Date().toISOString();
  const name = displayName?.trim() || savedProfile?.display_name || email.split('@')[0] || 'Athlete';

  const localUser: User = {
    id,
    app_metadata: {},
    user_metadata: { display_name: name },
    aud: 'authenticated',
    created_at: savedProfile?.created_at || now,
    email: normEmail,
    phone: '',
    role: 'authenticated',
    updated_at: now,
  };

  const localSession: Session = {
    access_token: 'local_token_' + id,
    refresh_token: 'local_refresh_' + id,
    expires_in: 3600 * 24 * 365,
    token_type: 'bearer',
    user: localUser,
  };

  const allCharacterIds = ALL_CHARACTERS.map((c) => c.id);

  // Start clean with real metrics; streaks update dynamically from actual visits and workouts
  const localProfile: Profile = savedProfile
    ? {
        ...savedProfile,
        characters_unlocked: allCharacterIds,
      }
    : {
        id,
        email: normEmail,
        display_name: name,
        avatar_url: null,
        gender: 'male',
        selected_character_id: 'toji-zenin',
        current_level: 1,
        total_xp: 0,
        current_streak: 0,
        longest_streak: 0,
        total_workouts: 0,
        characters_unlocked: allCharacterIds,
        onboarding_completed: isExistingUser, // Logins skip onboarding directly!
        body_photo_url: null,
        created_at: now,
        updated_at: now,
      };

  if (isExistingUser) {
    localProfile.onboarding_completed = true;
  }

  return { localUser, localSession, localProfile };
}

export interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey());
  const [streakData, setStreakData] = useState<StreakState>(() =>
    deriveStreakState({ days: {}, longestStreak: 0, lastUpdatedAt: '' })
  );

  const profileRef = useRef<Profile | null>(profile);
  profileRef.current = profile;
  const streakDataRef = useRef<StreakState>(streakData);
  streakDataRef.current = streakData;
  const completedSessionIdsRef = useRef<Set<string>>(new Set());

  // Load local active session
  const loadLocalSession = async () => {
    try {
      const [savedUser, savedSession, savedProfile] = await Promise.all([
        AsyncStorage.getItem(LOCAL_USER_KEY),
        AsyncStorage.getItem(LOCAL_SESSION_KEY),
        AsyncStorage.getItem(LOCAL_PROFILE_KEY),
      ]);

      if (savedUser && savedProfile) {
        const parsedUser = JSON.parse(savedUser);
        const parsedProfile = JSON.parse(savedProfile);
        const parsedSession = savedSession ? JSON.parse(savedSession) : null;

        setUser(parsedUser);
        setSession(parsedSession);
        setProfile(parsedProfile);
        return true;
      }
    } catch (e) {
      console.warn('Error loading local session:', e);
    }
    return false;
  };

  const saveLocalSession = async (
    u: User,
    s: Session | null,
    p: Profile
  ) => {
    try {
      await Promise.all([
        AsyncStorage.setItem(LOCAL_USER_KEY, JSON.stringify(u)),
        s ? AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(s)) : Promise.resolve(),
        AsyncStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(p)),
      ]);
      if (p.email && !p.email.toLowerCase().endsWith('@guest.anifit.local')) {
        await saveStoredProfile(p.email, p);
      }
    } catch (e) {
      console.warn('Error saving local session:', e);
    }
  };

  const clearLocalSession = async () => {
    try {
      await Promise.all([
        AsyncStorage.removeItem(LOCAL_USER_KEY),
        AsyncStorage.removeItem(LOCAL_SESSION_KEY),
        AsyncStorage.removeItem(LOCAL_PROFILE_KEY),
      ]);
    } catch (e) {
      console.warn('Error clearing local session:', e);
    }
  };

  // Fetch or restore profile for the given user ID
  const fetchProfile = async (
    currentUser: User,
    isLoginFlow: boolean = false
  ): Promise<Profile | null> => {
    const userEmail = (currentUser.email || '').toLowerCase();

    try {
      if (isSupabaseConfigured) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', currentUser.id)
          .maybeSingle();

        if (data) {
          const loaded = {
            ...data,
            onboarding_completed: isLoginFlow ? true : data.onboarding_completed,
          } as Profile;
          setProfile(loaded);
          await saveLocalSession(currentUser, null, loaded);
          return loaded;
        }
      }

      // Check stored profiles map by email
      const map = await getStoredProfileMap();
      const existing = map[userEmail];
      if (existing) {
        const loaded: Profile = {
          ...existing,
          onboarding_completed: isLoginFlow ? true : existing.onboarding_completed,
        };
        setProfile(loaded);
        await saveLocalSession(currentUser, null, loaded);
        return loaded;
      }

      // Create new profile bundle
      const { localProfile } = createLocalAuthBundle(
        userEmail,
        currentUser.user_metadata?.display_name,
        isLoginFlow
      );

      setProfile(localProfile);
      await saveLocalSession(currentUser, null, localProfile);

      // Save to Supabase if connected
      if (isSupabaseConfigured) {
        try {
          await supabase.from('profiles').upsert(localProfile);
        } catch {
          // ignore network/auth errors for local fallback
        }
      }

      return localProfile;
    } catch (err: any) {
      console.warn('Profile fetch error, using local fallback:', err?.message);
      const { localProfile } = createLocalAuthBundle(userEmail, undefined, isLoginFlow);
      setProfile(localProfile);
      return localProfile;
    }
  };

  const refreshProfile = async (): Promise<void> => {
    if (!user) {
      setProfile(null);
      return;
    }
    await fetchProfile(user, false);
  };

  // Initialize session on mount
  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const hasLocal = await loadLocalSession();
        if (hasLocal) {
          if (mounted) setLoading(false);
          return;
        }

        if (isSupabaseConfigured) {
          const {
            data: { session: initialSession },
          } = await supabase.auth.getSession();

          if (!mounted) return;

          if (initialSession) {
            setSession(initialSession);
            setUser(initialSession.user);
            await fetchProfile(initialSession.user, false);
          }
        }
      } catch (err) {
        await loadLocalSession();
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initAuth();

    if (isSupabaseConfigured) {
      try {
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
          if (!mounted) return;

          if (newSession) {
            setSession(newSession);
            setUser(newSession.user);
            await fetchProfile(newSession.user, false);
          }
        });

        return () => {
          mounted = false;
          subscription?.unsubscribe();
        };
      } catch (e) {}
    }
  }, []);

  // SIGN UP (Create Account) -> Validates credentials & strictly persists password hash
  const signUp = async (
    email: string,
    password: string,
    displayName?: string
  ): Promise<{ error: Error | null; user?: User | null }> => {
    const normEmail = email.trim().toLowerCase();
    if (!normEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normEmail)) {
      return { error: new Error('Please enter a valid email address.') };
    }
    if (!password || password.length < 6) {
      return { error: new Error('Password must be at least 6 characters.') };
    }

    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({
          email: normEmail,
          password,
          options: {
            data: {
              display_name: displayName?.trim() || undefined,
            },
          },
        });

        if (error) {
          if (!isNetworkFailure(error.message)) {
            return { error: new Error(error.message) };
          }
        } else if (data.user) {
          await saveLocalCredential(normEmail, password);
          setUser(data.user);
          setSession(data.session);
          const { localProfile } = createLocalAuthBundle(normEmail, displayName, false);
          setProfile(localProfile);
          await saveLocalSession(data.user, data.session, localProfile);
          return { error: null, user: data.user };
        }
      }

      // Offline-only local account creation (still enforces password verification on future logins)
      const credMap = await getStoredCredentialsMap();
      if (credMap[normEmail]) {
        return { error: new Error('An account with this email already exists. Please log in.') };
      }
      await saveLocalCredential(normEmail, password);

      const { localUser, localSession, localProfile } = createLocalAuthBundle(
        normEmail,
        displayName,
        false
      );
      setUser(localUser);
      setSession(localSession);
      setProfile(localProfile);
      await saveLocalSession(localUser, localSession, localProfile);

      return { error: null, user: localUser };
    } catch (err: any) {
      return { error: new Error(err?.message || 'Unable to create account. Please try again.') };
    }
  };

  // SIGN IN (Log In) -> Strictly validates password against Supabase or stored local hash
  const signIn = async (
    email: string,
    password: string
  ): Promise<{ error: Error | null }> => {
    const normEmail = email.trim().toLowerCase();
    if (!normEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normEmail)) {
      return { error: new Error('Please enter a valid email address.') };
    }
    if (!password) {
      return { error: new Error('Please enter your password.') };
    }

    try {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normEmail,
          password,
        });

        if (error) {
          if (!isNetworkFailure(error.message)) {
            return { error: new Error(error.message || 'Incorrect email or password.') };
          }
        } else if (data.user) {
          await saveLocalCredential(normEmail, password);
          setUser(data.user);
          setSession(data.session);
          await fetchProfile(data.user, true);
          return { error: null };
        }
      }

      // Strict offline credential verification (never opens an account on a wrong password)
      const credMap = await getStoredCredentialsMap();
      const storedHash = credMap[normEmail];
      if (!storedHash || storedHash !== hashLocalPassword(normEmail, password)) {
        return { error: new Error('Incorrect email or password.') };
      }

      const map = await getStoredProfileMap();
      const savedProfile = map[normEmail];

      const { localUser, localSession, localProfile } = createLocalAuthBundle(
        normEmail,
        undefined,
        true,
        savedProfile
      );

      setUser(localUser);
      setSession(localSession);
      setProfile(localProfile);
      await saveLocalSession(localUser, localSession, localProfile);

      return { error: null };
    } catch (err: any) {
      return { error: new Error(err?.message || 'Incorrect email or password.') };
    }
  };

  // Fresh Guest Mode: clears any previous active session and starts clean from onboarding
  const continueAsGuest = async (displayName?: string): Promise<void> => {
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signOut().catch(() => {});
      }
    } catch {}

    await clearLocalSession();
    await clearStreakData('guest');
    setStreakData(deriveStreakState({ days: {}, longestStreak: 0, lastUpdatedAt: '' }));

    const guestStamp = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const guestEmail = `guest_${guestStamp}@guest.anifit.local`;

    const { localUser, localSession, localProfile } = createLocalAuthBundle(
      guestEmail,
      displayName?.trim() || 'Athlete',
      false, // Start onboarding from step 1 cleanly
      null
    );
    setUser(localUser);
    setSession(localSession);
    setProfile(localProfile);
    await saveLocalSession(localUser, localSession, localProfile);
  };

  // Sign out
  const signOut = async (): Promise<{ error: Error | null }> => {
    try {
      if (isSupabaseConfigured) {
        await supabase.auth.signOut().catch(() => {});
      }
    } catch (e) {}

    await clearLocalSession();
    setUser(null);
    setSession(null);
    setProfile(null);
    return { error: null };
  };

  // Permanently delete account and all locally stored workout, streak & profile data
  const deleteAccount = async (): Promise<{ error: Error | null }> => {
    const activeUserId = user?.id;
    const activeEmail = user?.email?.trim().toLowerCase();

    try {
      if (isSupabaseConfigured && activeUserId) {
        await supabase.from('profiles').delete().eq('id', activeUserId);
        await supabase.auth.signOut().catch(() => {});
      }
    } catch {}

    try {
      if (activeEmail) {
        const map = await getStoredProfileMap();
        if (map[activeEmail]) {
          delete map[activeEmail];
          await AsyncStorage.setItem(PROFILES_MAP_KEY, JSON.stringify(map));
        }
        const credMap = await getStoredCredentialsMap();
        if (credMap[activeEmail]) {
          delete credMap[activeEmail];
          await AsyncStorage.setItem(CREDENTIALS_MAP_KEY, JSON.stringify(credMap));
        }
      }
      if (activeUserId) {
        await clearStreakData(activeUserId);
      }
      await clearStreakData('guest');
      await clearLocalSession();
    } catch {}

    setUser(null);
    setSession(null);
    setProfile(null);
    setStreakData(deriveStreakState({ days: {}, longestStreak: 0, lastUpdatedAt: '' }));
    return { error: null };
  };

  // Update profile fields (when training or switching target character physique)
  const updateProfile = useCallback(
    async (
      updates: Partial<Profile>
    ): Promise<{ error: Error | null; data?: Profile | null }> => {
      try {
        if (!user) {
          return { error: new Error('User is not authenticated') };
        }

        const updatedProfile: Profile = {
          ...(profile || ({} as Profile)),
          ...updates,
          updated_at: new Date().toISOString(),
        } as Profile;

        setProfile(updatedProfile);
        await saveLocalSession(user, session, updatedProfile);

        // Attempt remote update if Supabase is connected for non-guest accounts
        const isGuestUser = Boolean(user.email?.toLowerCase().endsWith('@guest.anifit.local'));
        if (isSupabaseConfigured && !isGuestUser) {
          try {
            await supabase
              .from('profiles')
              .update(updates as any)
              .eq('id', user.id);
          } catch (e) {}
        }

        return { error: null, data: updatedProfile };
      } catch (err: any) {
        return { error: err as Error };
      }
    },
    [user, session, profile]
  );

  // Keep local calendar date fresh on foreground resume & midnight rollover
  useEffect(() => {
    const checkDateRollover = () => {
      const current = getLocalDateKey();
      setTodayKey((prev) => (prev !== current ? current : prev));
    };

    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        checkDateRollover();
      }
    });

    const interval = setInterval(checkDateRollover, 30000);
    return () => {
      sub.remove();
      clearInterval(interval);
    };
  }, []);

  // Automatically log daily app visit for todayKey and sync streak counts
  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    const syncDailyVisit = async () => {
      const updated = await recordDailyVisit(user.id);
      if (!active) return;
      setStreakData(updated);

      setProfile((prev) => {
        if (!prev) return prev;
        if (
          prev.current_streak === updated.currentStreak &&
          prev.longest_streak === updated.longestStreak &&
          prev.total_workouts === updated.totalWorkouts
        ) {
          return prev;
        }
        const nextProf: Profile = {
          ...prev,
          current_streak: updated.currentStreak,
          longest_streak: updated.longestStreak,
          total_workouts: updated.totalWorkouts,
          updated_at: new Date().toISOString(),
        };
        saveLocalSession(user, session, nextProf);
        const isGuestUser = Boolean(user.email?.toLowerCase().endsWith('@guest.anifit.local'));
        if (isSupabaseConfigured && !isGuestUser) {
          supabase
            .from('profiles')
            .update({
              current_streak: updated.currentStreak,
              longest_streak: updated.longestStreak,
              total_workouts: updated.totalWorkouts,
            } as any)
            .eq('id', user.id)
            .then(() => {}, () => {});
        }
        return nextProf;
      });
    };

    syncDailyVisit();
    return () => {
      active = false;
    };
  }, [user?.id, todayKey]);

  // Record a completed training session for today's date, update streak & award XP once
  const completeWorkoutSession = useCallback(
    async (
      reps: number,
      options?: CompleteWorkoutOptions
    ): Promise<WorkoutCompletionResult> => {
      const currentProfile = profileRef.current;
      const existingXp = Math.max(0, currentProfile?.total_xp ?? 0);
      const existingLevel = getLevelProgress(existingXp).level;

      // Prevent duplicate XP / streak recording for the same workout sessionId
      if (options?.sessionId && completedSessionIdsRef.current.has(options.sessionId)) {
        return {
          ...streakDataRef.current,
          xpEarned: 0,
          xpCapped: false,
          totalXp: existingXp,
          previousLevel: existingLevel,
          currentLevel: existingLevel,
          leveledUp: false,
          persistenceFailed: false,
        };
      }
      if (options?.sessionId) {
        completedSessionIdsRef.current.add(options.sessionId);
      }

      const userId = user?.id || 'guest';
      const updated = await recordWorkoutCompletion(userId, reps);
      setStreakData(updated);
      setTodayKey(updated.todayKey);

      const rawXp = calculateWorkoutXp({
        exercisesCompleted: options?.exercisesCompleted ?? 0,
        completedSets: options?.completedSets ?? 0,
        currentStreak: updated.currentStreak,
      });

      const ageBand = await getAgeBand();
      const isMinor = ageBand === 'under13' || ageBand === 'teen';
      const { awardedXp: xpEarned, xpCapped } = await applyDailyXpCap(
        rawXp,
        isMinor,
        updated.todayKey
      );

      const nextTotalXp = existingXp + xpEarned;
      const nextLevel = getLevelProgress(nextTotalXp).level;
      const leveledUp = nextLevel > existingLevel;

      let persistenceFailed = false;
      if (user) {
        const res = await updateProfile({
          current_streak: updated.currentStreak,
          longest_streak: updated.longestStreak,
          total_workouts: updated.totalWorkouts,
          total_xp: nextTotalXp,
          current_level: nextLevel,
        });
        if (res.error) {
          persistenceFailed = true;
        }
      } else {
        persistenceFailed = true;
      }

      return {
        ...updated,
        xpEarned: persistenceFailed ? 0 : xpEarned,
        xpCapped: persistenceFailed ? false : xpCapped,
        totalXp: persistenceFailed ? existingXp : nextTotalXp,
        previousLevel: existingLevel,
        currentLevel: persistenceFailed ? existingLevel : nextLevel,
        leveledUp: persistenceFailed ? false : leveledUp,
        persistenceFailed,
      };
    },
    [user, updateProfile]
  );

  // Record a recovery-day stretch check-in (+20 XP once per recovery day, outside daily cap)
  const completeRecoveryCheckIn = useCallback(async (): Promise<RecoveryCheckInResult> => {
    const currentProfile = profileRef.current;
    const existingXp = Math.max(0, currentProfile?.total_xp ?? 0);
    const existingLevel = getLevelProgress(existingXp).level;

    const userId = user?.id || 'guest';
    const { streak, alreadyRested } = await recordRecoveryCheckIn(userId);
    setStreakData(streak);
    setTodayKey(streak.todayKey);

    const xpEarned = alreadyRested ? 0 : PROGRESSION_CONFIG.recoveryCheckInXp;
    const nextTotalXp = existingXp + xpEarned;
    const nextLevel = getLevelProgress(nextTotalXp).level;
    const leveledUp = nextLevel > existingLevel;

    let persistenceFailed = false;
    if (user) {
      const res = await updateProfile({
        current_streak: streak.currentStreak,
        longest_streak: streak.longestStreak,
        total_workouts: streak.totalWorkouts,
        total_xp: nextTotalXp,
        current_level: nextLevel,
      });
      if (res.error) {
        persistenceFailed = true;
      }
    } else {
      persistenceFailed = true;
    }

    return {
      streak,
      xpEarned: persistenceFailed ? 0 : xpEarned,
      alreadyRested,
      totalXp: persistenceFailed ? existingXp : nextTotalXp,
      currentLevel: persistenceFailed ? existingLevel : nextLevel,
      leveledUp: persistenceFailed ? false : leveledUp,
      persistenceFailed,
    };
  }, [user, updateProfile]);

  // Award daily-capped XP for a completed running/walking session
  const completeRunningSession = useCallback(
    async (input: {
      activeSeconds: number;
      distanceKm: number;
      steps: number;
      tier: RunningArcTier;
    }) => {
      const currentProfile = profileRef.current;
      const existingXp = Math.max(0, currentProfile?.total_xp ?? 0);
      const existingLevel = getLevelProgress(existingXp).level;

      const rawXp = calculateRunningXp(
        input.activeSeconds,
        input.distanceKm,
        input.steps,
        input.tier
      );
      const ageBand = await getAgeBand();
      const isMinor = ageBand === 'under13' || ageBand === 'teen';
      const capped = await applyDailyXpCap(rawXp, isMinor, todayKey);
      const xpEarned = capped.awardedXp;

      const nextTotalXp = existingXp + xpEarned;
      const nextLevel = getLevelProgress(nextTotalXp).level;
      const leveledUp = nextLevel > existingLevel;

      const userId = user?.id || 'guest';
      let updatedStreak = streakData;
      if (rawXp > 0) {
        updatedStreak = await recordWorkoutCompletion(userId, input.steps);
        setStreakData(updatedStreak);
        setTodayKey(updatedStreak.todayKey);
      }

      let persistenceFailed = false;
      if (user && (xpEarned > 0 || rawXp > 0)) {
        const res = await updateProfile({
          current_streak: updatedStreak.currentStreak,
          longest_streak: updatedStreak.longestStreak,
          total_workouts: updatedStreak.totalWorkouts,
          total_xp: nextTotalXp,
          current_level: nextLevel,
        });
        if (res.error) persistenceFailed = true;
      }

      return {
        xpEarned: persistenceFailed ? 0 : xpEarned,
        xpCapped: persistenceFailed ? false : capped.xpCapped,
        totalXp: persistenceFailed ? existingXp : nextTotalXp,
        currentLevel: persistenceFailed ? existingLevel : nextLevel,
        leveledUp: persistenceFailed ? false : leveledUp,
      };
    },
    [user, todayKey, streakData, updateProfile]
  );

  const value: AuthContextType = {
    user,
    session,
    profile,
    loading,
    todayKey,
    streakData,
    signUp,
    signIn,
    signOut,
    deleteAccount,
    continueAsGuest,
    updateProfile,
    completeWorkoutSession,
    completeRecoveryCheckIn,
    completeRunningSession,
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

export default AuthContext;
