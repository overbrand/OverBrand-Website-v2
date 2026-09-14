'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, Check, CalendarDays } from 'lucide-react'
import { BookCallButton } from '@/components/booking/book-call-button'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ProcessStep = { title: string; description: string; longForm: string }

export type PricingTier = { name: string; price: string; desc: string; featured?: boolean }

export type ProcessCopy = {
  eyebrow: string
  heroTitle1: string
  heroTitle2: string
  heroTitle3: string
  heroLead: string
  manifesto1: string
  manifesto2: string
  stepMeta: string
  pricingTitle1: string
  pricingTitle2: string
  tiers: PricingTier[]
  /** Closing question mark, spacing included (French typography: " ?"). */
  questionMark: string
  ctaTitle1: string
  ctaTitle2: string
  ctaHighlight: string
  ctaButton: string
}

// ── Shared bits ───────────────────────────────────────────────────────────────

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const DISPLAY = { fontFamily: 'var(--font-display)' } as const
const pad = (i: number) => String(i + 1).padStart(2, '0')
const stepId = (i: number) => `step-${i + 1}`

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero({ copy, steps }: { copy: ProcessCopy; steps: ProcessStep[] }) {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.35 }} />
      <div
        className="absolute top-10 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(40,85,160,0.14) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
            <span className="badge">{copy.eyebrow}</span>
          </div>
          <h1
            className="font-display leading-[0.9]"
            style={{ ...DISPLAY, fontSize: 'clamp(3.5rem, 10vw, 9rem)', color: 'var(--text)' }}
          >
            {copy.heroTitle1}
            <br />
            <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
              {copy.heroTitle2}
            </span>
            <br />
            <span style={{ color: 'var(--primary)' }}>{copy.heroTitle3}</span>.
          </h1>
          <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            {copy.heroLead}
          </p>
        </motion.div>

        {/* Step index — jumps to each chapter below */}
        <motion.nav
          className="lg:col-span-5"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          aria-label={copy.eyebrow}
        >
          <ol style={{ borderTop: '1px solid var(--border)' }}>
            {steps.map((step, i) => (
              <li key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                <a
                  href={`#${stepId(i)}`}
                  className="group relative flex items-center gap-5 py-4 pl-4 pr-2 transition-colors"
                >
                  <span
                    className="absolute left-0 top-0 bottom-0 w-[3px] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"
                    style={{ background: 'var(--primary)' }}
                  />
                  <span
                    className="font-display leading-none w-10 flex-shrink-0"
                    style={{ ...DISPLAY, fontSize: '1.75rem', WebkitTextStroke: '1px var(--primary)', color: 'transparent' }}
                  >
                    {pad(i)}
                  </span>
                  <span
                    className="flex-1 text-sm font-bold uppercase tracking-[0.12em] transition-colors group-hover:text-[var(--primary)]"
                    style={{ color: 'var(--text)' }}
                  >
                    {step.title}
                  </span>
                  <ArrowDownRight
                    size={16}
                    className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    style={{ color: 'var(--text-subtle)' }}
                  />
                </a>
              </li>
            ))}
          </ol>
        </motion.nav>
      </div>
    </section>
  )
}

// ── Manifesto strip ───────────────────────────────────────────────────────────

function Manifesto({ copy }: { copy: ProcessCopy }) {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
      <motion.h2
        className="relative font-display leading-[0.95] text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ ...DISPLAY, fontSize: 'clamp(2rem, 5vw, 4.25rem)', color: 'var(--text)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {copy.manifesto1}
        <br />
        <span style={{ color: 'var(--primary)' }}>{copy.manifesto2}</span>
      </motion.h2>
    </section>
  )
}

// ── Chapters (scroll-driven rail) ─────────────────────────────────────────────

