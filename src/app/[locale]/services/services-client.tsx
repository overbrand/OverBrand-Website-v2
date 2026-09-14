'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Service } from '@/lib/services-data'
import { BookCallButton } from '@/components/booking/book-call-button'

export type HubCopy = {
  eyebrow: string
  title_1: string
  title_2: string
  title_3: string
  lead: string
  philosophy_title_1: string
  philosophy_title_2: string
  philosophy_highlight: string
  philosophy_body: string
  stack_label: string
  detail_link: string
  expertise_badge: string
  packs_title_1: string
  packs_title_2: string
  pack_link: string
  cta_title_1: string
  cta_title_2: string
  cta_highlight: string
  cta_button: string
}

export type Pack = { name: string; desc: string; price: string }

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

// Per-service gradients — same brand-blue family as the home services section.
const GRADIENTS = [
  'linear-gradient(135deg, #0d2240 0%, #2855a0 100%)',
  'linear-gradient(160deg, #1a3a6b 0%, #3a6fd8 100%)',
  'linear-gradient(120deg, #080f1e 0%, #1a3a6b 60%, #2855a0 100%)',
  'linear-gradient(145deg, #2855a0 0%, #6b9fd4 100%)',
  'linear-gradient(135deg, #0d2240 0%, #3a6fd8 100%)',
  'linear-gradient(160deg, #0a1528 0%, #2855a0 80%, #3a6fd8 100%)',
  'linear-gradient(135deg, #0d2240 0%, #4a7fe0 70%, #6b9fd4 100%)',
]

const ANGLED = (px: number) =>
  `polygon(${px}px 0%, 100% 0%, calc(100% - ${px}px) 100%, 0% 100%)`

const pad = (n: number) => String(n).padStart(2, '0')

function reveal(delay = 0, y = 30) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay, ease: EASE },
  }
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
      <span className="badge">{children}</span>
    </div>
  )
}

