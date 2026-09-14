// Insights articles — consumed by /insights.
//
// Copy is trilingual (FR / EN / DE) via `Localized`. Structural fields —
// category key, read time, publication date, image, layout flags — are
// language-neutral and stay single. Dates are ISO strings and are formatted
// with the active locale at render time; read time is a minute count so the
// unit can be worded per locale.

import { pick, type Localized } from '@/lib/i18n-content'

export type InsightCategory =
  | 'feature'
  | 'editorial'
  | 'interview'
  | 'tech'
  | 'dev'
  | 'design'
  | 'business'
  | 'strategy'
  | 'tutorial'

export const INSIGHT_CATEGORIES: Record<InsightCategory, Localized<string>> = {
  feature: { fr: 'Dossier', en: 'Feature', de: 'Dossier' },
  editorial: { fr: 'Édito', en: 'Editorial', de: 'Editorial' },
  interview: { fr: 'Interview', en: 'Interview', de: 'Interview' },
  tech: { fr: 'Tech', en: 'Tech', de: 'Tech' },
  dev: { fr: 'Dev', en: 'Dev', de: 'Dev' },
  design: { fr: 'Design', en: 'Design', de: 'Design' },
  business: { fr: 'Business', en: 'Business', de: 'Business' },
  strategy: { fr: 'Stratégie', en: 'Strategy', de: 'Strategie' },
  tutorial: { fr: 'Tuto', en: 'Tutorial', de: 'Tutorial' },
}

export type LocalizedInsight = {
  title: Localized<string>
  category: InsightCategory
  /** A person's name stays single; a collective byline is localized. */
  author: string | Localized<string>
  readMinutes: number
  /** ISO date (YYYY-MM-DD). */
  date?: string
  excerpt?: Localized<string>
  image?: string
  featured?: boolean
  dark?: boolean
  accent?: boolean
}

const TEAM: Localized<string> = {
  fr: 'Équipe OverBrand',
  en: 'OverBrand Team',
  de: 'OverBrand-Team',
}

export const FEATURED_INSIGHT: LocalizedInsight = {
  title: {
    fr: 'Pourquoi le design system est mort. Vive le design system.',
    en: 'Why the design system is dead. Long live the design system.',
    de: 'Warum das Designsystem tot ist. Es lebe das Designsystem.',
  },
  category: 'feature',
  author: 'Cédric Tefoye',
  readMinutes: 12,
  date: '2025-03-15',
  image: 'https://images.unsplash.com/photo-1541888049103-128f773ff17c?q=80&w=2000&auto=format&fit=crop',
}

export const EDITOR_PICKS: LocalizedInsight[] = [
  {
    title: {
      fr: "L'état du web au Cameroun en 2025",
      en: 'The state of the web in Cameroon in 2025',
      de: 'Der Stand des Webs in Kamerun 2025',
    },
    category: 'editorial',
    author: TEAM,
    readMinutes: 25,
    excerpt: {
      fr: 'Entre infrastructures en mutation et une génération de créatifs qui repousse les limites techniques.',
      en: 'Between shifting infrastructure and a generation of creatives pushing technical limits.',
      de: 'Zwischen einer Infrastruktur im Wandel und einer Generation von Kreativen, die technische Grenzen verschiebt.',
    },
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    featured: true,
  },
  {
    title: {
      fr: 'Comment on a migré 50 sites vers Next.js 15',
      en: 'How we migrated 50 sites to Next.js 15',
      de: 'Wie wir 50 Websites auf Next.js 15 migriert haben',
    },
    category: 'dev',
    author: 'Éric Mbappe',
    readMinutes: 15,
    excerpt: {
      fr: "Retours d'expérience et architecture d'une refonte massive.",
      en: 'Lessons learned and the architecture behind a large-scale rebuild.',
      de: 'Erfahrungen und Architektur eines umfassenden Relaunchs.',
    },
  },
  {
    title: {
      fr: 'Interview : Marie Nguyen de BioShop',
      en: 'Interview: Marie Nguyen of BioShop',
      de: 'Interview: Marie Nguyen von BioShop',
    },
    category: 'interview',
    author: 'Aïcha Traoré',
    readMinutes: 20,
    excerpt: {
      fr: 'Comment aligner éthique et conversion e-commerce en 2025.',
      en: 'How to reconcile ethics and e-commerce conversion in 2025.',
      de: 'Wie sich Ethik und E-Commerce-Conversion 2025 vereinbaren lassen.',
    },
    dark: true,
  },
]

