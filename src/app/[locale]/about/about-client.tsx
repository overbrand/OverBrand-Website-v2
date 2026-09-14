'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Check, MapPin, Quote, X, CalendarDays } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { BookCallButton } from '@/components/booking/book-call-button'

// ── Types ─────────────────────────────────────────────────────────────────────

export type TimelineEntry = { year: string; title: string; desc: string }
export type ValueEntry = { n: string; title: string; desc: string }
export type StatEntry = { value: string; label: string; accent?: boolean }

export type AboutContent = {
  eyebrow: string
  title_1: string
  title_2: string
  title_3: string
  title_highlight: string
  studio_label: string
  manifesto: string
  manifesto_author: string
  /** Locale-specific quotation marks wrapped around the manifesto. */
  quote_open: string
  quote_close: string
  stats: StatEntry[]
  history_title_1: string
  history_title_2: string
  timeline: TimelineEntry[]
  values_title_1: string
  values_title_2: string
  values: ValueEntry[]
  how_title: string
  how_items: string[]
  refuse_title: string
  refuse_items: string[]
  team_eyebrow: string
  team_title_1: string
  team_title_highlight: string
  team_title_2: string
  team_link: string
  cta_title_1: string
  cta_title_2: string
  cta_button: string
}

// ── Shared bits ───────────────────────────────────────────────────────────────

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const DISPLAY = { fontFamily: 'var(--font-display)' } as const
const STEP_COLORS = ['#2855a0', '#3262b8', '#3a6fd8', '#4f85e8', '#5b92e0', '#6b9fd4']
const STUDIO_IMAGE =
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop'
const STUDIO_COORDS = "4°05'N 9°46'E"

