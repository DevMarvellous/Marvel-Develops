import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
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
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-gray-white overscroll-none">
      <Navbar />
      <main className="flex-1 min-h-0 pt-[72px] sm:pt-[84px] pb-2 sm:pb-5 px-2 sm:px-6 lg:px-8 flex flex-col">
        <PersonalAiChatClient />
      </main>
    </div>
  )
}