export const ARTICLES: LocalizedInsight[] = [
  {
    title: {
      fr: 'Le SEO technique en 2025 : checklist complète',
      en: 'Technical SEO in 2025: the complete checklist',
      de: 'Technisches SEO 2025: die vollständige Checkliste',
    },
    category: 'tech',
    author: 'Aïcha Traoré',
    readMinutes: 18,
    excerpt: {
      fr: 'Core Web Vitals, API rendering, structure sémantique.',
      en: 'Core Web Vitals, API rendering, semantic structure.',
      de: 'Core Web Vitals, API-Rendering, semantische Struktur.',
    },
  },
  {
    title: {
      fr: 'Motion design : 5 principes pour ne pas lasser',
      en: 'Motion design: 5 principles to keep it fresh',
      de: 'Motion Design: 5 Prinzipien gegen Langeweile',
    },
    category: 'design',
    author: 'Fatou Diallo',
    readMinutes: 10,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: {
      fr: 'Devis agence : pourquoi on publie nos prix',
      en: 'Agency quotes: why we publish our prices',
      de: 'Agenturangebote: Warum wir unsere Preise veröffentlichen',
    },
    category: 'business',
    author: 'Cédric Tefoye',
    readMinutes: 8,
    excerpt: {
      fr: 'Fini le « sur devis ». Comment la transparence tarifaire est devenue notre meilleur filtre client.',
      en: 'No more "price on request". How pricing transparency became our best client filter.',
      de: 'Schluss mit „Preis auf Anfrage". Wie Preistransparenz zu unserem besten Kundenfilter wurde.',
    },
    dark: true,
  },
  {
    title: {
      fr: 'Le design system de BioShop en 47 tokens',
      en: "BioShop's design system in 47 tokens",
      de: 'Das Designsystem von BioShop in 47 Tokens',
    },
    category: 'design',
    author: 'Sandrine Biya',
    readMinutes: 12,
    excerpt: {
      fr: "Des tokens Figma à l'implémentation React.",
      en: 'From Figma tokens to the React implementation.',
      de: 'Von Figma-Tokens bis zur React-Implementierung.',
    },
  },
  {
    title: {
      fr: "Next.js 16 : ce qu'il faut retenir",
      en: 'Next.js 16: the key takeaways',
      de: 'Next.js 16: das Wichtigste im Überblick',
    },
    category: 'tech',
    author: 'Éric Mbappe',
    readMinutes: 6,
    excerpt: {
      fr: 'Analyse du dernier patch et implications.',
      en: 'A look at the latest release and what it means.',
      de: 'Analyse des neuesten Releases und seiner Auswirkungen.',
    },
  },
  {
    title: {
      fr: 'Brand strategy pour une startup en Afrique',
      en: 'Brand strategy for a startup in Africa',
      de: 'Markenstrategie für ein Startup in Afrika',
    },
    category: 'strategy',
    author: 'Cédric Tefoye',
    readMinutes: 14,
    excerpt: {
      fr: 'Éviter les clichés visuels. Construire une identité globale avec un ancrage local.',
      en: 'Avoid visual clichés. Build a global identity with local roots.',
      de: 'Visuelle Klischees vermeiden. Eine globale Identität mit lokaler Verankerung aufbauen.',
    },
    accent: true,
  },
  {
    title: {
      fr: 'Accessibilité : WCAG 2.2 en pratique',
      en: 'Accessibility: WCAG 2.2 in practice',
      de: 'Barrierefreiheit: WCAG 2.2 in der Praxis',
    },
    category: 'dev',
    author: 'Patrice Nkomo',
    readMinutes: 15,
    excerpt: {
      fr: 'Tests automatisés et navigation clavier.',
      en: 'Automated testing and keyboard navigation.',
      de: 'Automatisierte Tests und Tastaturnavigation.',
    },
  },
  {
    title: {
      fr: 'Photographie produit : home studio à 500€',
      en: 'Product photography: a €500 home studio',
      de: 'Produktfotografie: Homestudio für 500 €',
    },
    category: 'tutorial',
    author: 'Fatou Diallo',
    readMinutes: 9,
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: {
      fr: "Pricing SaaS : les erreurs qu'on a faites",
      en: 'SaaS pricing: the mistakes we made',
      de: 'SaaS-Pricing: die Fehler, die wir gemacht haben',
    },
    category: 'business',
    author: 'Marlyse Ngono',
    readMinutes: 11,
    excerpt: {
      fr: 'Psychologie des prix et architecture des plans B2B.',
      en: 'Pricing psychology and B2B plan architecture.',
      de: 'Preispsychologie und Aufbau von B2B-Tarifen.',
    },
  },
]

/** An article with its copy resolved to one locale, ready for rendering. */
export type ResolvedInsight = {
  title: string
  category: InsightCategory
  categoryLabel: string
  author: string
  readMinutes: number
  date?: string
  excerpt?: string
  image?: string
  featured?: boolean
  dark?: boolean
  accent?: boolean
}

export function resolveInsight(insight: LocalizedInsight, locale: string): ResolvedInsight {
  const { title, category, author, excerpt, ...rest } = insight
  return {
    ...rest,
    title: pick(title, locale),
    category,
    categoryLabel: pick(INSIGHT_CATEGORIES[category], locale),
    author: typeof author === 'string' ? author : pick(author, locale),
    excerpt: excerpt ? pick(excerpt, locale) : undefined,
  }
}
