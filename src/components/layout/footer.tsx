'use client'

import { Fragment, useState } from 'react'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { ORG } from '@/lib/seo'

function LanguageSwitcher() {
  const locale = useLocale()
  const pathname = usePathname()

  return (
    <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest">
      {routing.locales.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && <span style={{ color: 'var(--border)' }}>|</span>}
          <Link
            href={pathname}
            locale={l}
            className="px-2 py-1 transition-opacity"
            style={{
              color: locale === l ? 'var(--primary)' : 'var(--text-subtle)',
              opacity: locale === l ? 1 : 0.5,
              borderBottom: locale === l ? '1.5px solid var(--primary)' : '1.5px solid transparent',
            }}
          >
            {l.toUpperCase()}
          </Link>
        </Fragment>
      ))}
    </div>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-sm flex items-center gap-1 group transition-opacity hover:opacity-60"
      style={{ color: 'var(--text-muted)' }}
    >
      {label}
      <ArrowUpRight
        size={11}
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: 'var(--primary)' }}
      />
    </Link>
  )
}

export function Footer() {
  const t = useTranslations('footer')
  const [nameHovered, setNameHovered] = useState(false)

  const legalLinks = t.raw('legal_links') as string[]
  const legalHrefs = [
    '/legal/mentions-legales',
    '/legal/confidentialite',
    '/legal/cgv',
  ]

  // Labels come from `footer.company_items` / `footer.services_items`, keyed by
  // item rather than positional so a reordering can't desync them.
  const navColumns = [
    {
      title: t('company_title'),
      items: [
        { label: t('company_items.about'),    href: '/a-propos' },
        { label: t('company_items.team'),     href: '/equipe' },
        { label: t('company_items.careers'),  href: '/carrieres' },
        { label: t('company_items.insights'), href: '/insights' },
        { label: t('company_items.contact'),  href: '/contact' },
      ],
    },
    {
      title: t('services_title'),
      items: [
        { label: t('services_items.website'),  href: '/services/creation-sites-web' },
        { label: t('services_items.software'), href: '/services/logiciels-applications' },
        { label: t('services_items.hosting'),  href: '/services/hebergement-gestion' },
        { label: t('services_items.ads'),      href: '/services/publicite-en-ligne' },
        { label: t('services_items.seo'),      href: '/services/visibilite-google' },
        { label: t('services_items.branding'), href: '/services/logo-identite-marque' },
        { label: t('services_items.content'),  href: '/services/creation-contenus' },
      ],
    },
    {
      title: t('legal_title'),
      items: legalLinks.map((label, i) => ({ label, href: legalHrefs[i] })),
    },
  ]

  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>

      {/* ── Giant brand name ── */}
      <div style={{ borderBottom: '1px solid var(--border)', overflow: 'hidden' }}>
        <Link
          href="/"
          className="block"
          onMouseEnter={() => setNameHovered(true)}
          onMouseLeave={() => setNameHovered(false)}
        >
          <motion.div
            animate={{ x: nameHovered ? 10 : 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="px-4 sm:px-8 pt-10 pb-6"
          >
            <h2
              className="font-display leading-[0.82] tracking-tight select-none"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(4.5rem, 18vw, 15rem)' }}
            >
              <span
                style={{
                  color: nameHovered ? 'var(--primary)' : 'var(--text)',
                  transition: 'color 0.4s ease',
                }}
              >
                OVER
              </span>
              <span style={{ color: 'var(--primary)' }}>BRAND</span>
            </h2>
          </motion.div>
        </Link>
      </div>

      {/* ── Footer body ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: 'var(--text-muted)' }}>
              {t('tagline')}
            </p>
            <div className="space-y-3">
              <a
                href={`mailto:${ORG.email}`}
                className="flex items-center gap-3 text-sm group transition-opacity hover:opacity-60"
                style={{ color: 'var(--text-muted)' }}
              >
                <Mail size={13} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                {ORG.email}
              </a>
              {ORG.phones.map((p) => (
                <a
                  key={p.e164}
                  href={`tel:${p.e164}`}
                  className="flex items-center gap-3 text-sm group transition-opacity hover:opacity-60"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Phone size={13} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  {p.display}
                  <span className="text-xs" style={{ color: 'var(--text-subtle)' }}>{p.region}</span>
                </a>
              ))}
              <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={13} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                {t('hq_address')}, {t('hq_country')}
              </div>
            </div>
          </div>

          {/* Company · Services · Legal */}
          {navColumns.map((col, i) => (
            <div key={col.title} className={i === 1 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] mb-5" style={{ color: 'var(--text-subtle)' }}>
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-subtle)' }}>{t('copyright')}</p>

          {/* Language switcher */}
          <LanguageSwitcher />

          <p className="text-xs" style={{ color: 'var(--text-subtle)' }}>{t('made_by')}</p>
        </div>
      </div>
    </footer>
  )
}