function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-6 ${center ? 'justify-center' : ''}`}>
      <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
      <span className="badge">{children}</span>
      {center && <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />}
    </div>
  )
}

const colorAt = (i: number) => STEP_COLORS[i % STEP_COLORS.length]

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero({ c }: { c: AboutContent }) {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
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
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1
            className="font-display leading-[0.9]"
            style={{ ...DISPLAY, fontSize: 'clamp(3.5rem, 9vw, 8.5rem)', color: 'var(--text)' }}
          >
            {c.title_1}
            <br />
            <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
              {c.title_2}
            </span>
            <br />
            {c.title_3} <span style={{ color: 'var(--primary)' }}>{c.title_highlight}</span>.
          </h1>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <div
            className="relative aspect-[4/5] sm:aspect-square overflow-hidden"
            style={{
              background: 'var(--surface)',
              clipPath:
                'polygon(28px 0%, 100% 0%, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0% 100%, 0% 28px)',
            }}
          >
            <Image
              src={STUDIO_IMAGE}
              alt={c.studio_label}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              style={{ filter: 'grayscale(0.7) contrast(1.1)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(160deg, rgba(40,85,160,0.18) 0%, rgba(5,13,26,0.35) 50%, rgba(5,13,26,0.88) 100%)',
              }}
            />
            <div className="absolute inset-0 dot-bg opacity-20" />
            <div
              className="absolute top-0 left-0 h-[3px] w-2/5"
              style={{ background: 'linear-gradient(90deg, var(--primary), transparent)' }}
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.3em] text-white">
                  {c.studio_label}
                </span>
                <span
                  className="block text-xs font-bold uppercase tracking-[0.3em] mt-1.5 tabular-nums"
                  style={{ color: 'var(--accent-light)' }}
                >
                  {STUDIO_COORDS}
                </span>
              </div>
              <div
                className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--primary)', clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
              >
                <MapPin size={16} className="text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── Manifesto ─────────────────────────────────────────────────────────────────

function Manifesto({ c }: { c: AboutContent }) {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}
    >
      <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
      <motion.figure
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Quote size={40} className="mx-auto mb-8" style={{ color: 'var(--primary)' }} />
        <blockquote
          className="text-2xl md:text-4xl lg:text-[2.6rem] font-light leading-snug mb-10"
          style={{ color: 'var(--text)' }}
        >
          {c.quote_open}
          {c.manifesto}
          {c.quote_close}
        </blockquote>
        <figcaption
          className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="w-8 h-px" style={{ background: 'var(--primary)' }} />
          {c.manifesto_author}
          <span className="w-8 h-px" style={{ background: 'var(--primary)' }} />
        </figcaption>
      </motion.figure>
    </section>
  )
}

// ── Stats ─────────────────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!triggered) return
    let current = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      current += step
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [triggered, target, duration])
  return count
}

function StatCell({ stat, index, triggered }: { stat: StatEntry; index: number; triggered: boolean }) {
  const match = stat.value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''
  const count = useCountUp(target, 1600, triggered)
  const color = stat.accent ? 'var(--accent-warm)' : 'var(--primary)'

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-12 px-6 text-center relative"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-12"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        style={{ background: color }}
      />
      <span
        className="font-display leading-none block tabular-nums"
        style={{ ...DISPLAY, fontSize: 'clamp(4rem, 8vw, 7.5rem)', color, letterSpacing: '-0.02em' }}
      >
        {match ? `${count}${suffix}` : stat.value}
      </span>
      <span
        className="text-xs font-bold uppercase mt-3 block"
        style={{ color: 'var(--text-muted)', letterSpacing: '0.16em' }}
      >
        {stat.label}
      </span>
    </motion.div>
  )
}

function Stats({ stats }: { stats: StatEntry[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            style={{
              borderRight: i < stats.length - 1 ? '1px solid var(--border)' : undefined,
              borderBottom: i < 2 ? '1px solid var(--border)' : undefined,
            }}
            className="lg:!border-b-0"
          >
            <StatCell stat={stat} index={i} triggered={inView} />
          </div>
        ))}
      </div>
    </section>
  )
}

// ── History (scroll-driven timeline) ──────────────────────────────────────────

function StepCard({ item, index, active }: { item: TimelineEntry; index: number; active: boolean }) {
  const [hovered, setHovered] = useState(false)
  const color = colorAt(index)
  const lit = hovered && active

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden w-full"
      animate={{ opacity: active ? 1 : 0.3, scale: active ? 1 : 0.97 }}
      transition={{ duration: 0.4 }}
      style={{
        background: 'var(--card-bg)',
        border: `1px solid ${lit ? color : active ? `${color}55` : 'var(--card-border)'}`,
        transition: 'border-color 0.25s, box-shadow 0.25s',
        boxShadow: lit ? `0 0 30px ${color}22, 0 16px 40px rgba(0,0,0,0.08)` : 'none',
      }}
    >
      <motion.div
        className="absolute top-0 left-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        animate={{ width: active ? (hovered ? '100%' : '40%') : '0%' }}
        transition={{ duration: 0.4 }}
      />
      <div
        className="absolute -bottom-2 -right-1 select-none pointer-events-none leading-none"
        style={{ ...DISPLAY, fontSize: '5.5rem', color, opacity: lit ? 0.12 : 0.05, transition: 'opacity 0.3s' }}
      >
        {item.year}
      </div>

      <div className="relative p-6">
        <span
          className="inline-block text-xs font-black uppercase tracking-[0.2em] px-2 py-0.5 mb-3"
          style={{
            color,
            background: `${color}18`,
            border: `1px solid ${color}33`,
            clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
          }}
        >
          {item.year}
        </span>
        <h3
          className="font-display text-2xl leading-tight mb-2"
          style={{ ...DISPLAY, color: lit ? color : 'var(--text)', transition: 'color 0.2s' }}
        >
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {item.desc}
        </p>
      </div>
    </motion.div>
  )
}

function DesktopStep({
  item,
  index,
  total,
  progress,
}: {
  item: TimelineEntry
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const isLeft = index % 2 === 0
  const isLast = index === total - 1
  const threshold = total > 1 ? index / (total - 1) : 0
  const color = colorAt(index)

  const [active, setActive] = useState(false)
  useMotionValueEvent(progress, 'change', (v) => setActive(v >= threshold - 0.05))

  const card = (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={active ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -40 : 40 }}
      transition={{ duration: 0.55, ease: EASE }}
      style={{ width: '100%', maxWidth: '360px' }}
    >
      <StepCard item={item} index={index} active={active} />
    </motion.div>
  )

  return (
    <div className="relative flex items-center" style={{ minHeight: '170px' }}>
      <div className="flex-1 flex justify-end items-center pr-10 py-5">{isLeft && card}</div>

      <div className="flex-shrink-0 flex items-center justify-center relative z-10" style={{ width: '80px' }}>
        <motion.div
          animate={active ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0.3 }}
          transition={{ duration: 0.35, type: 'spring', stiffness: 300, damping: 20 }}
          className="relative flex items-center justify-center"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background: 'var(--bg)',
              border: `2px solid ${color}`,
              boxShadow: active ? `0 0 24px ${color}55` : 'none',
              transition: 'box-shadow 0.4s',
            }}
          >
            <span className="font-display" style={{ ...DISPLAY, fontSize: '1rem', color }}>
              {item.year.slice(2)}
            </span>
          </div>
          {isLast && active && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${color}` }}
              animate={{ scale: [1, 2], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
        </motion.div>
      </div>

      <div className="flex-1 flex justify-start items-center pl-10 py-5">{!isLeft && card}</div>
    </div>
  )
}

