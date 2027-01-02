import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MotionStudioClient } from '@/components/tools/MotionStudioClient'

export const metadata: Metadata = {
  title: 'LinkedIn Moving Image & GIF Studio — Marvel Develops',
  description:
    'Create crisp, coded moving infographics and convert short videos into under-5MB infinite-loop LinkedIn GIFs (no play button, 100% free in your browser).',
  alternates: { canonical: '/tools/motion-studio' },
}

export default function MotionStudioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B192C] pt-24 pb-16 text-white">
        <MotionStudioClient />
      </main>
      <Footer />
    </>
  )
}
