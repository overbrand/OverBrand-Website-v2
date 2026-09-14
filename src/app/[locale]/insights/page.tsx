import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
import {
  ARTICLES,
  EDITOR_PICKS,
  FEATURED_INSIGHT,
  resolveInsight,
  type LocalizedInsight,
} from '@/lib/insights-data'
import {
  InsightsHero,
  FeaturedArticle,
  FilterBar,
  EditorPicks,
  ArticlesGrid,
  NewsletterBlock,
  type Article,
} from './insights-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'insightsPage' })
  return pageMetadata({
    locale,
    path: '/insights',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

export default async function InsightsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'insightsPage' })
  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  // Resolve copy, read time and dates to the active locale on the server so
  // the client components only receive display-ready strings.
  const toArticle = (insight: LocalizedInsight): Article => {
    const { readMinutes, date, ...rest } = resolveInsight(insight, locale)
    return {
      ...rest,
      readTime: t('read_time', { minutes: readMinutes }),
      date: date ? dateFormat.format(new Date(`${date}T00:00:00Z`)) : undefined,
    }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main>
        <InsightsHero />
        <FeaturedArticle article={toArticle(FEATURED_INSIGHT)} />
        <FilterBar />
        <EditorPicks picks={EDITOR_PICKS.map(toArticle)} />
        <ArticlesGrid articles={ARTICLES.map(toArticle)} />
        <NewsletterBlock />
      </main>
      <Footer />
    </>
  )
}
