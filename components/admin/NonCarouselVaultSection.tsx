'use client'

import { useState, useMemo, useEffect } from 'react'
import {
  Copy,
  Check,
  CheckCircle2,
  Circle,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ListChecks,
  BarChart2,
  Eye,
  EyeOff,
  Trash2,
  RotateCcw,
} from 'lucide-react'
import {
  PLATFORM_PLAYBOOKS,
  type NonCarouselItem,
  type NonCarouselPlatform,
} from '@/lib/non-carousel-types'

const PAGE_SIZE = 8

interface NonCarouselVaultSectionProps {
  platform: NonCarouselPlatform
  items: NonCarouselItem[]
  postedIds: Record<string, boolean>
  hiddenIds: Record<string, boolean>
  deletedIds: Record<string, boolean>
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
  onRestoreAll: (bucket: 'hidden' | 'deleted', ids: string[]) => void
}

function buildCopyPayload(item: NonCarouselItem, variant: 'primary' | 'threads'): string {
  if (variant === 'threads' && item.threadsVersion) {
    return item.threadsVersion
  }

  // Full Substack Articles copy cleanly as publish-ready Title + Subtitle + Body (zero outline clutter)
  if (item.platform === 'substack-personal' && item.formatLabel === 'Full Article') {
    const articleParts = [item.title]
    if (item.subtitle) articleParts.push(item.subtitle)
    articleParts.push('', item.body.trim())
    return articleParts.join('\n')
  }

  const parts: string[] = [item.body.trim()]

  if (item.pollOptions && item.pollOptions.length > 0) {
    parts.push('')
    parts.push('Poll Options:')
    item.pollOptions.forEach((opt, i) => {
      parts.push(`${i + 1}. ${opt}`)
    })
  }

  if (item.outlinePoints && item.outlinePoints.length > 0) {
    parts.push('')
    parts.push('Suggested Structure:')
    item.outlinePoints.forEach((pt, i) => {
      parts.push(`${i + 1}. ${pt}`)
    })
  }

  return parts.join('\n')
}

