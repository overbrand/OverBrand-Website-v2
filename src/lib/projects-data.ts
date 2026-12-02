// Real OverBrand case studies — content sourced from the live products and their
// repositories (stacks, module counts, published platform figures).
//
// Two kinds live side by side (see `kind`): EventEz and TKAMS are solutions
// OverBrand edits itself; everything else was delivered for a client.
//
// NOTE — fields marked `// À CONFIRMER` are the only ones not derived from a
// verifiable source (project durations, phase windows, team credits). Review them
// before publishing. Client quotes are intentionally absent: the case-study
// template skips the pull-quote block when `quote` is undefined, rather than
// attributing invented words to a real client.

import { pick, type Localized } from '@/lib/i18n-content'

export type CasePhase = {
  label: string
  window: string
  icon: 'search' | 'box' | 'devices' | 'code'
}

export type CaseMetric = {
  value: string
  suffix?: string
  label: string
  note: string
  tone: 'orange' | 'paper' | 'blue' | 'outline'
}

/**
 * `produit` — une solution éditée par OverBrand (EventEz, TKAMS).
 * `client`  — un projet livré pour un tiers.
 */
export type CaseKind = 'produit' | 'client'

/** A case study as the templates consume it: one locale, plain strings. */
export type CaseStudy = {
  slug: string
  ref: string
  kind: CaseKind
  titleLead: string
  titleTrail: string
  title: string
  client: string
  year: string
  services: string[]
  duration: string
  url: string
  urlLabel: string
  category: string
  cover: string
  gallery: string[]
  mandate: string
  challenge: string
  phases: CasePhase[]
  metrics: CaseMetric[]
  palette: { name: string; hex: string }[]
  stack: { label: string; items: string[] }[]
  deliverables: string[]
  quote?: { text: string; author: string; role: string }
  outcomes: { title: string; body: string; tone: 'blue' | 'orange' }[]
  credits: { role: string; people: { name: string; lead?: boolean }[] }[]
}

/**
 * The authored shape. Every leaf that carries language is `Localized`, sitting
 * next to its siblings — no arrays kept in parallel across locales, which is
 * what silently desyncs when someone reorders a list.
 *
 * Language-neutral by design and therefore written once: slugs, refs, years,
 * URLs, image paths, hex codes, metric figures, tech names, people's names,
 * and the icon/tone enums.
 */
export type LocalizedCaseStudy = {
  slug: string
  ref: string
  kind: CaseKind
  /** Hero wordmark is split in two lines, second one outlined. */
  titleLead: Localized<string>
  titleTrail: Localized<string>
  title: string
  client: Localized<string>
  year: string
  services: Localized<string[]>
  duration: Localized<string>
  url: string
  urlLabel: string
  category: Localized<string>
  cover: string
  gallery: string[]
  mandate: Localized<string>
  challenge: Localized<string>
  phases: { label: Localized<string>; window: Localized<string>; icon: CasePhase['icon'] }[]
  metrics: {
    value: string
    suffix?: string
    label: Localized<string>
    note: Localized<string>
    tone: CaseMetric['tone']
  }[]
  palette: { name: Localized<string>; hex: string }[]
  stack: { label: Localized<string>; items: Localized<string[]> }[]
  deliverables: Localized<string[]>
  quote?: { text: Localized<string>; author: string; role: Localized<string> }
  outcomes: { title: Localized<string>; body: Localized<string>; tone: 'blue' | 'orange' }[]
  credits: { role: Localized<string>; people: { name: string; lead?: boolean }[] }[]
}