function MobileStep({ item, index, total }: { item: TimelineEntry; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, margin: '-60px 0px' })
  const isLast = index === total - 1
  const color = colorAt(index)

  return (
    <div ref={ref} className="flex gap-5 pb-8">
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          animate={
            isInView
              ? { scale: 1, opacity: 1, boxShadow: `0 0 16px ${color}55` }
              : { scale: 0.7, opacity: 0.3, boxShadow: 'none' }
          }
          transition={{ duration: 0.4 }}
          style={{ background: 'var(--bg)', border: `2px solid ${color}` }}
        >
          <span className="font-display" style={{ ...DISPLAY, fontSize: '0.75rem', color }}>
            {item.year.slice(2)}
          </span>
        </motion.div>
        {!isLast && (
          <motion.div
            className="w-px flex-1 mt-1"
            style={{
              background: `linear-gradient(180deg, ${color}, ${colorAt(index + 1)})`,
              minHeight: '60px',
              originY: 0,
            }}
            animate={isInView ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        )}
      </div>
      <motion.div
        className="flex-1 pb-2"
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.2, x: 16 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <StepCard item={item} index={index} active={isInView} />
      </motion.div>
    </div>
  )
}

function ScrollTimeline({ items }: { items: TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 30%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const lineHeight = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <div ref={ref} className="relative">
      <div className="hidden lg:block relative">
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{ background: 'var(--border)' }}
        />
        <motion.div
          className="absolute left-1/2 top-0 w-px -translate-x-1/2 origin-top"
          style={{
            height: lineHeight,
            background: 'linear-gradient(180deg, #1a3a6b, #2855a0, #3a6fd8, #6b9fd4)',
          }}
        />
        {items.map((item, i) => (
          <DesktopStep key={`${item.year}-${i}`} item={item} index={i} total={items.length} progress={progress} />
        ))}
      </div>

      <div className="lg:hidden">
        {items.map((item, i) => (
          <MobileStep key={`${item.year}-${i}`} item={item} index={i} total={items.length} />
        ))}
      </div>
    </div>
  )
}

function History({ c }: { c: AboutContent }) {
  const first = c.timeline[0]
  const last = c.timeline[c.timeline.length - 1]

  return (
    <section className="section relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16 lg:mb-20"
        >
          <h2
            className="font-display leading-none"
            style={{ ...DISPLAY, fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
          >
            {c.history_title_1} <span style={{ color: 'var(--primary)' }}>{c.history_title_2}</span>.
          </h2>
          {first && last && (
            <div
              className="hidden sm:flex items-center gap-4 text-xs font-bold uppercase tracking-widest pb-3"
              style={{ color: 'var(--text-subtle)' }}
            >
              <span>{first.year}</span>
              <div
                className="w-16 h-px"
                style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent-light))' }}
              />
              <span style={{ color: 'var(--primary)' }}>{last.year}</span>
            </div>
          )}
        </motion.div>

        <ScrollTimeline items={c.timeline} />
      </div>
    </section>
  )
}

