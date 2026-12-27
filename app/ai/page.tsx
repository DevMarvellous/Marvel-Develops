import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PersonalAiChatClient } from '@/components/ai/PersonalAiChatClient'

export const metadata: Metadata = {
  title: 'Ask Marvel AI — Chat With Marvellous Adepoju’s Personal AI',
  description:
    'Chat with Marvel AI to learn about Marvellous Adepoju — Founder of Brandsor, independent software engineer, and Tech, AI & Business Creator.',
  alternates: { canonical: '/ai' },
}

export default function PersonalAiPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-white pt-24 sm:pt-28 pb-12 px-3 sm:px-6 lg:px-8">
        <PersonalAiChatClient />
      </main>
      <Footer />
    </>
  )
}