export const LOCALIZED_CASE_STUDIES: LocalizedCaseStudy[] = [
  {
    slug: 'buynsellem',
    ref: 'CS-01',
    kind: 'client',
    titleLead: { fr: "BUY'N'", en: "BUY'N'", de: "BUY'N'" },
    titleTrail: { fr: 'SELLEM.', en: 'SELLEM.', de: 'SELLEM.' },
    title: "Buy'N'Sellem",
    client: { fr: "Buy'N'Sellem", en: "Buy'N'Sellem", de: "Buy'N'Sellem" },
    year: '2026',
    services: {
      fr: ['Architecture & API', 'Web Next.js', 'App mobile Expo', 'Paiements & logistique', 'Infrastructure Kubernetes'],
      en: ['Architecture & API', 'Next.js web', 'Expo mobile app', 'Payments & logistics', 'Kubernetes infrastructure'],
      de: ['Architektur & API', 'Next.js-Web', 'Expo-Mobile-App', 'Zahlungen & Logistik', 'Kubernetes-Infrastruktur'],
    },
    duration: { fr: '9 mois, en cours', en: '9 months, ongoing', de: '9 Monate, laufend' },
    url: 'https://buynsellem.com',
    urlLabel: 'buynsellem.com',
    category: {
      fr: 'Marketplace · Web · Mobile · Infrastructure',
      en: 'Marketplace · Web · Mobile · Infrastructure',
      de: 'Marktplatz · Web · Mobile · Infrastruktur',
    },
    cover: '/projects/buynsellem-01.jpg',
    gallery: ['/projects/buynsellem-01.jpg', '/projects/buynsellem-02.jpg'],
    mandate: {
      fr: "Buy'N'Sellem ne voulait pas d'un énième site de petites annonces, mais d'une plateforme qui porte la transaction de bout en bout : commande, paiement par mobile money ou carte, livraison par coursier, litige arbitré et reversement au vendeur. S'y ajoutent les boutiques professionnelles, la vérification d'identité des vendeurs et un mécanisme de revente entre comptes.",
      en: "Buy'N'Sellem did not want another classifieds site, but a platform that carries the whole transaction: order, payment by mobile money or card, courier delivery, arbitrated dispute and seller payout. On top of that sit professional shops, seller identity checks and a resale mechanism between accounts.",
      de: "Buy'N'Sellem wollte keine weitere Kleinanzeigen-Seite, sondern eine Plattform, die den gesamten Handel trägt: Bestellung, Zahlung per Mobile Money oder Karte, Kurierlieferung, Streitschlichtung und Auszahlung an den Verkäufer. Dazu kommen professionelle Shops, die Identitätsprüfung der Verkäufer und ein Weiterverkaufsmechanismus zwischen Konten.",
    },
    challenge: {
      fr: "Faire transiter de l'argent et des marchandises sans équipe d'exploitation dédiée. Il a fallu un registre comptable interne, des preuves de livraison opposables, une procédure de litige instruite par pièces, et trois prestataires de paiement interchangeables — le tout tenu par une seule base de code qui sert l'API, le web et le mobile.",
      en: 'Move money and goods without a dedicated operations team. That called for an internal ledger, delivery proofs that hold up in a dispute, an evidence-based dispute procedure, and three interchangeable payment providers — all held together by a single codebase serving the API, the web and the mobile app.',
      de: 'Geld und Ware bewegen, ohne ein eigenes Betriebsteam. Das verlangte ein internes Hauptbuch, belastbare Liefernachweise, ein beweisgestütztes Streitverfahren und drei austauschbare Zahlungsanbieter — getragen von einer einzigen Codebasis für API, Web und Mobile.',
    },
    phases: [
      {
        label: {
          fr: 'Socle : monorepo, API, web, mobile, chat',
          en: 'Foundation: monorepo, API, web, mobile, chat',
          de: 'Fundament: Monorepo, API, Web, Mobile, Chat',
        },
        window: { fr: 'Mars – avril 2026', en: 'March – April 2026', de: 'März – April 2026' },
        icon: 'search',
      },
      {
        label: {
          fr: 'Infrastructure, recherche et notifications',
          en: 'Infrastructure, search and notifications',
          de: 'Infrastruktur, Suche und Benachrichtigungen',
        },
        window: { fr: 'Avril – août 2026', en: 'April – August 2026', de: 'April – August 2026' },
        icon: 'code',
      },
      {
        label: {
          fr: 'Boutiques et vérification des vendeurs',
          en: 'Shops and seller verification',
          de: 'Shops und Verkäuferprüfung',
        },
        window: { fr: 'Septembre 2026', en: 'September 2026', de: 'September 2026' },
        icon: 'box',
      },
      {
        label: {
          fr: 'Commande, livraison, litiges et revente',
          en: 'Orders, delivery, disputes and resale',
          de: 'Bestellung, Lieferung, Streitfälle und Weiterverkauf',
        },
        window: { fr: 'Octobre – novembre 2026', en: 'October – November 2026', de: 'Oktober – November 2026' },
        icon: 'devices',
      },
    ],
    metrics: [
      {
        value: '77',
        label: { fr: 'Collections de données', en: 'Data collections', de: 'Datensammlungen' },
        note: {
          fr: 'Modèle Payload : annonces, commandes, litiges, registre comptable…',
          en: 'The Payload model: listings, orders, disputes, ledger…',
          de: 'Das Payload-Modell: Anzeigen, Bestellungen, Streitfälle, Hauptbuch…',
        },
        tone: 'orange',
      },
      {
        value: '228',
        label: { fr: 'Écrans web et mobile', en: 'Web and mobile screens', de: 'Web- und Mobile-Screens' },
        note: {
          fr: '107 pages Next.js et 121 écrans Expo.',
          en: '107 Next.js pages and 121 Expo screens.',
          de: '107 Next.js-Seiten und 121 Expo-Screens.',
        },
        tone: 'paper',
      },
      {
        value: '3',
        label: { fr: 'Prestataires de paiement', en: 'Payment providers', de: 'Zahlungsanbieter' },
        note: {
          fr: 'Stripe, NotchPay et CamPay, interchangeables depuis l’admin.',
          en: 'Stripe, NotchPay and CamPay, swapped from the admin.',
          de: 'Stripe, NotchPay und CamPay, im Admin umschaltbar.',
        },
        tone: 'blue',
      },
      {
        value: '6',
        label: { fr: 'Cibles de déploiement', en: 'Deployment targets', de: 'Deployment-Ziele' },
        note: {
          fr: 'AWS, Azure et K3s, décrites en Pulumi.',
          en: 'AWS, Azure and K3s, described in Pulumi.',
          de: 'AWS, Azure und K3s, in Pulumi beschrieben.',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Bleu primaire', en: 'Primary blue', de: 'Primärblau' }, hex: '#1E40AF' },
      { name: { fr: 'Bleu thème sombre', en: 'Dark-theme blue', de: 'Blau im Dunkelmodus' }, hex: '#3B82F6' },
      { name: { fr: 'Encre', en: 'Ink', de: 'Tinte' }, hex: '#0F172A' },
      { name: { fr: 'Accent ambre', en: 'Amber accent', de: 'Bernsteinakzent' }, hex: '#FEF3C7' },
      { name: { fr: 'Fond', en: 'Canvas', de: 'Fläche' }, hex: '#F8FAFC' },
    ],
    stack: [
      {
        label: { fr: 'Web', en: 'Web', de: 'Web' },
        items: {
          fr: ['Next.js 16', 'React 19', 'Tailwind CSS', 'shadcn/ui (Radix)', 'TanStack Query', 'next-intl'],
          en: ['Next.js 16', 'React 19', 'Tailwind CSS', 'shadcn/ui (Radix)', 'TanStack Query', 'next-intl'],
          de: ['Next.js 16', 'React 19', 'Tailwind CSS', 'shadcn/ui (Radix)', 'TanStack Query', 'next-intl'],
        },
      },
      {
        label: { fr: 'Mobile', en: 'Mobile', de: 'Mobile' },
        items: {
          fr: ['Expo 57', 'Expo Router', 'React 19', 'Novu', 'Sentry'],
          en: ['Expo 57', 'Expo Router', 'React 19', 'Novu', 'Sentry'],
          de: ['Expo 57', 'Expo Router', 'React 19', 'Novu', 'Sentry'],
        },
      },
      {
        label: { fr: 'API & services', en: 'API & services', de: 'API & Dienste' },
        items: {
          fr: ['Payload CMS 3', 'MongoDB', 'Meilisearch', 'Redis', 'Service WebSocket', 'Stripe · NotchPay · CamPay'],
          en: ['Payload CMS 3', 'MongoDB', 'Meilisearch', 'Redis', 'WebSocket service', 'Stripe · NotchPay · CamPay'],
          de: ['Payload CMS 3', 'MongoDB', 'Meilisearch', 'Redis', 'WebSocket-Dienst', 'Stripe · NotchPay · CamPay'],
        },
      },
      {
        label: { fr: 'Plateforme', en: 'Platform', de: 'Plattform' },
        items: {
          fr: ['Bun 1.3', 'Turborepo', 'Pulumi', 'Kubernetes', 'Traefik', 'GitHub Actions'],
          en: ['Bun 1.3', 'Turborepo', 'Pulumi', 'Kubernetes', 'Traefik', 'GitHub Actions'],
          de: ['Bun 1.3', 'Turborepo', 'Pulumi', 'Kubernetes', 'Traefik', 'GitHub Actions'],
        },
      },
    ],
    deliverables: {
      fr: [
        'Marketplace web bilingue (FR / EN) et application iOS & Android',
        'Tunnel de commande : panier, paiement mobile money ou carte, suivi',
        'Livraison : coursiers, zones, preuves de livraison',
        'Litiges instruits par pièces justificatives, avec arbitrage',
        'Boutiques professionnelles : membres, stocks, statistiques, revente',
        'Console de modération et vérification d’identité des vendeurs',
        'Registre comptable : commissions, reversements, rapprochement',
        'Messagerie temps réel et notifications web, mobile et e-mail',
        'Infrastructure Kubernetes décrite en Pulumi (AWS, Azure, K3s)',
      ],
      en: [
        'Bilingual web marketplace (FR / EN) and iOS & Android app',
        'Checkout: cart, mobile money or card payment, tracking',
        'Delivery: couriers, zones, proof of delivery',
        'Evidence-based disputes, with arbitration',
        'Professional shops: members, stock, statistics, resale',
        'Moderation console and seller identity verification',
        'Internal ledger: commissions, payouts, reconciliation',
        'Real-time messaging and web, mobile and e-mail notifications',
        'Kubernetes infrastructure described in Pulumi (AWS, Azure, K3s)',
      ],
      de: [
        'Zweisprachiger Web-Marktplatz (FR / EN) und iOS- & Android-App',
        'Kaufabschluss: Warenkorb, Zahlung per Mobile Money oder Karte, Verfolgung',
        'Lieferung: Kuriere, Zonen, Liefernachweise',
        'Beweisgestützte Streitfälle mit Schlichtung',
        'Professionelle Shops: Mitglieder, Bestand, Statistiken, Weiterverkauf',
        'Moderationskonsole und Identitätsprüfung der Verkäufer',
        'Internes Hauptbuch: Provisionen, Auszahlungen, Abstimmung',
        'Echtzeit-Nachrichten sowie Web-, Mobile- und E-Mail-Benachrichtigungen',
        'Kubernetes-Infrastruktur, in Pulumi beschrieben (AWS, Azure, K3s)',
      ],
    },
    outcomes: [
      {
        title: {
          fr: 'Une base de code, quatre applications',
          en: 'One codebase, four applications',
          de: 'Eine Codebasis, vier Anwendungen',
        },
        body: {
          fr: "Le monorepo Bun et Turborepo réunit l'API, le web, le mobile, le service de chat et l'indexeur de recherche. Payload génère les types TypeScript du modèle de données, que le web et le mobile consomment directement : une évolution du modèle de commande se propage aux deux applications sans réécriture ni désynchronisation.",
          en: 'The Bun and Turborepo monorepo holds the API, the web app, the mobile app, the chat service and the search indexer. Payload generates the TypeScript types of the data model, consumed directly by web and mobile: a change to the order model reaches both applications without a rewrite and without drift.',
          de: 'Das Bun- und Turborepo-Monorepo vereint API, Web, Mobile, Chat-Dienst und Suchindexer. Payload erzeugt die TypeScript-Typen des Datenmodells, die Web und Mobile direkt nutzen: Eine Änderung am Bestellmodell erreicht beide Anwendungen ohne Neuschreiben und ohne Abweichung.',
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'La transaction, pas seulement l’annonce',
          en: 'The transaction, not just the listing',
          de: 'Der Handel, nicht nur die Anzeige',
        },
        body: {
          fr: "Chaque paiement, commission et reversement s'inscrit dans un registre interne rapproché automatiquement, et chaque livraison laisse une preuve opposable en cas de litige. C'est ce qui sépare la plateforme d'un simple mur d'annonces : l'acheteur et le vendeur n'ont pas besoin de se connaître pour traiter.",
          en: 'Every payment, commission and payout lands in an internal ledger that reconciles itself, and every delivery leaves a proof that holds up in a dispute. That is what separates the platform from a wall of adverts: buyer and seller need not know each other to trade.',
          de: 'Jede Zahlung, Provision und Auszahlung landet in einem internen Hauptbuch, das sich selbst abstimmt, und jede Lieferung hinterlässt einen im Streitfall belastbaren Nachweis. Das unterscheidet die Plattform von einer reinen Anzeigenwand: Käufer und Verkäufer müssen einander nicht kennen, um zu handeln.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: { fr: 'Architecture & ingénierie', en: 'Architecture & engineering', de: 'Architektur & Entwicklung' },
        people: [{ name: 'Yvan Kana', lead: true }],
      },
      {
        role: { fr: 'Produit & direction', en: 'Product & direction', de: 'Produkt & Leitung' },
        people: [{ name: 'Cédric Tefoye' }], // À CONFIRMER
      },
    ],
  },

{
    slug: 'coeurs-braves',
    ref: 'CS-02',
    kind: 'client',
    titleLead: { fr: 'CŒURS', en: 'CŒURS', de: 'CŒURS' },
    titleTrail: { fr: 'BRAVES.', en: 'BRAVES.', de: 'BRAVES.' },
    title: 'Cœurs Braves',
    client: { fr: 'Cœurs Braves', en: 'Cœurs Braves', de: 'Cœurs Braves' },
    year: '2026',
    services: {
      fr: ['Direction artistique', 'Astro', 'Trilingue', 'CMS Decap'],
      en: ['Art direction', 'Astro', 'Trilingual', 'Decap CMS'],
      de: ['Art Direction', 'Astro', 'Dreisprachig', 'Decap CMS'],
    },
    duration: { fr: '10 semaines', en: '10 weeks', de: '10 Wochen' }, // À CONFIRMER
    url: 'https://coeursbraves.vercel.app',
    urlLabel: 'coeursbraves.vercel.app',
    category: {
      fr: 'Association · Éditorial · Trilingue',
      en: 'Non-profit · Editorial · Trilingual',
      de: 'Verein · Editorial · Dreisprachig',
    },
    cover: '/projects/coeursbraves-01.jpg',
    gallery: ['/projects/coeursbraves-01.jpg', '/projects/coeursbraves-02.jpg'],
    mandate: {
      fr: "Cœurs Braves est une association internationale africaine présente au Cameroun, en République centrafricaine, en Allemagne et dans la diaspora. Elle mène cinq programmes de solidarité — Academy, Technology Center, Marmite, agriculture, insertion — et avait besoin d'un site qui donne à cet ensemble la cohérence d'une seule voix.",
      en: 'Cœurs Braves is an international African association active in Cameroon, the Central African Republic, Germany and the diaspora. It runs five solidarity programmes — Academy, Technology Center, Marmite, agriculture, employment — and needed a site that gave the whole a single voice.',
      de: 'Cœurs Braves ist ein internationaler afrikanischer Verein, aktiv in Kamerun, der Zentralafrikanischen Republik, Deutschland und der Diaspora. Er betreibt fünf Solidaritätsprogramme — Academy, Technology Center, Marmite, Landwirtschaft, Arbeitsintegration — und brauchte eine Website, die dem Ganzen eine einzige Stimme gibt.',
    },
    challenge: {
      fr: "Faire tenir une association multi-programmes et multi-pays dans un site trilingue sans base de données, éditable par une équipe non technique, et sans le moindre appel à un service tiers pour rester conforme au RGPD.",
      en: 'Fit a multi-programme, multi-country association into a trilingual site with no database, editable by a non-technical team, and without a single third-party request — so it stays GDPR-compliant.',
      de: 'Einen Verein mit mehreren Programmen und Ländern in einer dreisprachigen Website ohne Datenbank abbilden — pflegbar durch ein nicht-technisches Team und ohne jeden Drittanbieter-Aufruf, um DSGVO-konform zu bleiben.',
    },
    phases: [
      {
        label: {
          fr: 'Cadrage & architecture éditoriale',
          en: 'Scoping & editorial architecture',
          de: 'Rahmen & redaktionelle Struktur',
        },
        window: { fr: 'Semaines 1-2', en: 'Weeks 1-2', de: 'Wochen 1-2' },
        icon: 'search',
      }, // À CONFIRMER
      {
        label: {
          fr: 'Design system crème / terracotta',
          en: 'Cream / terracotta design system',
          de: 'Design-System Creme / Terracotta',
        },
        window: { fr: 'Semaines 3-5', en: 'Weeks 3-5', de: 'Wochen 3-5' },
        icon: 'box',
      },
      {
        label: {
          fr: 'Intégration Astro & collections',
          en: 'Astro build & content collections',
          de: 'Astro-Umsetzung & Content-Collections',
        },
        window: { fr: 'Semaines 6-8', en: 'Weeks 6-8', de: 'Wochen 6-8' },
        icon: 'devices',
      },
      {
        label: {
          fr: 'Traductions, CMS & mise en ligne',
          en: 'Translations, CMS & go-live',
          de: 'Übersetzungen, CMS & Livegang',
        },
        window: { fr: 'Semaines 9-10', en: 'Weeks 9-10', de: 'Wochen 9-10' },
        icon: 'code',
      },
    ],
    metrics: [
      {
        value: '3',
        label: { fr: 'Langues', en: 'Languages', de: 'Sprachen' },
        note: {
          fr: 'Français, allemand, anglais — arborescences complètes.',
          en: 'French, German, English — complete page trees.',
          de: 'Französisch, Deutsch, Englisch — vollständige Seitenbäume.',
        },
        tone: 'orange',
      },
      {
        value: '39',
        label: { fr: 'Pages statiques', en: 'Static pages', de: 'Statische Seiten' },
        note: {
          fr: '13 pages déclinées dans les trois langues.',
          en: '13 pages rendered in all three languages.',
          de: '13 Seiten in allen drei Sprachen.',
        },
        tone: 'paper',
      },
      {
        value: '0',
        label: { fr: 'Appel tiers', en: 'Third-party requests', de: 'Drittanbieter-Aufrufe' },
        note: {
          fr: 'Polices auto-hébergées, aucun Google Fonts.',
          en: 'Self-hosted fonts, no Google Fonts.',
          de: 'Selbst gehostete Schriften, kein Google Fonts.',
        },
        tone: 'blue',
      },
      {
        value: '5',
        label: { fr: 'Programmes', en: 'Programmes', de: 'Programme' },
        note: {
          fr: 'Academy, Technology Center, Marmite…',
          en: 'Academy, Technology Center, Marmite…',
          de: 'Academy, Technology Center, Marmite…',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Crème', en: 'Cream', de: 'Creme' }, hex: '#FDFCF8' },
      { name: { fr: 'Terracotta', en: 'Terracotta', de: 'Terracotta' }, hex: '#C1272D' },
      { name: { fr: 'Vert forêt', en: 'Forest green', de: 'Waldgrün' }, hex: '#0A311F' },
      { name: { fr: 'Émeraude', en: 'Emerald', de: 'Smaragd' }, hex: '#047857' },
      { name: { fr: 'Or', en: 'Gold', de: 'Gold' }, hex: '#D99B2B' },
    ],
    stack: [
      {
        label: { fr: 'Front-end', en: 'Front end', de: 'Frontend' },
        items: {
          fr: ['Astro 5', 'Tailwind CSS 4 (@theme)', 'TypeScript', 'Embla Carousel'],
          en: ['Astro 5', 'Tailwind CSS 4 (@theme)', 'TypeScript', 'Embla Carousel'],
          de: ['Astro 5', 'Tailwind CSS 4 (@theme)', 'TypeScript', 'Embla Carousel'],
        },
      },
      {
        label: { fr: 'Contenu', en: 'Content', de: 'Inhalte' },
        items: {
          fr: ['Decap CMS', 'Collections typées : journal, équipe, événements', 'i18n FR / DE / EN'],
          en: ['Decap CMS', 'Typed collections: journal, team, events', 'i18n FR / DE / EN'],
          de: ['Decap CMS', 'Typisierte Collections: Journal, Team, Events', 'i18n FR / DE / EN'],
        },
      },
      {
        label: { fr: 'Typographie', en: 'Typography', de: 'Typografie' },
        items: {
          fr: ['Outfit Variable', 'Plus Jakarta Sans Variable', 'Auto-hébergées (RGPD)'],
          en: ['Outfit Variable', 'Plus Jakarta Sans Variable', 'Self-hosted (GDPR)'],
          de: ['Outfit Variable', 'Plus Jakarta Sans Variable', 'Selbst gehostet (DSGVO)'],
        },
      },
      {
        label: { fr: 'Livraison', en: 'Delivery', de: 'Auslieferung' },
        items: {
          fr: ['Build statique', 'Sitemap automatique', 'Déploiement Vercel'],
          en: ['Static build', 'Automatic sitemap', 'Vercel deployment'],
          de: ['Statischer Build', 'Automatische Sitemap', 'Vercel-Deployment'],
        },
      },
    ],
    deliverables: {
      fr: [
        'Site trilingue complet (FR / DE / EN)',
        'Design system crème / terracotta / vert forêt',
        'Back-office Decap pour l’équipe Cœurs Braves',
        'Journal, agenda d’événements et pages équipe',
        'Pages don, adhésion et partenaires',
      ],
      en: [
        'Complete trilingual site (FR / DE / EN)',
        'Cream / terracotta / forest-green design system',
        'Decap back office for the Cœurs Braves team',
        'Journal, events calendar and team pages',
        'Donation, membership and partner pages',
      ],
      de: [
        'Vollständige dreisprachige Website (FR / DE / EN)',
        'Design-System in Creme, Terracotta und Waldgrün',
        'Decap-Backoffice für das Team von Cœurs Braves',
        'Journal, Veranstaltungskalender und Teamseiten',
        'Seiten für Spenden, Mitgliedschaft und Partner',
      ],
    },
    outcomes: [
      {
        title: {
          fr: 'Trois langues, trois vraies arborescences',
          en: 'Three languages, three real page trees',
          de: 'Drei Sprachen, drei echte Seitenbäume',
        },
        body: {
          fr: "Plutôt qu'un commutateur de langue posé sur un site français, chaque locale possède son propre arbre de pages et ses propres collections de contenu. Un article du journal peut exister en allemand sans attendre sa traduction française, et les URL restent lisibles dans chaque langue.",
          en: 'Rather than a language switcher bolted onto a French site, each locale has its own page tree and its own content collections. A journal article can exist in German without waiting for a French translation, and URLs stay readable in every language.',
          de: 'Statt eines Sprachumschalters auf einer französischen Website hat jede Sprache ihren eigenen Seitenbaum und eigene Content-Collections. Ein Journal-Artikel kann auf Deutsch existieren, ohne auf eine französische Übersetzung zu warten, und die URLs bleiben in jeder Sprache lesbar.',
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'Le blanc comme parti pris',
          en: 'White as a deliberate stance',
          de: 'Weiß als bewusste Haltung',
        },
        body: {
          fr: "La charte impose une dominante claire : le crème occupe la majorité des surfaces, et le terracotta, le vert forêt et l'or n'interviennent qu'en accents. Les sections sombres sont réservées au manifeste et à l'écosystème, ce qui leur donne le poids qu'un aplat permanent leur aurait retiré.",
          en: 'The brand guidelines call for a light dominant: cream holds most of the surface, while terracotta, forest green and gold appear only as accents. Dark sections are reserved for the manifesto and the ecosystem, which gives them the weight a permanent block of colour would have taken away.',
          de: 'Die Markenrichtlinie verlangt eine helle Dominante: Creme füllt den größten Teil der Fläche, Terracotta, Waldgrün und Gold treten nur als Akzente auf. Dunkle Abschnitte bleiben dem Manifest und dem Ökosystem vorbehalten — das gibt ihnen das Gewicht, das eine durchgehende Farbfläche ihnen genommen hätte.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: { fr: 'Direction artistique', en: 'Art direction', de: 'Art Direction' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      },
      {
        role: { fr: 'Intégration', en: 'Build', de: 'Umsetzung' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      }, // À CONFIRMER
    ],
  },

  {
    slug: 'inses',
    ref: 'CS-03',
    kind: 'client',
    titleLead: { fr: 'IN', en: 'IN', de: 'IN' },
    titleTrail: { fr: 'SES.', en: 'SES.', de: 'SES.' },
    title: 'INSES',
    client: {
      fr: "Institut Supérieur de l'Espoir",
      en: "Institut Supérieur de l'Espoir",
      de: "Institut Supérieur de l'Espoir",
    },
    year: '2026',
    services: {
      fr: ['Site institutionnel', 'CMS sur mesure', 'Supabase', 'Inscriptions en ligne'],
      en: ['Institutional site', 'Custom CMS', 'Supabase', 'Online enrolment'],
      de: ['Institutionelle Website', 'Individuelles CMS', 'Supabase', 'Online-Anmeldung'],
    },
    duration: { fr: '12 semaines', en: '12 weeks', de: '12 Wochen' }, // À CONFIRMER
    url: 'https://univ-inses.com',
    urlLabel: 'univ-inses.com',
    category: {
      fr: 'Éducation · Institutionnel · Back-office',
      en: 'Education · Institutional · Back office',
      de: 'Bildung · Institutionell · Backoffice',
    },
    cover: '/projects/inses-01.jpg',
    gallery: ['/projects/inses-01.jpg', '/projects/inses-02.jpg'],
    mandate: {
      fr: "L'Institut Supérieur de l'Espoir forme à Douala-Bonabéri les professionnels de santé de demain — sciences infirmières, sage-femme, laboratoire, kinésithérapie, diététique. L'institut voulait un site institutionnel qu'il puisse piloter lui-même, sans repasser par un prestataire pour changer une date de rentrée.",
      en: "The Institut Supérieur de l'Espoir trains tomorrow's healthcare professionals in Douala-Bonabéri — nursing, midwifery, laboratory science, physiotherapy, dietetics. The institute wanted an institutional site it could run itself, without going back to a supplier to change a term start date.",
      de: "Das Institut Supérieur de l'Espoir bildet in Douala-Bonabéri die Gesundheitsfachkräfte von morgen aus — Pflege, Hebammenwesen, Labortechnik, Physiotherapie, Diätetik. Das Institut wollte eine institutionelle Website, die es selbst steuern kann, ohne für ein geändertes Semesterdatum einen Dienstleister einzuschalten.",
    },
    challenge: {
      fr: "Livrer un site vitrine qui soit aussi un outil de gestion : catalogue de formations, actualités, galerie, demandes d'inscription — le tout administrable par l'équipe, bilingue, et extensible à un second centre de formation.",
      en: 'Deliver a public site that doubles as a management tool: course catalogue, news, gallery, enrolment requests — all administrable by the team, bilingual, and extensible to a second training centre.',
      de: 'Eine öffentliche Website liefern, die zugleich ein Verwaltungswerkzeug ist: Kurskatalog, Nachrichten, Galerie, Anmeldungen — vom Team pflegbar, zweisprachig und auf ein zweites Ausbildungszentrum erweiterbar.',
    },
    phases: [
      {
        label: {
          fr: 'Audit & modèle de contenu',
          en: 'Audit & content model',
          de: 'Audit & Content-Modell',
        },
        window: { fr: 'Semaines 1-2', en: 'Weeks 1-2', de: 'Wochen 1-2' },
        icon: 'search',
      }, // À CONFIRMER
      {
        label: { fr: 'Identité & maquettes', en: 'Identity & mockups', de: 'Identität & Entwürfe' },
        window: { fr: 'Semaines 3-5', en: 'Weeks 3-5', de: 'Wochen 3-5' },
        icon: 'box',
      },
      {
        label: {
          fr: 'Front Next.js & back-office',
          en: 'Next.js front end & back office',
          de: 'Next.js-Frontend & Backoffice',
        },
        window: { fr: 'Semaines 6-10', en: 'Weeks 6-10', de: 'Wochen 6-10' },
        icon: 'devices',
      },
      {
        label: {
          fr: 'Inscriptions, e-mails & mise en ligne',
          en: 'Enrolment, email & go-live',
          de: 'Anmeldungen, E-Mails & Livegang',
        },
        window: { fr: 'Semaines 11-12', en: 'Weeks 11-12', de: 'Wochen 11-12' },
        icon: 'code',
      },
    ],
    metrics: [
      {
        value: '2',
        label: { fr: 'Centres', en: 'Centres', de: 'Zentren' },
        note: {
          fr: 'INSES et CEPRES sur une même base.',
          en: 'INSES and CEPRES on one foundation.',
          de: 'INSES und CEPRES auf einer Basis.',
        },
        tone: 'orange',
      },
      {
        value: '6',
        label: { fr: 'Filières', en: 'Programmes', de: 'Studiengänge' },
        note: {
          fr: 'Catalogue de formations administrable.',
          en: 'A course catalogue the team administers.',
          de: 'Ein vom Team verwalteter Kurskatalog.',
        },
        tone: 'paper',
      },
      {
        value: '10',
        suffix: '+',
        label: { fr: 'Modules back-office', en: 'Back-office modules', de: 'Backoffice-Module' },
        note: {
          fr: 'Formations, actualités, galerie, partenaires…',
          en: 'Courses, news, gallery, partners…',
          de: 'Kurse, Nachrichten, Galerie, Partner…',
        },
        tone: 'blue',
      },
      {
        value: '2',
        label: { fr: 'Langues', en: 'Languages', de: 'Sprachen' },
        note: {
          fr: 'Français et anglais via next-intl.',
          en: 'French and English via next-intl.',
          de: 'Französisch und Englisch über next-intl.',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Bleu INSES', en: 'INSES blue', de: 'INSES-Blau' }, hex: '#0000FE' },
      { name: { fr: 'Bleu profond', en: 'Deep blue', de: 'Tiefblau' }, hex: '#0000B3' },
      { name: { fr: 'Cyan accent', en: 'Cyan accent', de: 'Cyan-Akzent' }, hex: '#02BAF4' },
      { name: { fr: 'Encre', en: 'Ink', de: 'Tinte' }, hex: '#1F2937' },
      { name: { fr: 'Blanc', en: 'White', de: 'Weiß' }, hex: '#FFFFFF' },
    ],
    stack: [
      {
        label: { fr: 'Front-end', en: 'Front end', de: 'Frontend' },
        items: {
          fr: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Framer Motion', 'next-themes (clair / sombre)'],
          en: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Framer Motion', 'next-themes (light / dark)'],
          de: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Framer Motion', 'next-themes (hell / dunkel)'],
        },
      },
      {
        label: { fr: 'Back-end', en: 'Back end', de: 'Backend' },
        items: {
          fr: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'Supabase Storage'],
          en: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'Supabase Storage'],
          de: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'Supabase Storage'],
        },
      },
      {
        label: { fr: 'Services', en: 'Services', de: 'Dienste' },
        items: {
          fr: ['Brevo (e-mails transactionnels)', 'jsPDF (dossiers d’inscription)', 'next-intl FR / EN'],
          en: ['Brevo (transactional email)', 'jsPDF (enrolment files)', 'next-intl FR / EN'],
          de: ['Brevo (Transaktions-E-Mails)', 'jsPDF (Anmeldeunterlagen)', 'next-intl FR / EN'],
        },
      },
      {
        label: { fr: 'Qualité', en: 'Quality', de: 'Qualität' },
        items: {
          fr: ['Vitest', 'Testing Library', 'ESLint', 'Sitemap & données structurées'],
          en: ['Vitest', 'Testing Library', 'ESLint', 'Sitemap & structured data'],
          de: ['Vitest', 'Testing Library', 'ESLint', 'Sitemap & strukturierte Daten'],
        },
      },
    ],
    deliverables: {
      fr: [
        'Site institutionnel bilingue (FR / EN)',
        'Panel d’administration complet (CRUD)',
        'Catalogue de formations avec fiches détaillées',
        'Formulaire d’inscription en ligne + export PDF',
        'Galerie, actualités et espace partenaires',
        'Architecture multi-centres (INSES + CEPRES)',
      ],
      en: [
        'Bilingual institutional site (FR / EN)',
        'Complete administration panel (CRUD)',
        'Course catalogue with detailed pages',
        'Online enrolment form + PDF export',
        'Gallery, news and partner area',
        'Multi-centre architecture (INSES + CEPRES)',
      ],
      de: [
        'Zweisprachige institutionelle Website (FR / EN)',
        'Vollständiges Administrationspanel (CRUD)',
        'Kurskatalog mit ausführlichen Detailseiten',
        'Online-Anmeldeformular + PDF-Export',
        'Galerie, Nachrichten und Partnerbereich',
        'Mehr-Zentren-Architektur (INSES + CEPRES)',
      ],
    },
    outcomes: [
      {
        title: {
          fr: "L'institut reprend la main",
          en: 'The institute takes back control',
          de: 'Das Institut übernimmt selbst',
        },
        body: {
          fr: "Formations, actualités, statistiques, partenaires, galerie, mission et valeurs : tout passe par un back-office protégé plutôt que par des pages figées. L'équipe publie une nouvelle filière ou corrige une date sans intervention technique, dans les deux langues.",
          en: 'Courses, news, statistics, partners, gallery, mission and values all run through a protected back office rather than fixed pages. The team publishes a new programme or corrects a date without technical help, in both languages.',
          de: 'Kurse, Nachrichten, Statistiken, Partner, Galerie, Mission und Werte laufen über ein geschütztes Backoffice statt über starre Seiten. Das Team veröffentlicht einen neuen Studiengang oder korrigiert ein Datum ohne technische Hilfe — in beiden Sprachen.',
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'Un socle prévu pour deux écoles',
          en: 'A foundation built for two schools',
          de: 'Eine Basis für zwei Schulen',
        },
        body: {
          fr: "Le modèle de données porte la notion de centre dès le départ : chaque formation, statistique et partenaire est rattaché à INSES ou à CEPRES. Ouvrir le second centre a consisté à saisir son contenu, pas à dupliquer le site.",
          en: 'The data model carries the notion of a centre from the start: every course, statistic and partner belongs to either INSES or CEPRES. Opening the second centre meant entering its content, not duplicating the site.',
          de: 'Das Datenmodell kennt den Begriff des Zentrums von Anfang an: Jeder Kurs, jede Statistik und jeder Partner gehört entweder zu INSES oder zu CEPRES. Das zweite Zentrum zu eröffnen hieß, seine Inhalte einzupflegen — nicht die Website zu duplizieren.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: { fr: 'Produit & design', en: 'Product & design', de: 'Produkt & Design' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      },
      {
        role: { fr: 'Ingénierie', en: 'Engineering', de: 'Entwicklung' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      }, // À CONFIRMER
    ],
  },

  {
    slug: 'afridienst',
    ref: 'CS-04',
    kind: 'client',
    titleLead: { fr: 'AFRI', en: 'AFRI', de: 'AFRI' },
    titleTrail: { fr: 'DIENST.', en: 'DIENST.', de: 'DIENST.' },
    title: 'AfriDienst e.V.',
    client: { fr: 'AfriDienst e.V.', en: 'AfriDienst e.V.', de: 'AfriDienst e.V.' },
    year: '2026',
    services: {
      fr: ['Refonte éditoriale', 'Direction artistique', 'Astro', 'Trilingue'],
      en: ['Editorial rebuild', 'Art direction', 'Astro', 'Trilingual'],
      de: ['Redaktioneller Relaunch', 'Art Direction', 'Astro', 'Dreisprachig'],
    },
    duration: { fr: '8 semaines', en: '8 weeks', de: '8 Wochen' }, // À CONFIRMER
    url: 'https://afridienst.org',
    urlLabel: 'afridienst.org',
    category: {
      fr: 'ONG · Éditorial · Refonte',
      en: 'NGO · Editorial · Rebuild',
      de: 'NGO · Editorial · Relaunch',
    },
    cover: '/projects/afridienst-01.jpg',
    gallery: ['/projects/afridienst-01.jpg', '/projects/afridienst-02.jpg'],
    mandate: {
      fr: "AfriDienst e.V. est une organisation à but non lucratif qui agit auprès des populations vulnérables d'Afrique subsaharienne. Son site tournait sur WordPress + Elementor : lent, difficile à traduire, et visuellement très éloigné de la charte de l'association.",
      en: 'AfriDienst e.V. is a non-profit working with vulnerable communities in sub-Saharan Africa. Its site ran on WordPress + Elementor: slow, hard to translate, and visually a long way from the association\'s own brand guidelines.',
      de: 'AfriDienst e.V. ist eine gemeinnützige Organisation, die sich für gefährdete Bevölkerungsgruppen im subsaharischen Afrika einsetzt. Die Website lief auf WordPress + Elementor: langsam, schwer übersetzbar und optisch weit entfernt von den eigenen Markenrichtlinien des Vereins.',
    },
    challenge: {
      fr: "Reconstruire le site en préservant l'intégralité du contenu existant — actions, projets, événements, actualités — tout en le rendant trilingue (FR / DE / EN) et en imposant enfin le bleu nuit de la charte plutôt qu'un noir générique.",
      en: 'Rebuild the site while preserving all existing content — activities, projects, events, news — making it trilingual (FR / DE / EN) and finally applying the brand\'s midnight blue instead of a generic black.',
      de: 'Die Website neu aufbauen und dabei sämtliche vorhandenen Inhalte erhalten — Aktionen, Projekte, Veranstaltungen, Nachrichten —, sie dreisprachig machen (FR / DE / EN) und endlich das Mitternachtsblau der Marke statt eines generischen Schwarz durchsetzen.',
    },
    phases: [
      {
        label: {
          fr: 'Audit & extraction du contenu',
          en: 'Audit & content extraction',
          de: 'Audit & Inhaltsextraktion',
        },
        window: { fr: 'Semaines 1-2', en: 'Weeks 1-2', de: 'Wochen 1-2' },
        icon: 'search',
      }, // À CONFIRMER
      {
        label: {
          fr: 'Charte & direction artistique',
          en: 'Brand guidelines & art direction',
          de: 'Markenrichtlinie & Art Direction',
        },
        window: { fr: 'Semaines 3-4', en: 'Weeks 3-4', de: 'Wochen 3-4' },
        icon: 'box',
      },
      {
        label: { fr: 'Intégration Astro', en: 'Astro build', de: 'Astro-Umsetzung' },
        window: { fr: 'Semaines 5-7', en: 'Weeks 5-7', de: 'Wochen 5-7' },
        icon: 'devices',
      },
      {
        label: {
          fr: 'Traductions & mise en ligne',
          en: 'Translations & go-live',
          de: 'Übersetzungen & Livegang',
        },
        window: { fr: 'Semaine 8', en: 'Week 8', de: 'Woche 8' },
        icon: 'code',
      },
    ],
    metrics: [
      {
        value: '3',
        label: { fr: 'Langues', en: 'Languages', de: 'Sprachen' },
        note: {
          fr: 'Français, allemand, anglais — contenu complet.',
          en: 'French, German, English — full content.',
          de: 'Französisch, Deutsch, Englisch — vollständige Inhalte.',
        },
        tone: 'orange',
      },
      {
        value: '0',
        label: { fr: 'Plugin', en: 'Plugins', de: 'Plugins' },
        note: {
          fr: 'Sortie totale de la dépendance WordPress.',
          en: 'A complete exit from the WordPress dependency.',
          de: 'Vollständiger Ausstieg aus der WordPress-Abhängigkeit.',
        },
        tone: 'paper',
      },
      {
        value: '100',
        suffix: '%',
        label: { fr: 'Statique', en: 'Static', de: 'Statisch' },
        note: {
          fr: 'Pages pré-rendues, aucun serveur PHP.',
          en: 'Pre-rendered pages, no PHP server.',
          de: 'Vorgerenderte Seiten, kein PHP-Server.',
        },
        tone: 'blue',
      },
      {
        value: '5',
        label: { fr: 'Sections repensées', en: 'Sections rethought', de: 'Neu gedachte Bereiche' },
        note: {
          fr: 'Actions, projets, événements, actualités, contact.',
          en: 'Activities, projects, events, news, contact.',
          de: 'Aktionen, Projekte, Veranstaltungen, Nachrichten, Kontakt.',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Bleu marque', en: 'Brand blue', de: 'Markenblau' }, hex: '#02173F' },
      { name: { fr: 'Bleu profond', en: 'Deep blue', de: 'Tiefblau' }, hex: '#010C24' },
      { name: { fr: 'Bleu clair', en: 'Light blue', de: 'Hellblau' }, hex: '#3A5687' },
      { name: { fr: 'Or accent', en: 'Gold accent', de: 'Goldakzent' }, hex: '#D4A24C' },
      { name: { fr: 'Wash', en: 'Wash', de: 'Lasur' }, hex: '#E8EDF5' },
    ],
    stack: [
      {
        label: { fr: 'Front-end', en: 'Front end', de: 'Frontend' },
        items: {
          fr: ['Astro', 'TypeScript', 'CSS variables (charte)'],
          en: ['Astro', 'TypeScript', 'CSS variables (brand)'],
          de: ['Astro', 'TypeScript', 'CSS-Variablen (Marke)'],
        },
      },
      {
        label: { fr: 'Contenu', en: 'Content', de: 'Inhalte' },
        items: {
          fr: ['Collections Astro typées', 'i18n FR / DE / EN'],
          en: ['Typed Astro collections', 'i18n FR / DE / EN'],
          de: ['Typisierte Astro-Collections', 'i18n FR / DE / EN'],
        },
      },
      {
        label: { fr: 'Livraison', en: 'Delivery', de: 'Auslieferung' },
        items: {
          fr: ['Build statique', 'Déploiement continu GitHub Actions'],
          en: ['Static build', 'Continuous deployment via GitHub Actions'],
          de: ['Statischer Build', 'Continuous Deployment über GitHub Actions'],
        },
      },
      {
        label: { fr: 'Migration', en: 'Migration', de: 'Migration' },
        items: {
          fr: ['Extraction WordPress + Elementor', 'Reprise intégrale des médias'],
          en: ['WordPress + Elementor extraction', 'Full media migration'],
          de: ['Extraktion aus WordPress + Elementor', 'Vollständige Medienübernahme'],
        },
      },
    ],
    deliverables: {
      fr: [
        'Site trilingue complet (FR / DE / EN)',
        'Charte appliquée : bleu nuit #02173F + accent or',
        'Pages thématiques par domaine d’action',
        'Calendrier d’événements et fil d’actualités',
        'Brief de redesign documenté et versionné',
      ],
      en: [
        'Complete trilingual site (FR / DE / EN)',
        'Brand applied: midnight blue #02173F + gold accent',
        'Thematic pages per area of work',
        'Events calendar and news feed',
        'A documented, version-controlled redesign brief',
      ],
      de: [
        'Vollständige dreisprachige Website (FR / DE / EN)',
        'Markenrichtlinie umgesetzt: Mitternachtsblau #02173F + Goldakzent',
        'Themenseiten je Arbeitsbereich',
        'Veranstaltungskalender und Nachrichten-Feed',
        'Dokumentiertes, versioniertes Redesign-Briefing',
      ],
    },
    outcomes: [
      {
        title: {
          fr: 'Une identité enfin respectée',
          en: 'An identity finally respected',
          de: 'Eine endlich respektierte Identität',
        },
        body: {
          fr: "Le logo blanc de l'association avait été conçu pour le bleu nuit #02173F de la charte. Toutes les surfaces sombres du site utilisent désormais ce bleu plutôt qu'un noir neutre : le logo se détache correctement, et l'identité tient sur l'ensemble des pages.",
          en: "The association's white logo was designed for the brand's midnight blue #02173F. Every dark surface on the site now uses that blue rather than a neutral black: the logo reads correctly, and the identity holds across all pages.",
          de: 'Das weiße Logo des Vereins war für das Mitternachtsblau #02173F der Marke gestaltet. Alle dunklen Flächen der Website verwenden nun dieses Blau statt eines neutralen Schwarz: Das Logo hebt sich richtig ab, und die Identität trägt über alle Seiten.',
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'Sortir de WordPress',
          en: 'Leaving WordPress behind',
          de: 'WordPress hinter sich lassen',
        },
        body: {
          fr: "Le passage d'Elementor à Astro supprime la couche de plugins, la base de données et le serveur PHP. Le site est livré en pages statiques pré-rendues — plus rapide à charger, et plus rien à mettre à jour pour des raisons de sécurité.",
          en: 'Moving from Elementor to Astro removes the plugin layer, the database and the PHP server. The site ships as pre-rendered static pages — faster to load, with nothing left to patch for security.',
          de: 'Der Wechsel von Elementor zu Astro entfernt die Plugin-Schicht, die Datenbank und den PHP-Server. Die Website wird als vorgerenderte statische Seiten ausgeliefert — schneller im Laden und ohne verbleibende Sicherheitsupdates.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: { fr: 'Direction artistique', en: 'Art direction', de: 'Art Direction' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      },
      {
        role: { fr: 'Intégration', en: 'Build', de: 'Umsetzung' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      }, // À CONFIRMER
    ],
  },

  {
    slug: 'eventez',
    ref: 'CS-05',
    kind: 'produit',
    titleLead: { fr: 'EVENT', en: 'EVENT', de: 'EVENT' },
    titleTrail: { fr: 'EZ.', en: 'EZ.', de: 'EZ.' },
    title: 'EventEz',
    client: {
      fr: 'OverBrand — produit interne',
      en: 'OverBrand — in-house product',
      de: 'OverBrand — eigenes Produkt',
    },
    year: '2025 — 2026',
    services: {
      fr: ['Plateforme SaaS', 'API Django REST', 'Paiements Mobile Money & carte', 'Temps réel WebSocket'],
      en: ['SaaS platform', 'Django REST API', 'Mobile Money & card payments', 'Real-time WebSocket'],
      de: ['SaaS-Plattform', 'Django-REST-API', 'Mobile-Money- und Kartenzahlungen', 'Echtzeit über WebSocket'],
    },
    duration: {
      fr: 'En cours — premier commit en mars 2025, développement continu jusqu’au dernier commit d’octobre 2026',
      en: 'Ongoing — first commit in March 2025, continuous development up to the latest commit in October 2026',
      de: 'Laufend — erster Commit im März 2025, durchgehende Entwicklung bis zum letzten Commit im Oktober 2026',
    },
    url: 'https://eventez.online',
    urlLabel: 'eventez.online',
    category: {
      fr: 'SaaS · Billetterie & inscriptions · Paiements Afrique',
      en: 'SaaS · Ticketing & registrations · African payments',
      de: 'SaaS · Ticketing & Anmeldungen · Zahlungen in Afrika',
    },
    cover: '/projects/eventez-01.jpg',
    gallery: ['/projects/eventez-01.jpg', '/projects/eventez-02.jpg'],
    mandate: {
      fr: "EventEz est notre plateforme d'événementiel : un back-end Django de 27 modules métier qui couvre deux types d'événements au même endroit — la billetterie (types de billets, paliers de prix, tarifs de groupe, codes promo) et l'inscription par formulaire sur mesure. Autour de ce noyau se sont greffés l'agenda et les intervenants, le plan de salle numéroté, la visioconférence, les exposants et leurs leads, la caisse sur place, le portefeuille et les virements aux organisateurs.",
      en: 'EventEz is our event platform: a Django back end of 27 business modules that covers two kinds of event in one place — ticketing (ticket types, price tiers, group rates, discount codes) and registration through a custom form. Around that core came the agenda and speakers, numbered seating plans, video conferencing, exhibitors and their leads, the on-site box office, and the organiser wallet and payouts.',
      de: 'EventEz ist unsere Eventplattform: ein Django-Backend aus 27 Fachmodulen, das zwei Eventarten an einem Ort abdeckt — Ticketing (Ticketarten, Preisstufen, Gruppentarife, Rabattcodes) und Anmeldung über ein frei gestaltetes Formular. Um diesen Kern kamen Agenda und Referenten, numerierte Saalpläne, Videokonferenzen, Aussteller samt deren Leads, die Kasse vor Ort sowie Organisator-Wallet und Auszahlungen.',
    },
    challenge: {
      fr: "Encaisser en Afrique centrale et de l'Ouest, où la carte bancaire est marginale et chaque opérateur Mobile Money a sa propre API. Six passerelles cohabitent donc derrière un routage par pays et par méthode, avec disjoncteur, bascule sur une passerelle de secours et commande de réconciliation pour les paiements approuvés mais jamais crédités. Deuxième contrainte, physique celle-là : le contrôle d'accès doit fonctionner à l'entrée d'une salle sans réseau utilisable.",
      en: 'Taking money in Central and West Africa, where cards are marginal and every Mobile Money operator has its own API. Six gateways therefore sit behind routing by country and payment method, with a circuit breaker, failover to a backup gateway, and a reconciliation command for payments that were approved but never credited. The second constraint is physical: access control has to work at a venue door with no usable network.',
      de: 'Zahlungen in Zentral- und Westafrika einzuziehen, wo Kartenzahlung eine Randrolle spielt und jeder Mobile-Money-Anbieter eine eigene API hat. Sechs Zahlungsanbieter liegen daher hinter einem Routing nach Land und Zahlungsart, mit Circuit Breaker, Umschalten auf einen Ersatzanbieter und einem Abgleichbefehl für Zahlungen, die bestätigt, aber nie gutgeschrieben wurden. Die zweite Vorgabe ist physisch: Die Zutrittskontrolle muss am Saaleingang ohne brauchbares Netz funktionieren.',
    },
    phases: [
      {
        label: {
          fr: 'Fondations : événements, billets, premiers paiements',
          en: 'Foundations: events, tickets, first payments',
          de: 'Grundlagen: Events, Tickets, erste Zahlungen',
        },
        window: { fr: 'Mars — avril 2025', en: 'March — April 2025', de: 'März — April 2025' },
        icon: 'search',
      },
      {
        label: {
          fr: 'Domaine élargi : agenda, plan de salle, visio, trésorerie',
          en: 'Wider domain: agenda, seating plan, video, treasury',
          de: 'Erweiterte Domäne: Agenda, Saalplan, Video, Finanzen',
        },
        window: { fr: 'Janvier — avril 2026', en: 'January — April 2026', de: 'Januar — April 2026' },
        icon: 'box',
      },
      {
        label: {
          fr: 'Passes Wallet, scan hors-ligne, exposants',
          en: 'Wallet passes, offline scanning, exhibitors',
          de: 'Wallet-Pässe, Offline-Scan, Aussteller',
        },
        window: { fr: 'Mai — juillet 2026', en: 'May — July 2026', de: 'Mai — Juli 2026' },
        icon: 'devices',
      },
      {
        label: {
          fr: 'Multi-passerelles, virements, anti-fraude, performance',
          en: 'Multi-gateway, payouts, anti-fraud, performance',
          de: 'Mehrere Zahlungsanbieter, Auszahlungen, Betrugsabwehr, Performance',
        },
        window: { fr: 'Août — octobre 2026', en: 'August — October 2026', de: 'August — Oktober 2026' },
        icon: 'code',
      },
    ],
    metrics: [
      {
        value: '27',
        label: { fr: 'Modules métier', en: 'Business modules', de: 'Fachmodule' },
        note: {
          fr: 'Applications Django déclarées dans INSTALLED_APPS (apps/).',
          en: 'Django applications declared in INSTALLED_APPS (apps/).',
          de: 'In INSTALLED_APPS deklarierte Django-Anwendungen (apps/).',
        },
        tone: 'orange',
      },
      {
        value: '163',
        label: { fr: 'Modèles de données', en: 'Data models', de: 'Datenmodelle' },
        note: {
          fr: 'Classes models.Model du back-end, pour 294 migrations.',
          en: 'models.Model classes in the back end, across 294 migrations.',
          de: 'models.Model-Klassen im Backend, verteilt auf 294 Migrationen.',
        },
        tone: 'paper',
      },
      {
        value: '6',
        label: { fr: 'Passerelles de paiement', en: 'Payment gateways', de: 'Zahlungsanbieter' },
        note: {
          fr: 'NotchPay, CinetPay, CamPay, Flutterwave, pawaPay, Stripe.',
          en: 'NotchPay, CinetPay, CamPay, Flutterwave, pawaPay, Stripe.',
          de: 'NotchPay, CinetPay, CamPay, Flutterwave, pawaPay, Stripe.',
        },
        tone: 'blue',
      },
      {
        value: '59',
        label: { fr: 'Pays encaissables', en: 'Payable countries', de: 'Länder mit Zahlungsabwicklung' },
        note: {
          fr: '13 pays Mobile Money africains plus les 46 pays Stripe Connect listés dans country_config.py.',
          en: '13 African Mobile Money countries plus the 46 Stripe Connect countries listed in country_config.py.',
          de: '13 afrikanische Mobile-Money-Länder sowie die 46 in country_config.py gelisteten Stripe-Connect-Länder.',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Indigo marque', en: 'Brand indigo', de: 'Marken-Indigo' }, hex: '#4F46E5' },
      { name: { fr: 'Violet dégradé', en: 'Gradient violet', de: 'Verlaufsviolett' }, hex: '#A855F7' },
      { name: { fr: 'Corail dégradé', en: 'Gradient coral', de: 'Verlaufskoralle' }, hex: '#FF6B6B' },
      { name: { fr: 'Papier', en: 'Paper', de: 'Papier' }, hex: '#F5F3EF' },
      { name: { fr: 'Encre', en: 'Ink', de: 'Tinte' }, hex: '#111827' },
    ],
    stack: [
      {
        label: { fr: 'Back-end', en: 'Back end', de: 'Backend' },
        items: {
          fr: ['Python 3.13', 'Django 5.1.7', 'Django REST Framework 3.15', 'PostgreSQL 16', 'Celery 5.4 + Redis 7', 'Django Channels 4.3', 'Daphne 4.2 / Gunicorn'],
          en: ['Python 3.13', 'Django 5.1.7', 'Django REST Framework 3.15', 'PostgreSQL 16', 'Celery 5.4 + Redis 7', 'Django Channels 4.3', 'Daphne 4.2 / Gunicorn'],
          de: ['Python 3.13', 'Django 5.1.7', 'Django REST Framework 3.15', 'PostgreSQL 16', 'Celery 5.4 + Redis 7', 'Django Channels 4.3', 'Daphne 4.2 / Gunicorn'],
        },
      },
      {
        label: { fr: 'API & qualité', en: 'API & quality', de: 'API & Qualität' },
        items: {
          fr: ['SimpleJWT 5.5 (accès 30 min, refresh 7 j)', 'drf-spectacular (OpenAPI + Swagger)', 'django-filter', 'pytest 8.3 + pytest-django', 'mypy, ruff', 'i18n FR / EN (gettext)'],
          en: ['SimpleJWT 5.5 (30-min access, 7-day refresh)', 'drf-spectacular (OpenAPI + Swagger)', 'django-filter', 'pytest 8.3 + pytest-django', 'mypy, ruff', 'i18n FR / EN (gettext)'],
          de: ['SimpleJWT 5.5 (Access 30 Min., Refresh 7 Tage)', 'drf-spectacular (OpenAPI + Swagger)', 'django-filter', 'pytest 8.3 + pytest-django', 'mypy, ruff', 'i18n FR / EN (gettext)'],
        },
      },
      {
        label: { fr: 'Paiements & finance', en: 'Payments & finance', de: 'Zahlungen & Finanzen' },
        items: {
          fr: ['NotchPay', 'CinetPay Seamless v1', 'CamPay', 'Flutterwave v3', 'pawaPay', 'Stripe Connect', 'ReportLab (factures et reçus PDF)'],
          en: ['NotchPay', 'CinetPay Seamless v1', 'CamPay', 'Flutterwave v3', 'pawaPay', 'Stripe Connect', 'ReportLab (PDF invoices and receipts)'],
          de: ['NotchPay', 'CinetPay Seamless v1', 'CamPay', 'Flutterwave v3', 'pawaPay', 'Stripe Connect', 'ReportLab (PDF-Rechnungen und -Belege)'],
        },
      },
      {
        label: { fr: 'Billets, notifications & services', en: 'Tickets, notifications & services', de: 'Tickets, Benachrichtigungen & Dienste' },
        items: {
          fr: ['QR signés (qrcode 8.0)', 'Apple Wallet (.pkpass + PassKit Web Service, APNs)', 'Google Wallet', 'Firebase Cloud Messaging', 'Web push VAPID (pywebpush)', 'OTP SMS (Africa’s Talking, Twilio)', 'Jitsi / JaaS pour la visio', 'Claude (Anthropic) pour la modération'],
          en: ['Signed QR codes (qrcode 8.0)', 'Apple Wallet (.pkpass + PassKit Web Service, APNs)', 'Google Wallet', 'Firebase Cloud Messaging', 'VAPID web push (pywebpush)', 'SMS OTP (Africa’s Talking, Twilio)', 'Jitsi / JaaS for video', 'Claude (Anthropic) for moderation'],
          de: ['Signierte QR-Codes (qrcode 8.0)', 'Apple Wallet (.pkpass + PassKit Web Service, APNs)', 'Google Wallet', 'Firebase Cloud Messaging', 'VAPID-Web-Push (pywebpush)', 'SMS-OTP (Africa’s Talking, Twilio)', 'Jitsi / JaaS für Video', 'Claude (Anthropic) für die Moderation'],
        },
      },
      {
        label: { fr: 'Front-end & infrastructure', en: 'Front end & infrastructure', de: 'Frontend & Infrastruktur' },
        items: {
          fr: ['Next.js 15.2', 'React 19', 'Tailwind CSS 4', 'NextAuth 4', 'SWR, Framer Motion', 'Docker Compose (Postgres, Redis, web, worker, beat)', 'honcho / Procfile'], // À CONFIRMER — versions front issues du dépôt EventEz-Frontend, dont le dernier commit date de mars 2025
          en: ['Next.js 15.2', 'React 19', 'Tailwind CSS 4', 'NextAuth 4', 'SWR, Framer Motion', 'Docker Compose (Postgres, Redis, web, worker, beat)', 'honcho / Procfile'], // À CONFIRMER
          de: ['Next.js 15.2', 'React 19', 'Tailwind CSS 4', 'NextAuth 4', 'SWR, Framer Motion', 'Docker Compose (Postgres, Redis, web, worker, beat)', 'honcho / Procfile'], // À CONFIRMER
        },
      },
    ],
    deliverables: {
      fr: [
        'Double mode événement : billetterie multi-tarifs ou formulaire d’inscription sur mesure',
        'Routage des encaissements par pays et méthode, avec disjoncteur et passerelle de secours',
        'Portefeuille organisateur, commissions, TVA, factures et reçus PDF, virements multi-passerelles',
        'Billets QR signés, passes Apple Wallet et Google Wallet, connexion Google et Apple',
        'Contrôle d’accès hors-ligne : manifeste téléchargé puis synchronisation des scans',
        'Messagerie et notifications temps réel (WebSocket, push FCM, web push, e-mail)',
        'Back-office : modération assistée par Claude, anti-fraude, trésorerie, page de statut',
        'API documentée en OpenAPI avec interface Swagger et webhooks sortants signés',
      ],
      en: [
        'Two event modes: multi-tier ticketing or a custom registration form',
        'Collection routed by country and payment method, with circuit breaker and backup gateway',
        'Organiser wallet, commissions, VAT, PDF invoices and receipts, multi-gateway payouts',
        'Signed QR tickets, Apple Wallet and Google Wallet passes, Google and Apple sign-in',
        'Offline access control: downloaded manifest, then synchronisation of the scans',
        'Real-time messaging and notifications (WebSocket, FCM push, web push, email)',
        'Back office: Claude-assisted moderation, anti-fraud, treasury, status page',
        'OpenAPI-documented API with a Swagger interface and signed outbound webhooks',
      ],
      de: [
        'Zwei Eventarten: Ticketing mit mehreren Tarifen oder ein frei gestaltetes Anmeldeformular',
        'Zahlungseingang geroutet nach Land und Zahlungsart, mit Circuit Breaker und Ersatzanbieter',
        'Organisator-Wallet, Provisionen, Mehrwertsteuer, PDF-Rechnungen und -Belege, Auszahlungen über mehrere Anbieter',
        'Signierte QR-Tickets, Pässe für Apple Wallet und Google Wallet, Anmeldung über Google und Apple',
        'Offline-Zutrittskontrolle: Manifest herunterladen, anschließend Abgleich der Scans',
        'Nachrichten und Benachrichtigungen in Echtzeit (WebSocket, FCM-Push, Web-Push, E-Mail)',
        'Backoffice: Claude-gestützte Moderation, Betrugsabwehr, Finanzverwaltung, Statusseite',
        'Per OpenAPI dokumentierte API mit Swagger-Oberfläche und signierten ausgehenden Webhooks',
      ],
    },
    outcomes: [
      {
        title: {
          fr: 'Encaisser là où la carte ne passe pas',
          en: 'Taking money where cards do not work',
          de: 'Zahlungen dort einziehen, wo Karten nicht greifen',
        },
        body: {
          fr: "Un fichier de configuration associe à chaque pays ses opérateurs Mobile Money et ses préfixes téléphoniques ; une table de règles en base décide ensuite quelle passerelle reçoit le paiement, et l'administration permet d'en simuler le résultat avant de la modifier. Chaque passerelle est surveillée : au-delà d'un seuil d'échecs son disjoncteur s'ouvre et le trafic part ailleurs. Les incidents réels — identifiant de transaction tronqué, URL de redirection absente, erreur métier prise pour un succès — ont chacun donné un test de régression ; le module de paiement compte 62 fichiers de tests, soit plus de huit cents cas.",
          en: 'A configuration file maps every country to its Mobile Money operators and phone prefixes; a rules table in the database then decides which gateway receives the payment, and the admin lets you simulate the outcome before changing it. Every gateway is monitored: past a failure threshold its circuit breaker opens and traffic goes elsewhere. Real incidents — a truncated transaction id, a missing redirect URL, a business error read as a success — each produced a regression test; the payment module holds 62 test files, over eight hundred cases in all.',
          de: 'Eine Konfigurationsdatei ordnet jedem Land seine Mobile-Money-Anbieter und Rufnummernvorwahlen zu; eine Regeltabelle in der Datenbank entscheidet anschließend, welcher Anbieter die Zahlung erhält, und die Verwaltung erlaubt es, das Ergebnis vor einer Änderung zu simulieren. Jeder Anbieter wird überwacht: Oberhalb einer Fehlerschwelle öffnet sein Circuit Breaker, und der Verkehr läuft anderswo. Reale Störungen — eine abgeschnittene Transaktionskennung, eine fehlende Weiterleitungs-URL, ein als Erfolg gelesener Fachfehler — haben jeweils einen Regressionstest ergeben; das Zahlungsmodul enthält 62 Testdateien mit über achthundert Fällen.',
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'Le portique tient sans réseau',
          en: 'The door holds without a network',
          de: 'Der Eingang funktioniert ohne Netz',
        },
        body: {
          fr: "Le scanner télécharge une fois, connecté, le manifeste des billets valides de l'événement, puis vérifie les QR localement : la signature du code suffit à prouver l'authenticité du billet, et les entrées effectuées hors ligne sont remontées plus tard par un endpoint de synchronisation. Le même billet existe en passe Apple Wallet et Google Wallet, mis à jour à distance quand la date ou le lieu change. En parallèle, la génération des documents, les e-mails, les exports et les rappels passent par Celery, dont 69 tâches planifiées tournent en continu.",
          en: 'The scanner downloads the manifest of the event’s valid tickets once while online, then checks QR codes locally: the code’s signature is enough to prove the ticket is genuine, and entries made offline are pushed back later through a synchronisation endpoint. The same ticket exists as an Apple Wallet and a Google Wallet pass, updated remotely when the date or venue changes. Alongside that, document generation, emails, exports and reminders all run through Celery, with 69 scheduled tasks running continuously.',
          de: 'Der Scanner lädt einmal im Onlinezustand das Manifest der gültigen Tickets der Veranstaltung herunter und prüft die QR-Codes danach lokal: Die Signatur des Codes genügt als Echtheitsnachweis, und offline erfasste Eintritte werden später über einen Synchronisations-Endpunkt nachgemeldet. Dasselbe Ticket existiert als Pass für Apple Wallet und Google Wallet und wird aus der Ferne aktualisiert, wenn sich Datum oder Ort ändern. Daneben laufen Dokumenterzeugung, E-Mails, Exporte und Erinnerungen über Celery, mit 69 dauerhaft geplanten Aufgaben.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: {
          fr: 'Architecture, back-end & produit',
          en: 'Architecture, back end & product',
          de: 'Architektur, Backend & Produkt',
        },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      },
      {
        role: { fr: 'Front-end Next.js', en: 'Next.js front end', de: 'Next.js-Frontend' },
        people: [{ name: 'Cédric Tefoye', lead: true }],
      },
      {
        role: {
          fr: 'SSO OverBrand (OpenID Connect)',
          en: 'OverBrand SSO (OpenID Connect)',
          de: 'OverBrand-SSO (OpenID Connect)',
        },
        people: [{ name: 'Yvan Kana' }],
      },
    ],
  },

{
    slug: 'tkams',
    ref: 'CS-06',
    kind: 'produit',
    titleLead: { fr: 'TK', en: 'TK', de: 'TK' },
    titleTrail: { fr: 'AMS.', en: 'AMS.', de: 'AMS.' },
    title: 'TKAMS',
    client: {
      fr: 'OverBrand — produit interne',
      en: 'OverBrand — in-house product',
      de: 'OverBrand — eigenes Produkt',
    },
    year: '2025 – 2026',
    services: {
      fr: [
        'Architecture & API',
        'Application web multi-rôles',
        'Portail client & provisionnement',
        'Documents officiels',
        'Déploiement & CI',
      ],
      en: [
        'Architecture & API',
        'Role-based web application',
        'Client portal & provisioning',
        'Official documents',
        'Deployment & CI',
      ],
      de: [
        'Architektur & API',
        'Rollenbasierte Web-Anwendung',
        'Kundenportal & Bereitstellung',
        'Offizielle Dokumente',
        'Deployment & CI',
      ],
    },
    duration: {
      fr: '15 mois, toujours en cours',
      en: '15 months, still ongoing',
      de: '15 Monate, weiterhin laufend',
    },
    url: 'https://tkams.com',
    urlLabel: 'tkams.com',
    category: {
      fr: 'Gestion académique · Multi-établissement · SaaS',
      en: 'Academic management · Multi-institution · SaaS',
      de: 'Hochschulverwaltung · Mehrere Einrichtungen · SaaS',
    },
    cover: '/projects/tkams-01.jpg',
    gallery: ['/projects/tkams-01.jpg', '/projects/tkams-02.jpg'],
    mandate: {
      fr: "TKAMS — Tefoye and Kana Academic Management System — est la plateforme de gestion académique éditée par OverBrand pour les établissements LMD d'Afrique francophone, étendue depuis aux collèges et lycées. Un monorepo Bun réunit quatre applications : une API tRPC sur PostgreSQL, une application web multi-rôles, un portail public à tkams.com qui vend et provisionne les instances, et TKAMS Secondaire pour l'enseignement secondaire.",
      en: 'TKAMS — Tefoye and Kana Academic Management System — is the academic management platform published by OverBrand for Bologna-model institutions in francophone Africa, since extended to secondary schools. One Bun monorepo holds four applications: a tRPC API on PostgreSQL, a role-based web application, a public portal at tkams.com that sells and provisions instances, and TKAMS Secondaire for secondary education.',
      de: 'TKAMS — Tefoye and Kana Academic Management System — ist die von OverBrand herausgegebene Plattform für Hochschulverwaltung, zunächst für Einrichtungen im Bologna-Modell im frankophonen Afrika, inzwischen auch für weiterführende Schulen. Ein Bun-Monorepo vereint vier Anwendungen: eine tRPC-API auf PostgreSQL, eine rollenbasierte Web-Anwendung, ein öffentliches Portal unter tkams.com, das Instanzen verkauft und bereitstellt, sowie TKAMS Secondaire für den Sekundarbereich.',
    },
    challenge: {
      fr: "Une même base de code doit appliquer les règles propres à chaque établissement — cycles LMD, crédits, règles de jury, blocage des opérations tant que la scolarité n'est pas acquittée — tout en cloisonnant strictement les données de chacun, et produire au bout de la chaîne des documents qu'une administration accepte de signer. S'y ajoute l'exploitation : chaque client reçoit sa propre instance et sa propre base, provisionnées sans intervention manuelle.",
      en: 'One codebase has to enforce rules that differ from one institution to the next — study cycles, credits, jury rules, operations blocked until fees are cleared — while keeping each institution\'s data strictly separated, and end up producing documents a registrar will actually sign. On top of that comes operations: every client gets its own instance and its own database, provisioned without manual work.',
      de: 'Eine einzige Codebasis muss Regeln durchsetzen, die sich von Einrichtung zu Einrichtung unterscheiden — Studienzyklen, Credits, Prüfungsausschussregeln, Sperren von Vorgängen bis zur Zahlung der Studiengebühren — und dabei die Daten jeder Einrichtung strikt trennen sowie am Ende Dokumente erzeugen, die eine Verwaltung auch unterschreibt. Dazu kommt der Betrieb: Jeder Kunde erhält eine eigene Instanz und eine eigene Datenbank, ohne manuelle Schritte bereitgestellt.',
    },
    phases: [
      {
        label: {
          fr: 'Noyau académique : modèle LMD, auth ↔ profils, notes et examens',
          en: 'Academic core: study-cycle model, auth ↔ profiles, marks and exams',
          de: 'Akademischer Kern: Zyklusmodell, Auth ↔ Profile, Noten und Prüfungen',
        },
        window: { fr: 'Sept. – nov. 2025', en: 'Sept – Nov 2025', de: 'Sept. – Nov. 2025' },
        icon: 'search',
      },
      {
        label: {
          fr: 'Multi-établissement, règles de promotion, délibérations, exports officiels',
          en: 'Multi-institution, promotion rules, grade boards, official exports',
          de: 'Mehrere Einrichtungen, Versetzungsregeln, Notenkonferenzen, offizielle Exporte',
        },
        window: { fr: 'Déc. 2025 – avr. 2026', en: 'Dec 2025 – Apr 2026', de: 'Dez. 2025 – Apr. 2026' },
        icon: 'box',
      },
      {
        label: {
          fr: 'Frais, emplois du temps, assiduité, admissions ; portail tkams.com et TKAMS Secondaire',
          en: 'Fees, timetables, attendance, admissions; the tkams.com portal and TKAMS Secondaire',
          de: 'Gebühren, Stundenpläne, Anwesenheit, Zulassung; Portal tkams.com und TKAMS Secondaire',
        },
        window: { fr: 'Juin – sept. 2026', en: 'June – Sept 2026', de: 'Juni – Sept. 2026' },
        icon: 'devices',
      },
      {
        label: {
          fr: 'Durcissement : isolation multi-locataire, intégrité des jurys, tests d’utilisabilité',
          en: 'Hardening: tenant isolation, jury integrity, usability testing',
          de: 'Härtung: Mandantentrennung, Integrität der Prüfungsausschüsse, Usability-Tests',
        },
        window: { fr: 'Nov. 2026', en: 'Nov 2026', de: 'Nov. 2026' },
        icon: 'code',
      },
    ],
    metrics: [
      {
        value: '87',
        label: { fr: 'Tables PostgreSQL', en: 'PostgreSQL tables', de: 'PostgreSQL-Tabellen' },
        note: {
          fr: '79 tables métier et 8 tables Better Auth, dans un fichier de migration Drizzle unique.',
          en: '79 domain tables and 8 Better Auth tables, in a single Drizzle migration file.',
          de: '79 Fachtabellen und 8 Better-Auth-Tabellen in einer einzigen Drizzle-Migrationsdatei.',
        },
        tone: 'orange',
      },
      {
        value: '443',
        label: { fr: 'Procédures tRPC', en: 'tRPC procedures', de: 'tRPC-Prozeduren' },
        note: {
          fr: 'Appels .query et .mutation comptés dans les 46 routeurs, répartis sur 48 modules serveur.',
          en: '.query and .mutation calls counted across the 46 routers, spread over 48 server modules.',
          de: '.query- und .mutation-Aufrufe in den 46 Routern, verteilt auf 48 Servermodule.',
        },
        tone: 'paper',
      },
      {
        value: '601',
        label: { fr: 'Cas de test serveur', en: 'Server test cases', de: 'Server-Testfälle' },
        note: {
          fr: 'Blocs it/test de 64 fichiers exécutés par bun test ; le job échoue, l’image n’est pas publiée.',
          en: 'it/test blocks across 64 files run by bun test; if the job fails, no image is published.',
          de: 'it/test-Blöcke in 64 Dateien, ausgeführt von bun test; schlägt der Job fehl, wird kein Image veröffentlicht.',
        },
        tone: 'blue',
      },
      {
        value: '8',
        label: { fr: 'Rôles métier', en: 'Business roles', de: 'Fachrollen' },
        note: {
          fr: 'Hiérarchie owner → super_admin → administrator → dean → teacher → grade_editor → staff → student.',
          en: 'Hierarchy owner → super_admin → administrator → dean → teacher → grade_editor → staff → student.',
          de: 'Hierarchie owner → super_admin → administrator → dean → teacher → grade_editor → staff → student.',
        },
        tone: 'outline',
      },
    ],
    palette: [
      { name: { fr: 'Violet du logo', en: 'Logo violet', de: 'Logo-Violett' }, hex: '#6160FF' },
      { name: { fr: 'Orange d’accent', en: 'Accent orange', de: 'Akzent-Orange' }, hex: '#FA6E1D' },
      { name: { fr: 'Or des motifs', en: 'Motif gold', de: 'Motiv-Gold' }, hex: '#E3AD4B' },
      { name: { fr: 'Violet profond', en: 'Deep violet', de: 'Tiefes Violett' }, hex: '#1D2041' },
      { name: { fr: 'Encre', en: 'Ink', de: 'Tinte' }, hex: '#11131F' },
      { name: { fr: 'Fond blanc', en: 'White ground', de: 'Weißer Grund' }, hex: '#FFFFFF' },
    ],
    stack: [
      {
        label: { fr: 'API & données', en: 'API & data', de: 'API & Daten' },
        items: {
          fr: [
            'Bun 1.3',
            'Hono 4',
            'tRPC 11',
            'Drizzle ORM 0.44',
            'PostgreSQL',
            'PGlite (dev et tests)',
            'Better Auth 1.7 (organisations)',
          ],
          en: [
            'Bun 1.3',
            'Hono 4',
            'tRPC 11',
            'Drizzle ORM 0.44',
            'PostgreSQL',
            'PGlite (dev and tests)',
            'Better Auth 1.7 (organizations)',
          ],
          de: [
            'Bun 1.3',
            'Hono 4',
            'tRPC 11',
            'Drizzle ORM 0.44',
            'PostgreSQL',
            'PGlite (Entwicklung und Tests)',
            'Better Auth 1.7 (Organisationen)',
          ],
        },
      },
      {
        label: { fr: 'Règles & documents', en: 'Rules & documents', de: 'Regeln & Dokumente' },
        items: {
          fr: ['json-rules-engine', 'Handlebars', 'Puppeteer', 'ExcelJS', 'pg-boss', 'QR code'],
          en: ['json-rules-engine', 'Handlebars', 'Puppeteer', 'ExcelJS', 'pg-boss', 'QR code'],
          de: ['json-rules-engine', 'Handlebars', 'Puppeteer', 'ExcelJS', 'pg-boss', 'QR-Code'],
        },
      },
      {
        label: { fr: 'Applications web', en: 'Web applications', de: 'Web-Anwendungen' },
        items: {
          fr: [
            'React 19',
            'Vite 7',
            'Tailwind CSS 4',
            'TanStack Query 5',
            'Radix UI',
            'i18next (FR / EN)',
            'Cypress, Vitest, Playwright',
          ],
          en: [
            'React 19',
            'Vite 7',
            'Tailwind CSS 4',
            'TanStack Query 5',
            'Radix UI',
            'i18next (FR / EN)',
            'Cypress, Vitest, Playwright',
          ],
          de: [
            'React 19',
            'Vite 7',
            'Tailwind CSS 4',
            'TanStack Query 5',
            'Radix UI',
            'i18next (FR / EN)',
            'Cypress, Vitest, Playwright',
          ],
        },
      },
      {
        label: { fr: 'Portail & exploitation', en: 'Portal & operations', de: 'Portal & Betrieb' },
        items: {
          fr: [
            'Next.js 16',
            'Payload CMS 3.85',
            'MongoDB 7',
            'NotchPay',
            'Resend',
            'Docker, Dokploy + Traefik',
            'GHCR + GitHub Actions',
          ],
          en: [
            'Next.js 16',
            'Payload CMS 3.85',
            'MongoDB 7',
            'NotchPay',
            'Resend',
            'Docker, Dokploy + Traefik',
            'GHCR + GitHub Actions',
          ],
          de: [
            'Next.js 16',
            'Payload CMS 3.85',
            'MongoDB 7',
            'NotchPay',
            'Resend',
            'Docker, Dokploy + Traefik',
            'GHCR + GitHub Actions',
          ],
        },
      },
    ],
    deliverables: {
      fr: [
        'API tRPC de 443 procédures sur 46 routeurs, 48 modules métier',
        'Schéma PostgreSQL de 87 tables, isolé par établissement via les organisations Better Auth',
        'Application web multi-rôles : 147 routes, 8 rôles, interface FR / EN (environ 5 900 clés par langue)',
        'Moteur de jurys et de promotions sur json-rules-engine : notes gelées après clôture, corrections auditées, PV généré',
        'Documents officiels numérotés dans un registre — 5 types de documents, 9 types d’export — en PDF via Handlebars et Puppeteer',
        'Portail tkams.com : inscription, paiement NotchPay, facturation et provisionnement automatique d’une instance par client',
        'TKAMS Secondaire, application distincte pour les collèges et lycées : 18 modules, 34 tables, conseils de classe et bulletins',
        'Couverture fonctionnelle auditée contre l’arbre des modules : 68 capacités sur 9 domaines',
      ],
      en: [
        'A tRPC API of 443 procedures across 46 routers and 48 domain modules',
        'An 87-table PostgreSQL schema, separated per institution through Better Auth organizations',
        'Role-based web application: 147 routes, 8 roles, FR / EN interface (around 5,900 keys per language)',
        'Jury and promotion engine on json-rules-engine: marks frozen once closed, corrections audited, minutes generated',
        'Official documents numbered in a register — 5 document kinds, 9 export types — as PDF through Handlebars and Puppeteer',
        'The tkams.com portal: sign-up, NotchPay payment, invoicing and automatic provisioning of one instance per client',
        'TKAMS Secondaire, a separate application for secondary schools: 18 modules, 34 tables, class councils and report cards',
        'Functional coverage audited against the module tree: 68 capabilities across 9 domains',
      ],
      de: [
        'tRPC-API mit 443 Prozeduren in 46 Routern und 48 Fachmodulen',
        'PostgreSQL-Schema mit 87 Tabellen, je Einrichtung über Better-Auth-Organisationen getrennt',
        'Rollenbasierte Web-Anwendung: 147 Routen, 8 Rollen, Oberfläche FR / EN (rund 5.900 Schlüssel je Sprache)',
        'Prüfungsausschuss- und Versetzungs-Engine auf json-rules-engine: Noten nach Abschluss gesperrt, Korrekturen auditiert, Protokoll erzeugt',
        'Offizielle Dokumente mit Registernummer — 5 Dokumentarten, 9 Exportarten — als PDF über Handlebars und Puppeteer',
        'Portal tkams.com: Registrierung, Zahlung über NotchPay, Abrechnung und automatische Bereitstellung einer Instanz je Kunde',
        'TKAMS Secondaire, eigene Anwendung für weiterführende Schulen: 18 Module, 34 Tabellen, Klassenkonferenzen und Zeugnisse',
        'Funktionsumfang gegen den Modulbaum geprüft: 68 Fähigkeiten in 9 Bereichen',
      ],
    },
    outcomes: [
      {
        title: {
          fr: 'Un établissement, une instance, sans intervention',
          en: 'One institution, one instance, no hand-holding',
          de: 'Eine Einrichtung, eine Instanz, ohne Handarbeit',
        },
        body: {
          fr: "Le portail enchaîne lui-même le provisionnement via l'API Dokploy : création du projet, d'une base PostgreSQL dédiée et de l'application à partir de l'image GHCR, injection des variables, sous-domaine sous tkams.com avec certificat Let's Encrypt, puis déploiement — chaque étape suivie dans la demande d'instance et les identifiants envoyés par e-mail. Aucun client ne partage sa base avec un autre, et aucune mise en service ne passe par une console.",
          en: "The portal drives provisioning itself through the Dokploy API: it creates the project, a dedicated PostgreSQL database and the application from the GHCR image, injects the environment, attaches a subdomain under tkams.com with a Let's Encrypt certificate, then deploys — every step tracked on the instance request, with the credentials emailed out. No client shares a database with another, and no activation goes through a console.",
          de: "Das Portal steuert die Bereitstellung selbst über die Dokploy-API: Es erstellt das Projekt, eine eigene PostgreSQL-Datenbank und die Anwendung aus dem GHCR-Image, trägt die Umgebungsvariablen ein, hängt eine Subdomain unter tkams.com mit Let's-Encrypt-Zertifikat an und deployt dann — jeder Schritt wird an der Instanzanfrage protokolliert, die Zugangsdaten gehen per E-Mail heraus. Kein Kunde teilt seine Datenbank mit einem anderen, und keine Inbetriebnahme läuft über eine Konsole.",
        },
        tone: 'blue',
      },
      {
        title: {
          fr: 'Des résultats qui tiennent à la relecture',
          en: 'Results that survive a second reading',
          de: 'Ergebnisse, die einer Nachprüfung standhalten',
        },
        body: {
          fr: "Un jury clos gèle les notes : toute correction passe par une procédure auditée et laisse une trace. Les étudiants dont les notes sont incomplètes ne sont plus classés ni décidés automatiquement, les moyennes sont pondérées par le poids des épreuves, et chaque document émis reçoit un numéro de registre du type 0001/2026/INSES/SCOL. Vers l'extérieur, l'intégration Diplomation expose neuf points d'entrée REST portés par une clé d'API liée à un seul établissement, et des webhooks signés en HMAC.",
          en: 'A closed jury freezes the marks: any correction goes through an audited procedure and leaves a trail. Students with incomplete marks are no longer ranked or decided automatically, averages are weighted by each assessment\'s share, and every issued document gets a register number such as 0001/2026/INSES/SCOL. Outwards, the Diplomation integration exposes nine REST endpoints behind an API key bound to a single institution, plus HMAC-signed webhooks.',
          de: 'Ein abgeschlossener Prüfungsausschuss sperrt die Noten: Jede Korrektur läuft über ein auditiertes Verfahren und hinterlässt eine Spur. Studierende mit unvollständigen Noten werden nicht mehr automatisch gerankt oder beschieden, Durchschnitte werden nach dem Gewicht der Prüfungen berechnet, und jedes ausgestellte Dokument erhält eine Registernummer wie 0001/2026/INSES/SCOL. Nach außen stellt die Diplomation-Anbindung neun REST-Endpunkte bereit, die über einen an eine einzige Einrichtung gebundenen API-Schlüssel laufen, dazu HMAC-signierte Webhooks.',
        },
        tone: 'orange',
      },
    ],
    credits: [
      {
        role: {
          fr: 'Architecture, API & applications',
          en: 'Architecture, API & applications',
          de: 'Architektur, API & Anwendungen',
        },
        people: [{ name: 'Yvan Kana', lead: true }],
      }, // À CONFIRMER — un second contributeur (98 commits, surtout le portail public) n'est identifié dans git que par un pseudonyme
    ],
  },
]

function resolveCase(c: LocalizedCaseStudy, locale: string): CaseStudy {
  const l = <T,>(v: Localized<T>) => pick(v, locale)
  return {
    ...c,
    titleLead: l(c.titleLead),
    titleTrail: l(c.titleTrail),
    client: l(c.client),
    services: l(c.services),
    duration: l(c.duration),
    category: l(c.category),
    mandate: l(c.mandate),
    challenge: l(c.challenge),
    deliverables: l(c.deliverables),
    phases: c.phases.map((p) => ({ ...p, label: l(p.label), window: l(p.window) })),
    metrics: c.metrics.map((m) => ({ ...m, label: l(m.label), note: l(m.note) })),
    palette: c.palette.map((p) => ({ ...p, name: l(p.name) })),
    stack: c.stack.map((s) => ({ ...s, label: l(s.label), items: l(s.items) })),
    outcomes: c.outcomes.map((o) => ({ ...o, title: l(o.title), body: l(o.body) })),
    credits: c.credits.map((cr) => ({ ...cr, role: l(cr.role) })),
    quote: c.quote && { ...c.quote, text: l(c.quote.text), role: l(c.quote.role) },
  }
}

/** Every case study, resolved to one locale, in display order. */
export function getCaseStudies(locale: string): CaseStudy[] {
  return LOCALIZED_CASE_STUDIES.map((c) => resolveCase(c, locale))
}

/** Projets livrés pour des tiers — ce que la home et le hub mettent en avant. */
export function getClientCases(locale: string): CaseStudy[] {
  return getCaseStudies(locale).filter((c) => c.kind === 'client')
}

/** Solutions éditées par OverBrand (EventEz, TKAMS). */
export function getProductCases(locale: string): CaseStudy[] {
  return getCaseStudies(locale).filter((c) => c.kind === 'produit')
}

export function getCaseStudy(slug: string, locale: string): CaseStudy | undefined {
  const found = LOCALIZED_CASE_STUDIES.find((c) => c.slug === slug)
  return found && resolveCase(found, locale)
}

export function getNextCaseStudy(slug: string, locale: string): CaseStudy {
  const i = LOCALIZED_CASE_STUDIES.findIndex((c) => c.slug === slug)
  const next = LOCALIZED_CASE_STUDIES[(i + 1) % LOCALIZED_CASE_STUDIES.length]
  return resolveCase(next, locale)
}

/** Language-neutral lookups — for `generateStaticParams`, sitemap, and kind checks. */
export const CASE_SLUGS = LOCALIZED_CASE_STUDIES.map((c) => c.slug)
export const PRODUCT_CASE_SLUGS = new Set(
  LOCALIZED_CASE_STUDIES.filter((c) => c.kind === 'produit').map((c) => c.slug),
)
