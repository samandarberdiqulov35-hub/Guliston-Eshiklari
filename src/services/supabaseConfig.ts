/**
 * Environment-driven Supabase configuration stub.
 * Keeps all credentials strictly in env vars (no secrets committed to frontend code).
 * When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured in a later stage,
 * catalogService and orderService can switch seamlessly to live Supabase REST/SDK calls.
 */
export const SUPABASE_CONFIG = {
  url: import.meta.env.VITE_SUPABASE_URL ?? '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
};

export function isSupabaseConfigured(): boolean {
  return (
    Boolean(SUPABASE_CONFIG.url) &&
    Boolean(SUPABASE_CONFIG.anonKey) &&
    !SUPABASE_CONFIG.url.includes('YOUR_PROJECT_REF')
  );
}
