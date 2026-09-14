import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ORG, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'terms' })
  return pageMetadata({
    locale,
    path: '/legal/terms',
    title: t('meta_title'),
    description: t('meta_description'),
    noIndex: true,
  })
}

const H2_CLASS = 'font-bold text-base mb-3 uppercase tracking-widest'

const strong = (chunks: ReactNode) => <strong style={{ color: 'var(--text)' }}>{chunks}</strong>

const mail = (chunks: ReactNode) => (
  <a href={`mailto:${ORG.email}`} style={{ color: 'var(--primary)' }}>{chunks}</a>
)

export default async function TermsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'terms' })
  const tl = await getTranslations({ locale, namespace: 'legal' })
  const clientItems = t.raw('client.items') as string[]

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20" style={{ background: 'var(--bg)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="w-8 h-px mb-4" style={{ background: 'var(--primary)' }} />
            <h1 className="font-display text-5xl mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
              {t('title')}
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-subtle)' }}>{tl('last_updated')}</p>
          </div>

          <div className="space-y-10 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('purpose.title')}</h2>
              <p>{t('purpose.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('formation.title')}</h2>
              <p>{t('formation.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('pricing.title')}</h2>
              <p>{t('pricing.intro')}</p>
              <ul className="mt-3 space-y-1 list-disc list-inside">
                <li>{t.rich('pricing.deposit', { strong })}</li>
                <li>{t.rich('pricing.mockup', { strong })}</li>
                <li>{t.rich('pricing.final', { strong })}</li>
              </ul>
              <p className="mt-3">{t('pricing.methods')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('delivery.title')}</h2>
              <p>{t('delivery.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('client.title')}</h2>
              <p>{t('client.intro')}</p>
              <ul className="mt-3 space-y-1 list-disc list-inside">
                {clientItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('ip.title')}</h2>
              <p>{t('ip.body')}</p>
              <p className="mt-2">{t('ip.portfolio')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('revisions.title')}</h2>
              <p>{t('revisions.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('termination.title')}</h2>
              <p>{t('termination.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('liability.title')}</h2>
              <p>{t('liability.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('law.title')}</h2>
              <p>{t('law.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('contact.title')}</h2>
              <p>{t.rich('contact.body', { email: ORG.email, mail })}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
