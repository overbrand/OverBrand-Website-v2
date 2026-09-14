'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { FILTER_KEYS, type FilterKey, type HubItem } from './hub-types'
import { BookCallButton } from '@/components/booking/book-call-button'

const EASE = [0.16, 1, 0.3, 1] as const
const TAG_CLIP = 'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)'

function metaLine(p: HubItem, solutionLabel: string) {
  return [p.year, p.isSolution ? solutionLabel : p.client].filter(Boolean).join(' — ')
}

function CursorPreview({ item }: { item: HubItem }) {
  return (
    <motion.div
      className="overflow-hidden shadow-2xl pointer-events-none"
      style={{
        width: 320,
        height: 200,
        background: item.gradient,
        position: 'relative',
        clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
      }}
      initial={{ opacity: 0, scale: 0.88, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: 14 }}
      transition={{ duration: 0.22, ease: EASE }}
    >
      {item.image && (
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
          sizes="320px"
          style={{ objectPosition: item.imagePosition }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          opacity: 0.12,
        }}
      />
      {item.category && (
        <div
          className="absolute bottom-0 inset-x-0 p-4"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-white/80">{item.category}</span>
        </div>
      )}
    </motion.div>
  )
}

export function ProjectsHub({
  items,
  filterLabels,
  liveLinks,
  metrics,
}: {
  items: HubItem[]
  filterLabels: string[]
  liveLinks: { slug: string; url: string; label: string }[]
  metrics: { platforms: number; solutions: number }
}) {
  const t = useTranslations('projectsHub')
  const [active, setActive] = useState<FilterKey>('all')
  const [hovered, setHovered] = useState<string | null>(null)

  const cursorX = useMotionValue(-500)
  const cursorY = useMotionValue(-500)
  const springX = useSpring(cursorX, { stiffness: 200, damping: 28 })
  const springY = useSpring(cursorY, { stiffness: 200, damping: 28 })

  const filtered = useMemo(() => items.filter((p) => p.filters.includes(active)), [items, active])
  const [featured, ...rest] = filtered
  const hoveredItem = rest.find((p) => p.id === hovered) ?? null

  const stats = [
    { n: String(metrics.platforms), label: t('metric_platforms'), style: { color: 'var(--primary)' } },
    { n: String(metrics.solutions), label: t('metric_solutions'), style: { color: 'var(--accent-warm)' } },
    { n: '100+', label: t('metric_cities'), style: { color: 'var(--text)' } },
    { n: '3', label: t('metric_languages'), style: { color: 'transparent', WebkitTextStroke: '2px var(--primary)' } },
  ]

  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-20">
        <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.35 }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 80% 0%, var(--primary-glow), transparent 70%)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
            <span className="badge">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--primary)' }} />
              {t('eyebrow')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="font-display leading-[0.88] tracking-wide"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 11vw, 10rem)', color: 'var(--text)' }}
          >
            {t('title_1')}
            <br />
            <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>{t('title_2')}</span>{' '}
            <span style={{ color: 'var(--primary)' }}>{t('title_3')}</span>
            <span style={{ color: 'var(--accent-warm)' }}>.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-10 text-base md:text-lg leading-relaxed max-w-2xl pl-6"
            style={{ color: 'var(--text-muted)', borderLeft: '2px solid var(--primary)' }}
          >
            {t('lead')}
          </motion.p>
        </div>
      </section>

      {/* ── Filter bar ───────────────────────────────────────────────────── */}
      <div
        className="sticky top-16 md:top-20 z-30 backdrop-blur-md"
        style={{ background: 'var(--nav-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-none -mx-1 px-1">
            {FILTER_KEYS.map((key, i) => {
              const isActive = key === active
              const label = filterLabels[i]
              if (!label) return null
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  aria-pressed={isActive}
                  className="relative shrink-0 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                  style={{
                    clipPath: TAG_CLIP,
                    color: isActive ? 'white' : 'var(--text-muted)',
                    background: isActive ? 'transparent' : 'var(--surface)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hub-filter-active"
                      className="absolute inset-0 -z-0"
                      style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)' }}
                      transition={{ duration: 0.35, ease: EASE }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              )
            })}
          </div>
          <div
            className="ml-auto hidden md:flex items-baseline gap-2 shrink-0 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--text-subtle)' }}
          >
            <span className="font-display text-2xl leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>
              {String(filtered.length).padStart(2, '0')}
            </span>
            {t('count_label')}
          </div>
        </div>
      </div>

      {/* ── Featured + list ──────────────────────────────────────────────── */}
      <section
        className="section"
        onMouseMove={(e) => {
          cursorX.set(e.clientX)
          cursorY.set(e.clientY)
        }}
      >
        {/* Floating cursor preview — fixed to viewport */}
        <motion.div className="fixed top-0 left-0 z-40 pointer-events-none hidden lg:block" style={{ x: springX, y: springY }}>
          <div style={{ transform: 'translate(-50%, calc(-100% - 20px))' }}>
            <AnimatePresence mode="wait">
              {hoveredItem && <CursorPreview key={hoveredItem.id} item={hoveredItem} />}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {featured && (
              <motion.div
                key={`featured-${featured.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <Link
                  href={`/projects/${featured.id}`}
                  className="group block relative overflow-hidden h-[62vh] min-h-[440px]"
                  style={{
                    background: featured.gradient,
                    clipPath: 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)',
                  }}
                  data-cursor-label={t('read_case')}
                >
                  {featured.image && (
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                      style={{ objectPosition: featured.imagePosition }}
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(5,13,26,0.95) 0%, rgba(5,13,26,0.55) 45%, rgba(5,13,26,0.1) 100%)' }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(135deg, rgba(40,85,160,0.35), transparent 60%)' }}
                  />

                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-5">
                        <span
                          className="text-xs font-bold uppercase tracking-[0.18em] px-3 py-1 text-white"
                          style={{ background: 'var(--primary)', clipPath: TAG_CLIP }}
                        >
                          {t('featured_badge')}
                        </span>
                        {featured.category && (
                          <span
                            className="text-xs font-bold uppercase tracking-[0.18em] px-3 py-1 text-white/85"
                            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)', clipPath: TAG_CLIP }}
                          >
                            {featured.category}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-2 text-white/60">
                        {metaLine(featured, t('solution_label'))}
                      </p>
                      <h2
                        className="font-display leading-none text-white"
                        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 7rem)' }}
                      >
                        {featured.title}
                        <span style={{ color: 'var(--accent-light)' }}>.</span>
                      </h2>
                    </div>
                    <span className="btn-primary text-xs px-7 py-4 flex items-center gap-2 shrink-0">
                      {t('read_case')} <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop: editorial cursor-follow list */}
          {rest.length > 0 && (
            <div className="hidden lg:block mt-16" style={{ borderTop: '1px solid var(--border)' }}>
              {rest.map((p, i) => (
                <motion.div
                  key={`${active}-${p.id}`}
                  className="relative"
                  style={{ borderBottom: '1px solid var(--border)' }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                >
                  <motion.div
                    className="absolute bottom-0 left-0 h-px pointer-events-none z-10"
                    animate={{ width: hovered === p.id ? '100%' : '0%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                    style={{ background: 'linear-gradient(90deg, var(--primary), transparent)' }}
                  />
                  <Link href={`/projects/${p.id}`} data-cursor-label={t('explore')}>
                    <motion.div
                      className="flex items-center gap-6 xl:gap-10 py-6 xl:py-8"
                      animate={{
                        opacity: hovered !== null && hovered !== p.id ? 0.3 : 1,
                        x: hovered === p.id ? 14 : 0,
                      }}
                      transition={{ duration: 0.32, ease: EASE }}
                      onHoverStart={() => setHovered(p.id)}
                      onHoverEnd={() => setHovered(null)}
                    >
                      <span
                        className="shrink-0 font-display leading-none text-right"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.1rem',
                          width: '2.5rem',
                          color: hovered === p.id ? 'var(--primary)' : 'var(--text-subtle)',
                          transition: 'color 0.25s',
                        }}
                      >
                        {String(i + 2).padStart(2, '0')}
                      </span>

                      <span
                        className="shrink-0 text-xs font-bold uppercase tracking-widest"
                        style={{ color: p.isSolution ? 'var(--primary)' : 'var(--text-subtle)', width: '11rem' }}
                      >
                        {metaLine(p, t('solution_label'))}
                      </span>

                      <h3
                        className="flex-1 font-display leading-none tracking-wide"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(2rem, 4.5vw, 4rem)',
                          color: hovered === p.id ? 'var(--primary)' : 'var(--text)',
                          transition: 'color 0.25s',
                        }}
                      >
                        {p.title}
                      </h3>

                      {p.category && (
                        <span
                          className="hidden xl:inline-block shrink-0 text-xs font-bold uppercase tracking-[0.12em] px-3 py-1 max-w-[16rem] truncate"
                          style={{
                            background: 'var(--surface)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border)',
                            clipPath: TAG_CLIP,
                          }}
                        >
                          {p.category}
                        </span>
                      )}

                      <motion.div
                        animate={{ opacity: hovered === p.id ? 1 : 0.25, rotate: hovered === p.id ? 45 : 0 }}
                        transition={{ duration: 0.22 }}
                        style={{ color: 'var(--primary)', flexShrink: 0 }}
                      >
                        <ArrowUpRight size={26} />
                      </motion.div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Mobile / tablet: image cards */}
          {rest.length > 0 && (
            <div className="lg:hidden mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              {rest.map((p, i) => (
                <motion.div
                  key={`${active}-${p.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                >
                  <Link href={`/projects/${p.id}`} className="card card-glass block overflow-hidden">
                    <div className="relative" style={{ aspectRatio: '16/10', background: p.gradient }}>
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                          style={{ objectPosition: p.imagePosition }}
                        />
                      )}
                      <div
                        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center"
                        style={{ background: 'rgba(5,13,26,0.55)', backdropFilter: 'blur(6px)', clipPath: TAG_CLIP }}
                      >
                        <ArrowUpRight size={14} className="text-white" />
                      </div>
                    </div>
                    <div className="relative z-10 p-5" style={{ borderTop: '1px solid var(--card-border)' }}>
                      <p
                        className="text-[10px] font-bold uppercase tracking-widest mb-1"
                        style={{ color: p.isSolution ? 'var(--primary)' : 'var(--text-subtle)' }}
                      >
                        {metaLine(p, t('solution_label'))}
                      </p>
                      <h3
                        className="font-display leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--text)' }}
                      >
                        {p.title}
                      </h3>
                      {p.category && (
                        <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                          {p.category}
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Metrics ribbon ───────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="relative flex flex-col items-center justify-center text-center py-12 px-6"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid var(--border)' : undefined,
                borderBottom: i < 2 ? '1px solid var(--border)' : undefined,
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
            >
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-12"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
                style={{ background: 'var(--primary)' }}
              />
              <span
                className="font-display leading-none block tabular-nums"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', ...s.style }}
              >
                {s.n}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.16em] mt-3 block max-w-[16rem]" style={{ color: 'var(--text-muted)' }}>
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Live links strip ─────────────────────────────────────────────── */}
      <section className="py-10" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-x-10 gap-y-4 md:gap-x-14">
          {liveLinks.map((l, i) => (
            <motion.a
              key={l.slug}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group font-display text-xl md:text-2xl tracking-widest flex items-center gap-2 transition-colors"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ color: 'var(--primary)' }}
            >
              {l.label}
              <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
            </motion.a>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="section relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden px-6 py-16 md:px-16 md:py-20 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
            style={{
              background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 55%, var(--accent) 100%)',
              clipPath: 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
                opacity: 0.15,
              }}
            />
            <h2
              className="relative font-display leading-[0.9] text-white"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}
            >
              {t('cta_title_1')}
              <br />
              <span style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>{t('cta_title_2')}</span>
            </h2>
            <div className="relative shrink-0 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest px-8 py-4 transition-colors hover:bg-white/90"
                style={{ background: 'white', color: 'var(--primary-dark)', clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)' }}
                data-magnetic
                data-magnetic-strength="0.3"
              >
                {t('cta_button')} <ArrowRight size={14} />
              </Link>
              <BookCallButton
                className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest px-8 py-4 text-white border border-white/50 transition-colors hover:bg-white/10"
                style={{ clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)' }}
                data-magnetic
                data-magnetic-strength="0.25"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
