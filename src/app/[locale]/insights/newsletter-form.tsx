'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowUpRight, Check, Mail } from 'lucide-react'

// Extracted from the Insights page: the form needs an event handler, which a
// Server Component cannot pass down. Confirmation is client-only (no API call).
export function NewsletterForm() {
  const t = useTranslations('newsletter')
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [focused, setFocused] = useState(false)

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (!email) return
        setDone(true)
      }}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div
          className="relative flex-1 overflow-hidden transition-all duration-300"
          style={{
            background: 'var(--surface)',
            border: `1px solid ${focused ? 'var(--primary)' : 'var(--border)'}`,
            boxShadow: focused ? '0 0 0 3px var(--primary-glow)' : 'none',
          }}
        >
          <motion.div
            className="absolute bottom-0 left-0 h-[2px]"
            style={{ background: 'var(--primary)' }}
            animate={{ width: focused ? '100%' : '0%' }}
            transition={{ duration: 0.3 }}
          />
          <Mail
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200"
            style={{ color: focused ? 'var(--primary)' : 'var(--text-subtle)' }}
          />
          <input
            type="email"
            required
            value={email}
            disabled={done}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={t('placeholder')}
            aria-label={t('email_label')}
            className="w-full bg-transparent outline-none text-sm py-4 pl-10 pr-4 placeholder:text-[color:var(--text-subtle)] disabled:opacity-60"
            style={{ color: 'var(--text)', fontFamily: 'var(--font-sans)' }}
          />
        </div>

        <motion.button
          type="submit"
          disabled={done}
          className="btn-primary text-xs px-6 py-4 flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-80"
          whileHover={done ? undefined : { scale: 1.02 }}
          whileTap={done ? undefined : { scale: 0.98 }}
          data-magnetic
        >
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.span
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
              >
                {t('thanks')} <Check size={14} strokeWidth={3} />
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2"
              >
                {t('submit')} <ArrowUpRight size={14} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: done ? '#22c55e' : 'var(--text-subtle)' }}>
        {done && <Check size={12} strokeWidth={3} />}
        {done ? t('done') : t('frequency')}
      </div>
    </form>
  )
}
