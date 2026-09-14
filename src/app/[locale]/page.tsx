import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
// Above-the-fold — loaded immediately
import { HeroSection } from '@/components/sections/hero'
import { ServicesSection } from '@/components/sections/services'
import { ProjectsSection } from '@/components/sections/projects'
import { createClient } from '@/lib/supabase/server'
import { getTranslations } from 'next-intl/server'
import { gqlClient } from '@/lib/graphql/client'
import {
  GET_SHOWCASE_PROJECTS,
  type GetShowcaseProjectsRes,
  unwrapEdges,
} from '@/lib/graphql/queries'
import { getClientCases } from '@/lib/projects-data'

// Below-the-fold — lazy loaded (reduces initial JS bundle)
const StatsSection       = dynamic(() => import('@/components/sections/stats').then(m => ({ default: m.StatsSection })))
const AboutSection       = dynamic(() => import('@/components/sections/about').then(m => ({ default: m.AboutSection })))
const ProcessSection     = dynamic(() => import('@/components/sections/process').then(m => ({ default: m.ProcessSection })))
const TestimonialsSection = dynamic(() => import('@/components/sections/testimonials').then(m => ({ default: m.TestimonialsSection })))
const FAQSection         = dynamic(() => import('@/components/sections/faq').then(m => ({ default: m.FAQSection })))
const ContactSection     = dynamic(() => import('@/components/sections/contact').then(m => ({ default: m.ContactSection })))
const CTASection         = dynamic(() => import('@/components/sections/cta').then(m => ({ default: m.CTASection })))

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://overbrand.net'

const CASE_GRADIENTS = [
  { gradient: 'linear-gradient(135deg, #0d2240 0%, #2855a0 50%, #3a6fd8 100%)', accent: '#3a6fd8' },
  { gradient: 'linear-gradient(135deg, #1a3a6b 0%, #6b9fd4 100%)', accent: '#6b9fd4' },
  { gradient: 'linear-gradient(160deg, #2855a0 0%, #0d2240 100%)', accent: '#2855a0' },
  { gradient: 'linear-gradient(135deg, #3a6fd8 0%, #1a3a6b 100%)', accent: '#3a6fd8' },
]

// Real client case studies stand in until the admin curates showcase projects.
// Resolved here rather than in the client section so the trilingual case-study
// data stays out of the browser bundle.
function caseStudyProjects(locale: string) {
  return getClientCases(locale).map((c, i) => ({
    id: c.slug,
    title: c.title,
    category: c.category,
    description: c.services.join(' · '),
    ...CASE_GRADIENTS[i % CASE_GRADIENTS.length],
    size: i === 0 ? 'large' : 'medium',
    image_url: c.cover,
    image_position: null,
  }))
}

// Minimal skeleton used while a section's JS chunk loads
function SectionSkeleton() {
  return (
    <div
      className="section"
      style={{ background: 'var(--bg)', minHeight: '200px' }}
      aria-hidden
    />
  )
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // ── Fetch showcase projects via GraphQL (fallback → REST) ───────────────
  let showcaseProjects = null

  try {
    const data = await gqlClient.request<GetShowcaseProjectsRes>(GET_SHOWCASE_PROJECTS)
    showcaseProjects = unwrapEdges(data.showcase_projectsCollection?.edges)
  } catch {
    // fallback to REST
  }

  if (!showcaseProjects) {
    try {
      const { data } = await supabase
        .from('showcase_projects')
        .select('*')
        .eq('visible', true)
        .order('display_order', { ascending: true })
        .limit(5)
      showcaseProjects = data
    } catch {
      showcaseProjects = []
    }
  }

  // ── FAQPage structured data ─────────────────────────────────────────────
  const tFaq = await getTranslations({ locale, namespace: 'faq' })
  const rawFaqItems = tFaq.raw('items')
  const faqItems: { q: string; a: string }[] = Array.isArray(rawFaqItems) ? rawFaqItems : []

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/${locale}/#faq`,
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  // ── Services structured data ────────────────────────────────────────────
  const tServices = await getTranslations({ locale, namespace: 'services' })
  const rawServiceItems = tServices.raw('items')
  const serviceItems: { title: string; description: string }[] = Array.isArray(rawServiceItems)
    ? rawServiceItems
    : Object.values(rawServiceItems ?? {})

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/${locale}/#services`,
    name: locale === 'fr' ? 'Nos Services' : locale === 'de' ? 'Unsere Leistungen' : 'Our Services',
    itemListElement: serviceItems.map((svc, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: svc.title,
        description: svc.description,
        provider: { '@id': `${SITE_URL}/#organization` },
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <Navbar isLoggedIn={!!user} />
      <main>
        {/* ── Above the fold — immediate ── */}
        <HeroSection />
        <ServicesSection />
        <ProjectsSection
          projects={showcaseProjects?.length ? showcaseProjects : caseStudyProjects(locale)}
        />

        {/* ── Below the fold — lazy loaded ── */}
        <Suspense fallback={<SectionSkeleton />}>
          <StatsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ProcessSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FAQSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ContactSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <CTASection />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