export function ServicesHub({
  copy,
  services,
  packs,
}: {
  copy: HubCopy
  services: Service[]
  packs: Pack[]
}) {
  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      {/* ── Hero ── */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.35 }} />
        <div
          className="absolute -top-10 right-1/4 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(40,85,160,0.16) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-8"
          >
            <Eyebrow>{copy.eyebrow}</Eyebrow>
          </motion.div>

          <h1
            className="font-display leading-[0.88] tracking-wide"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4rem, 13vw, 11rem)',
              color: 'var(--text)',
            }}
          >
            {[
              <span key="1">{copy.title_1}</span>,
              <span key="2" style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
                {copy.title_2}
              </span>,
              <span key="3">
                {copy.title_3}
                <span style={{ color: 'var(--primary)' }}>.</span>
              </span>,
            ].map((line, i) => (
              <motion.span
                key={i}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: EASE }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
            className="mt-10 text-lg md:text-xl max-w-3xl leading-relaxed"
            style={{ color: 'var(--text-muted)', borderLeft: '2px solid var(--primary)', paddingLeft: '1.5rem' }}
          >
            {copy.lead}
          </motion.p>

          {/* Table of contents */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE }}
            className="mt-12 flex flex-wrap gap-2"
          >
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                data-magnetic
                data-magnetic-strength="0.2"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border border-[var(--border)] text-[var(--text-muted)] bg-[var(--card-bg)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
                style={{ clipPath: ANGLED(6) }}
              >
                <span className="font-display text-sm" style={{ color: 'var(--primary)' }}>
                  {pad(s.index)}
                </span>
                {s.title.split(' ')[0]}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Philosophy strip ── */}
      <section
        className="section relative overflow-hidden"
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <motion.h2
            {...reveal()}
            className="md:col-span-7 font-display leading-[0.92] tracking-wide"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', color: 'var(--text)' }}
          >
            {copy.philosophy_title_1}
            <br />
            {copy.philosophy_title_2}{' '}
            <span style={{ color: 'var(--primary)' }}>{copy.philosophy_highlight}</span>.
          </motion.h2>
          <motion.p
            {...reveal(0.15)}
            className="md:col-span-5 text-base md:text-lg leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            {copy.philosophy_body}
          </motion.p>
        </div>
      </section>

      {/* ── Service rows ── */}
      {services.map((s, i) => {
        const reverse = i % 2 === 1
        const gradient = GRADIENTS[i % GRADIENTS.length]
        const badge = `${copy.expertise_badge} ${pad(s.index)}`

        return (
          <section
            key={s.slug}
            id={s.slug}
            className="section scroll-mt-20"
            style={{
              background: i % 2 === 0 ? 'var(--bg)' : 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Copy */}
              <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                <motion.div {...reveal()} className="flex items-start gap-5 mb-8">
                  <span
                    className="font-display leading-none select-none flex-shrink-0"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(3.5rem, 6vw, 5.5rem)',
                      WebkitTextStroke: '1.5px var(--primary)',
                      color: 'transparent',
                    }}
                  >
                    {pad(s.index)}
                  </span>
                  <div className="pt-1">
                    <h2
                      className="font-display leading-none tracking-wide"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', color: 'var(--text)' }}
                    >
                      {s.title}
                    </h2>
                    <p className="mt-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--primary)' }}>
                      {s.tagline}
                    </p>
                  </div>
                </motion.div>

                <motion.p
                  {...reveal(0.08)}
                  className="text-base md:text-lg leading-relaxed mb-8"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {s.description}
                </motion.p>

                <motion.ul {...reveal(0.14)} className="space-y-3 mb-8">
                  {s.deliverables.slice(0, 4).map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                      <span
                        className="w-2 h-2 mt-2 flex-shrink-0"
                        style={{ background: 'var(--primary)', clipPath: ANGLED(2) }}
                      />
                      {d}
                    </li>
                  ))}
                </motion.ul>

                <motion.div {...reveal(0.2)} className="flex flex-wrap items-center gap-2 mb-8">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] mr-2" style={{ color: 'var(--text-subtle)' }}>
                    {copy.stack_label}
                  </span>
                  {s.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-bold uppercase px-2.5 py-1"
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border)',
                        clipPath: ANGLED(4),
                        fontSize: '0.65rem',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  {...reveal(0.26)}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-6"
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <div>
                    <p
                      className="font-display leading-none"
                      style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--text)' }}
                    >
                      {s.startingPrice}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-subtle)' }}>
                      <Clock size={12} style={{ color: 'var(--primary)' }} />
                      {s.duration}
                    </p>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    data-magnetic
                    data-magnetic-strength="0.25"
                    className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap"
                  >
                    {copy.detail_link} <ArrowUpRight size={14} />
                  </Link>
                </motion.div>
              </div>

              {/* Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease: EASE }}
                className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
              >
                <Link
                  href={`/services/${s.slug}`}
                  data-cursor-label={badge}
                  className="group relative block overflow-hidden h-[46vh] md:h-[60vh] max-h-[620px]"
                  style={{ background: gradient, clipPath: ANGLED(24) }}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: s.accent === 'ink' ? 'grayscale(1)' : undefined }}
                  />
                  {/* Brand tint */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: gradient, opacity: 0.55, mixBlendMode: 'multiply' }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(5,13,26,0.8) 0%, transparent 55%)' }}
                  />
                  {/* Dot grid */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
                      backgroundSize: '22px 22px',
                      opacity: 0.15,
                    }}
                  />

                  <span
                    className="absolute top-6 left-8 text-xs font-bold uppercase tracking-[0.2em] text-white/80 px-3 py-1.5 bg-white/10"
                    style={{ clipPath: ANGLED(6), backdropFilter: 'blur(6px)' }}
                  >
                    {badge}
                  </span>

                  <span
                    className="absolute top-6 right-8 w-10 h-10 flex items-center justify-center text-white transition-colors bg-white/15 group-hover:bg-[var(--primary)]"
                    style={{ clipPath: ANGLED(6) }}
                  >
                    <ArrowUpRight size={16} />
                  </span>

                  <span
                    className="absolute -bottom-4 right-8 leading-none select-none pointer-events-none"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(8rem, 16vw, 13rem)',
                      color: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {pad(s.index)}
                  </span>
                </Link>
              </motion.div>
            </div>
          </section>
        )
      })}

      {/* ── Packs ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            {...reveal()}
            className="font-display leading-none tracking-wide mb-14"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
          >
            {copy.packs_title_1}
            <br />
            <span style={{ color: 'var(--primary)' }}>{copy.packs_title_2}</span>.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packs.map((pack, i) => (
              <motion.div key={pack.name} {...reveal(i * 0.1)} className="h-full">
                <div className="card card-glass group h-full p-8 flex flex-col">
                  <div
                    className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
                  />
                  <span
                    className="absolute top-2 right-5 leading-none select-none pointer-events-none"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', color: 'var(--border)', opacity: 0.6 }}
                  >
                    {pad(i + 1)}
                  </span>
                  <h3
                    className="relative font-display leading-none mb-4"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', color: 'var(--text)' }}
                  >
                    {pack.name}
                  </h3>
                  <p className="relative text-sm leading-relaxed mb-8 flex-1" style={{ color: 'var(--text-muted)' }}>
                    {pack.desc}
                  </p>
                  <p
                    className="relative font-display leading-none mb-6"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--primary)' }}
                  >
                    {pack.price}
                  </p>
                  <Link
                    href="/contact"
                    className="relative self-start text-xs font-bold uppercase tracking-widest pt-5 w-full transition-opacity hover:opacity-70"
                    style={{ color: 'var(--primary)', borderTop: '1px solid var(--border)' }}
                  >
                    {copy.pack_link}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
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
              clipPath: ANGLED(28),
            }}
          >
            <div className="absolute inset-0 dot-bg opacity-20" />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[60px] opacity-30" style={{ background: 'white' }} />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[80px] opacity-20" style={{ background: 'white' }} />

            <div className="relative">
              <h2
                className="font-display leading-[0.95] text-white mb-10"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}
              >
                {copy.cta_title_1}
                <br />
                {copy.cta_title_2}{' '}
                <span style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>{copy.cta_highlight}</span>.
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  data-magnetic
                  data-magnetic-strength="0.3"
                  className="inline-flex items-center gap-2 bg-white font-bold px-8 py-4 transition-all hover:shadow-2xl hover:-translate-y-1"
                  style={{ color: 'var(--primary)', clipPath: ANGLED(10) }}
                >
                  {copy.cta_button}
                  <ArrowRight size={18} />
                </Link>
                <BookCallButton
                  data-magnetic
                  data-magnetic-strength="0.25"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white font-bold px-8 py-4 transition-all hover:bg-white/10 hover:-translate-y-1"
                  style={{ clipPath: ANGLED(10) }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
