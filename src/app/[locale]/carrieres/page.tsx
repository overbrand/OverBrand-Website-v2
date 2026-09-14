import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { createClient } from '@/lib/supabase/server'
import { ORG, breadcrumbSchema, pageMetadata } from '@/lib/seo'
import {
  CareersBenefits,
  CareersCTA,
  CareersFit,
  CareersHero,
  CareersPositions,
  CareersProcess,
} from './careers-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'careersPage' })
  return pageMetadata({
    locale,
    path: '/carrieres',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const [tNav, supabase] = await Promise.all([
    getTranslations({ locale, namespace: 'nav' }),
    createClient(),
  ])
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const breadcrumbs = breadcrumbSchema(locale, [
    { name: ORG.name, path: '' },
    { name: tNav('careers'), path: '/carrieres' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <Navbar isLoggedIn={!!user} />
      <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <CareersHero />
        <CareersBenefits />
        <CareersPositions />
        <CareersProcess />
        <CareersFit />
        <CareersCTA />
      </main>
      <Footer />
    </>
  )
}
