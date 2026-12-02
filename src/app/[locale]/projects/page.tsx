import { createClient } from '@/lib/supabase/server'
import { gqlClient } from '@/lib/graphql/client'
import {
  GET_SHOWCASE_PROJECTS,
  type GetShowcaseProjectsRes,
  type ShowcaseProject,
  unwrapEdges,
} from '@/lib/graphql/queries'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { CASE_SLUGS, PRODUCT_CASE_SLUGS, getCaseStudies, type CaseStudy } from '@/lib/projects-data'
import { pageMetadata, breadcrumbSchema, SITE_URL } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
import { ProjectsHub } from './projects-hub'
import { FILTER_KEYS, type FilterKey, type HubItem } from './hub-types'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projectsHub' })
  return pageMetadata({
    locale,
    path: '/projects',
    title: t('meta_title'),
    description: t('meta_description'),
    eyebrow: t('breadcrumb_projects'),
    ogBackground: '/projects/buynsellem-01.jpg',
  })
}

const FALLBACK_GRADIENT = 'linear-gradient(135deg, #0d2240 0%, #2855a0 60%, #3a6fd8 100%)'

// Filter membership is derived from the French source strings so it stays
// language-neutral: the same slug lands in the same filters in every locale.
const FR_CASES = new Map(getCaseStudies('fr').map((c) => [c.slug, c]))

function curatedFilters(slug: string): FilterKey[] {
  const fr = FR_CASES.get(slug)
  if (!fr) return ['all']
  const categories = fr.category.split('·').map((s) => s.trim().toLowerCase())
  const tokens = [...categories, ...fr.services.map((s) => s.toLowerCase())]
  const has = (needle: string) => tokens.some((tok) => tok.includes(needle))
  const keys: FilterKey[] = ['all']
  if (has('marketplace')) keys.push('marketplace')
  if (fr.kind === 'produit') keys.push('solutions')
  if (has('edtech') || has('éducation')) keys.push('edtech')
  if (tokens.includes('association')) keys.push('association')
  if (tokens.includes('ong')) keys.push('ngo')
  // Matched on the category, not on any token: a service like "Paiements Mobile
  // Money" would otherwise file a web-only project under the mobile filter.
  if (categories.includes('mobile') || fr.services.some((s) => /\bapp(lication)? mobile\b/i.test(s))) {
    keys.push('mobile')
  }
  if (has('refonte')) keys.push('rebuild')
  return keys
}

// Admin-managed projects have a free-text category: match it against the
// localized filter labels (the "solutions" filter is reserved for curated products).
function liveFilters(category: string | null, labels: string[]): FilterKey[] {
  const cat = (category ?? '').toLowerCase()
  const keys: FilterKey[] = ['all']
  if (!cat) return keys
  FILTER_KEYS.forEach((key, i) => {
    if (key === 'all' || key === 'solutions') return
    const label = labels[i]?.toLowerCase()
    if (label && (cat.includes(label) || label.includes(cat))) keys.push(key)
  })
  return keys
}

async function getAllProjects(): Promise<ShowcaseProject[]> {
  try {
    const data = await gqlClient.request<GetShowcaseProjectsRes>(GET_SHOWCASE_PROJECTS)
    const rows = unwrapEdges(data.showcase_projectsCollection?.edges)
    if (rows.length) return rows
  } catch {
    /* ignore */
  }

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('showcase_projects')
      .select('*')
      .eq('visible', true)
      .order('display_order', { ascending: true })
    if (data?.length) return data as ShowcaseProject[]
  } catch {
    /* ignore */
  }

  return []
}

export default async function ProjectsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projectsHub' })
  const cases: CaseStudy[] = getCaseStudies(locale)
  const labels = t.raw('filters') as string[]
  const live = await getAllProjects()
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // The curated case studies always lead the hub — client projects first, then
  // OverBrand's own solutions. Supabase-managed showcase projects come after.
  const curatedItems: HubItem[] = cases.map((c) => ({
    id: c.slug,
    title: c.title,
    category: c.category,
    year: c.year,
    client: c.client,
    image: c.cover,
    imagePosition: 'top',
    gradient: FALLBACK_GRADIENT,
    isSolution: PRODUCT_CASE_SLUGS.has(c.slug),
    filters: curatedFilters(c.slug),
  }))

  const liveItems: HubItem[] = live
    .filter((p) => !CASE_SLUGS.includes(p.id))
    .map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      year: p.year,
      client: p.client,
      image: p.image_url,
      imagePosition: p.image_position ?? 'center',
      gradient: p.gradient || FALLBACK_GRADIENT,
      isSolution: false,
      filters: liveFilters(p.category, labels),
    }))

  const items = [...curatedItems, ...liveItems]

  // Lets engines enumerate the portfolio without parsing the grid markup.
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('collection_name'),
    url: `${SITE_URL}/${locale}/projects`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: CASE_SLUGS.length,
      itemListElement: cases.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.title,
        url: `${SITE_URL}/${locale}/projects/${c.slug}`,
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema(locale, [
              { name: t('breadcrumb_home'), path: '' },
              { name: t('breadcrumb_projects'), path: '/projects' },
            ]),
          ),
        }}
      />
      <Navbar isLoggedIn={!!user} />
      <ProjectsHub
        items={items}
        filterLabels={labels}
        liveLinks={cases.map((c) => ({ slug: c.slug, url: c.url, label: c.urlLabel }))}
        metrics={{ platforms: CASE_SLUGS.length, solutions: PRODUCT_CASE_SLUGS.size }}
      />
      <Footer />
    </>
  )
}
