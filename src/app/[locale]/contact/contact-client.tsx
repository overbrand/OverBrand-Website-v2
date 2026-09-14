'use client'

import { Fragment } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Calendar, Check, Clock, Mail, MapPin, MessageCircle, Phone, ArrowDown } from 'lucide-react'
import { ORG } from '@/lib/seo'

const EASE = [0.16, 1, 0.3, 1] as const

// ── Hero ──────────────────────────────────────────────────────────────────────

export function ContactHero() {
  const t = useTranslations('contactPage')

  return (
    <section className="relative pt-32 md:pt-40 pb-20 overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{ opacity: 0.35 }} />
      <div
        className="absolute -top-20 right-0 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
          <span className="badge">{t('eyebrow')}</span>
        </motion.div>

        <h1
          className="font-display leading-[0.9]"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 11vw, 9.5rem)', color: 'var(--text)' }}
        >
          {[
            <span key="1">{t('title_1')}</span>,
            <span key="2" style={{ WebkitTextStroke: '2px var(--primary)', color: 'transparent' }}>
              {t('title_2')}
            </span>,
            <span key="3">
              {t('title_3')}
              <span style={{ color: 'var(--primary)' }}>.</span>
            </span>,
          ].map((line, i) => (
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
          className="mt-10 text-lg md:text-xl max-w-3xl leading-relaxed pl-6"
          style={{ color: 'var(--text-muted)', borderLeft: '2px solid var(--primary)' }}
        >
          {t('lead_before')}
          <strong style={{ color: 'var(--text)' }}>{t('lead_strong')}</strong>
          {t('lead_after')}
        </motion.p>
      </div>
    </section>
  )
}

// ── Why write + direct shortcuts ──────────────────────────────────────────────

export function ContactAside() {
  const tBooking = useTranslations('booking')
  const t = useTranslations('contactPage')
  const whyItems = t.raw('why_items') as string[]

  const shortcuts = [
    {
      key: 'email',
      href: `mailto:${ORG.email}`,
      icon: Mail,
      label: ORG.email,
      meta: t('shortcut_email'),
      external: false,
    },
    {
      key: 'whatsapp',
      href: ORG.whatsapp,
      icon: MessageCircle,
      label: ORG.phoneDisplay,
      meta: 'WhatsApp',
      external: true,
    },
    ...ORG.phones
      .filter((p) => !p.whatsapp)
      .map((p) => ({
        key: p.e164,
        href: `tel:${p.e164}`,
        icon: Phone,
        label: p.display,
        meta: t(`phone_regions.${p.areaServed}`),
        external: false,
      })),
  ]

  return (
    <div className="space-y-12 lg:sticky lg:top-28">
      {/* Why write */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <h2
          className="font-display leading-none mb-8"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}
        >
          {t('why_title')}
        </h2>
        <ul>
          {whyItems.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-start gap-5 py-5"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span
                className="font-display leading-none flex-shrink-0"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  WebkitTextStroke: '1.5px var(--primary)',
                  color: 'transparent',
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm lg:text-base leading-relaxed pt-1" style={{ color: 'var(--text-muted)' }}>
                {item}
              </span>
            </motion.li>
          ))}
        </ul>
        <div style={{ borderTop: '1px solid var(--border)' }} />
      </motion.div>

      {/* Direct shortcuts */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
      >
        <div className="text-xs font-bold uppercase tracking-[0.2em] mb-5" style={{ color: 'var(--text-subtle)' }}>
          {t('shortcuts_title')}
        </div>
        <div className="flex flex-col gap-3">
          {shortcuts.map(({ key, href, icon: Icon, label, meta, external }, i) => (
            <motion.a
              key={key}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
              className="card card-glass group flex items-center gap-4 p-4"
            >
              <span
                className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                style={{
                  background: 'var(--primary-glow)',
                  color: 'var(--primary)',
                  clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                }}
              >
                <Icon size={17} />
              </span>
              <span className="text-sm font-semibold truncate" style={{ color: 'var(--text)' }}>
                {label}
              </span>
              <span
                className="ml-auto text-[10px] font-bold uppercase tracking-widest flex-shrink-0"
                style={{ color: 'var(--text-subtle)' }}
              >
                {meta}
              </span>
            </motion.a>
          ))}

          <motion.a
            href="#book"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + shortcuts.length * 0.06 }}
            className="btn-primary flex items-center gap-4 px-5 py-4 mt-1"
            data-magnetic
            data-magnetic-strength="0.2"
          >
            <Calendar size={17} />
            <span>{t('book_call')}</span>
            <span className="ml-auto flex items-center gap-1 text-[10px] tracking-widest opacity-80">
              {tBooking('shortcut_meta')} <ArrowDown size={12} />
            </span>
          </motion.a>
        </div>
      </motion.div>
    </div>
  )
}

