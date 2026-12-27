import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LinkedInOptimizerClient } from '@/components/tools/LinkedInOptimizerClient'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free AI LinkedIn Profile & Bio Optimizer — Marvel Develops',
  description:
    'Upload your 2-click LinkedIn Save-to-PDF profile or paste your Headline & About bio to get a /100 conversion score, buyer-clarity fixes, and plain-English headline + bio rewrites.',
  alternates: { canonical: '/tools/linkedin-optimizer' },
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Marvel Develops AI LinkedIn Profile Optimizer',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  url: 'https://marveldevelops.com/tools/linkedin-optimizer',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function LinkedInOptimizerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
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
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-navy-deep">
              AI LinkedIn Profile &amp; Bio Optimizer
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-mid leading-relaxed">
              Paste your Headline &amp; About section—or upload your official 2-click LinkedIn
              &ldquo;Save to PDF&rdquo; export—for an instant conversion score and sharper rewrites.
            </p>
          </div>

          <LinkedInOptimizerClient />
        </div>
      </main>

      <Footer />
    </div>
  )
}
