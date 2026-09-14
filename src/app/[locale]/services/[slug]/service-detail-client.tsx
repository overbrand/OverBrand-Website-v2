'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock, Layers, ListChecks, Wallet } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { Service } from '@/lib/services-data'
import { BookCallButton } from '@/components/booking/book-call-button'

export type DetailCopy = {
  breadcrumb_home: string
  breadcrumb_services: string
  eyebrow_expertise: string
  cta_quote: string
  cta_work: string
  aside_duration: string
  aside_from: string
  aside_tech: string
  aside_deliverables: string
  aside_items: string
  pull_1: string
  pull_2: string
  deliverables_title: string
  pricing_title: string
  tier_choose: string
  related_title: string
  related_link: string
  bottom_title: string
  bottom_button: string
}

export type Tier = { name: string; price: string; desc: string; feat?: boolean }

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const GRADIENTS = [
  'linear-gradient(135deg, #0d2240 0%, #2855a0 100%)',
  'linear-gradient(160deg, #1a3a6b 0%, #3a6fd8 100%)',
  'linear-gradient(120deg, #080f1e 0%, #1a3a6b 60%, #2855a0 100%)',
  'linear-gradient(145deg, #2855a0 0%, #6b9fd4 100%)',
  'linear-gradient(135deg, #0d2240 0%, #3a6fd8 100%)',
  'linear-gradient(160deg, #0a1528 0%, #2855a0 80%, #3a6fd8 100%)',
  'linear-gradient(135deg, #0d2240 0%, #4a7fe0 70%, #6b9fd4 100%)',
]

const gradientFor = (index: number) => GRADIENTS[(index - 1) % GRADIENTS.length]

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

function SectionHeader({ badge, title }: { badge: string; title: string }) {
  return (
    <motion.div {...reveal()} className="mb-12 lg:mb-16">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
        <span className="badge">{badge}</span>
      </div>
      <h2
        className="font-display leading-none tracking-wide"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.75rem, 6vw, 5rem)', color: 'var(--text)' }}
      >
        {title}
      </h2>
    </motion.div>
  )
}

