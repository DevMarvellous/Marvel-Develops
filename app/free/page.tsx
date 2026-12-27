import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MARVEL_FREE_GIFTS } from '@/lib/free-gifts-data'
import { ArrowUpRight, Gift } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Downloads, Skills & Workflow Kits — Marvel Develops',
  description:
    'Compact, practical free downloads by Marvellous Adepoju: curated AI Builder Skills, Google & AI Search (llms.txt) starter code, importable n8n workflow JSON, and Nano Banana visual prompts.',
  alternates: { canonical: '/free' },
}

export default function FreeGiftsHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)] space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-royal-blue/25 bg-royal-blue/10 px-3.5 py-1 font-mono text-xs font-bold text-royal-blue">
              <Gift className="h-3.5 w-3.5" />
              Compact Free Downloads · Instant On-Site Access
            </span>
            <h1 className="font-display text-4xl font-black tracking-tight text-navy-deep sm:text-5xl">
              Practical kits, workflows &amp; skill packs you can use in 5 minutes.
            </h1>
            <p className="font-sans text-base sm:text-lg text-text-mid leading-relaxed">
              No 50-page filler ebooks. Pick any resource below, enter your email once, and download
              the real file immediately right on the page.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {MARVEL_FREE_GIFTS.map((gift) => (
              <article
                key={gift.slug}
                className="group flex flex-col justify-between gap-6 rounded-3xl border border-border bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-royal-blue/40"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-royal-blue-soft px-3 py-1 font-mono text-xs font-bold text-royal-blue">
                      {gift.badge}
                    </span>
                    <span className="font-mono text-xs text-text-muted">{gift.formatLabel}</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-navy-deep">
                    {gift.title}
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-text-mid leading-relaxed">
                    {gift.shortDescription}
                  </p>
                </div>

                <Link
                  href={`/free/${gift.slug}`}
                  className="inline-flex items-center gap-2 self-start rounded-full bg-navy-deep px-5 py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-royal-blue"
                >
                  Get Free Download
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
