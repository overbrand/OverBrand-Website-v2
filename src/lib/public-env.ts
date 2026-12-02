/**
 * Public configuration handed to the browser at request time.
 *
 * `NEXT_PUBLIC_*` variables are inlined into the client bundle by `next build`,
 * which welds every value to the image: changing one means rebuilding and
 * republishing. These are read from the container's environment instead and
 * injected by the root layout, so a new value only needs a container restart.
 *
 * Never put a secret here — everything below ends up in the page source.
 */
export type PublicEnv = {
  supabaseUrl: string
  supabaseAnonKey: string
}

/** Global the root layout parks the values on for client code to pick up. */
export const PUBLIC_ENV_KEY = '__OVERBRAND_PUBLIC_ENV__'

/** Server side: read the container's environment. */
export function readPublicEnv(): PublicEnv {
  return {
    supabaseUrl: process.env.SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY ?? '',
  }
}

/** Body of the inline <script> that carries the values to the browser. */
export function publicEnvScript(): string {
  // `<` is escaped so a value can never close the surrounding <script> tag.
  const json = JSON.stringify(readPublicEnv()).replace(/</g, '\\u003c')
  return `window.${PUBLIC_ENV_KEY}=${json}`
}

/** Browser side: read what the root layout injected. */
export function publicEnv(): PublicEnv {
  // A client component rendered on the server (SSR) has no injected global but
  // does have the real environment.
  if (typeof window === 'undefined') return readPublicEnv()

  const env = (window as unknown as Record<string, PublicEnv | undefined>)[PUBLIC_ENV_KEY]
  if (!env?.supabaseUrl || !env?.supabaseAnonKey) {
    throw new Error(
      'Public env missing: set SUPABASE_URL and SUPABASE_ANON_KEY on the server.',
    )
  }
  return env
}
