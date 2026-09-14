import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ORG, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'privacy' })
  return pageMetadata({
    locale,
    path: '/legal/privacy',
    title: t('meta_title'),
    description: t('meta_description'),
    noIndex: true,
  })
}

const H2_CLASS = 'font-bold text-base mb-3 uppercase tracking-widest'

const mail = (chunks: ReactNode) => (
  <a href={`mailto:${ORG.email}`} style={{ color: 'var(--primary)' }}>{chunks}</a>
)

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1 list-disc list-inside">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const tl = await getTranslations({ locale, namespace: 'legal' })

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
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('controller.title')}</h2>
              <p>{t.rich('controller.body', { email: ORG.email, mail })}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('data.title')}</h2>
              <p>{t('data.intro')}</p>
              <BulletList items={t.raw('data.items') as string[]} />
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('purposes.title')}</h2>
              <p>{t('purposes.intro')}</p>
              <BulletList items={t.raw('purposes.items') as string[]} />
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('basis.title')}</h2>
              <p>{t('basis.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('retention.title')}</h2>
              <p>{t('retention.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('sharing.title')}</h2>
              <p>{t('sharing.body')}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('rights.title')}</h2>
              <p>{t('rights.intro')}</p>
              <BulletList items={t.raw('rights.items') as string[]} />
              <p className="mt-3">{t.rich('rights.contact', { email: ORG.email, mail })}</p>
            </section>

            <section>
              <h2 className={H2_CLASS} style={{ color: 'var(--text)' }}>{t('cookies.title')}</h2>
              <p>{t('cookies.body')}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
