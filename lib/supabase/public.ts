import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "../env";

/** Cookie-less anon client for cached public reads. */
export function publicClient() {
  return createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
}
