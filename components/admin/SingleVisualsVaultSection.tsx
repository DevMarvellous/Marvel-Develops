'use client'

import { useState, useMemo, useEffect } from 'react'
import {
  Copy,
  Check,
  CheckCircle2,
  Circle,
  Search,
  Share2,
  Loader2,
  BookOpen,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Trash2,
  RotateCcw,
} from 'lucide-react'
import {
  getSingleVisualDimensions,
  renderSingleVisualSvg,
  type SingleVisualFormat,
  type SingleVisualItem,
  type SingleVisualLayout,
  type SingleVisualTheme,
} from '@/lib/single-visual-svg'

const PAGE_SIZE = 8

const THEME_OPTIONS: { id: SingleVisualTheme; label: string }[] = [
  { id: 'navy', label: 'Navy' },
  { id: 'obsidian', label: 'Obsidian' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'warm-paper', label: 'Warm Paper' },
  { id: 'crimson', label: 'Crimson' },
]

const LAYOUT_LABELS: Record<SingleVisualLayout, string> = {
  'napkin-flow': 'Flow Diagram',
  'matrix-split': 'Matrix Split',
  cheatsheet: 'Cheat Sheet',
  'quadrant-2x2': '2x2 Framework',
  'quote-card': 'Quote Card',
}

interface SingleVisualsVaultSectionProps {
  items: SingleVisualItem[]
  postedIds: Record<string, boolean>
  hiddenIds: Record<string, boolean>
  deletedIds: Record<string, boolean>
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
  onRestoreAll: (bucket: 'hidden' | 'deleted', ids: string[]) => void
}

async function svgToExactPngBlob(
  svgString: string,
  width: number,
  height: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    const img = new window.Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(url)
          reject(new Error('Canvas context unavailable'))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        URL.revokeObjectURL(url)
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob)
            else reject(new Error('PNG export failed'))
          },
          'image/png',
          1.0
        )
      } catch (err) {
        URL.revokeObjectURL(url)
        reject(err)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to load SVG for PNG conversion'))
    }
    img.src = url
  })
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