// ── Values ────────────────────────────────────────────────────────────────────

function Values({ c }: { c: AboutContent }) {
  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display leading-none mb-14 lg:mb-16"
          style={{ ...DISPLAY, fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
        >
          {c.values_title_1}{' '}
          <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
            {c.values_title_2}
          </span>
          .
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {c.values.map((v, i) => (
            <motion.div
              key={v.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
            >
              <div className="card card-glass group h-full p-8 md:p-10">
                <div
                  className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
                />
                <div className="flex items-baseline gap-5 mb-4">
                  <span
                    className="font-display leading-none select-none"
                    style={{
                      ...DISPLAY,
                      fontSize: 'clamp(3rem, 5vw, 4rem)',
                      WebkitTextStroke: '1.5px var(--primary)',
                      color: 'transparent',
                    }}
                  >
                    {v.n}
                  </span>
                  <h3
                    className="font-display leading-none"
                    style={{ ...DISPLAY, fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', color: 'var(--text)' }}
                  >
                    {v.title}
                  </h3>
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {v.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Culture split ─────────────────────────────────────────────────────────────

function CultureList({
  title,
  items,
  tone,
  index,
}: {
  title: string
  items: string[]
  tone: 'primary' | 'warm'
  index: number
}) {
  const color = tone === 'primary' ? 'var(--primary)' : 'var(--accent-warm)'
  const glow = tone === 'primary' ? 'var(--primary-glow)' : 'var(--accent-warm-glow)'
  const Icon = tone === 'primary' ? Check : X

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: EASE }}
      className="relative h-full p-8 md:p-10"
      style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: color }} />
      <h3
        className="font-display leading-none mb-8"
        style={{ ...DISPLAY, fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color }}
      >
        {title}
      </h3>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.12 + i * 0.06 }}
            className="flex items-start gap-3 text-sm md:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            <span
              className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-px"
              style={{ background: glow, color }}
            >
              <Icon size={14} strokeWidth={2.5} />
            </span>
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

function Culture({ c }: { c: AboutContent }) {
  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <CultureList title={c.how_title} items={c.how_items} tone="primary" index={0} />
        <CultureList title={c.refuse_title} items={c.refuse_items} tone="warm" index={1} />
      </div>
    </section>
  )
}

// ── Team teaser ───────────────────────────────────────────────────────────────

function TeamTeaser({ c }: { c: AboutContent }) {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.25 }} />
      <motion.div
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Eyebrow center>{c.team_eyebrow}</Eyebrow>
        <h2
          className="font-display leading-[0.95] mb-10"
          style={{ ...DISPLAY, fontSize: 'clamp(2.75rem, 6.5vw, 5.5rem)', color: 'var(--text)' }}
        >
          {c.team_title_1} <span style={{ color: 'var(--primary)' }}>{c.team_title_highlight}</span>
          <br />
          {c.team_title_2}
        </h2>
        <Link
          href="/team"
          data-magnetic
          data-magnetic-strength="0.25"
          className="btn-outline inline-flex items-center gap-2 px-8 py-4"
        >
          {c.team_link}
          <ArrowUpRight size={16} />
        </Link>
      </motion.div>
    </section>
  )
}

// ── CTA ───────────────────────────────────────────────────────────────────────

function BottomCTA({ c }: { c: AboutContent }) {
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
              style={{ ...DISPLAY, fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}
            >
              {c.cta_title_1}
              <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>{c.cta_title_2}</span>.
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
              {c.cta_button}
            </BookCallButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── Page view ─────────────────────────────────────────────────────────────────

export function AboutView({ content }: { content: AboutContent }) {
  return (
    <>
      <Hero c={content} />
      <Manifesto c={content} />
      <Stats stats={content.stats} />
      <History c={content} />
      <Values c={content} />
      <Culture c={content} />
      <TeamTeaser c={content} />
      <BottomCTA c={content} />
    </>
  )
}
