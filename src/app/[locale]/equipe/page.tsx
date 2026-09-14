import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { gqlClient } from '@/lib/graphql/client'
import {
  GET_TEAM_MEMBERS,
  type GetTeamMembersRes,
  type TeamMember,
  unwrapEdges,
} from '@/lib/graphql/queries'
import { createClient } from '@/lib/supabase/server'
import { ORG, SITE_URL, breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { TeamGrid, TeamHero, TeamHiringCTA, TeamStats } from './team-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'teamPage' })
  return pageMetadata({
    locale,
    path: '/equipe',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

// Fallback list used when Supabase team_members is empty.
//
// These are the real co-founders. Two things are deliberately left empty:
//
//  - `photo_url` is null. The previous entries used Unsplash stock portraits of
//    strangers under real names; putting a photo of someone else next to a named
//    person misrepresents them. The layout falls back to their initials until
//    real photographs are supplied.
//  - Social URLs are null because only the *platforms* were supplied, not the
//    addresses. Each `TODO` below lists which profiles to fill in. A `'#'`
//    placeholder would render a visible but dead link, which is worse.
//
// Note: `role` values are reproduced exactly as given. Two of them ("Directrice
// Marketing", "Experte en gestion d'événements") carry feminine agreement that
// looks like it survived from the template these were pasted out of — confirm
// with the people concerned rather than assuming.
const FALLBACK: TeamMember[] = [
  {
    id: 'cedric-tefoye',
    name: 'Cédric TEFOYE',
    role: 'Fondateur & CEO',
    bio: null,
    photo_url: null,
    photo_position: null,
    tag: 'Co-fondateur',
    linkedin_url: null,
    twitter_url: null,
    website_url: null,
    display_order: 1,
  },
  {
    id: 'brice-banfack',
    name: 'Banfack Temena Brice Kisito',
    role: 'Vice-président',
    bio: "Vice-président de Cœurs Braves et ingénieur senior Azure Cloud. Architecture cloud sécurisée pour les environnements réglementés — identité, réseaux et gouvernance.",
    photo_url: null,
    photo_position: null,
    tag: 'Co-fondateur',
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,
    website_url: null,
    display_order: 2,
  },
  {
    id: 'yvan-kana',
    name: 'Yvan KANA',
    role: 'Directeur Technique',
    bio: "Ingénieur logiciel passionné par la création de solutions innovantes.",
    photo_url: null,
    photo_position: null,
    tag: 'Co-fondateur',
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,  // TODO: GitHub — no dedicated column, rendered as "site"
    display_order: 3,
  },
  {
    id: 'franck-djoya',
    name: 'Franck DJOYA',
    role: 'Directrice Marketing',
    bio: "Spécialiste en marketing digital avec plus de 8 ans d'expérience.",
    photo_url: null,
    photo_position: null,
    tag: 'Co-fondateur',
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,
    display_order: 4,
  },
  {
    id: 'yannick-noussi',
    name: 'Yannick NOUSSI',
    role: 'Responsable des Opérations',
    bio: "Experte en gestion d'événements et en expérience client.",
    photo_url: null,
    photo_position: null,
    tag: 'Co-fondateur',
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,
    display_order: 5,
  },
]

async function getTeam(): Promise<TeamMember[]> {
  // Prefer GraphQL → Supabase REST fallback → hardcoded fallback.
  try {
    const data = await gqlClient.request<GetTeamMembersRes>(GET_TEAM_MEMBERS)
    const members = unwrapEdges(data.team_membersCollection?.edges)
    if (members.length) return members
  } catch {
    /* fallthrough */
  }

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('team_members')
      .select('*')
      .eq('visible', true)
      .order('display_order', { ascending: true })
    if (data?.length) return data as TeamMember[]
  } catch {
    /* fallthrough */
  }

  return FALLBACK
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const [t, tNav, members, supabase] = await Promise.all([
    getTranslations({ locale, namespace: 'teamPage' }),
    getTranslations({ locale, namespace: 'nav' }),
    getTeam(),
    createClient(),
  ])
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Co-founders lead the page; anyone added later through Supabase falls into
  // the grid below.
  const leadership = members.filter((m) => m.tag === 'Co-fondateur')
  const rest = members.filter((m) => m.tag !== 'Co-fondateur')

  const stats = [
    { value: String(members.length), label: t('stat_founders') },
    { value: ORG.founded, label: t('stat_founded') },
    { value: String(ORG.offices.length), label: t('stat_offices') },
    { value: '3', label: t('stat_languages') },
  ]

  // ── Structured data ───────────────────────────────────────────────────
  const breadcrumbs = breadcrumbSchema(locale, [
    { name: ORG.name, path: '' },
    { name: tNav('team'), path: '/equipe' },
  ])

  const teamSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('meta_title'),
    itemListElement: members.map((member, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        description: member.bio ?? undefined,
        image: member.photo_url ?? undefined,
        url: member.linkedin_url ?? undefined,
        worksFor: { '@id': `${SITE_URL}/#organization` },
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }}
      />

      <Navbar isLoggedIn={!!user} />
      <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <TeamHero count={members.length} />

        <TeamStats stats={stats} />

        {/* Co-founders */}
        <section className="section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TeamGrid members={leadership} />
          </div>
        </section>

        {/* Full team — only rendered once non-founder members exist in Supabase,
            otherwise this section would be an empty heading. */}
        {rest.length > 0 && (
          <section className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <TeamGrid members={rest} title="L'équipe complète." />
            </div>
          </section>
        )}

        <TeamHiringCTA />
      </main>
      <Footer />
    </>
  )
}
