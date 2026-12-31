import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Cliente público, sem login: o site só lê dados do Supabase.
export function createClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
