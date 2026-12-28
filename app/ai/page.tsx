import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PersonalAiChatClient } from '@/components/ai/PersonalAiChatClient'

export const metadata: Metadata = {
  title: 'Ask Marvel AI — Chat With Marvellous Adepoju’s Personal AI',
  description:
    'Chat with Marvel AI to learn about Marvellous Adepoju — Founder of Brandsor, independent software engineer, and Tech, AI & Business Creator.',
  alternates: { canonical: '/ai' },
  openGraph: {
    title: 'Ask Marvel AI — Marvellous Adepoju',
    description:
      'Chat with Marvellous Adepoju’s personal AI about his builds, Brandsor, free tools, and story.',
    url: 'https://marveldevelops.com/ai',
    type: 'website',
    images: [
      {
        url: 'https://marveldevelops.com/og-ai.png?v=2',
        width: 1200,
        height: 630,
        alt: 'Ask Marvel AI — Marvellous Adepoju Personal AI Twin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ask Marvel AI — Marvellous Adepoju',
    description:
      'Chat with Marvellous Adepoju’s personal AI about his builds, Brandsor, free tools, and story.',
    images: ['https://marveldevelops.com/og-ai.png?v=2'],
  },
}

export default function PersonalAiPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-white pt-20 sm:pt-24 pb-6 sm:pb-10 px-2.5 sm:px-6 lg:px-8">
        <PersonalAiChatClient />
      </main>
      <Footer />
    </>
  )
}
