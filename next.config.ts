import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n.ts')

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['graphql-request'],
  async redirects() {
    // Routes used to be French. They may still be indexed or bookmarked, so each
    // legacy path gets a permanent redirect to its English replacement instead
    // of a 404 — this keeps the accumulated search signals on the new URLs.
    const legacy: [string, string][] = [
      ['/a-propos', '/about'],
      ['/carrieres', '/careers'],
      ['/equipe', '/team'],
      ['/processus', '/process'],
      ['/projets/:path*', '/projects/:path*'],
      ['/legal/mentions-legales', '/legal/legal-notice'],
      ['/legal/confidentialite', '/legal/privacy'],
      ['/legal/cgv', '/legal/terms'],
      ['/services/creation-sites-web', '/services/website-design'],
      ['/services/logiciels-applications', '/services/software-applications'],
      ['/services/hebergement-gestion', '/services/hosting-management'],
      ['/services/publicite-en-ligne', '/services/online-advertising'],
      ['/services/visibilite-google', '/services/seo'],
      ['/services/logo-identite-marque', '/services/brand-identity'],
      ['/services/creation-contenus', '/services/content-creation'],
      ['/dashboard/devis', '/dashboard/quotes'],
      ['/dashboard/profil', '/dashboard/profile'],
      ['/dashboard/projets/:path*', '/dashboard/projects/:path*'],
      ['/admin/devis', '/admin/quotes'],
      ['/admin/equipe', '/admin/team'],
      ['/admin/projets/:path*', '/admin/projects/:path*'],
      ['/admin/utilisateurs', '/admin/users'],
      ['/admin/vitrine', '/admin/showcase'],
    ]
    return legacy.map(([from, to]) => ({
      source: `/:locale(fr|en|de)${from}`,
      destination: `/:locale${to}`,
      permanent: true,
    }))
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vagvkngqlihgysfdxyxr.supabase.co',
      },
      // allow any https image (external URLs added via admin)
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

export default withNextIntl(nextConfig)
