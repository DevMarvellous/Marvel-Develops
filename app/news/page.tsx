import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { getAllNewsStories, getTrendingNewsStories, getBreakingNewsStories } from '@/lib/server/news-store'
import { BreakingNewsTicker } from '@/components/news/BreakingNewsTicker'
import { NewsFilterFeed } from '@/components/news/NewsFilterFeed'
import { Radio, Newspaper, TrendingUp, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tech News — Breaking African & Global Tech Headlines | Marvel Develops',
  description:
    'Live coverage of Nigerian & African tech startups, venture funding, fintech regulations, telecom infrastructure, and artificial intelligence breakthroughs.',
  alternates: {
    canonical: '/news',
  },
  openGraph: {
    title: 'Marvel Develops Tech News — African & Global Headlines',
    description:
      'Live coverage of Nigerian & African tech startups, venture funding, fintech regulations, and AI breakthroughs.',
    url: 'https://marveldevelops.com/news',
    type: 'website',
  },
}

export default function NewsIndexPage() {
  const allArticles = getAllNewsStories()
  const trending = getTrendingNewsStories()
  const breaking = getBreakingNewsStories()


  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 lg:pt-36">
        {/* Breaking News Ticker */}
        {breaking.length > 0 && <BreakingNewsTicker articles={breaking} />}

        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] pt-8 lg:px-[var(--container-pad-desktop)]">
          {/* News Portal Header */}
          <header className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-royal-blue/20 bg-royal-blue/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-royal-blue">
              <Newspaper className="h-3.5 w-3.5" />
              Marvel Develops Newsroom
            </div>

            <h1 className="font-display text-[clamp(32px,5vw,52px)] font-black leading-[1.08] tracking-tight text-navy-deep">
              African tech, startups &amp; infrastructure news.
            </h1>

            <p className="mt-3 font-sans text-base leading-relaxed text-text-muted md:text-lg">
              Daily coverage of venture capital rounds, Central Bank fintech regulations, satellite connectivity, and indigenous AI innovation.
            </p>

            {/* Credibility highlights */}
            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border/70 pt-4 text-xs font-mono text-text-muted">
              <div className="flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-red-600 animate-pulse" />
                <span>Live Editorial Desk</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-royal-blue" />
                <span>Fintech &amp; Market Intelligence</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>Zero Clickbait Standards</span>
              </div>
            </div>
          </header>

          {/* Interactive News Feed & Ad Placements */}
          <NewsFilterFeed articles={allArticles} trending={trending} />
        </div>
      </main>

      <Footer />
    </>
  )
}
