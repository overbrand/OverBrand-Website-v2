import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ORG, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legalNotice' })
  return pageMetadata({
    locale,
    path: '/legal/legal-notice',
    title: t('meta_title'),
    description: t('meta_description'),
    noIndex: true,
  })
}

const H2_CLASS = 'font-bold text-base mb-3 uppercase tracking-widest'

const strong = (chunks: ReactNode) => <strong style={{ color: 'var(--text)' }}>{chunks}</strong>

export default async function LegalNoticePage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legalNotice' })
  const tl = await getTranslations({ locale, namespace: 'legal' })
  const [cameroon, europe] = ORG.phones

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
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('publisher.title')}</h2>
              <p>{t.rich('publisher.intro', { strong })}</p>
              <ul className="mt-3 space-y-1">
                <li><strong style={{ color: 'var(--text)' }}>{t('publisher.name_label')}</strong> {ORG.legalName}</li>
                <li><strong style={{ color: 'var(--text)' }}>{t('publisher.hq_label')}</strong> {t('publisher.hq_value')}</li>
                <li><strong style={{ color: 'var(--text)' }}>{t('publisher.email_label')}</strong>{' '}
                  <a href={`mailto:${ORG.email}`} style={{ color: 'var(--primary)' }}>{ORG.email}</a>
                </li>
                <li>
                  <strong style={{ color: 'var(--text)' }}>{t('publisher.phone_label')}</strong>{' '}
                  {t('publisher.phone_value', { cameroon: cameroon.display, europe: europe.display })}
                </li>
              </ul>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('director.title')}</h2>
              <p>{t('director.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('hosting.title')}</h2>
              <p>{t.rich('hosting.body', { strong })}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('ip.title')}</h2>
              <p>{t('ip.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('liability.title')}</h2>
              <p>{t('liability.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('links.title')}</h2>
              <p>{t('links.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('law.title')}</h2>
              <p>{t('law.body')}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
