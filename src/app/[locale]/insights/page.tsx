import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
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

const FEATURED: Article = {
  title: 'Pourquoi le design system est mort. Vive le design system.',
  category: 'Dossier',
  author: 'Cédric Tefoye',
  readTime: '12 min',
  image: 'https://images.unsplash.com/photo-1541888049103-128f773ff17c?q=80&w=2000&auto=format&fit=crop',
}

const EDITOR_PICKS: Article[] = [
  {
    title: "L'état du web au Cameroun en 2025",
    category: 'Édito',
    author: 'Équipe OverBrand',
    readTime: '25 min',
    excerpt: "Entre infrastructures en mutation et une génération de créatifs qui repousse les limites techniques.",
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    featured: true,
  },
  {
    title: 'Comment on a migré 50 sites vers Next.js 15',
    category: 'Dev',
    author: 'Éric Mbappe',
    readTime: '15 min',
    excerpt: "Retours d'expérience et architecture d'une refonte massive.",
  },
  {
    title: 'Interview : Marie Nguyen de BioShop',
    category: 'Interview',
    author: 'Aïcha Traoré',
    readTime: '20 min',
    excerpt: "Comment aligner éthique et conversion e-commerce en 2025.",
    dark: true,
  },
]

const ARTICLES: Article[] = [
  { title: 'Le SEO technique en 2025 : checklist complète', category: 'Tech', author: 'Aïcha Traoré', readTime: '18 min', excerpt: 'Core Web Vitals, API rendering, structure sémantique.' },
  { title: 'Motion design : 5 principes pour ne pas lasser', category: 'Design', author: 'Fatou Diallo', readTime: '10 min', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop' },
  { title: 'Devis agence : pourquoi on publie nos prix', category: 'Business', author: 'Cédric Tefoye', readTime: '8 min', excerpt: "Fini le « sur devis ». Comment la transparence tarifaire est devenue notre meilleur filtre client.", dark: true },
  { title: 'Le design system de BioShop en 47 tokens', category: 'Design', author: 'Sandrine Biya', readTime: '12 min', excerpt: "Des tokens Figma à l'implémentation React." },
  { title: 'Next.js 16 : ce qu\'il faut retenir', category: 'Tech', author: 'Éric Mbappe', readTime: '6 min', excerpt: "Analyse du dernier patch et implications." },
  { title: 'Brand strategy pour une startup en Afrique', category: 'Stratégie', author: 'Cédric Tefoye', readTime: '14 min', excerpt: 'Éviter les clichés visuels. Construire une identité globale avec un ancrage local.', accent: true },
  { title: 'Accessibilité : WCAG 2.2 en pratique', category: 'Dev', author: 'Patrice Nkomo', readTime: '15 min', excerpt: 'Tests automatisés et navigation clavier.' },
  { title: 'Photographie produit : home studio à 500€', category: 'Tuto', author: 'Fatou Diallo', readTime: '9 min', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop' },
  { title: 'Pricing SaaS : les erreurs qu\'on a faites', category: 'Business', author: 'Marlyse Ngono', readTime: '11 min', excerpt: 'Psychologie des prix et architecture des plans B2B.' },
]

export default async function InsightsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main>
        <InsightsHero />
        <FeaturedArticle article={FEATURED} />
        <FilterBar />
        <EditorPicks picks={EDITOR_PICKS} />
        <ArticlesGrid articles={ARTICLES} />
        <NewsletterBlock />
      </main>
      <Footer />
    </>
  )
}
