'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Briefcase, Check, MapPin, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'

type Position = { role: string; location: string; type: string }
type Card = { n: string; title: string; desc: string }

const EASE = [0.16, 1, 0.3, 1] as const

function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-6 ${center ? 'justify-center' : ''}`}>
      <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
      <span className="badge">{children}</span>
      {center && <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />}
    </div>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

export function CareersHero({ open }: { open: boolean }) {
  const t = useTranslations('careersPage')

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          opacity: 0.4,
        }}
      />
      <div
        className="absolute top-10 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(40,85,160,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Eyebrow>{t(open ? 'eyebrow' : 'closed_eyebrow')}</Eyebrow>
          <h1
            className="font-display leading-[0.9] mb-8"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              color: 'var(--text)',
              letterSpacing: '0.02em',
            }}
          >
            {t('title_1')}
            <br />
            <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>{t('title_2')}</span>
            <br />
            {t('title_3')} <span style={{ color: 'var(--primary)' }}>{t('title_highlight')}</span>.
          </h1>
          <p className="max-w-2xl text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t('lead')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// ── Benefits ──────────────────────────────────────────────────────────────────

export function CareersBenefits() {
  const t = useTranslations('careersPage')
  const benefits = t.raw('benefits') as Card[]

  return (
    <section
      className="py-16"
      style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="card card-glass p-7 flex flex-col"
            >
              <span
                className="block font-display leading-none mb-5 select-none"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3rem',
                  WebkitTextStroke: '1.5px var(--primary)',
                  color: 'transparent',
                }}
              >
                {b.n}
              </span>
              <h3
                className="font-display leading-tight mb-3"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--text)' }}
              >
                {b.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Open positions ────────────────────────────────────────────────────────────

export function CareersPositions({ open }: { open: boolean }) {
  const t = useTranslations('careersPage')
  const positions = t.raw('positions') as Position[]

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="font-display leading-none mb-14"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
        >
          {t('positions_title_1')} <span style={{ color: 'var(--primary)' }}>{t('positions_title_2')}</span>
        </motion.h2>

        {!open ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="card card-glass p-8 md:p-12 max-w-2xl"
          >
            <h3
              className="font-display leading-none mb-4"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}
            >
              {t('closed_title')}
            </h3>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('closed_body')}
            </p>
          </motion.div>
        ) : (
        <div style={{ borderTop: '1px solid var(--border)' }}>
          {positions.map((p, i) => (
            <motion.div
              key={p.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <Link
                href="/contact"
                className="group relative grid grid-cols-12 gap-x-4 gap-y-3 items-center px-2 sm:px-6 py-6 md:py-7 overflow-hidden"
              >
                {/* Hover fill + left accent bar */}
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: 'var(--surface)' }}
                />
                <span
                  className="absolute left-0 top-0 bottom-0 w-[3px] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 pointer-events-none"
                  style={{ background: 'var(--primary)' }}
                />

                <span
                  className="relative col-span-2 md:col-span-1 font-display leading-none select-none"
                  style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--primary)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className="relative col-span-10 md:col-span-4 font-display leading-tight"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--text)' }}
                >
                  {p.role}
                </h3>
                <span
                  className="relative col-span-12 sm:col-span-6 md:col-span-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <MapPin size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  {p.location}
                </span>
                <span
                  className="relative col-span-10 sm:col-span-5 md:col-span-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Briefcase size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  {p.type}
                </span>
                <span className="relative col-span-2 sm:col-span-1 flex justify-end" style={{ color: 'var(--primary)' }}>
                  <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        )}
      </div>
    </section>
  )
}

// ── Hiring process ────────────────────────────────────────────────────────────

export function CareersProcess() {
  const t = useTranslations('careersPage')
  const steps = t.raw('process') as Card[]

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-16 lg:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
        >
          <h2
            className="font-display leading-none"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
          >
            {t('process_title_1')}{' '}
            <span style={{ color: 'var(--primary)' }}>{t('process_title_2')}</span>
          </h2>
          <p className="text-sm max-w-xs lg:text-right" style={{ color: 'var(--text-muted)' }}>
            {t('process_lead')}
          </p>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          <div
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{ top: '0.375rem', background: 'var(--border)' }}
          >
            <motion.div
              className="h-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: EASE }}
              style={{ background: 'var(--primary)', transformOrigin: 'left center' }}
            />
          </div>

          <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full mb-8 relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 + 0.3, type: 'spring', stiffness: 300 }}
                  style={{ background: 'var(--primary)', boxShadow: '0 0 0 4px var(--bg-secondary)' }}
                />
                <span
                  className="block font-display leading-none mb-5 select-none"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3.5rem, 5vw, 5rem)',
                    WebkitTextStroke: '1.5px var(--primary)',
                    color: 'transparent',
                  }}
                >
                  {step.n}
                </span>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text)' }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative pl-8">
          <div
            className="absolute left-[5px] top-0 bottom-0 w-px pointer-events-none"
            style={{ background: 'var(--border)' }}
          >
            <motion.div
              className="w-full h-full"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE }}
              style={{ background: 'var(--primary)', transformOrigin: 'top center' }}
            />
          </div>

          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                className="relative"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <div
                  className="absolute -left-8 top-1 w-[11px] h-[11px] rounded-full"
                  style={{ background: 'var(--primary)', boxShadow: '0 0 0 3px var(--bg-secondary)' }}
                />
                <span
                  className="block font-display leading-none mb-3 select-none"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '3rem',
                    WebkitTextStroke: '1.5px var(--primary)',
                    color: 'transparent',
                  }}
                >
                  {step.n}
                </span>
                <h3 className="font-bold text-sm mb-1.5" style={{ color: 'var(--text)' }}>
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── What we look for / don't ──────────────────────────────────────────────────

export function CareersFit() {
  const t = useTranslations('careersPage')
  const columns = [
    { title: t('seek_title'), items: t.raw('seek_items') as string[], Icon: Check, color: 'var(--primary)' },
    { title: t('avoid_title'), items: t.raw('avoid_items') as string[], Icon: X, color: 'var(--accent-warm)' },
  ]

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {columns.map(({ title, items, Icon, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="card card-glass p-8 md:p-10"
            >
              <div className="h-0.5 w-12 mb-8" style={{ background: color }} />
              <h3
                className="font-display leading-none mb-8"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3rem)', color: 'var(--text)' }}
              >
                {title}
              </h3>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    <span
                      className="mt-0.5 w-5 h-5 flex items-center justify-center flex-shrink-0"
                      style={{ border: `1px solid ${color}`, color }}
                    >
                      <Icon size={12} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Spontaneous application CTA ───────────────────────────────────────────────

export function CareersCTA() {
  const t = useTranslations('careersPage')

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden p-10 md:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--accent) 100%)',
            clipPath: 'polygon(28px 0%, 100% 0%, calc(100% - 28px) 100%, 0% 100%)',
          }}
        >
          <div className="absolute inset-0 dot-bg opacity-20" />
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[60px] opacity-30" style={{ background: 'white' }} />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[80px] opacity-20" style={{ background: 'white' }} />

          <div className="relative">
            <span
              className="inline-flex items-center px-4 py-1.5 text-sm font-semibold mb-6 bg-white/20 text-white"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              {t('cta_eyebrow')}
            </span>

            <h2
              className="font-display leading-none text-white mb-10"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}
            >
              {t('cta_title_1')}
              <br />
              {t('cta_title_2')}.
            </h2>

            <Link
              href="/contact"
              data-magnetic
              data-magnetic-strength="0.3"
              className="inline-flex items-center gap-2 bg-white font-bold px-8 py-4 transition-all hover:shadow-2xl hover:-translate-y-1"
              style={{
                color: 'var(--primary)',
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
              }}
            >
              {t('cta_button')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
