import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
import { ContactForm } from './contact-form'
import {
  ContactHero,
  ContactAside,
  ContactTicker,
  ContactOffices,
  ContactMetrics,
} from './contact-client'
import { BookingInline } from '@/components/booking/booking-inline'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contactPage' })
  return pageMetadata({
    locale,
    path: '/contact',
    title: t('meta_title'),
    description: t('meta_description'),
  })
}

export default async function ContactPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <Navbar isLoggedIn={!!user} />
      <main>
        <ContactHero />

        {/* Form + meta column */}
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
              <div className="lg:col-span-5">
                <ContactAside />
              </div>
            </div>
          </div>
        </section>

        <BookingInline />

        <ContactTicker />
        <ContactOffices />
        <ContactMetrics />
      </main>
      <Footer />
    </>
  )
}
