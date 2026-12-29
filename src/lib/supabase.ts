import type { SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** True when a Supabase project is configured via environment variables. */
export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let clientPromise: Promise<SupabaseClient> | null = null;

/**
 * Loads the Supabase client on demand so the library stays out of the
 * initial bundle for visitors who never book, order or open admin.
 */
export const loadSupabase = (): Promise<SupabaseClient> => {
  if (!supabaseConfigured) return Promise.reject(new Error("Supabase is not configured."));
  clientPromise ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    }),
  );
  return clientPromise;
};
