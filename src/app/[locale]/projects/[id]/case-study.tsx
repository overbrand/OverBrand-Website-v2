'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Code2,
  Cpu,
  LayoutGrid,
  MonitorSmartphone,
  Search,
  Target,
} from 'lucide-react'
import type { CaseMetric, CasePhase, CaseStudy } from '@/lib/projects-data'

const EASE = [0.16, 1, 0.3, 1] as const
const TAG_CLIP = 'polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)'
const PANEL_CLIP = 'polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%)'

const PHASE_ICONS: Record<CasePhase['icon'], typeof Search> = {
  search: Search,
  box: Box,
  devices: MonitorSmartphone,
  code: Code2,
}

// Master's editorial tones mapped onto the deep-blue palette.
const METRIC_TONE: Record<CaseMetric['tone'], React.CSSProperties> = {
  orange: { color: 'var(--primary)' },
  paper: { color: 'var(--text)' },
  blue: { color: 'var(--accent-light)' },
  outline: { color: 'transparent', WebkitTextStroke: '2px var(--primary)' },
}

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
})

export type NextCase = Pick<CaseStudy, 'slug' | 'title' | 'titleLead' | 'titleTrail' | 'cover'>

/** Section opener: eyebrow badge + Bebas title, second line in primary. */
function Chapter({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <motion.div {...reveal()} className="mb-10 lg:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
        <span className="badge">
          {label} {n}
        </span>
      </div>
      <h2
        className="font-display leading-none tracking-wide"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)' }}
      >
        {title}
        <span style={{ color: 'var(--primary)' }}>.</span>
      </h2>
    </motion.div>
  )
}