function NonCarouselCard({
  item,
  isPosted,
  isHidden,
  isDeleted,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
}: {
  item: NonCarouselItem
  isPosted: boolean
  isHidden: boolean
  isDeleted: boolean
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [activeVersion, setActiveVersion] = useState<'primary' | 'threads'>('primary')

  const hasThreadsVersion = Boolean(item.threadsVersion)
  const displayedBody =
    activeVersion === 'threads' && item.threadsVersion ? item.threadsVersion : item.body

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <article
      className={`min-w-0 max-w-full overflow-hidden rounded-2xl border bg-white shadow-xs transition-all sm:rounded-3xl ${
        isPosted ? 'border-emerald-200 bg-emerald-50/15' : 'border-border'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-[#F8FAFC] px-3.5 py-3 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-navy-deep px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
            {item.formatLabel}
          </span>
          <span className="rounded-full bg-royal-blue/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-royal-blue">
            {item.pillar}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!isDeleted && (
            <button
              type="button"
              onClick={() => onTogglePosted(item.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-bold transition-colors ${
                isPosted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-border bg-white text-navy-deep hover:border-emerald-500 hover:text-emerald-700'
              }`}
            >
              {isPosted ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
              {isPosted ? 'Posted ✓' : 'Mark Posted'}
            </button>
          )}

          {!isDeleted && (
            <button
              type="button"
              onClick={() => onToggleHidden(item.id)}
              title={isHidden ? 'Unhide this idea' : 'Hide this idea'}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
                isHidden
                  ? 'bg-amber-500 text-white hover:bg-amber-600'
                  : 'border border-border bg-white text-text-mid hover:border-amber-500 hover:text-amber-700'
              }`}
            >
              {isHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {isHidden ? 'Unhide' : 'Hide'}
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleDeleted(item.id)}
            title={isDeleted ? 'Restore idea' : 'Delete idea'}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
              isDeleted
                ? 'bg-royal-blue text-white hover:bg-royal-blue-dark'
                : 'border border-border bg-white text-text-mid hover:border-red-500 hover:text-red-600'
            }`}
          >
            {isDeleted ? <RotateCcw className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
            {isDeleted ? 'Restore' : 'Delete'}
          </button>
        </div>
      </div>

      {/* Main Card Body */}
      <div className="min-w-0 space-y-4 p-3.5 sm:p-6">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold leading-snug text-navy-deep sm:text-xl">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="mt-1 font-sans text-xs sm:text-sm text-text-muted">
              {item.subtitle}
            </p>
          )}
        </div>

        {/* Version Switcher when Threads Adaptation Exists */}
        {hasThreadsVersion && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveVersion('primary')}
              className={`rounded-full px-3 py-1.5 font-sans text-xs font-bold transition-colors ${
                activeVersion === 'primary'
                  ? 'bg-navy-deep text-white'
                  : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
              }`}
            >
              𝕏 X Version
            </button>
            <button
              type="button"
              onClick={() => setActiveVersion('threads')}
              className={`rounded-full px-3 py-1.5 font-sans text-xs font-bold transition-colors ${
                activeVersion === 'threads'
                  ? 'bg-navy-deep text-white'
                  : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
              }`}
            >
              Threads Adaptation
            </button>
          </div>
        )}

        {/* Copyable Text Box */}
        <div className="min-w-0 rounded-2xl border border-border bg-[#F8FAFC] p-3.5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              {hasThreadsVersion
                ? activeVersion === 'threads'
                  ? 'Ready for Threads'
                  : 'Ready for X'
                : item.formatLabel}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {hasThreadsVersion && (
                <button
                  type="button"
                  onClick={() => copyText(buildCopyPayload(item, 'threads'), `${item.id}-threads`)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue"
                >
                  {copiedKey === `${item.id}-threads` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied Threads
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Threads
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  copyText(
                    buildCopyPayload(item, activeVersion),
                    `${item.id}-${activeVersion}`
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue px-3.5 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue-dark"
              >
                {copiedKey === `${item.id}-${activeVersion}` ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {item.pollOptions
                      ? 'Copy Poll + Question'
                      : item.formatLabel === 'Full Article'
                      ? 'Copy Full Article'
                      : item.formatLabel === 'Substack Note'
                      ? 'Copy Ready-to-Post Note'
                      : item.outlinePoints
                      ? 'Copy Draft + Outline'
                      : hasThreadsVersion
                      ? 'Copy X Post'
                      : 'Copy Post'}
                  </>
                )}
              </button>
            </div>
          </div>

          <pre className="max-h-80 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-navy-deep/90">
            {displayedBody}
          </pre>
        </div>

        {/* YouTube Poll Options Preview */}
        {item.pollOptions && item.pollOptions.length > 0 && (
          <div className="min-w-0 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-800">
              <BarChart2 className="h-3.5 w-3.5" />
              Poll Options (4 Choices)
            </div>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {item.pollOptions.map((opt, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 rounded-xl border border-indigo-200/70 bg-white px-3 py-2 font-sans text-xs font-medium text-navy-deep"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-indigo-600">
                    {idx + 1}.
                  </span>
                  <span className="min-w-0 break-words">{opt}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Essay / Newsletter Outline Preview */}
        {item.outlinePoints && item.outlinePoints.length > 0 && (
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-navy-deep">
              <ListChecks className="h-3.5 w-3.5 text-royal-blue" />
              Outline Beats to Flesh Out
            </div>
            <ol className="space-y-1.5 pl-4 font-sans text-xs leading-relaxed text-text-mid list-decimal">
              {item.outlinePoints.map((point, idx) => (
                <li key={idx} className="break-words">
                  {point}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Optional Cover Image Suggestion for Full Articles */}
        {item.coverImageIdea && (
          <div className="min-w-0 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-3.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-800">
              Suggested Cover Image
            </span>
            <p className="mt-1 break-words font-sans text-xs leading-relaxed text-indigo-950">
              {item.coverImageIdea}
            </p>
          </div>
        )}

        {/* LinkedIn First Comment Box */}
        {item.firstComment && (
          <div className="min-w-0 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-800">
                LinkedIn First Comment (Paste Link Here)
              </span>
              <button
                type="button"
                onClick={() => copyText(item.firstComment!, `${item.id}-first-comment`)}
                className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-3 py-1 font-sans text-[11px] font-bold text-white hover:bg-amber-700"
              >
                {copiedKey === `${item.id}-first-comment` ? (
                  <>
                    <Check className="h-3 w-3" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy Comment
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 break-words font-sans text-xs leading-relaxed text-amber-950">
              {item.firstComment}
            </p>
          </div>
        )}

        {/* Tactical Tip Footer */}
        <p className="border-t border-border/60 pt-2.5 font-sans text-xs text-text-muted">
          <strong className="font-semibold text-navy-deep">Tip: </strong>
          {item.postingNote}
        </p>
      </div>
    </article>
  )
}

export function NonCarouselVaultSection({
  platform,
  items,
  postedIds,
  hiddenIds,
  deletedIds,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
  onRestoreAll,
}: NonCarouselVaultSectionProps) {
  const playbook = PLATFORM_PLAYBOOKS[platform]
  const [playbookOpen, setPlaybookOpen] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'posted' | 'hidden' | 'deleted'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // Reset filters & pagination cleanly when switching platform tab
  useEffect(() => {
    setSelectedFormat('All')
    setStatusFilter('all')
    setSearchQuery('')
    setVisibleCount(PAGE_SIZE)
    setPlaybookOpen(false)
  }, [platform])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [selectedFormat, statusFilter, searchQuery])

  const hiddenCount = useMemo(
    () => items.filter((item) => Boolean(hiddenIds[item.id]) && !deletedIds[item.id]).length,
    [items, hiddenIds, deletedIds]
  )
  const deletedCount = useMemo(
    () => items.filter((item) => Boolean(deletedIds[item.id])).length,
    [items, deletedIds]
  )

  const scopedForFormatCounts = useMemo(() => {
    return items.filter((item) => {
      if (statusFilter === 'hidden') return Boolean(hiddenIds[item.id]) && !deletedIds[item.id]
      if (statusFilter === 'deleted') return Boolean(deletedIds[item.id])
      return !hiddenIds[item.id] && !deletedIds[item.id]
    })
  }, [items, statusFilter, hiddenIds, deletedIds])

  const formatOptions = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.formatLabel)))],
    [items]
  )

  const formatCounts = useMemo(() => {
    const counts: Record<string, number> = { All: scopedForFormatCounts.length }
    for (const item of scopedForFormatCounts) {
      counts[item.formatLabel] = (counts[item.formatLabel] || 0) + 1
    }
    return counts
  }, [scopedForFormatCounts])

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return items.filter((item) => {
      const matchesFormat = selectedFormat === 'All' || item.formatLabel === selectedFormat
      const isPosted = Boolean(postedIds[item.id])
      const isHidden = Boolean(hiddenIds[item.id]) && !deletedIds[item.id]
      const isDeleted = Boolean(deletedIds[item.id])
      const matchesStatus =
        (statusFilter === 'all' && !isHidden && !isDeleted) ||
        (statusFilter === 'ready' && !isHidden && !isDeleted && !isPosted) ||
        (statusFilter === 'posted' && !isHidden && !isDeleted && isPosted) ||
        (statusFilter === 'hidden' && isHidden) ||
        (statusFilter === 'deleted' && isDeleted)
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.pillar.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.formatLabel.toLowerCase().includes(q)
      return matchesFormat && matchesStatus && matchesSearch
    })
  }, [items, selectedFormat, statusFilter, searchQuery, postedIds, hiddenIds, deletedIds])

  const visibleItems = filteredItems.slice(0, visibleCount)
  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length)

  return (
    <div className="min-w-0 max-w-full space-y-5">
      {/* Collapsible Platform Playbook */}
      <div className="min-w-0 rounded-2xl border border-royal-blue/20 bg-white p-3.5 shadow-xs sm:rounded-3xl sm:p-5">
        <button
          type="button"
          onClick={() => setPlaybookOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-royal-blue" />
            <div className="min-w-0">
              <span className="font-display text-sm font-bold text-navy-deep sm:text-base">
                {`${playbook.label} Playbook & Cadence`}
              </span>
              <p className="truncate font-sans text-xs text-text-muted">
                {playbook.cadence}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-bold text-navy-deep">
            {playbookOpen ? (
              <>
                Hide <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Guide <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </span>
        </button>

        {playbookOpen && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border/70 pt-3.5 text-xs sm:grid-cols-3">
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-royal-blue">
                Audience
              </div>
              <p className="mt-1 font-sans leading-relaxed text-navy-deep/90">
                {playbook.audience}
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-royal-blue">
                What Wins Here
              </div>
              <p className="mt-1 font-sans leading-relaxed text-navy-deep/90">
                {playbook.whatWins}
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-royal-blue">
                Voice Rule
              </div>
              <p className="mt-1 font-sans leading-relaxed text-navy-deep/90">
                {playbook.voiceNote}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="min-w-0 space-y-3 rounded-2xl border border-border bg-white p-3.5 shadow-xs sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative min-w-0 flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${playbook.shortLabel} posts...`}
              className="w-full rounded-full border border-border bg-[#F8FAFC] py-2 pl-10 pr-4 font-sans text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-[#F8FAFC] p-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'ready', label: 'Ready' },
                  { id: 'posted', label: 'Posted' },
                  { id: 'hidden', label: `Hidden (${hiddenCount})` },
                  { id: 'deleted', label: `Deleted (${deletedCount})` },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                    statusFilter === st.id
                      ? st.id === 'deleted'
                        ? 'bg-red-600 text-white'
                        : st.id === 'hidden'
                        ? 'bg-amber-600 text-white'
                        : 'bg-navy-deep text-white'
                      : 'text-text-mid hover:text-navy-deep'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <span className="font-mono text-xs font-semibold text-text-muted">
              Showing {visibleItems.length} of {filteredItems.length}
            </span>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-border/70 pt-3 pb-0.5 sm:flex-wrap">
          {formatOptions.map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setSelectedFormat(fmt)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                selectedFormat === fmt
                  ? 'bg-royal-blue text-white shadow-xs'
                  : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
              }`}
            >
              {fmt} · {formatCounts[fmt] || 0}
            </button>
          ))}
        </div>

        {(statusFilter === 'hidden' || statusFilter === 'deleted') && filteredItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs">
            <span className="font-sans font-medium text-navy-deep">
              Viewing {filteredItems.length} {statusFilter} {playbook.shortLabel} item{filteredItems.length === 1 ? '' : 's'}. Unhide or restore anytime.
            </span>
            <button
              type="button"
              onClick={() =>
                onRestoreAll(
                  statusFilter,
                  filteredItems.map((i) => i.id)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-deep px-3 py-1 font-sans text-xs font-bold text-white hover:bg-royal-blue"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {statusFilter === 'hidden' ? 'Unhide All Shown' : 'Restore All Shown'}
            </button>
          </div>
        )}
      </div>

      {/* Cards Grid */}
      {visibleItems.length > 0 ? (
        <div className="min-w-0 space-y-5">
          {visibleItems.map((item) => (
            <NonCarouselCard
              key={item.id}
              item={item}
              isPosted={Boolean(postedIds[item.id])}
              isHidden={Boolean(hiddenIds[item.id]) && !deletedIds[item.id]}
              isDeleted={Boolean(deletedIds[item.id])}
              onTogglePosted={onTogglePosted}
              onToggleHidden={onToggleHidden}
              onToggleDeleted={onToggleDeleted}
            />
          ))}

          {remainingCount > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full bg-navy-deep px-5 py-2.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue sm:text-sm"
              >
                Load {Math.min(PAGE_SIZE, remainingCount)} More ({remainingCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredItems.length)}
                className="rounded-full border border-border bg-white px-5 py-2.5 font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue sm:text-sm"
              >
                Show All {filteredItems.length}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center sm:rounded-3xl">
          <p className="font-display text-lg font-bold text-navy-deep">
            No {playbook.shortLabel} posts match these filters
          </p>
          <p className="mt-1 font-sans text-sm text-text-muted">
            Clear your search or switch status/format filters above.
          </p>
        </div>
      )}
    </div>
  )
}
