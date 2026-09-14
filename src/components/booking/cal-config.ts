// Cal.com booking embed — self-hosted instance.
//
// The embed script is loaded from our own Cal origin (not app.cal.com), so the
// booking iframe, popup and inline calendar all point at cal.overbrand.net.

export const CAL_ORIGIN = 'https://cal.overbrand.net'
export const CAL_EMBED_JS_URL = `${CAL_ORIGIN}/embed/embed.js`
export const CAL_LINK = 'team/overbrand/consultation-gratuite'
export const CAL_NAMESPACE = 'consultation-gratuite'
export const CAL_DURATION = '30'

/** Direct booking page — fallback when the embed script can't load. */
export const CAL_BOOKING_URL = `${CAL_ORIGIN}/${CAL_LINK}?duration=${CAL_DURATION}`

export type CalTheme = 'light' | 'dark'

// Mirrors the theme tokens in src/app/globals.css so the booking UI reads as
// part of the site rather than a third-party widget.
const CSS_VARS: Record<CalTheme, Record<string, string>> = {
  light: {
    'cal-brand': '#2855a0',
    'cal-brand-emphasis': '#1a3a6b',
    'cal-brand-text': '#ffffff',
    'cal-bg': '#ffffff',
    'cal-bg-muted': '#eef1f8',
    'cal-bg-subtle': '#e8edf7',
    'cal-bg-emphasis': '#d8e0f0',
    'cal-border': '#c8d3e8',
    'cal-border-subtle': '#d8e0f0',
    'cal-border-booker': '#c8d3e8',
    'cal-text': '#0d1a30',
    'cal-text-emphasis': '#0d1a30',
    'cal-text-subtle': '#3d5070',
    'cal-text-muted': '#7a90b0',
  },
  dark: {
    'cal-brand': '#3a6fd8',
    'cal-brand-emphasis': '#6b9fd4',
    'cal-brand-text': '#ffffff',
    'cal-bg': '#0d1a2e',
    'cal-bg-muted': '#080f1e',
    'cal-bg-subtle': '#122038',
    'cal-bg-emphasis': '#1a2d4a',
    'cal-border': '#1a2d4a',
    'cal-border-subtle': '#122038',
    'cal-border-booker': '#1a2d4a',
    'cal-text': '#e8eef8',
    'cal-text-emphasis': '#ffffff',
    'cal-text-subtle': '#8aa0c0',
    'cal-text-muted': '#4d6585',
  },
}

/** Global UI settings applied to every booking view of the namespace. */
export function calUiConfig(theme: CalTheme) {
  const dark = theme === 'dark'
  return {
    theme,
    // Our instance honours the legacy `styles` API (verified in the browser).
    // Only the brand colour is set: `body` transparency strips the booker
    // card's background, and `enabledDateButton` also paints the selected day,
    // making it indistinguishable from the other available days.
    //
    // On this Cal release the selected day reads `--brand-color` (light) and
    // `--brand-color-dark-mode` (dark), both served from the team's Appearance
    // settings. `brandColor` below only overrides the light one, so the dark
    // brand colour must be set in Cal itself (Team → Appearance → brand
    // colours: light #2855a0, dark #3a6fd8).
    styles: {
      branding: { brandColor: dark ? '#3a6fd8' : '#2855a0' },
    },
    // Newer Cal releases read the palette from CSS vars instead; kept so an
    // instance upgrade doesn't lose the theming.
    cssVarsPerTheme: CSS_VARS,
    hideEventTypeDetails: false,
    layout: 'month_view' as const,
  }
}

/** Per-embed config — query params forwarded to the booking page. */
export function calEmbedConfig(theme: CalTheme) {
  return {
    layout: 'month_view' as const,
    theme,
    duration: CAL_DURATION,
  }
}