// ── Hours ticker ──────────────────────────────────────────────────────────────

export function ContactTicker() {
  const t = useTranslations('contactPage')

  return (
    <section
      className="relative py-5 overflow-hidden marquee-strip"
      style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--accent) 100%)' }}
    >
      <div className="absolute inset-0 dot-bg opacity-20 pointer-events-none" />
      <div
        className="relative animate-marquee flex w-max items-center gap-8 pr-8 font-display text-white"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1 }}
      >
        {/* Repeated so the -50% marquee loops without a visible seam. */}
        {[0, 1, 2, 3].map((pass) => (
          <Fragment key={pass}>
            <span>{t('ticker_days')}</span>
            <span className="opacity-30">/</span>
            <span>{t('ticker_hours')}</span>
            <span className="opacity-30">/</span>
            <span>{t('ticker_zone')}</span>
            <span className="opacity-30">/</span>
          </Fragment>
        ))}
      </div>
    </section>
  )
}

// ── Offices ───────────────────────────────────────────────────────────────────

export function ContactOffices() {
  const t = useTranslations('contactPage')

  const offices = [
    {
      name: 'DOUALA',
      address: t('office_douala_address'),
      hours: t('office_douala_hours'),
      hq: true,
      image: 'https://images.unsplash.com/photo-1541888042456-7876fedf3b3b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'YAOUNDÉ',
      address: t('office_yaounde_address'),
      hours: t('office_yaounde_hours'),
      hq: false,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="w-8 h-px" style={{ background: 'var(--primary)' }} />
          <h2
            className="font-display leading-none"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--text)' }}
          >
            {t('offices_title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offices.map((o, i) => (
            <motion.article
              key={o.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="card card-glass group overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={o.image}
                  alt={o.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, var(--card-bg) 0%, transparent 75%)' }}
                />
                {o.hq && (
                  <div
                    className="absolute top-4 right-4 flex items-center gap-2 text-[10px] font-bold tracking-widest px-3 py-1.5 text-white"
                    style={{
                      background: 'var(--primary)',
                      clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {t('hq_badge')}
                  </div>
                )}
              </div>

              <div className="relative p-8 md:p-10 -mt-16">
                <h3
                  className="font-display leading-[0.85] mb-8"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3.5rem, 9vw, 6rem)',
                    WebkitTextStroke: '2px var(--primary)',
                    color: 'transparent',
                  }}
                >
                  {o.name}
                </h3>
                <div className="space-y-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                    <p>
                      {o.address}
                      <br />
                      {t('country')}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                    <p>{o.hours}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Signal metrics ────────────────────────────────────────────────────────────

export function ContactMetrics() {
  const t = useTranslations('contactPage')

  const metrics: { n: string | null; label: string }[] = [
    { n: '4h', label: t('metric_response_time') },
    { n: '100%', label: t('metric_response_rate') },
    { n: null, label: t('metric_free_consult') },
    { n: null, label: t('metric_detailed_quote') },
  ]

  return (
    <section className="relative py-20 overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="card card-glass p-6 md:p-8 flex flex-col items-center text-center"
            >
              <span
                className="font-display leading-none text-gradient flex items-center justify-center"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', minHeight: '1em' }}
              >
                {m.n ?? <Check className="w-[0.8em] h-[0.8em]" strokeWidth={3} style={{ color: 'var(--primary)' }} />}
              </span>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest mt-4" style={{ color: 'var(--text-subtle)' }}>
                {m.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
