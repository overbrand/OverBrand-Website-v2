import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import type { TeamMember } from '@/lib/graphql/queries'
import { teamMembers } from '@/lib/content'
import { createClient } from '@/lib/supabase/server'
import { ORG, SITE_URL, breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { TeamGrid, TeamHero, TeamHiringCTA, TeamStats } from './team-client'
import { careersApplicationsEnabled } from '@/lib/features'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'teamPage' })
  return pageMetadata({
    locale,
    path: '/team',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

// Fallback list used while the frozen team export is empty.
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
// Note: `role` values (messages `teamPage.fallback_members`, fr) are reproduced
// exactly as given. Two of them ("Directrice Marketing", "Experte en gestion
// d'événements") carry feminine agreement that looks like it survived from the
// template these were pasted out of — confirm with the people concerned rather
// than assuming. The en/de translations use neutral wording meanwhile.
//
// Localised copy (`role`, `bio`) is looked up by `id` in
// `teamPage.fallback_members`; `tag` holds the canonical French value used to
// split founders from the rest and is localised at render time (see below).
type FallbackMember = Omit<TeamMember, 'role' | 'bio'>

// Canonical tag value, as stored in the `tag` field of a team member.
const FOUNDER_TAG = 'Co-fondateur'

const FALLBACK: FallbackMember[] = [
  {
    id: 'cedric-tefoye',
    name: 'Cédric TEFOYE',
    photo_url: null,
    photo_position: null,
    tag: FOUNDER_TAG,
    linkedin_url: null,
    twitter_url: null,
    website_url: null,
    display_order: 1,
  },
  {
    id: 'brice-banfack',
    name: 'Banfack Temena Brice Kisito',
    photo_url: null,
    photo_position: null,
    tag: FOUNDER_TAG,
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,
    website_url: null,
    display_order: 2,
  },
  {
    id: 'yvan-kana',
    name: 'Yvan KANA',
    photo_url: null,
    photo_position: null,
    tag: FOUNDER_TAG,
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,  // TODO: GitHub — no dedicated column, rendered as "site"
    display_order: 3,
  },
  {
    id: 'franck-djoya',
    name: 'Franck DJOYA',
    photo_url: null,
    photo_position: null,
    tag: FOUNDER_TAG,
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,
    display_order: 4,
  },
  {
    id: 'yannick-noussi',
    name: 'Yannick NOUSSI',
    photo_url: null,
    photo_position: null,
    tag: FOUNDER_TAG,
    linkedin_url: null, // TODO: LinkedIn
    twitter_url: null,  // TODO: Twitter/X
    website_url: null,
    display_order: 5,
  },
]

type FallbackCopy = Record<string, { role: string; bio?: string }>

function localizedFallback(copy: FallbackCopy): TeamMember[] {
  return FALLBACK.map((member) => ({
    ...member,
    role: copy[member.id]?.role ?? '',
    bio: copy[member.id]?.bio || null,
  }))
}

// Members are frozen in the repository (src/lib/team-data.ts); the hardcoded
// list below still stands in while that export is empty.
function getTeam(fallback: TeamMember[]): TeamMember[] {
  return teamMembers.length ? teamMembers : fallback
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'teamPage' })
  const tNav = await getTranslations({ locale, namespace: 'nav' })
  const [members, supabase] = await Promise.all([
    getTeam(localizedFallback(t.raw('fallback_members') as FallbackCopy)),
    createClient(),
  ])
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Co-founders lead the page; anyone added later through Supabase falls into
  // the grid below. The split uses the canonical tag, then the tag is shown in
  // the visitor's language.
  const localizeTag = (m: TeamMember): TeamMember =>
    m.tag === FOUNDER_TAG ? { ...m, tag: t('founder_tag') } : m
  const leadership = members.filter((m) => m.tag === FOUNDER_TAG).map(localizeTag)
  const rest = members.filter((m) => m.tag !== FOUNDER_TAG)

  const stats = [
    { value: String(members.length), label: t('stat_founders') },
    { value: ORG.founded, label: t('stat_founded') },
    { value: String(ORG.offices.length), label: t('stat_offices') },
    { value: '3', label: t('stat_languages') },
  ]

  // ── Structured data ───────────────────────────────────────────────────
  const breadcrumbs = breadcrumbSchema(locale, [
    { name: ORG.name, path: '' },
    { name: tNav('team'), path: '/team' },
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
              <TeamGrid members={rest} title={t('full_team_title')} />
            </div>
          </section>
        )}

        {careersApplicationsEnabled() && <TeamHiringCTA />}
      </main>
      <Footer />
    </>
  )
}
