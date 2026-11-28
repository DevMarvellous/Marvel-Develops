'use client'

import Link from 'next/link'
import { Flame, ArrowRight } from 'lucide-react'
import type { NewsArticle } from '@/lib/news'

interface BreakingNewsTickerProps {
  articles: NewsArticle[]
}

export function BreakingNewsTicker({ articles }: BreakingNewsTickerProps) {
  if (!articles || articles.length === 0) return null

  const topNews = articles[0]

  return (
    <div className="border-b border-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[var(--container-max)] items-center gap-3 px-[var(--container-pad-mobile)] py-2.5 lg:px-[var(--container-pad-desktop)]">
        {/* Pulsing Badge */}
        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-red-700">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
          </span>
          <Flame className="h-3 w-3 text-red-600" />
          <span>Breaking Tech</span>
        </div>

        {/* Ticker Content */}
        <Link
          href={`/news/${topNews.slug}`}
          className="group flex flex-1 items-center justify-between overflow-hidden text-xs font-medium text-navy-deep hover:text-royal-blue transition-colors"
        >
          <span className="truncate">{topNews.title}</span>
          <span className="hidden items-center gap-1 font-mono text-[11px] text-text-muted group-hover:text-royal-blue sm:flex ml-3 shrink-0">
            <span>Read full story</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>
    </div>
  )
}
