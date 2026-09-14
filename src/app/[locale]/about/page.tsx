import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import {
  AboutView,
  type AboutContent,
  type TimelineEntry,
  type ValueEntry,
} from './about-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'aboutPage' })
  return pageMetadata({
    locale,
    path: '/about',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'aboutPage' })

  const content: AboutContent = {
    eyebrow: t('eyebrow'),
    title_1: t('title_1'),
    title_2: t('title_2'),
    title_3: t('title_3'),
    title_highlight: t('title_highlight'),
    studio_label: t('studio_label'),
    manifesto: t('manifesto'),
    manifesto_author: t('manifesto_author'),
    quote_open: t('quote_open'),
    quote_close: t('quote_close'),
    stats: [
      { value: '50+', label: t('stat_projects') },
      { value: '40+', label: t('stat_clients') },
      { value: '5+', label: t('stat_years') },
      { value: '12', label: t('stat_experts'), accent: true },
    ],
    history_title_1: t('history_title_1'),
    history_title_2: t('history_title_2'),
    timeline: t.raw('timeline') as TimelineEntry[],
    values_title_1: t('values_title_1'),
    values_title_2: t('values_title_2'),
    values: t.raw('values') as ValueEntry[],
    how_title: t('how_title'),
    how_items: t.raw('how_items') as string[],
    refuse_title: t('refuse_title'),
    refuse_items: t.raw('refuse_items') as string[],
    team_eyebrow: t('team_eyebrow'),
    team_title_1: t('team_title_1'),
    team_title_highlight: t('team_title_highlight'),
    team_title_2: t('team_title_2'),
    team_link: t('team_link'),
    cta_title_1: t('cta_title_1'),
    cta_title_2: t('cta_title_2'),
    cta_button: t('cta_button'),
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <AboutView content={content} />
      </main>
      <Footer />
    </>
  )
}
