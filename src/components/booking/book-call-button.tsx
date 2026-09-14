'use client'

import type { ComponentProps, MouseEvent } from 'react'
import { CalendarDays } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { CAL_BOOKING_URL, CAL_LINK, CAL_NAMESPACE, CAL_ORIGIN, calEmbedConfig } from './cal-config'
import { useCalBooking } from './use-cal-booking'

type Props = ComponentProps<'button'>

/**
 * Opens the free-consultation booking in a Cal.com popup.
 *
 * Styling is entirely the caller's, so it can stand in for any existing CTA.
 * Without children it renders the default "book a free call" label.
 */
export function BookCallButton({ children, className = '', onClick, ...rest }: Props) {
  const t = useTranslations('booking')
  const { theme, ready } = useCalBooking()

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    onClick?.(e)
    // Cal's delegated click listener opens the popup once the namespace exists;
    // until then (or if the script never loads) go to the booking page.
    if (!ready) window.open(CAL_BOOKING_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-origin={CAL_ORIGIN}
      data-cal-config={JSON.stringify(calEmbedConfig(theme))}
      // Cal reads `data-cal-link` from the exact click target, not its
      // ancestors — children must not intercept the click.
      className={`${className} [&_*]:pointer-events-none`}
      onClick={handleClick}
      {...rest}
    >
      {children ?? (
        <>
          <CalendarDays size={16} />
          {t('button')}
        </>
      )}
    </button>
  )
}
