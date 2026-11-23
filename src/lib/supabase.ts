import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

/**
 * Supabase client configuration for AniFit.
 *
 * REPLACE THESE PLACEHOLDERS WITH YOUR ACTUAL SUPABASE CREDENTIALS:
 * 1. SUPABASE_URL: Your Supabase Project URL (e.g., https://xyzcompany.supabase.co)
 * 2. SUPABASE_ANON_KEY: Your Supabase Anonymous Public API Key
 *
 * Recommended setup in Expo:
 * Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to your .env file:
 *   EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
 *   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */
const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project-id.supabase.co';

const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-supabase-anon-key-placeholder';

export const supabase = createClient<any>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
