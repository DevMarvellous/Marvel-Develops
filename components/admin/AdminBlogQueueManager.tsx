'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import {
  Globe,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers,
  Sparkles,
  Zap,
  RotateCcw,
} from 'lucide-react'
import {
  togglePublishAllAction,
  togglePostOverrideAction,
  resetPostOverrideAction,
} from '@/app/admin/(dashboard)/actions'
import type { QueuePostMeta } from '@/lib/blog'
import type { BlogScheduleConfig } from '@/lib/blog-scheduler'

interface AdminBlogQueueManagerProps {
  initialConfig: BlogScheduleConfig
  posts: QueuePostMeta[]
}

export function AdminBlogQueueManager({
  initialConfig,
  posts,
}: AdminBlogQueueManagerProps) {
  const [config, setConfig] = useState<BlogScheduleConfig>(initialConfig)
  const [isPending, startTransition] = useTransition()
  const [search, setSearch] = useState('')

  const liveCount = posts.filter((p) => p.isLive).length
  const scheduledCount = posts.length - liveCount

  const handleTogglePublishAll = (enable: boolean) => {
    startTransition(async () => {
      await togglePublishAllAction(enable)
      setConfig((prev) => ({ ...prev, publishAllAtOnce: enable }))
    })
  }

  const handleTogglePost = (slug: string, forceLive: boolean) => {
    startTransition(async () => {
      await togglePostOverrideAction(slug, forceLive)
      setConfig((prev) => ({
        ...prev,
        overrides: { ...prev.overrides, [slug]: forceLive },
      }))
    })
  }

  const handleResetPost = (slug: string) => {
    startTransition(async () => {
      await resetPostOverrideAction(slug)
      setConfig((prev) => {
        const nextOverrides = { ...prev.overrides }
        delete nextOverrides[slug]
        return { ...prev, overrides: nextOverrides }
      })
    })
  }

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8">
      {/* Overview Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-text-muted">
              Total In Store
            </span>
            <Layers className="h-4 w-4 text-royal-blue" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-navy-deep">{posts.length}</span>
            <span className="font-sans text-xs text-text-muted">articles queued</span>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Live on Site
            </span>
            <Globe className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-emerald-950">{liveCount}</span>
            <span className="font-sans text-xs text-emerald-700">active &amp; indexed</span>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-amber-800">
              Upcoming in Stack
            </span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-amber-950">{scheduledCount}</span>
            <span className="font-sans text-xs text-amber-700">ready to drip daily</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-text-muted">
              Publishing Mode
            </span>
            <Zap className="h-4 w-4 text-gold" />
          </div>
          <div className="mt-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
                config.publishAllAtOnce
                  ? 'bg-purple-100 text-purple-900 border border-purple-200'
                  : 'bg-royal-blue/10 text-royal-blue border border-royal-blue/20'
              }`}
            >
              {config.publishAllAtOnce ? 'All 50 Live at Once' : '1 Article / Day Stack'}
            </span>
          </div>
        </div>
      </div>

      {/* Primary Global Controls Card */}
      <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-navy-deep flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold" />
              Stack Release Engine Controls
            </h3>
            <p className="mt-1 font-sans text-sm text-text-muted">
              Control whether the automated scheduler releases 1 article from the stack each day, or
              instantly deploys all stored articles to the live site at once.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {config.publishAllAtOnce ? (
              <button
                onClick={() => handleTogglePublishAll(false)}
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-gray-white px-5 py-2.5 font-sans text-sm font-semibold text-text-dark transition-all hover:bg-white hover:border-royal-blue disabled:opacity-50"
              >
                <Clock className="h-4 w-4 text-text-mid" />
                Switch to Daily Stack Scheduler
              </button>
            ) : (
              <button
                onClick={() => handleTogglePublishAll(true)}
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-2.5 font-sans text-sm font-bold text-navy-deep shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-98 disabled:opacity-50"
              >
                <Zap className="h-4 w-4" />
                Publish All Stored Articles at Once
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="rounded-2xl border border-border bg-white shadow-sm overflow-hidden">
        <div className="border-b border-border bg-gray-white/60 p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-navy-deep">
              Article Stack Queue ({posts.length} Total)
            </h4>
            <p className="font-sans text-xs text-text-muted">
              Articles are ordered in stack sequence. Each day, the next article unlocks automatically.
            </p>
          </div>

          <input
            type="text"
            placeholder="Filter by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-border bg-white px-4 py-2 font-sans text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none w-full sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="border-b border-border bg-gray-white/40 text-xs font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-5 py-3.5">Stack #</th>
                <th className="px-5 py-3.5">Article Details</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Scheduled Release</th>
                <th className="px-5 py-3.5">Live Status</th>
                <th className="px-5 py-3.5 text-right">Admin Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPosts.map((post) => {
                const isOverridden = config.overrides[post.slug] !== undefined

                return (
                  <tr key={post.slug} className="hover:bg-gray-white/30 transition-colors">
                    {/* Stack number */}
                    <td className="px-5 py-4 font-mono font-bold text-navy-deep">
                      #{post.queuePosition}
                    </td>

                    {/* Article title & slug */}
                    <td className="px-5 py-4 max-w-md">
                      <div className="font-semibold text-navy-deep line-clamp-1">{post.title}</div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                        <span>{post.readTime}</span>
                        <span>&bull;</span>
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-royal-blue hover:underline font-mono"
                        >
                          <span>/blog/{post.slug}</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full bg-royal-blue-soft px-2.5 py-1 text-xs font-medium text-royal-blue border border-royal-blue/15">
                        {post.category}
                      </span>
                    </td>

                    {/* Scheduled Date */}
                    <td className="px-5 py-4 font-mono text-xs text-text-mid">
                      {post.scheduledDate}
                    </td>

                    {/* Live Status Badge */}
                    <td className="px-5 py-4">
                      {post.isLive ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Live Now
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
                          <Clock className="h-3.5 w-3.5" />
                          In Queue
                        </span>
                      )}
                    </td>

                    {/* Action buttons */}
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {post.isLive ? (
                          <button
                            onClick={() => handleTogglePost(post.slug, false)}
                            disabled={isPending}
                            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                          >
                            Hold as Draft
                          </button>
                        ) : (
                          <button
                            onClick={() => handleTogglePost(post.slug, true)}
                            disabled={isPending}
                            className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                          >
                            Publish Now
                          </button>
                        )}

                        {isOverridden && (
                          <button
                            onClick={() => handleResetPost(post.slug)}
                            disabled={isPending}
                            title="Reset to queue stack schedule"
                            className="rounded-lg border border-border p-1.5 text-text-muted hover:text-navy-deep hover:bg-gray-white"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
