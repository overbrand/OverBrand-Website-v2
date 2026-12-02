import { createBrowserClient } from '@supabase/ssr'
import { publicEnv } from '@/lib/public-env'

export function createClient() {
  // Values come from the root layout at request time, not from the bundle, so
  // the same image can run against any Supabase project.
  const { supabaseUrl, supabaseAnonKey } = publicEnv()
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
