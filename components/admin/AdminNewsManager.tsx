'use client'

import { useState, useTransition } from 'react'
import {
  Newspaper,
  PlusCircle,
  Radio,
  Flame,
  Trash2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Clock,
  Tag,
  AlertCircle,
} from 'lucide-react'
import { NewsArticle } from '@/lib/news'
import { publishNewsStoryAction, deleteNewsStoryAction } from '@/app/admin/(dashboard)/actions'
import Link from 'next/link'

interface AdminNewsManagerProps {
  customArticles: NewsArticle[]
  allArticles: NewsArticle[]
}

export function AdminNewsManager({ customArticles, allArticles }: AdminNewsManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Form State
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<
    'Fintech & Banking' | 'Startups & Funding' | 'AI & Innovation' | 'Policy & Telecom' | 'Big Tech'
  >('Fintech & Banking')
  const [headlineSummary, setHeadlineSummary] = useState('')
  const [content, setContent] = useState('')
  const [takeaway1, setTakeaway1] = useState('')
  const [takeaway2, setTakeaway2] = useState('')
  const [takeaway3, setTakeaway3] = useState('')
  const [coverImage, setCoverImage] = useState('/blog/cover-payment-gateways.jpg')
  const [breaking, setBreaking] = useState(true)
  const [trending, setTrending] = useState(false)
  const [tags, setTags] = useState('African Tech, Breaking')
  const [readTime, setReadTime] = useState('3 min read')

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setStatusMessage(null)

    if (!title.trim() || !headlineSummary.trim() || !content.trim()) {
      setErrorMessage('Please provide Title, Headline Summary, and Content.')
      return
    }

    const paragraphs = content
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean)

    const keyTakeaways = [takeaway1, takeaway2, takeaway3]
      .map((t) => t.trim())
      .filter(Boolean)

    const tagList = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    startTransition(async () => {
      try {
        const result = await publishNewsStoryAction({
          title,
          category,
          headlineSummary,
          paragraphs,
          keyTakeaways,
          coverImage,
          breaking,
          trending,
          tags: tagList,
          readTime,
        })

        if (result.success) {
          setStatusMessage(`Story published live: /news/${result.slug}`)
          setTitle('')
          setHeadlineSummary('')
          setContent('')
          setTakeaway1('')
          setTakeaway2('')
          setTakeaway3('')
          setIsOpen(false)
        }
      } catch (err: any) {
        setErrorMessage(err.message || 'Failed to publish story')
      }
    })
  }

  const handleDelete = (slug: string) => {
    if (!confirm(`Are you sure you want to delete this custom story?`)) return

    startTransition(async () => {
      try {
        await deleteNewsStoryAction(slug)
        setStatusMessage('Story removed from live newsroom.')
      } catch (err: any) {
        setErrorMessage(err.message || 'Failed to delete story')
      }
    })
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-blue/10 text-royal-blue">
              <Newspaper className="h-4 w-4" />
            </span>
            <h2 className="font-display text-xl font-bold text-navy-deep">
              Newsroom Editorial &amp; Breaking Desk
            </h2>
          </div>
          <p className="mt-1 font-sans text-xs text-text-muted">
            Publish breaking tech headlines, corporate announcements, and regulatory updates directly to{' '}
            <Link href="/news" target="_blank" className="text-royal-blue font-semibold hover:underline">
              /news
            </Link>{' '}
            without editing code.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-blue px-4 py-2.5 font-sans text-xs font-semibold text-white shadow-sm transition hover:bg-navy-deep active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" />
          {isOpen ? 'Close Form' : 'Publish Breaking Story'}
        </button>
      </div>

      {/* Notifications */}
      {statusMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Collapsible Story Form */}
      {isOpen && (
        <form onSubmit={handlePublish} className="mt-6 rounded-xl border border-border bg-[#F8FAFC] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-navy-deep flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-royal-blue" />
              New Newsroom Story
            </h3>
            <span className="font-mono text-[11px] text-text-muted">Direct Live Dispatch</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1">
              <label className="font-mono text-xs font-medium text-navy-deep">Headline Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flutterwave Secures Payment License in Kenya"
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-medium text-navy-deep">Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-navy-deep focus:border-royal-blue focus:outline-none"
              >
                <option value="Fintech & Banking">Fintech &amp; Banking</option>
                <option value="Startups & Funding">Startups &amp; Funding</option>
                <option value="AI & Innovation">AI &amp; Innovation</option>
                <option value="Policy & Telecom">Policy &amp; Telecom</option>
                <option value="Big Tech">Big Tech</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono text-xs font-medium text-navy-deep">
              Headline Summary (Shown on feed card &amp; meta description) *
            </label>
            <textarea
              value={headlineSummary}
              onChange={(e) => setHeadlineSummary(e.target.value)}
              rows={2}
              placeholder="1-2 sentences summarizing the breaking news..."
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-xs font-medium text-navy-deep">
              Story Content Paragraphs (Separate paragraphs with blank lines) *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="First paragraph of the news story...&#10;&#10;Second paragraph covering quotes, details, and context..."
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none font-mono"
              required
            />
          </div>

          {/* Key Takeaways */}
          <div className="space-y-2">
            <label className="font-mono text-xs font-medium text-navy-deep">
              Key Takeaways (Bullet highlights)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <input
                type="text"
                value={takeaway1}
                onChange={(e) => setTakeaway1(e.target.value)}
                placeholder="Takeaway 1 (e.g. Valuation crosses $1B)"
                className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-sans text-navy-deep focus:border-royal-blue focus:outline-none"
              />
              <input
                type="text"
                value={takeaway2}
                onChange={(e) => setTakeaway2(e.target.value)}
                placeholder="Takeaway 2 (e.g. Led by DPI)"
                className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-sans text-navy-deep focus:border-royal-blue focus:outline-none"
              />
              <input
                type="text"
                value={takeaway3}
                onChange={(e) => setTakeaway3(e.target.value)}
                placeholder="Takeaway 3 (e.g. Launch date Q1 2027)"
                className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-sans text-navy-deep focus:border-royal-blue focus:outline-none"
              />
            </div>
          </div>

          {/* Metadata & Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div className="space-y-1">
              <label className="font-mono text-[11px] font-medium text-navy-deep">Cover Image Path</label>
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/blog/cover-payment-gateways.jpg"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-mono text-navy-deep focus:border-royal-blue focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[11px] font-medium text-navy-deep">Tags (Comma-separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Fintech, CBN, Kenya"
                className="w-full rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-sans text-navy-deep focus:border-royal-blue focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-4 pt-4">
              <label className="flex items-center gap-2 cursor-pointer font-sans text-xs text-navy-deep">
                <input
                  type="checkbox"
                  checked={breaking}
                  onChange={(e) => setBreaking(e.target.checked)}
                  className="rounded border-border text-red-600 focus:ring-red-500"
                />
                <span className="flex items-center gap-1 font-semibold text-red-600">
                  <Radio className="h-3.5 w-3.5" />
                  Breaking Ticker
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-sans text-xs text-navy-deep">
                <input
                  type="checkbox"
                  checked={trending}
                  onChange={(e) => setTrending(e.target.checked)}
                  className="rounded border-border text-amber-600 focus:ring-amber-500"
                />
                <span className="flex items-center gap-1 font-semibold text-amber-600">
                  <Flame className="h-3.5 w-3.5" />
                  Trending
                </span>
              </label>
            </div>

            <div className="flex items-end justify-end">
              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-royal-blue px-4 py-2 font-sans text-xs font-bold text-white shadow-sm transition hover:bg-navy-deep disabled:opacity-60"
              >
                {isPending ? 'Publishing...' : 'Publish to Live Site'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Articles Feed */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-text-muted">
          <span>Total Published Stories: {allArticles.length} ({customArticles.length} custom-published)</span>
          <span>Order: Newest First</span>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-white">
          {allArticles.map((article) => {
            const isCustom = customArticles.some((c) => c.slug === article.slug)

            return (
              <div
                key={article.slug}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-[#F8FAFC] transition"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-royal-blue/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-royal-blue">
                      {article.category}
                    </span>
                    {article.breaking && (
                      <span className="inline-flex items-center gap-1 rounded bg-red-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-red-600">
                        <Radio className="h-2.5 w-2.5 animate-pulse" />
                        Breaking
                      </span>
                    )}
                    {article.trending && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-600">
                        <Flame className="h-2.5 w-2.5" />
                        Trending
                      </span>
                    )}
                    {isCustom && (
                      <span className="rounded border border-royal-blue/30 bg-royal-blue/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-navy-deep">
                        Admin Post
                      </span>
                    )}
                  </div>

                  <h4 className="font-display text-sm font-bold text-navy-deep truncate">
                    {article.title}
                  </h4>

                  <p className="font-sans text-xs text-text-muted line-clamp-1">
                    {article.headlineSummary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <span className="font-mono text-[11px] text-text-muted">
                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>

                  <Link
                    href={`/news/${article.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-text-mid hover:border-royal-blue hover:text-royal-blue transition"
                  >
                    <ExternalLink className="h-3 w-3" />
                    View
                  </Link>

                  {isCustom && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(article.slug)}
                      className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 transition disabled:opacity-50"
                      title="Delete Story"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