function Chapter({ step, index, meta }: { step: ProcessStep; index: number; meta: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const active = useInView(ref, { margin: '-40% 0px -40% 0px' })

  return (
    <article
      ref={ref}
      id={stepId(index)}
      className="relative pl-14 sm:pl-20 py-14 md:py-20 scroll-mt-24"
    >
      {/* Rail dot */}
      <div className="absolute left-6 top-[4.75rem] md:top-[6.25rem] -translate-x-1/2 z-10">
        <motion.div
          className="w-4 h-4 rounded-full"
          animate={
            active
              ? { scale: 1.25, backgroundColor: '#2855a0', boxShadow: '0 0 0 5px rgba(40,85,160,0.22), 0 0 24px rgba(58,111,216,0.5)' }
              : { scale: 1, backgroundColor: 'rgba(40,85,160,0)', boxShadow: '0 0 0 0px rgba(40,85,160,0)' }
          }
          transition={{ duration: 0.35 }}
          style={{ border: '2px solid var(--primary)' }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span
            className="block font-display leading-[0.8] mb-5 select-none"
            style={{
              ...DISPLAY,
              fontSize: 'clamp(5rem, 12vw, 10rem)',
              WebkitTextStroke: '2px var(--primary)',
              color: active ? 'var(--primary-glow)' : 'transparent',
              transition: 'color 0.4s',
            }}
          >
            {pad(index)}
          </span>
          <h3
            className="font-display leading-none mb-6"
            style={{ ...DISPLAY, fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', color: 'var(--text)' }}
          >
            {step.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {meta.map((m) => (
              <span
                key={m}
                className="text-[0.7rem] font-bold uppercase tracking-[0.12em] px-3 py-1"
                style={{
                  color: 'var(--text-muted)',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                }}
              >
                {m}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-7 lg:pt-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          <p
            className="text-xl md:text-2xl lg:text-[1.75rem] leading-snug font-medium mb-8 pl-5"
            style={{ color: 'var(--text)', borderLeft: '3px solid var(--primary)' }}
          >
            {step.description}
          </p>
          {step.longForm && (
            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {step.longForm}
            </p>
          )}
        </motion.div>
      </div>
    </article>
  )
}

function Chapters({ steps, stepMeta }: { steps: ProcessStep[]; stepMeta: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const lineHeight = useTransform(progress, [0, 1], ['0%', '100%'])
  const meta = stepMeta.split(' · ')

  return (
    <section className="py-10 md:py-16" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="relative">
          <div
            className="absolute left-6 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'var(--border)' }}
          />
          <motion.div
            className="absolute left-6 top-0 w-px -translate-x-1/2"
            style={{
              height: lineHeight,
              background: 'linear-gradient(180deg, #1a3a6b, #2855a0, #3a6fd8, #6b9fd4)',
            }}
          />
          {steps.map((step, i) => (
            <Chapter key={i} step={step} index={i} meta={meta} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Pricing teaser ────────────────────────────────────────────────────────────

function Pricing({ copy }: { copy: ProcessCopy }) {
  return (
    <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display leading-none mb-14"
          style={{ ...DISPLAY, fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
        >
          {copy.pricingTitle1} <span style={{ color: 'var(--primary)' }}>{copy.pricingTitle2}</span>
          {copy.questionMark}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {copy.tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
            >
              {tier.featured ? (
                <div
                  className="relative overflow-hidden h-full p-10 flex flex-col text-white"
                  style={{
                    background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 55%, var(--accent) 100%)',
                    clipPath: 'polygon(18px 0%, 100% 0%, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0% 100%, 0% 18px)',
                    boxShadow: '0 24px 64px rgba(40,85,160,0.35)',
                  }}
                >
                  <div className="absolute inset-0 dot-bg opacity-20" />
                  <div className="relative flex flex-col h-full">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white/75">{tier.name}</p>
                    <h3 className="font-display leading-none mb-5" style={{ ...DISPLAY, fontSize: 'clamp(3rem, 5vw, 4rem)' }}>
                      {tier.price}
                    </h3>
                    <TierDesc desc={tier.desc} featured />
                  </div>
                </div>
              ) : (
                <div className="card card-glass group h-full p-10 flex flex-col">
                  <div
                    className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-subtle)' }}>
                    {tier.name}
                  </p>
                  <h3
                    className="font-display leading-none mb-5"
                    style={{ ...DISPLAY, fontSize: 'clamp(3rem, 5vw, 4rem)', color: 'var(--text)' }}
                  >
                    {tier.price}
                  </h3>
                  <TierDesc desc={tier.desc} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TierDesc({ desc, featured = false }: { desc: string; featured?: boolean }) {
  return (
    <ul className="space-y-2 mt-auto pt-6" style={{ borderTop: `1px solid ${featured ? 'rgba(255,255,255,0.2)' : 'var(--border)'}` }}>
      {desc.split(' · ').map((line) => (
        <li
          key={line}
          className="flex items-center gap-2.5 text-sm"
          style={{ color: featured ? 'rgba(255,255,255,0.9)' : 'var(--text-muted)' }}
        >
          <Check size={14} strokeWidth={2.5} style={{ color: featured ? '#ffffff' : 'var(--primary)', flexShrink: 0 }} />
          {line}
        </li>
      ))}
    </ul>
  )
}

// ── CTA ───────────────────────────────────────────────────────────────────────

function BottomCTA({ copy }: { copy: ProcessCopy }) {
  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden p-10 md:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--accent) 100%)',
            clipPath: 'polygon(28px 0%, 100% 0%, calc(100% - 28px) 100%, 0% 100%)',
          }}
        >
          <div className="absolute inset-0 dot-bg opacity-20" />
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[60px] opacity-30 bg-white" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[80px] opacity-20 bg-white" />

          <div className="relative">
            <h2
              className="font-display leading-none text-white mb-10"
              style={{ ...DISPLAY, fontSize: 'clamp(3rem, 7vw, 6rem)' }}
            >
              {copy.ctaTitle1}
              <br />
              {copy.ctaTitle2}{' '}
              <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>{copy.ctaHighlight}</span>
              {copy.questionMark}
            </h2>
            <BookCallButton
              data-magnetic
              data-magnetic-strength="0.3"
              className="inline-flex items-center gap-2 bg-white font-bold uppercase text-xs tracking-[0.08em] px-8 py-4 transition-all hover:shadow-2xl hover:-translate-y-1"
              style={{
                color: 'var(--primary)',
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
              }}
            >
              <CalendarDays size={18} />
              {copy.ctaButton}
            </BookCallButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── Page view ─────────────────────────────────────────────────────────────────

export function ProcessView({ steps, copy }: { steps: ProcessStep[]; copy: ProcessCopy }) {
  return (
    <>
      <Hero copy={copy} steps={steps} />
      <Manifesto copy={copy} />
      <Chapters steps={steps} stepMeta={copy.stepMeta} />
      <Pricing copy={copy} />
      <BottomCTA copy={copy} />
    </>
  )
}
