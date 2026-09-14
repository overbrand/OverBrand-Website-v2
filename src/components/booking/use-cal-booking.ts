'use client'

import { useEffect, useState } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { useTheme } from 'next-themes'
import { CAL_EMBED_JS_URL, CAL_NAMESPACE, calUiConfig, type CalTheme } from './cal-config'

/**
 * Loads the self-hosted Cal.com embed script once (getCalApi dedupes it),
 * defines the booking namespace and keeps its theme in sync with the site's.
 *
 * `ready` flips once the namespace exists — before that, a `data-cal-link`
 * click has nothing to open, so callers fall back to the booking page URL.
 */
export function useCalBooking() {
  const { resolvedTheme } = useTheme()
  // The site is dark-first; before next-themes resolves, assume dark.
  const theme: CalTheme = resolvedTheme === 'light' ? 'light' : 'dark'
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    getCalApi({ namespace: CAL_NAMESPACE, embedJsUrl: CAL_EMBED_JS_URL })
      .then((cal) => {
        if (cancelled) return
        cal('ui', calUiConfig(theme))
        setReady(true)
      })
      .catch(() => {
        // Script blocked or instance down — buttons keep their link fallback.
      })
    return () => {
      cancelled = true
    }
  }, [theme])

  return { theme, ready }
}
