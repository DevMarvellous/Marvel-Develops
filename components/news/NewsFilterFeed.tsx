'use client'

import { useState, useMemo } from 'react'
import { Search, Flame, Radio } from 'lucide-react'
import { NewsArticle, newsCategories, NewsCategory } from '@/lib/news'
import { NewsCard } from './NewsCard'
import { NewsAdSlot } from './NewsAdSlot'

interface NewsFilterFeedProps {
  articles: NewsArticle[]
  trending: NewsArticle[]
}

export function NewsFilterFeed({ articles, trending }: NewsFilterFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All News')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = selectedCategory === 'All News' || a.category === selectedCategory
      const matchSearch =
        search.trim() === '' ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.headlineSummary.toLowerCase().includes(search.toLowerCase()) ||
        a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      return matchCat && matchSearch
    })
  }, [articles, selectedCategory, search])

  const leadStory = articles[0]
  const isDefaultView = selectedCategory === 'All News' && search.trim() === ''

  return (
    <div className="space-y-12">
      {/* Category Pills & Search Bar */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-border pb-6">
        {/* Category Channels */}
        <div className="flex flex-wrap items-center gap-2">
          {newsCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-navy-deep text-white shadow-sm'
                  : 'bg-white text-text-muted hover:bg-gray-100 hover:text-navy-deep border border-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Live Search */}
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search news by company, sector..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-border bg-white py-2 pl-10 pr-4 font-sans text-xs text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Lead + Trending Sidebar (Only on default view) */}
      {isDefaultView && leadStory && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Hero Story */}
          <div className="lg:col-span-8">
            <NewsCard article={leadStory} variant="hero" />
          </div>

          {/* Trending Stories Column */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-xs">
            <div>
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <Flame className="h-4 w-4 text-red-600" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy-deep">
                  Trending Across Tech
                </h3>
              </div>

              <div className="mt-4 space-y-4">
                {trending.slice(0, 3).map((item) => (
                  <NewsCard key={item.slug} article={item} variant="compact" />
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <NewsAdSlot format="sidebar" />
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Sponsor / Ad Banner */}
      <NewsAdSlot format="leaderboard" />

      {/* Main Stories Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl font-bold text-navy-deep flex items-center gap-2">
            <Radio className="h-4 w-4 text-emerald-600 animate-pulse" />
            Latest Stories
          </h3>
          <span className="font-mono text-xs text-text-muted">
            Showing {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered
              .filter((a) => (isDefaultView ? a.slug !== leadStory?.slug : true))
              .map((article) => (
                <NewsCard key={article.slug} article={article} variant="standard" />
              ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-navy-deep">No news stories match your query</p>
            <p className="mt-1 font-sans text-sm text-text-muted">
              Try adjusting your search keywords or switching category channels.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All News')
                setSearch('')
              }}
              className="mt-4 rounded-full bg-navy-deep px-5 py-2 font-sans text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
