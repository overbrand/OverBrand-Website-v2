import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { SERVICE_SLUGS, getServices, getService } from '@/lib/services-data'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'
import { serviceSchema } from '@/lib/schema'
import { routing } from '@/i18n/routing'
import { ServiceDetail, type DetailCopy, type Tier } from './service-detail-client'

export function generateStaticParams() {
  return SERVICE_SLUGS.flatMap((slug) => routing.locales.map((locale) => ({ locale, slug })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const service = getService(slug, locale)
  const t = await getTranslations({ locale, namespace: 'serviceDetail' })
  if (!service) {
    return { title: t('not_found'), robots: { index: false, follow: false } }
  }

  return pageMetadata({
    locale,
    path: `/services/${service.slug}`,
    // Localised intent: most searches for these services in the market are
    // phrased with the city, so it belongs in the title.
    title: t('meta_title', { title: service.title }),
    description: `${service.tagline} ${service.description}`.slice(0, 300),
    // Branded card rather than `service.image`: those are generic stock photos
    // and carried no title when shared.
    eyebrow: t('eyebrow_expertise'),
  })
}

const COPY_KEYS: Exclude<keyof DetailCopy, 'aside_items'>[] = [
  'breadcrumb_home',
  'breadcrumb_services',
  'eyebrow_expertise',
  'cta_quote',
  'cta_work',
  'aside_duration',
  'aside_from',
  'aside_tech',
  'aside_deliverables',
  'pull_1',
  'pull_2',
  'deliverables_title',
  'pricing_title',
  'tier_choose',
  'related_title',
  'related_link',
  'bottom_title',
  'bottom_button',
]

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const service = getService(slug, locale)
  if (!service) notFound()

  const t = await getTranslations({ locale, namespace: 'serviceDetail' })

  const copy = {
    ...Object.fromEntries(COPY_KEYS.map((k) => [k, t(k)])),
    aside_items: t('aside_items', { count: service.deliverables.length }),
  } as DetailCopy

  const tiers: Tier[] = [
    { name: t('tier_launch_name'), price: service.startingPrice, desc: t('tier_launch_desc') },
    { name: t('tier_signature_name'), price: t('tier_signature_price'), desc: t('tier_signature_desc'), feat: true },
    { name: t('tier_enterprise_name'), price: t('tier_enterprise_price'), desc: t('tier_enterprise_desc') },
  ]

  const bottomLead = t.rich('bottom_lead', {
    // Not lowercased: German capitalises nouns, so folding the title would
    // misspell it.
    name: service.title,
    service: (chunks) => (
      <strong className="font-bold text-white" style={{ borderBottom: '2px solid rgba(255,255,255,0.5)' }}>
        {chunks}
      </strong>
    ),
  })

  // Related services: the first three others in catalogue order.
  const related = getServices(locale)
    .filter((s) => s.slug !== slug)
    .slice(0, 3)

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(locale, service)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema(locale, [
              { name: t('breadcrumb_home'), path: '' },
              { name: t('breadcrumb_services'), path: '/services' },
              { name: service.title, path: `/services/${service.slug}` },
            ]),
          ),
        }}
      />
      <Navbar isLoggedIn={!!user} />
      <ServiceDetail service={service} related={related} tiers={tiers} copy={copy} bottomLead={bottomLead} />
      <Footer />
    </>
  )
}
