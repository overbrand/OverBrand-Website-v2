import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import { ProcessView, type ProcessCopy, type ProcessStep } from './process-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'processPage' })
  return pageMetadata({
    locale,
    path: '/process',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

// The pricing card rendered with the gradient treatment.
const FEATURED_TIER = 'SIGNATURE'

export default async function ProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const tProcess = await getTranslations({ locale, namespace: 'process' })
  const tPage = await getTranslations({ locale, namespace: 'processPage' })

  // The `process` namespace only carries the short title/description for each
  // step; the long-form copy lives in `processPage.steps_long` (same order).
  const rawSteps = (tProcess.raw('steps') ?? []) as Array<{ title: string; description: string }>
  const longForm = (tPage.raw('steps_long') ?? []) as string[]
  const steps: ProcessStep[] = rawSteps.map((s, i) => ({
    title: s.title,
    description: s.description,
    longForm: longForm[i] ?? '',
  }))

  const tiers = (tPage.raw('tiers') ?? []) as Array<{ name: string; price: string; desc: string }>
  const copy: ProcessCopy = {
    eyebrow: tPage('eyebrow'),
    heroTitle1: tPage('hero_title_1'),
    heroTitle2: tPage('hero_title_2'),
    heroTitle3: tPage('hero_title_3'),
    heroLead: tPage('hero_lead'),
    manifesto1: tPage('manifesto_1'),
    manifesto2: tPage('manifesto_2'),
    stepMeta: tPage('step_meta'),
    pricingTitle1: tPage('pricing_title_1'),
    pricingTitle2: tPage('pricing_title_2'),
    tiers: tiers.map((tier) => ({ ...tier, featured: tier.name === FEATURED_TIER })),
    questionMark: tPage('question_mark'),
    ctaTitle1: tPage('cta_title_1'),
    ctaTitle2: tPage('cta_title_2'),
    ctaHighlight: tPage('cta_highlight'),
    ctaButton: tPage('cta_button'),
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <ProcessView steps={steps} copy={copy} />
      </main>
      <Footer />
    </>
  )
}
