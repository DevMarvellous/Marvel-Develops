import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EventRegistrationClient } from '@/components/events/EventRegistrationClient'

export const metadata: Metadata = {
  title: 'Live Workshops & Webinars — Marvel Develops',
  description:
    'Join free live workshops and webinars hosted by Marvellous Adepoju on business automation, WhatsApp systems, AI workflows, and custom web apps.',
  alternates: {
    canonical: '/events',
  },
  openGraph: {
    title: 'Live Workshops & Webinars | Marvel Develops',
    description:
      'Join free live workshops and webinars hosted by Marvellous Adepoju on business automation, WhatsApp systems, AI workflows, and custom web apps.',
    url: 'https://marveldevelops.com/events',
    type: 'website',
  },
}

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 lg:pt-36">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
          <EventRegistrationClient />
        </div>
      </main>
      <Footer />
    </>
  )
}