function SingleVisualCard({
  item,
  isPosted,
  isHidden,
  isDeleted,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
}: {
  item: SingleVisualItem
  isPosted: boolean
  isHidden: boolean
  isDeleted: boolean
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
}) {
  const [theme, setTheme] = useState<SingleVisualTheme>(item.defaultTheme)
  const [copied, setCopied] = useState(false)
  const [exporting, setExporting] = useState(false)

  const dims = getSingleVisualDimensions(item.format)
  const isSubstack = item.format === 'substack-inline'

  const svgString = useMemo(() => renderSingleVisualSvg(item, theme), [item, theme])
  const svgDataUri = useMemo(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`,
    [svgString]
  )

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(item.caption)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = item.caption
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadPng = async () => {
    setExporting(true)
    try {
      const blob = await svgToExactPngBlob(svgString, dims.width, dims.height)
      const filename = `${item.id}-${theme}-${dims.width}x${dims.height}.png`
      const file = new File([blob], filename, { type: 'image/png' })

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({ files: [file], title: item.title }).catch(() => {
          triggerDownload(blob, filename)
        })
      } else {
        triggerDownload(blob, filename)
      }
    } finally {
      setExporting(false)
    }
  }

  return (
    <article
      className={`min-w-0 max-w-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all sm:rounded-3xl ${
        isPosted ? 'border-emerald-200 bg-emerald-50/20' : 'border-border'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border/80 bg-[#F8FAFC] px-3.5 py-3 sm:px-6 sm:py-3.5">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="rounded-full bg-navy-deep px-2.5 py-1 font-mono text-[11px] font-bold text-white">
            {isSubstack ? 'Substack Inline · 1200×675' : 'LinkedIn & Social · 1080×1350'}
          </span>
          <span className="rounded-full bg-royal-blue/10 px-2.5 py-1 font-mono text-[11px] font-bold text-royal-blue sm:px-3">
            {item.pillar}
          </span>
          <span className="rounded-full bg-slate-200/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-text-mid">
            {LAYOUT_LABELS[item.data.layout]}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!isDeleted && (
            <button
              type="button"
              onClick={() => onTogglePosted(item.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-xs font-bold transition-colors ${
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
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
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
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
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

      {/* Main Split: Left Live SVG Preview + Theme & Download | Right Caption & Metadata */}
      <div className="grid gap-5 p-3.5 sm:gap-6 sm:p-6 lg:grid-cols-12">
        {/* Left: Live Preview + Theme Switcher + Download PNG */}
        <div className={`min-w-0 space-y-4 ${isSubstack ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
          <div
            className={`relative mx-auto w-full overflow-hidden rounded-2xl border border-border bg-navy-deep shadow-md ${
              isSubstack ? 'aspect-[16/9]' : 'aspect-[4/5] max-w-[340px] sm:max-w-[380px]'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={svgDataUri}
              alt={item.title}
              className="h-full w-full object-contain"
            />
          </div>

          {/* 5-Color Theme Switcher */}
          <div
            className={`mx-auto flex w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-[#F8FAFC] p-1 ${
              isSubstack ? '' : 'max-w-[340px] sm:max-w-[380px]'
            }`}
          >
            {THEME_OPTIONS.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setTheme(tpl.id)}
                className={`rounded-xl px-2.5 py-1.5 font-sans text-[11px] font-bold transition-colors ${
                  theme === tpl.id
                    ? 'bg-navy-deep text-white shadow-xs'
                    : 'text-text-mid hover:text-navy-deep'
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          {/* 1-Tap PNG Download / iPhone Share Sheet */}
          <div className={`mx-auto w-full ${isSubstack ? '' : 'max-w-[340px] sm:max-w-[380px]'}`}>
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exporting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal-blue px-4 py-3 font-sans text-xs font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-dark disabled:opacity-60 sm:text-sm"
            >
              {exporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Rendering {dims.width}×{dims.height} PNG...
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Download PNG ({dims.width}×{dims.height})
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Title, Linked Substack Badge, Caption Box, Tip */}
        <div className={`flex min-w-0 flex-col ${isSubstack ? 'lg:col-span-5' : 'lg:col-span-7'}`}>
          <h3 className="font-display text-lg font-bold leading-snug text-navy-deep sm:text-2xl">
            {item.title}
          </h3>

          {item.linkedArticleTitle && (
            <div className="mt-3 flex items-start gap-2 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 px-3.5 py-2.5">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div className="min-w-0">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-800">
                  Paired Substack Full Article
                </span>
                <p className="mt-0.5 break-words font-sans text-xs font-semibold text-navy-deep">
                  {item.linkedArticleTitle}
                </p>
              </div>
            </div>
          )}

          {/* Caption / Placement Box */}
          <div className="mt-4 min-w-0 flex-1 rounded-2xl border border-border bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {isSubstack ? 'Placement & Alt Text' : 'Ready-to-Paste Caption'}
              </span>

              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-royal-blue px-3.5 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue-dark"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Caption
                  </>
                )}
              </button>
            </div>

            <pre className="max-h-72 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-navy-deep/90">
              {item.caption}
            </pre>
          </div>

          <p className="mt-3 border-t border-border/60 pt-2.5 font-sans text-xs text-text-muted">
            <strong className="font-semibold text-navy-deep">Tip: </strong>
            {item.postingNote}
          </p>
        </div>
      </div>
    </article>
  )
}

export function SingleVisualsVaultSection({
  items,
  postedIds,
  hiddenIds,
  deletedIds,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
  onRestoreAll,
}: SingleVisualsVaultSectionProps) {
  const [formatFilter, setFormatFilter] = useState<'all' | SingleVisualFormat>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'posted' | 'hidden' | 'deleted'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [formatFilter, statusFilter, searchQuery])

  const hiddenCount = useMemo(
    () => items.filter((item) => Boolean(hiddenIds[item.id]) && !deletedIds[item.id]).length,
    [items, hiddenIds, deletedIds]
  )
  const deletedCount = useMemo(
    () => items.filter((item) => Boolean(deletedIds[item.id])).length,
    [items, deletedIds]
  )

  const activePool = useMemo(
    () => items.filter((item) => !hiddenIds[item.id] && !deletedIds[item.id]),
    [items, hiddenIds, deletedIds]
  )

  const substackCount = useMemo(
    () => activePool.filter((item) => item.format === 'substack-inline').length,
    [activePool]
  )
  const linkedinCount = useMemo(
    () => activePool.filter((item) => item.format === 'linkedin-single').length,
    [activePool]
  )

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return items.filter((item) => {
      const matchesFormat = formatFilter === 'all' || item.format === formatFilter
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
        item.headline.toLowerCase().includes(q) ||
        item.pillar.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q) ||
        (item.linkedArticleTitle && item.linkedArticleTitle.toLowerCase().includes(q))
      return matchesFormat && matchesStatus && matchesSearch
    })
  }, [items, formatFilter, statusFilter, searchQuery, postedIds, hiddenIds, deletedIds])

  const visibleItems = filteredItems.slice(0, visibleCount)
  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length)

  return (
    <div className="min-w-0 max-w-full space-y-5">
      {/* Studio Info Banner */}
      <div className="min-w-0 rounded-2xl border border-royal-blue/20 bg-white p-3.5 shadow-xs sm:rounded-3xl sm:p-5">
        <div className="flex items-start gap-2.5">
          <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue" />
          <div className="min-w-0">
            <h2 className="font-display text-sm font-bold text-navy-deep sm:text-base">
              Single Visuals &amp; Substack Diagrams Studio
            </h2>
            <p className="mt-0.5 font-sans text-xs leading-relaxed text-text-muted">
              Switch any visual between all 5 Marvel Develops color worlds and export exact 1200×675 Substack inline diagrams or 1080×1350 LinkedIn &amp; Social reference graphics in 1 tap.
            </p>
          </div>
        </div>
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
              placeholder="Search visuals, Substack articles, pillars..."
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

        {/* Format Filter Pills */}
        <div className="flex w-full min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-border/70 pt-3 pb-0.5 sm:flex-wrap">
          {(
            [
              { id: 'all', label: `All (${activePool.length})` },
              { id: 'substack-inline', label: `Substack Inline · 1200x675 (${substackCount})` },
              { id: 'linkedin-single', label: `LinkedIn & Social · 1080x1350 (${linkedinCount})` },
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFormatFilter(pill.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                formatFilter === pill.id
                  ? 'bg-royal-blue text-white shadow-xs'
                  : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {(statusFilter === 'hidden' || statusFilter === 'deleted') && filteredItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs">
            <span className="font-sans font-medium text-navy-deep">
              Viewing {filteredItems.length} {statusFilter} visual{filteredItems.length === 1 ? '' : 's'}. Unhide or restore anytime.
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

      {/* Visual Cards List */}
      {visibleItems.length > 0 ? (
        <div className="min-w-0 space-y-6">
          {visibleItems.map((item) => (
            <SingleVisualCard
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
            No single visuals match these filters
          </p>
          <p className="mt-1 font-sans text-sm text-text-muted">
            Clear your search or switch format/status filters above.
          </p>
        </div>
      )}
    </div>
  )
}
