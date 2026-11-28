'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Clock, Calendar, ArrowUpRight, Flame, Sparkles } from 'lucide-react'
import type { NewsArticle } from '@/lib/news'

interface NewsCardProps {
  article: NewsArticle
  variant?: 'hero' | 'compact' | 'standard'
}

export function NewsCard({ article, variant = 'standard' }: NewsCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  if (variant === 'hero') {
    return (
      <article className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep lg:col-span-7 lg:h-full">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 650px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent lg:hidden" />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              {article.breaking && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md">
                  <Flame className="h-3.5 w-3.5" />
                  Breaking
                </span>
              )}
              <span className="rounded-full bg-navy-deep/90 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur">
                {article.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 lg:col-span-5 lg:p-8">
            <div className="flex items-center gap-3 text-xs text-text-muted font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-deep transition-colors duration-200 group-hover:text-royal-blue sm:text-3xl">
              <Link href={`/news/${article.slug}`} className="focus:outline-none">
                {article.title}
              </Link>
            </h2>

            <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted line-clamp-3">
              {article.headlineSummary}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <div className="flex items-center gap-2.5">
                <div className="relative h-7 w-7 overflow-hidden rounded-full bg-navy">
                  <Image src={article.author.avatar} alt={article.author.name} fill className="object-cover" />
                </div>
                <span className="font-sans text-xs font-semibold text-navy-deep">
                  {article.author.name}
                </span>
              </div>

              <Link
                href={`/news/${article.slug}`}
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-royal-blue group-hover:underline"
              >
                <span>Read Story</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    )
  }

  if (variant === 'compact') {
    return (
      <article className="group flex gap-4 border-b border-border/80 pb-4 last:border-b-0 last:pb-0">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-navy-deep">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase text-royal-blue">
                {article.category}
              </span>
              <span className="text-[10px] text-text-muted">&bull;</span>
              <span className="font-mono text-[10px] text-text-muted">{article.readTime}</span>
            </div>
            <h4 className="mt-1 font-display text-sm font-bold text-navy-deep line-clamp-2 transition-colors group-hover:text-royal-blue">
              <Link href={`/news/${article.slug}`}>{article.title}</Link>
            </h4>
          </div>

          <span className="font-mono text-[10px] text-text-muted mt-1">{formattedDate}</span>
        </div>
      </article>
    )
  }

  // Standard Magazine Card
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal-blue/30 hover:shadow-lg">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-deep">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {article.breaking && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white shadow-sm">
              <Flame className="h-3 w-3" />
              Breaking
            </span>
          )}
          <span className="rounded-full bg-navy-deep/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur">
            {article.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
            <span>{formattedDate}</span>
            <span>&bull;</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-navy-deep transition-colors duration-200 group-hover:text-royal-blue line-clamp-2">
            <Link href={`/news/${article.slug}`}>{article.title}</Link>
          </h3>

          <p className="mt-2 font-sans text-xs leading-relaxed text-text-muted line-clamp-3">
            {article.headlineSummary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3">
          <span className="font-sans text-xs text-text-muted font-medium">{article.author.name}</span>
          <Link
            href={`/news/${article.slug}`}
            className="inline-flex items-center gap-1 font-mono text-xs font-bold text-royal-blue group-hover:underline"
          >
            <span>Read</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
