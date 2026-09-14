import { getTranslations } from 'next-intl/server'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import { ProcessView, type ProcessCopy, type ProcessStep } from './process-client'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return pageMetadata({
    locale,
    path: '/processus',
    title: 'Processus — Une méthode claire, mesurable',
    description:
      "Les 6 étapes OverBrand pour transformer une idée en produit digital, en toute transparence : cadrage, design, développement, tests, mise en ligne, suivi.",
  })
}

// Long-form copy per step. French only, as on the source page — the `process`
// namespace only carries the short title/description for each step.
const LONG_FORM: Record<number, string> = {
  0: "On ne démarre jamais dans le noir. D'abord, on écoute. Un premier échange de 30 à 60 minutes pour comprendre votre contexte, vos objectifs, vos contraintes. On sonde le budget sans tabou, on teste la faisabilité technique, on identifie les risques. À la fin, vous repartez avec un brief écrit et une estimation préliminaire — que vous poursuiviez avec nous ou non.",
  1: "Un document clair qui sert de contrat moral. Scope détaillé, phasage, jalons, tarification transparente, planning. Pas de surprises cachées, pas de frais surprises à mi-parcours. Vous savez exactement ce que vous achetez, quand, et pour combien.",
  2: "On designe avec vous, pas pour vous. Atelier de cadrage visuel, moodboard validé ensemble, wireframes co-construits. Maquettes HD livrées dans Figma avec accès en lecture pour votre équipe. Prototype interactif cliquable. Deux cycles de révisions inclus — on discute les désaccords avec des arguments, pas par politesse.",
  3: "Du code robuste, documenté, maintenable. Stack choisi pour tenir 3 à 5 ans, pas 6 mois. Déploiements continus sur des environnements de preview. Code review interne systématique. Tests automatisés sur les parcours critiques. Vous avez accès aux previews en temps réel et à nos commits.",
  4: "On ne livre pas ce qu'on n'utiliserait pas. QA rigoureuse sur 5 navigateurs, audit des performances (Core Web Vitals), audit SEO complet, audit d'accessibilité WCAG 2.2, tests de charge si pertinent. Vous recevez un rapport écrit avant toute mise en production.",
  5: "On reste à vos côtés après la livraison. Mise en production, formation équipes (2h par session de formation), documentation vidéo personnalisée, 30 jours de support inclus. Forfait de maintenance mensuel optionnel dès 49€/mois.",
}

const COPY: ProcessCopy = {
  eyebrow: 'Processus — 6 étapes',
  heroTitle1: 'Une méthode',
  heroTitle2: 'claire,',
  heroTitle3: 'mesurable',
  heroLead:
    'Chaque étape a ses livrables, ses dates, son prix. Pas de black-box, pas de surprises de dernière minute. Voici comment on travaille.',
  manifesto1: 'Pas de black-box. Pas de surprises.',
  manifesto2: 'Chaque étape a ses livrables, ses dates, son prix.',
  stepMeta: 'Livrable : document écrit · Durée : variable selon scope',
  pricingTitle1: 'Et combien ça',
  pricingTitle2: 'coûte',
  tiers: [
    { name: 'STARTER', price: '800€', desc: '2–4 semaines · site vitrine 5 pages' },
    { name: 'SIGNATURE', price: '3 500€', desc: '5–10 semaines · sur mesure, CMS, SEO', featured: true },
    { name: 'ENTERPRISE', price: 'Sur devis', desc: '10+ semaines · apps, intégrations' },
  ],
  ctaTitle1: 'Prêt à démarrer',
  ctaTitle2: 'la',
  ctaHighlight: 'consultation gratuite',
  ctaButton: 'Réserver un call',
}

export default async function ProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'process' })
  const rawSteps = (t.raw('steps') ?? []) as Array<{ title: string; description: string }>
  const steps: ProcessStep[] = rawSteps.map((s, i) => ({
    title: s.title,
    description: s.description,
    longForm: LONG_FORM[i] ?? '',
  }))

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <ProcessView steps={steps} copy={COPY} />
      </main>
      <Footer />
    </>
  )
}
