'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowUpRight, Clock } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { InsightCategory } from '@/lib/insights-data'
import { NewsletterForm } from './newsletter-form'

/** An insight with copy, read time and date already resolved to one locale. */
export type Article = {
  title: string
  category: InsightCategory
  categoryLabel: string
  author: string
  readTime: string
  date?: string
  excerpt?: string
  image?: string
  featured?: boolean
  dark?: boolean
  accent?: boolean
}

const EASE = [0.16, 1, 0.3, 1] as const

const CLIP_SM = 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)'
const CLIP_LG = 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)'

// Category dots — kept within the brand blue palette; warm accent used once.
const CAT_COLOR: Partial<Record<InsightCategory, string>> = {
  tech: 'var(--primary)',
  dev: 'var(--accent)',
  design: 'var(--accent-light)',
  business: 'var(--primary-light)',
  strategy: 'var(--accent-light)',
  tutorial: 'var(--accent)',
  editorial: 'var(--primary)',
  interview: 'var(--accent-warm)',
}

const DARK_GRADIENT = 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, var(--accent) 100%)'

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
      <span className="badge">{children}</span>
    </div>
  )
}

function Meta({ article, light }: { article: Article; light?: boolean }) {
  return (
    <div
      className="flex items-center justify-between gap-4 pt-4 mt-6 text-[10px] font-bold uppercase tracking-widest"
      style={{
        borderTop: `1px solid ${light ? 'rgba(255,255,255,0.2)' : 'var(--border)'}`,
        color: light ? 'rgba(255,255,255,0.7)' : 'var(--text-subtle)',
      }}
    >
      <span>{article.author}</span>
      <span className="flex items-center gap-1.5">
        <Clock size={11} />
        {article.readTime}
      </span>
    </div>
  )
}

