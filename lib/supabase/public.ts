import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { supabasePublishableKey, supabaseUrl } from "./config";

/**
 * Cliente de solo lectura para contenido público (piezas, agenda).
 * No usa cookies: compatible con páginas estáticas/ISR y generateStaticParams.
 */
export function createPublicClient() {
  return createSupabaseClient(supabaseUrl(), supabasePublishableKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}