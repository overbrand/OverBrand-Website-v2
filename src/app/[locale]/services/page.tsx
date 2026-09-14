import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { getServices } from '@/lib/services-data'
import { pageMetadata } from '@/lib/seo'
import { ServicesHub, type HubCopy, type Pack } from './services-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'servicesPage' })
  return pageMetadata({
    locale,
    path: '/services',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

const COPY_KEYS: (keyof HubCopy)[] = [
  'eyebrow',
  'title_1',
  'title_2',
  'title_3',
  'lead',
  'philosophy_title_1',
  'philosophy_title_2',
  'philosophy_highlight',
  'philosophy_body',
  'stack_label',
  'detail_link',
  'expertise_badge',
  'packs_title_1',
  'packs_title_2',
  'pack_link',
  'cta_title_1',
  'cta_title_2',
  'cta_highlight',
  'cta_button',
]

export default async function ServicesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'servicesPage' })

  const copy = Object.fromEntries(COPY_KEYS.map((k) => [k, t(k)])) as HubCopy
  const packs = t.raw('packs') as Pack[]
  const services = getServices(locale)

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <ServicesHub copy={copy} services={services} packs={packs} />
      <Footer />
    </>
  )
}
