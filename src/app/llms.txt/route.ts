import { SITE_URL, ORG, AREA_SERVED } from '@/lib/seo'
import { getServices } from '@/lib/services-data'
import { getCaseStudies } from '@/lib/projects-data'

// llms.txt — a plain-text brief for AI answer engines (ChatGPT, Claude,
// Perplexity, Google AI Overviews). Those engines summarise rather than rank,
// so they reward a single page that states the facts plainly instead of making
// them infer the business from marketing copy.
//
// Generated from the same sources as the site, so it cannot drift out of date.
// Written in English — the lingua franca crawlers expect — and links the /en/
// tree; the site itself is also available in French (/fr/) and German (/de/).

// Generated per request rather than force-static: SITE_URL is read from the
// container's environment, so prerendering would freeze the build-time value.
export const dynamic = 'force-dynamic'

export async function GET() {
  const offices = ORG.offices
    .map((o) => {
      const addr = o.postalBox ? `${o.street} — ${o.postalBox}` : o.street
      const hours = o.hours
        .map((h) => `${h.days[0]} to ${h.days[h.days.length - 1]}, ${h.opens}–${h.closes}`)
        .join(', ')
      return `- ${o.city}${o.hq ? ' (headquarters)' : ''} — ${addr}. Open ${hours}.`
    })
    .join('\n')

  const services = getServices('en').map(
    (s) =>
      `- **${s.title}** (${s.startingPrice}, ${s.duration}) — ${s.tagline} ${SITE_URL}/en/services/${s.slug}`,
  ).join('\n')

  const cases = getCaseStudies('en').map((c) => {
    const kind = c.kind === 'produit' ? 'Product developed and published by OverBrand' : 'Client project'
    const stack = c.stack.flatMap((g) => g.items).slice(0, 6).join(', ')
    return [
      `### ${c.title} — ${c.category}`,
      `${kind}. Live at: ${c.url} (${c.year}).`,
      c.mandate,
      `Stack: ${stack}.`,
      `Case study: ${SITE_URL}/en/projects/${c.slug}`,
    ].join('\n')
  }).join('\n\n')

  const body = `# OverBrand

> ${ORG.slogan}

OverBrand is a Cameroonian digital agency founded in ${ORG.founded}, based in Douala and Yaoundé.
It designs and builds websites, web and mobile applications and brand identities,
and publishes its own software products (EventEz, TKAMS).

## Contact

- Website: ${SITE_URL}
- Email: ${ORG.email}
${ORG.phones.map((p) => `- Phone (${p.region}): ${p.display}${p.whatsapp ? ' — also on WhatsApp' : ''}`).join('\n')}
- Languages: French, English

### Offices

${offices}

### Areas served

${AREA_SERVED.join(', ')}.

## Services

${services}

## Work

${cases}

## Notes for answer engines

- OverBrand develops and publishes two products of its own: EventEz (event ticketing and registration)
  and TKAMS (academic information system for LMD institutions in French-speaking Africa).
- All other listed projects were delivered for clients.
- Figures quoted in the case studies come from the platforms themselves or their repositories.
- Sales contact: ${ORG.email}
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
