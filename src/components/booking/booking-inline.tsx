'use client'

import Cal from '@calcom/embed-react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import {
  CAL_BOOKING_URL,
  CAL_EMBED_JS_URL,
  CAL_LINK,
  CAL_NAMESPACE,
  CAL_ORIGIN,
  calEmbedConfig,
} from './cal-config'
import { useCalBooking } from './use-cal-booking'

const EASE = [0.16, 1, 0.3, 1] as const

/** Full booking calendar, embedded inline — used on the contact page. */
export function BookingInline({ id = 'book' }: { id?: string }) {
  const t = useTranslations('booking')
  const { theme } = useCalBooking()
  const points = t.raw('inline_points') as string[]

  return (
    <section id={id} className="section scroll-mt-20" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-4 lg:sticky lg:top-28 self-start"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
              <span className="badge">{t('inline_eyebrow')}</span>
            </div>
            <h2
              className="font-display leading-none mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--text)' }}
            >
              {t('inline_title_1')}
              <br />
              <span style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
                {t('inline_title_2')}
              </span>
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
              {t('inline_lead')}
            </p>
            <ul className="space-y-3 mb-8">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-70"
              style={{ color: 'var(--primary)' }}
            >
              {t('fallback_link')} <ArrowUpRight size={12} />
            </a>
          </motion.div>

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="lg:col-span-8 relative self-start"
          >
            <div
              className="absolute -inset-px pointer-events-none"
              style={{ background: 'linear-gradient(135deg, var(--primary), transparent 40%, transparent 60%, var(--accent))', opacity: 0.35 }}
            />
            <div
              // Lenis would otherwise swallow wheel events meant for the calendar.
              data-lenis-prevent
              className="relative overflow-auto"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--card-border)',
                // Cal resizes its iframe to the booker's height; this only
                // reserves space while it loads.
                minHeight: 380,
                boxShadow: '0 24px 64px rgba(0,0,0,0.12)',
              }}
            >
              <Cal
                namespace={CAL_NAMESPACE}
                calLink={CAL_LINK}
                calOrigin={CAL_ORIGIN}
                embedJsUrl={CAL_EMBED_JS_URL}
                config={calEmbedConfig(theme)}
                style={{ width: '100%', height: '100%', overflow: 'scroll' }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