export function ServiceDetail({
  service,
  related,
  tiers,
  copy,
  bottomLead,
}: {
  service: Service
  related: Service[]
  tiers: Tier[]
  copy: DetailCopy
  bottomLead: React.ReactNode
}) {
  const words = service.title.split(' ')
  const titleHead = words.slice(0, 2).join(' ')
  const titleTail = words.slice(2).join(' ') || '.'
  const gradient = gradientFor(service.index)

  const facts = [
    { icon: Clock, label: copy.aside_duration, value: service.duration },
    { icon: Wallet, label: copy.aside_from, value: service.startingPrice, highlight: true },
    { icon: ListChecks, label: copy.aside_deliverables, value: copy.aside_items },
  ]

  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ minHeight: '80vh' }}>
        <div className="absolute inset-0" style={{ background: gradient }}>
          <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ filter: service.accent === 'ink' ? 'grayscale(1)' : undefined }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(5,13,26,0.95) 0%, rgba(5,13,26,0.78) 55%, rgba(26,58,107,0.55) 100%)',
            }}
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div
          className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40 pb-24">
          {/* Breadcrumbs */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-10"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  {copy.breadcrumb_home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  {copy.breadcrumb_services}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white" aria-current="page">
                {service.title}
              </li>
            </ol>
          </motion.nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-px" style={{ background: 'var(--accent-light)' }} />
                <span
                  className="text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 text-white/80 bg-white/10"
                  style={{ clipPath: ANGLED(6), border: '1px solid rgba(255,255,255,0.2)' }}
                >
                  {pad(service.index)} — {copy.eyebrow_expertise}
                </span>
              </motion.div>

              <h1
                className="font-display leading-[0.88] tracking-wide text-white"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 9vw, 8.5rem)' }}
              >
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
                >
                  {titleHead}
                </motion.span>
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                  style={{ WebkitTextStroke: '2px var(--accent-light)', color: 'transparent' }}
                >
                  {titleTail}
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                className="mt-8 text-lg md:text-xl max-w-2xl leading-relaxed text-white/75"
              >
                {service.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
                className="mt-10 flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/contact"
                  data-magnetic
                  data-magnetic-strength="0.3"
                  className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4"
                >
                  {copy.cta_quote} <ArrowRight size={14} />
                </Link>
                <Link
                  href="/projects"
                  data-magnetic
                  data-magnetic-strength="0.25"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white border-2 border-white/40 transition-all hover:bg-white/10 hover:-translate-y-0.5"
                  style={{ clipPath: ANGLED(8) }}
                >
                  {copy.cta_work} <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            </div>

            {/* Aside facts */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
              className="lg:col-span-4 p-7 flex flex-col gap-6"
              style={{
                background: 'rgba(5,13,26,0.6)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                clipPath: ANGLED(16),
              }}
            >
              {facts.map(({ icon: Icon, label, value, highlight }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: 'rgba(58,111,216,0.2)',
                      border: '1px solid rgba(107,159,212,0.4)',
                      clipPath: ANGLED(5),
                    }}
                  >
                    <Icon size={15} style={{ color: 'var(--accent-light)' }} />
                  </div>
                  <div>
                    <p className="text-white/50 font-bold uppercase tracking-widest" style={{ fontSize: '0.6rem' }}>
                      {label}
                    </p>
                    <p
                      className="font-display leading-tight"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.6rem',
                        color: highlight ? 'var(--accent-light)' : 'white',
                      }}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-4 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div
                  className="w-9 h-9 flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: 'rgba(58,111,216,0.2)',
                    border: '1px solid rgba(107,159,212,0.4)',
                    clipPath: ANGLED(5),
                  }}
                >
                  <Layers size={15} style={{ color: 'var(--accent-light)' }} />
                </div>
                <div>
                  <p className="text-white/50 font-bold uppercase tracking-widest mb-2" style={{ fontSize: '0.6rem' }}>
                    {copy.aside_tech}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-bold uppercase px-2 py-0.5 text-white/80 bg-white/10"
                        style={{ clipPath: ANGLED(4), fontSize: '0.6rem', letterSpacing: '0.1em' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ── Pull quote ── */}
      <section
        className="section relative overflow-hidden"
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
        <motion.h2
          {...reveal()}
          className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center font-display leading-[0.95] tracking-wide"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--text)' }}
        >
          {copy.pull_1}
          <br />
          <span style={{ color: 'var(--primary)' }}>{copy.pull_2}</span>.
        </motion.h2>
      </section>

      {/* ── Deliverables ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge={copy.aside_deliverables} title={copy.deliverables_title} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.deliverables.map((d, i) => {
              const featured = i === 3
              return (
                <motion.div key={d} {...reveal(i * 0.07)} className="h-full">
                  {featured ? (
                    <div
                      className="relative overflow-hidden h-full p-8 text-white"
                      style={{ background: gradient, clipPath: ANGLED(14) }}
                    >
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
                          backgroundSize: '22px 22px',
                          opacity: 0.18,
                        }}
                      />
                      <span
                        className="relative block font-display leading-none mb-5 text-white/50"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '2.75rem' }}
                      >
                        {pad(i + 1)}
                      </span>
                      <h3
                        className="relative font-display leading-tight"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}
                      >
                        {d}
                      </h3>
                    </div>
                  ) : (
                    <div className="card card-glass group h-full p-8">
                      <div
                        className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                        style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
                      />
                      <span
                        className="block font-display leading-none mb-5"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '2.75rem', color: 'var(--primary)' }}
                      >
                        {pad(i + 1)}
                      </span>
                      <h3
                        className="font-display leading-tight"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--text)' }}
                      >
                        {d}
                      </h3>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Pricing tiers ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge={copy.aside_from} title={copy.pricing_title} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {tiers.map((tier, i) => (
              <motion.div key={tier.name} {...reveal(i * 0.1)} className="h-full">
                {tier.feat ? (
                  <div
                    className="relative overflow-hidden h-full p-8 md:p-10 flex flex-col text-white"
                    style={{
                      background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--accent) 100%)',
                      clipPath: ANGLED(18),
                    }}
                  >
                    <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />
                    <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[50px] opacity-25 bg-white pointer-events-none" />
                    <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-white/70 mb-4">{tier.name}</p>
                    <p
                      className="relative font-display leading-none mb-5"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
                    >
                      {tier.price}
                    </p>
                    <p className="relative text-sm leading-relaxed text-white/80 mb-8 flex-1">{tier.desc}</p>
                    <Link
                      href="/contact"
                      data-magnetic
                      data-magnetic-strength="0.25"
                      className="relative self-start inline-flex items-center gap-2 bg-white font-bold uppercase text-xs tracking-[0.08em] px-6 py-3 transition-all hover:shadow-2xl hover:-translate-y-0.5"
                      style={{ color: 'var(--primary)', clipPath: ANGLED(8) }}
                    >
                      {copy.tier_choose} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                ) : (
                  <div className="card card-glass h-full p-8 md:p-10 flex flex-col">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-subtle)' }}>
                      {tier.name}
                    </p>
                    <p
                      className="font-display leading-none mb-5"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--text)' }}
                    >
                      {tier.price}
                    </p>
                    <p className="text-sm leading-relaxed mb-8 flex-1" style={{ color: 'var(--text-muted)' }}>
                      {tier.desc}
                    </p>
                    <Link
                      href="/contact"
                      data-magnetic
                      data-magnetic-strength="0.25"
                      className="btn-outline relative z-10 self-start inline-flex items-center gap-2 px-6 py-3"
                    >
                      {copy.tier_choose} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related services ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge={copy.breadcrumb_services} title={copy.related_title} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((s, i) => (
              <motion.div key={s.slug} {...reveal(i * 0.1)} className="h-full">
                <Link
                  href={`/services/${s.slug}`}
                  data-cursor-label={pad(s.index)}
                  className="card card-glass group h-full flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden" style={{ background: gradientFor(s.index) }}>
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ filter: s.accent === 'ink' ? 'grayscale(1)' : undefined }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: gradientFor(s.index), opacity: 0.6, mixBlendMode: 'multiply' }}
                    />
                    <span
                      className="absolute bottom-2 left-5 leading-none select-none text-white/90"
                      style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem' }}
                    >
                      {pad(s.index)}
                    </span>
                    <span
                      className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white bg-white/15 transition-colors group-hover:bg-[var(--primary)]"
                      style={{ clipPath: ANGLED(6) }}
                    >
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3
                      className="font-display leading-tight mb-2"
                      style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--text)' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: 'var(--text-muted)' }}>
                      {s.tagline}
                    </p>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--primary)' }}>
                      {copy.related_link}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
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
                className="font-display leading-none mb-6"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                  WebkitTextStroke: '2px white',
                  color: 'transparent',
                }}
              >
                {copy.bottom_title}
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">{bottomLead}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  data-magnetic
                  data-magnetic-strength="0.3"
                  className="inline-flex items-center gap-2 bg-white font-bold px-8 py-4 transition-all hover:shadow-2xl hover:-translate-y-1"
                  style={{ color: 'var(--primary)', clipPath: ANGLED(10) }}
                >
                  {copy.bottom_button}
                  <ArrowUpRight size={18} />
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
