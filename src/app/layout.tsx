import { Bebas_Neue, Montserrat } from 'next/font/google'
import { getLocale } from 'next-intl/server'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { publicEnvScript } from '@/lib/public-env'

// The public env script below must carry the running container's values, so no
// page may be baked into the image at build time.
export const dynamic = 'force-dynamic'

const bebasNeue = Bebas_Neue({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '400',
})

const montserrat = Montserrat({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Resolved from the [locale] segment by next-intl; falls back to the default
  // locale outside it (e.g. the root not-found).
  const locale = await getLocale()

  return (
    // suppressHydrationWarning handles the class="dark" mismatch from next-themes
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2855a0" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="OverBrand" />
        {/* Runtime configuration for client components. Must run before
            hydration, hence an inline script in <head>. */}
        <script dangerouslySetInnerHTML={{ __html: publicEnvScript() }} />
      </head>
      <body
        className={`${bebasNeue.variable} ${montserrat.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