export function CaseStudyView({ study, next }: { study: CaseStudy; next: NextCase }) {
  const t = useTranslations('caseStudy')

  const meta = [
    { k: t('meta_client'), v: <span className="font-display text-2xl md:text-3xl leading-tight">{study.client}</span> },
    { k: t('meta_year'), v: <span className="font-display text-2xl md:text-3xl">{study.year}</span> },
    {
      k: t('meta_services'),
      v: (
        <span className="flex flex-wrap gap-1.5">
          {study.services.map((s) => (
            <span
              key={s}
              className="text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5"
              style={{ background: 'var(--surface)', color: 'var(--text-muted)', border: '1px solid var(--border)', clipPath: TAG_CLIP }}
            >
              {s}
            </span>
          ))}
        </span>
      ),
    },
    {
      k: t('meta_duration'),
      v: (
        <span className="font-display text-2xl md:text-3xl" style={{ color: 'var(--primary)' }}>
          {study.duration}
        </span>
      ),
    },
  ]

  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <header className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.3 }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 85% 10%, var(--primary-glow), transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb + ref */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs font-bold uppercase tracking-widest"
          >
            <nav className="flex flex-wrap gap-2 items-center" style={{ color: 'var(--text-subtle)' }}>
              <Link href="/" className="transition-colors hover:text-[var(--primary)]">
                {t('breadcrumb_home')}
              </Link>
              <span>/</span>
              <Link href="/projects" className="transition-colors hover:text-[var(--primary)]">
                {t('all_projects')}
              </Link>
              <span>/</span>
              <span style={{ color: 'var(--text)' }}>{study.title}</span>
            </nav>
            <span className="badge">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--primary)' }} />
              {t('case_study_ref')} · {study.ref}
            </span>
          </motion.div>

          {/* Wordmark */}
          <h1
            className="font-display leading-[0.86] tracking-wide py-12 md:py-20 flex flex-col"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 13vw, 11rem)' }}
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              style={{ color: 'var(--text)' }}
            >
              {study.titleLead}
            </motion.span>
            <motion.span
              className="flex items-center gap-4 md:ml-24"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              <span style={{ color: 'var(--accent-warm)' }}>/</span>
              <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>{study.titleTrail}</span>
            </motion.span>
          </h1>
        </div>

        {/* Metadata strip */}
        <div
          className="relative"
          style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">
            {meta.map((cell, i) => (
              <motion.div
                key={cell.k}
                className="p-5 md:p-7 flex flex-col justify-between gap-4 min-h-[130px]"
                style={{
                  borderRight: i % 2 === 0 || i < 3 ? '1px solid var(--border)' : undefined,
                  borderBottom: i < 2 ? '1px solid var(--border)' : undefined,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: EASE }}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--text-subtle)' }}>
                  {cell.k}
                </span>
                {cell.v}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <motion.div
            className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[21/10]"
            style={{ background: 'var(--surface)', clipPath: PANEL_CLIP }}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          >
            <Image
              src={study.cover}
              alt={t('alt_interface', { title: study.title })}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-top transition-transform duration-1000 hover:scale-[1.03]"
            />
          </motion.div>
        </div>
      </header>

      {/* ── 2. LE MANDAT ────────────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div {...reveal()} className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
              <span className="badge">{study.ref}</span>
            </div>
            <h2
              className="font-display leading-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--text)' }}
            >
              {t('mandate_1')}
              <br />
              <span style={{ color: 'var(--primary)' }}>{t('mandate_2')}.</span>
            </h2>
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs px-6 py-3 mt-8 inline-flex items-center gap-2"
              data-magnetic
            >
              {study.urlLabel} <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <motion.div {...reveal(1)} className="lg:col-span-8 card p-8 md:p-12 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-20 h-20 opacity-15 pointer-events-none"
              style={{ background: 'var(--primary)', clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
            />
            <p className="text-lg md:text-xl leading-relaxed" style={{ color: 'var(--text)' }}>
              {study.mandate}
            </p>
            <div className="h-px my-8" style={{ background: 'var(--border)' }} />
            <p className="text-lg md:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong className="font-bold" style={{ color: 'var(--primary)' }}>
                {t('challenge_label')}
              </strong>
              {study.challenge}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 3. PHASES ───────────────────────────────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="hidden lg:block absolute left-0 right-0 h-px pointer-events-none" style={{ top: '1.5rem', background: 'var(--border)' }}>
              <motion.div
                className="h-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE }}
                style={{ background: 'var(--primary)', transformOrigin: 'left center' }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
              {study.phases.map((p, i) => {
                const Icon = PHASE_ICONS[p.icon]
                return (
                  <motion.div key={p.label} {...reveal(i)} className="relative">
                    <div
                      className="w-12 h-12 flex items-center justify-center mb-6 relative z-10"
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--primary)',
                        clipPath: TAG_CLIP,
                      }}
                    >
                      <Icon size={18} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <span
                        className="font-display leading-none select-none"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(3rem, 4.5vw, 4.25rem)',
                          WebkitTextStroke: '1.5px var(--primary)',
                          color: 'transparent',
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--text-subtle)' }}>
                        {t('phase')}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm uppercase tracking-wide mb-1.5" style={{ color: 'var(--text)' }}>
                      {p.label}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {p.window}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. MÉTRIQUES ────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="absolute inset-0 dot-bg pointer-events-none" style={{ opacity: 0.5 }} />
        <motion.div
          {...reveal()}
          className="relative flex items-center justify-center gap-3 pt-10"
        >
          <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
          <span className="badge">
            <Target size={12} /> {t('impact')}
          </span>
          <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
        </motion.div>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-8" style={{ borderTop: '1px solid var(--border)' }}>
          {study.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              {...reveal(i)}
              className="relative flex flex-col items-center text-center py-12 px-6"
              style={{
                borderRight: i < study.metrics.length - 1 ? '1px solid var(--border)' : undefined,
                borderBottom: '1px solid var(--border)',
              }}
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
                className="font-display leading-none tabular-nums"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(4rem, 8vw, 7rem)', ...METRIC_TONE[m.tone] }}
              >
                {m.value}
                {m.suffix && <span style={{ fontSize: '0.55em' }}>{m.suffix}</span>}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.16em] mt-3" style={{ color: 'var(--text)' }}>
                {m.label}
              </span>
              <p className="text-xs mt-2 max-w-[16rem] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {m.note}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 5. CHAPITRE 01 — L'interface livrée ─────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Chapter n="01" label={t('chapter')} title={t('chapter_01')} />
          <motion.div
            {...reveal(1)}
            className="relative w-full overflow-hidden aspect-[4/3] md:aspect-[21/9]"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', clipPath: PANEL_CLIP }}
          >
            <Image
              src={study.gallery[0]}
              alt={t('alt_interface', { title: study.title })}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-top"
            />
          </motion.div>
          <motion.p
            {...reveal(2)}
            className="flex items-center justify-center gap-3 text-center text-xs font-bold uppercase tracking-widest mt-6"
            style={{ color: 'var(--text-subtle)' }}
          >
            <span className="w-6 h-px" style={{ background: 'var(--primary)' }} />
            {t('fig_caption', { url: study.urlLabel })}
          </motion.p>
        </div>
      </section>

      {/* ── 6. CHAPITRE 02 — Système de couleur ─────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Chapter n="02" label={t('chapter')} title={t('chapter_02')} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {study.palette.map((c, i) => (
              <motion.div key={c.hex} {...reveal(i)} className="card card-glass p-3 group">
                <div
                  className="aspect-square mb-4 transition-transform duration-500 group-hover:-translate-y-1"
                  style={{
                    background: c.hex,
                    clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
                    boxShadow: 'inset 0 0 0 1px rgba(128,128,128,0.25)',
                  }}
                />
                <div className="relative z-10 px-1 pb-1">
                  <span className="block font-bold text-sm" style={{ color: 'var(--text)' }}>
                    {c.name}
                  </span>
                  <span className="block text-xs font-mono mt-1 uppercase" style={{ color: 'var(--text-subtle)' }}>
                    {c.hex}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CHAPITRE 03 — Parcours & écrans ──────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Chapter n="03" label={t('chapter')} title={t('chapter_03')} />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            {study.gallery.map((src, i) => (
              <motion.div
                key={src}
                {...reveal(i)}
                className={`${i % 3 === 0 ? 'md:col-span-8' : 'md:col-span-4'} group relative overflow-hidden aspect-[16/10]`}
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <Image
                  src={src}
                  alt={t('alt_screen', { title: study.title, n: i + 1 })}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-3 left-3 font-display text-lg leading-none px-3 py-1 text-white"
                  style={{ fontFamily: 'var(--font-display)', background: 'rgba(5,13,26,0.6)', backdropFilter: 'blur(6px)', clipPath: TAG_CLIP }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CITATION (optionnelle) ───────────────────────────────────── */}
      {study.quote && (
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <motion.figure {...reveal()} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <blockquote
              className="font-display leading-[1.05]"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', color: 'var(--text)' }}
            >
              <span style={{ color: 'var(--primary)' }}>“</span>
              {study.quote.text}
              <span style={{ color: 'var(--primary)' }}>”</span>
            </blockquote>
            <figcaption className="mt-10 flex flex-col items-center">
              <span className="font-bold text-lg" style={{ color: 'var(--text)' }}>
                {study.quote.author}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: 'var(--text-subtle)' }}>
                {study.quote.role}
              </span>
            </figcaption>
          </motion.figure>
        </section>
      )}

      {/* ── 9. FICHE TECHNIQUE + LIVRABLES ──────────────────────────────── */}
      <section className="section" style={{ background: study.quote ? undefined : 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <motion.div {...reveal()} className="lg:col-span-4 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
              <span className="badge">
                <Cpu size={12} /> {study.ref}
              </span>
            </div>
            <h2
              className="font-display leading-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--text)' }}
            >
              {t('spec_1')}
              <br />
              <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>{t('spec_2')}.</span>
            </h2>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {study.stack.map((group, i) => (
              <motion.div key={group.label} {...reveal(i)} className="card card-glass p-6">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-4" style={{ background: 'var(--primary)' }} />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--text-subtle)' }}>
                      {group.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((it) => (
                      <span
                        key={it}
                        className="text-xs font-semibold px-2.5 py-1"
                        style={{
                          background: 'var(--primary-glow)',
                          color: 'var(--text)',
                          border: '1px solid var(--card-border)',
                          clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
                        }}
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Livrables */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <motion.h3
            {...reveal()}
            className="font-display tracking-widest mb-6 text-3xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-subtle)' }}
          >
            {t('deliverables')}
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10" style={{ borderTop: '1px solid var(--border)' }}>
            {study.deliverables.map((d, i) => (
              <motion.div
                key={d}
                {...reveal(i)}
                className="group flex items-baseline gap-4 py-4"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <span
                  className="font-display text-xl leading-none shrink-0 transition-colors"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--primary)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {d}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. BILAN ───────────────────────────────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal()} className="mb-12 lg:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
              <span className="badge">{study.title}</span>
            </div>
            <h2
              className="font-display leading-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)' }}
            >
              {t('outcomes_title')}
              <span style={{ color: 'var(--primary)' }}>.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {study.outcomes.map((o, i) => {
              const tone = o.tone === 'orange' ? 'var(--accent-warm)' : 'var(--primary)'
              return (
                <motion.div key={o.title} {...reveal(i)} className="card card-glass p-8 md:p-10">
                  <div className="absolute top-0 left-0 w-[3px] h-full" style={{ background: tone }} />
                  <div className="relative z-10 flex items-start gap-6">
                    <span
                      className="font-display leading-none select-none shrink-0"
                      style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', WebkitTextStroke: `1.5px ${tone}`, color: 'transparent' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-bold text-lg uppercase tracking-wide mb-3" style={{ color: 'var(--text)' }}>
                        {o.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {o.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 11. CHAPITRE 04 — Crédits ───────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Chapter n="04" label={t('chapter')} title={t('chapter_04')} />
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {study.credits.map((row, i) => (
              <motion.div
                key={row.role}
                {...reveal(i)}
                className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-0 py-6"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <div className="w-full md:w-1/4 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--text-subtle)' }}>
                  {row.role}
                </div>
                <div className="w-full md:w-3/4 flex flex-wrap gap-6">
                  {row.people.map((p) => (
                    <div key={p.name} className="flex items-center gap-3">
                      <span
                        className="font-display text-2xl md:text-3xl leading-none"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
                      >
                        {p.name}
                      </span>
                      {p.lead && <span className="badge">{t('lead_badge')}</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. PROJET SUIVANT ──────────────────────────────────────────── */}
      <Link
        href={`/projects/${next.slug}`}
        className="group block relative w-full h-[60vh] lg:h-[75vh] overflow-hidden"
        data-cursor-label={t('next_project')}
      >
        <Image
          src={next.cover}
          alt={next.title}
          fill
          sizes="100vw"
          className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(5,13,26,0.72)' }} />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: 'linear-gradient(135deg, rgba(40,85,160,0.45), transparent 65%)' }}
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center p-6 z-10 text-white">
          <span
            className="text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 mb-6"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', clipPath: TAG_CLIP }}
          >
            {t('next_project')}
          </span>
          <h2
            className="font-display leading-none tracking-wide text-center"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 10vw, 9rem)' }}
          >
            <span style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>{next.titleLead}</span>
            <span className="transition-colors duration-500 group-hover:text-[var(--accent-light)]">{next.titleTrail}</span>
          </h2>
          <span
            className="mt-8 w-14 h-14 flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', clipPath: TAG_CLIP }}
          >
            <ArrowRight size={22} />
          </span>
        </div>
      </Link>

      {/* ── 13. CTA ─────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div {...reveal()}>
            <Link
              href="/projects"
              className="card card-glass group h-full p-8 md:p-12 flex items-center justify-center gap-4"
            >
              <LayoutGrid
                size={24}
                className="relative z-10 transition-transform duration-500 group-hover:-rotate-90"
                style={{ color: 'var(--primary)' }}
              />
              <span
                className="relative z-10 font-display text-3xl tracking-widest"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
              >
                {t('all_projects')}
              </span>
            </Link>
          </motion.div>
          <motion.div {...reveal(1)}>
            <Link
              href="/contact"
              className="group relative h-full p-8 md:p-12 flex items-center justify-center gap-4 overflow-hidden text-white"
              style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)', clipPath: PANEL_CLIP }}
              data-magnetic
              data-magnetic-strength="0.2"
            >
              <span
                className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                style={{ background: 'var(--primary-dark)' }}
              />
              <span
                className="relative font-display text-3xl md:text-4xl tracking-widest flex items-center gap-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t('start_project')} <ArrowUpRight size={28} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
