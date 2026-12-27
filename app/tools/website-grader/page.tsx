import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WebsiteGraderClient } from '@/components/tools/WebsiteGraderClient'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Website SEO & AI-Search (llms.txt) Grader — Marvel Develops',
  description:
    'Scan any live website in seconds to check speed, Google & Bing meta tags, WhatsApp/LinkedIn preview cards, Schema.org markup, robots.txt, and ChatGPT/Perplexity llms.txt readiness.',
  alternates: { canonical: '/tools/website-grader' },
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Marvel Develops Website SEO & AI-Search Grader',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Any',
  url: 'https://marveldevelops.com/tools/website-grader',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function WebsiteGraderPage() {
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
              Website SEO &amp; AI-Search Grader
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-mid leading-relaxed">
              Paste your website URL to run 10 live checks across Google SEO, mobile speed,
              WhatsApp/LinkedIn share cards, Schema markup, and AI search (<code>llms.txt</code>).
            </p>
          </div>

          <WebsiteGraderClient />
        </div>
      </main>

      <Footer />
    </div>
  )
}
