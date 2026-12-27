import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LinkedInWrappedClient } from '@/components/tools/LinkedInWrappedClient'
import { ArrowLeft, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free LinkedIn Wrapped Generator — Marvel Develops',
  description:
    'Turn your LinkedIn analytics export (.xlsx or .csv) into a custom, shareable LinkedIn Wrapped card or moving video with your exact date range and photo—100% free and private in your browser.',
  alternates: { canonical: '/wrapped' },
  openGraph: {
    title: 'Free LinkedIn Wrapped Generator — Marvel Develops',
    description:
      'Upload your LinkedIn analytics export, add your photo, pick a custom theme, and download an HD Wrapped card in seconds.',
    url: 'https://marveldevelops.com/wrapped',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'LinkedIn Wrapped Generator' }],
  },
}

export default function LinkedInWrappedPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)] space-y-8">
          <div className="space-y-3 max-w-3xl">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-mid hover:text-royal-blue"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Free Tools
            </Link>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-royal-blue/25 bg-royal-blue/10 px-3 py-1 font-mono text-xs font-bold text-royal-blue">
                <Sparkles className="h-3.5 w-3.5" />
                100% Private · Runs Locally in Your Browser
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-navy-deep">
              LinkedIn Wrapped Generator
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-mid leading-relaxed">
              Upload your LinkedIn analytics export for any date range, add your portrait photo, pick
              a theme, and download a crisp HD card or moving video ready to post on LinkedIn.
            </p>
          </div>

          <LinkedInWrappedClient />
        </div>
      </main>

      <Footer />
    </div>
  )
}
