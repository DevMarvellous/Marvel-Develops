import type { Metadata } from 'next'
import { AdLandingClient } from '@/components/start/AdLandingClient'

export const metadata: Metadata = {
  title: 'Start Your Project — Marvel Develops (Marvellous Adepoju)',
  description:
    'Book a free 15-minute consultation with Marvellous Adepoju to build custom client portals, automate WhatsApp workflows, or launch a fast website.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function StartAdLandingPage() {
  return <AdLandingClient />
}
