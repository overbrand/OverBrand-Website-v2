'use client'

import { useId, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import {
  AlertCircle,
  ArrowUpRight,
  Building,
  CalendarDays,
  Check,
  CheckCircle,
  Mail,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const CHIP_CLIP = 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)'

// ── Floating-label field (same idiom as the home contact section) ─────────────

function FloatingField({
  label,
  icon: Icon,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  multiline,
  alwaysFloat,
}: {
  label: string
  icon: React.ElementType
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  multiline?: boolean
  /** Inputs that always render their own content (e.g. `type="date"`). */
  alwaysFloat?: boolean
}) {
  const id = useId()
  const [focused, setFocused] = useState(false)
  const active = alwaysFloat || focused || value.length > 0

  const inputClass =
    'w-full bg-transparent outline-none text-sm pt-6 pb-2 pr-4 pl-10 transition-all placeholder:text-[color:var(--text-subtle)] placeholder:opacity-0 focus:placeholder:opacity-100'
  const style: React.CSSProperties = { color: 'var(--text)', fontFamily: 'var(--font-sans)' }

  return (
    <div className="relative">
      <div
        className="relative overflow-hidden transition-all duration-300"
        style={{
          background: 'var(--surface)',
          border: `1px solid ${focused ? 'var(--primary)' : 'var(--border)'}`,
          boxShadow: focused ? '0 0 0 3px var(--primary-glow)' : 'none',
        }}
      >
        {/* Animated accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px]"
          style={{ background: 'var(--primary)' }}
          animate={{ width: focused ? '100%' : '0%' }}
          transition={{ duration: 0.3 }}
        />

        <div
          className="absolute left-3 pointer-events-none"
          style={multiline ? { top: '18px' } : { top: '50%', transform: 'translateY(-50%)' }}
        >
          <Icon
            size={15}
            className="transition-colors duration-200"
            style={{ color: focused ? 'var(--primary)' : 'var(--text-subtle)' }}
          />
        </div>

        <motion.label
          htmlFor={id}
          className="absolute left-10 pointer-events-none font-medium select-none"
          initial={false}
          animate={
            active
              ? { top: '6px', y: '0%', fontSize: '10px', color: 'var(--primary)' }
              : { top: multiline ? '14px' : '50%', y: multiline ? '0%' : '-50%', fontSize: '13px', color: 'var(--text-subtle)' }
          }
          transition={{ duration: 0.2 }}
          style={{ letterSpacing: '0.04em' }}
        >
          {label}
        </motion.label>

        {multiline ? (
          <textarea
            id={id}
            required={required}
            rows={6}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`${inputClass} resize-none`}
            style={style}
          />
        ) : (
          <input
            id={id}
            type={type}
            required={required}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={inputClass}
            style={style}
          />
        )}
      </div>
    </div>
  )
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <legend className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-subtle)' }}>
      {children}
    </legend>
  )
}

// ── Form ──────────────────────────────────────────────────────────────────────

export function ContactForm() {
  const t = useTranslations('contactForm')
  const PROJECT_TYPES = t.raw('project_types') as string[]
  const BUDGETS = t.raw('budgets') as string[]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [budget, setBudget] = useState('')
  const [projectTypes, setProjectTypes] = useState<string[]>([])
  const [deadline, setDeadline] = useState('')
  const [message, setMessage] = useState('')
  const [gdpr, setGdpr] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const toggleType = (type: string) => {
    setProjectTypes((prev) => (prev.includes(type) ? prev.filter((p) => p !== type) : [...prev, type]))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!gdpr) {
      setErrorMsg(t('error_gdpr'))
      setStatus('error')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    const composedMessage = [
      projectTypes.length ? t('email_project_types', { types: projectTypes.join(', ') }) : '',
      deadline ? t('email_deadline', { deadline }) : '',
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          company: company || undefined,
          budget: budget || undefined,
          message: composedMessage,
        }),
      })
      if (!res.ok) {
        // The API's `error` field is an English developer string; show a
        // translated message keyed by status instead.
        setStatus('error')
        setErrorMsg(res.status === 400 ? t('error_missing_fields') : t('error_server'))
        return
      }
      setStatus('sent')
      setName(''); setEmail(''); setCompany(''); setPhone('')
      setBudget(''); setProjectTypes([]); setDeadline(''); setMessage(''); setGdpr(false)
    } catch {
      setStatus('error')
      setErrorMsg(t('error_network'))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="card card-glass p-10 md:p-14 flex flex-col items-start justify-center min-h-[480px]"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
              className="w-16 h-16 flex items-center justify-center mb-8"
              style={{
                background: 'rgba(34,197,94,0.15)',
                border: '2px solid rgba(34,197,94,0.4)',
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
              }}
            >
              <CheckCircle size={32} style={{ color: '#22c55e' }} />
            </motion.div>
            <h2
              className="font-display leading-none mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text)' }}
            >
              {t('sent_title_1')}
              <br />
              <span style={{ color: 'var(--primary)' }}>{t('sent_title_2')}</span>
            </h2>
            <p className="text-sm md:text-base max-w-md leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('sent_body')}
            </p>
            <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-10 text-xs px-6 py-3">
              {t('sent_again')}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FloatingField label={t('label_name')} placeholder={t('ph_name')} icon={User} value={name} onChange={setName} required />
              <FloatingField label={t('label_email')} placeholder={t('ph_email')} icon={Mail} type="email" value={email} onChange={setEmail} required />
              <FloatingField label={t('label_company')} placeholder={t('ph_company')} icon={Building} value={company} onChange={setCompany} />
              <FloatingField label={t('label_phone')} placeholder={t('ph_phone')} icon={Phone} type="tel" value={phone} onChange={setPhone} />
            </div>

            {/* Budget — single choice, native radios keep `required` validation */}
            <fieldset>
              <GroupLabel>{t('label_budget')}</GroupLabel>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => {
                  const selected = budget === b
                  return (
                    <label key={b} className="relative">
                      <input
                        type="radio"
                        name="budget"
                        checked={selected}
                        onChange={() => setBudget(b)}
                        required
                        className="peer sr-only"
                      />
                      <span
                        className="inline-block text-xs font-bold px-4 py-2 transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--primary)]"
                        style={{
                          background: selected ? 'var(--primary)' : 'transparent',
                          color: selected ? 'white' : 'var(--text-muted)',
                          border: `1px solid ${selected ? 'var(--primary)' : 'var(--border)'}`,
                          clipPath: CHIP_CLIP,
                        }}
                      >
                        {b}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            {/* Project types — multi-select */}
            <fieldset>
              <GroupLabel>{t('label_types')}</GroupLabel>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => {
                  const active = projectTypes.includes(type)
                  return (
                    <motion.button
                      key={type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleType(type)}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 transition-all duration-200"
                      style={{
                        background: active ? 'var(--primary-glow)' : 'transparent',
                        color: active ? 'var(--primary)' : 'var(--text-muted)',
                        border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                        clipPath: CHIP_CLIP,
                      }}
                    >
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.span
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 'auto', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            className="inline-flex overflow-hidden"
                          >
                            <Check size={12} strokeWidth={3} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {type}
                    </motion.button>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FloatingField label={t('label_deadline')} icon={CalendarDays} type="date" value={deadline} onChange={setDeadline} alwaysFloat />
            </div>

            <FloatingField
              label={t('label_message')}
              placeholder={t('ph_message')}
              icon={MessageSquare}
              value={message}
              onChange={setMessage}
              required
              multiline
            />

            {/* GDPR consent */}
            <label className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <input
                type="checkbox"
                checked={gdpr}
                onChange={(e) => setGdpr(e.target.checked)}
                required
                className="peer sr-only"
              />
              <span
                className="mt-0.5 w-5 h-5 flex-shrink-0 flex items-center justify-center transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--primary)]"
                style={{
                  background: gdpr ? 'var(--primary)' : 'var(--surface)',
                  border: `1px solid ${gdpr ? 'var(--primary)' : 'var(--border-strong)'}`,
                }}
              >
                <AnimatePresence>
                  {gdpr && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex">
                      <Check size={13} strokeWidth={3} className="text-white" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              {t('gdpr')}
            </label>

            <AnimatePresence>
              {status === 'error' && errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="alert"
                  className="flex items-center gap-2 text-sm p-3"
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444' }}
                >
                  <AlertCircle size={16} className="flex-shrink-0" />
                  {errorMsg}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full text-xs py-4 flex items-center justify-center gap-2 disabled:opacity-70"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              data-magnetic
            >
              {status === 'sending' ? (
                <>
                  <motion.div
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                  {t('sending')}
                </>
              ) : (
                <>
                  {t('submit')}
                  <ArrowUpRight size={15} />
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
