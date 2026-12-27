import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PublicInvoiceGeneratorClient } from '@/components/tools/PublicInvoiceGeneratorClient'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Invoice & Receipt PDF Generator (Naira, USD, GBP, EUR) — Marvel Develops',
  description:
    'Generate clean client invoices and payment receipts in Naira (₦), USD ($), GBP (£), or EUR (€) with live A4 preview, optional logo upload, and instant PDF print—no account required.',
  alternates: { canonical: '/tools/invoice-generator' },
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Marvel Develops Free Invoice & Receipt PDF Generator',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  url: 'https://marveldevelops.com/tools/invoice-generator',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function PublicInvoiceGeneratorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)] space-y-8">
          <div className="no-print space-y-3 max-w-3xl">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-mid hover:text-royal-blue"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Free Tools
            </Link>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-navy-deep">
              Free Invoice &amp; Receipt PDF Studio
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-mid leading-relaxed">
              Build crisp invoices or receipts in Naira (₦), USD ($), GBP (£), or EUR (€) and save as
              PDF in one click—zero signup, zero watermarks.
            </p>
          </div>

          <PublicInvoiceGeneratorClient />
        </div>
      </main>

      <Footer />
    </div>
  )
}