function CategoryTag({ article, light }: { article: Article; light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full" style={{ background: light ? 'white' : (CAT_COLOR[article.category] ?? 'var(--primary)') }} />
      <span
        className="text-[10px] font-bold uppercase tracking-widest"
        style={{ color: light ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)' }}
      >
        {article.categoryLabel}
      </span>
    </div>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

export function InsightsHero() {
  const t = useTranslations('insightsPage')

  const lines = [
    <span key="1">{t('title_1')}</span>,
    <span key="2" style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
      {t('title_2')}
    </span>,
    <span key="3">
      {t('title_3')}
      <span style={{ color: 'var(--primary)' }}>.</span>
    </span>,
  ]

  return (
    <section className="relative pt-32 md:pt-40 pb-20 overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.35 }} />
      <div
        className="absolute top-10 left-1/3 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-8"
        >
          <Eyebrow>{t('eyebrow')}</Eyebrow>
        </motion.div>

        <h1
          className="font-display leading-[0.9]"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 11vw, 10rem)', color: 'var(--text)' }}
        >
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
          className="mt-10 text-lg md:text-xl max-w-2xl leading-relaxed pl-6"
          style={{ color: 'var(--text-muted)', borderLeft: '2px solid var(--primary)' }}
        >
          {t('lead')}
        </motion.p>
      </div>
    </section>
  )
}

// ── Featured essay ────────────────────────────────────────────────────────────

export function FeaturedArticle({ article }: { article: Article }) {
  const t = useTranslations('insightsPage')

  return (
    <section style={{ background: 'var(--bg)' }} className="pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Link
            href="/insights"
            className="group relative block h-[60vh] min-h-[440px] overflow-hidden"
            style={{ clipPath: CLIP_LG }}
          >
            {article.image && (
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(5,13,26,0.95) 0%, rgba(5,13,26,0.55) 45%, rgba(26,58,107,0.15) 100%)' }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
                opacity: 0.08,
              }}
            />

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col md:flex-row justify-between md:items-end gap-6 text-white">
              <div className="max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 mb-6 text-[10px] md:text-xs uppercase tracking-widest font-bold">
                  <span
                    className="px-3 py-1 text-white"
                    style={{ background: 'var(--primary)', clipPath: CLIP_SM }}
                  >
                    {article.categoryLabel}
                  </span>
                  <span className="text-white/80">{article.author}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-white/80">{article.readTime}</span>
                  {article.date && (
                    <>
                      <span className="text-white/40">·</span>
                      <span className="text-white/80">{article.date}</span>
                    </>
                  )}
                </div>
                <h2
                  className="font-display leading-[0.95]"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}
                >
                  {article.title}
                </h2>
              </div>
              <span className="btn-primary inline-flex items-center gap-2 px-6 py-4 shrink-0 self-start md:self-auto" data-magnetic>
                {t('read_essay')} <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// ── Filter pills ──────────────────────────────────────────────────────────────

export function FilterBar() {
  const t = useTranslations('insightsPage')
  const filters = t.raw('filters') as string[]

  return (
    <div
      className="sticky top-16 md:top-20 z-30"
      style={{ background: 'var(--nav-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-2 overflow-x-auto scrollbar-none">
        {filters.map((f, i) => (
          <button
            key={f}
            type="button"
            className="shrink-0 text-xs font-bold uppercase tracking-widest px-4 py-2 transition-all duration-200"
            style={{
              background: i === 0 ? 'var(--primary)' : 'transparent',
              color: i === 0 ? 'white' : 'var(--text-muted)',
              border: `1px solid ${i === 0 ? 'var(--primary)' : 'var(--border)'}`,
              clipPath: CLIP_SM,
            }}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Editor's picks ────────────────────────────────────────────────────────────

export function EditorPicks({ picks }: { picks: Article[] }) {
  const [lead, ...rest] = picks
  if (!lead) return null

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="card card-glass group lg:col-span-8 p-8 md:p-12 flex flex-col justify-between"
        >
          <div className="relative z-[2]">
            <span className="badge">{lead.categoryLabel}</span>
            <h3
              className="font-display leading-[0.95] mt-6 mb-5"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', color: 'var(--text)' }}
            >
              {lead.title}
            </h3>
            {lead.excerpt && (
              <p
                className="text-base md:text-lg max-w-xl leading-relaxed pl-4"
                style={{ color: 'var(--text-muted)', borderLeft: '2px solid var(--primary)' }}
              >
                {lead.excerpt}
              </p>
            )}
          </div>
          {lead.image && (
            <div className="relative w-full h-64 mt-8 overflow-hidden" style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}>
              <Image
                src={lead.image}
                alt={lead.title}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
          )}
          <Meta article={lead} />
        </motion.article>

        <div className="lg:col-span-4 flex flex-col gap-6">
          {rest.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: EASE }}
              className={`group flex-1 p-8 flex flex-col ${a.dark ? 'relative overflow-hidden transition-transform duration-300 hover:-translate-y-1' : 'card card-glass'}`}
              style={a.dark ? { background: DARK_GRADIENT, clipPath: 'polygon(14px 0%, 100% 0%, calc(100% - 14px) 100%, 0% 100%)' } : undefined}
            >
              {a.dark && <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />}
              <div className="relative flex-1">
                <CategoryTag article={a} light={a.dark} />
                <h3
                  className="font-display leading-tight mt-5"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', color: a.dark ? 'white' : 'var(--text)' }}
                >
                  {a.title}
                </h3>
                {a.excerpt && (
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: a.dark ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)' }}>
                    {a.excerpt}
                  </p>
                )}
              </div>
              <div className="relative">
                <Meta article={a} light={a.dark} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Articles grid ─────────────────────────────────────────────────────────────

export function ArticlesGrid({ articles }: { articles: Article[] }) {
  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {articles.map((a, i) => {
          const base = a.dark
            ? 'relative overflow-hidden transition-transform duration-300 hover:-translate-y-1'
            : 'card card-glass'
          return (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE }}
              className={`group flex flex-col ${base}`}
              style={
                a.dark
                  ? { background: DARK_GRADIENT }
                  : a.accent
                    ? { background: 'var(--surface)', borderLeft: '3px solid var(--primary)' }
                    : undefined
              }
            >
              {a.dark && <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />}
              {a.image && (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,13,26,0.45), transparent 60%)' }} />
                </div>
              )}
              <div className="relative flex-1 flex flex-col p-6 md:p-8">
                <div className="mb-auto">
                  <CategoryTag article={a} light={a.dark} />
                  <h3
                    className="font-display leading-tight mt-4 mb-3 transition-colors duration-200"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.5rem, 2.2vw, 2rem)',
                      color: a.dark ? 'white' : 'var(--text)',
                    }}
                  >
                    {a.title}
                  </h3>
                  {a.excerpt && (
                    <p className="text-sm leading-relaxed" style={{ color: a.dark ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)' }}>
                      {a.excerpt}
                    </p>
                  )}
                </div>
                <Meta article={a} light={a.dark} />
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

// ── Newsletter ────────────────────────────────────────────────────────────────

export function NewsletterBlock() {
  const t = useTranslations('insightsPage')

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden p-8 md:p-14"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}
        >
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(30px)' }}
          />
          <div className="absolute top-0 left-0 h-[2px] w-full timeline-line" />

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <div className="mb-6">
                <Eyebrow>{t('newsletter_eyebrow')}</Eyebrow>
              </div>
              <h2
                className="font-display leading-[0.95]"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', color: 'var(--text)' }}
              >
                {t('newsletter_title_1')}{' '}
                <span style={{ color: 'var(--primary)' }}>{t('newsletter_highlight')}</span>{' '}
                {t('newsletter_title_2')}
              </h2>
            </div>
            <div className="md:col-span-5">
              <NewsletterForm />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
