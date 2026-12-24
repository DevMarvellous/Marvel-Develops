'use client'

import { useState, useMemo } from 'react'
import {
  Download,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Images,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Trash2,
  RotateCcw,
} from 'lucide-react'
import {
  bespokeVisualsBank,
  type BespokeVisualItem,
  type BespokeVisualKind,
} from '@/lib/bespoke-visuals-bank'

function downloadUrl(url: string, filename: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

function BespokeVisualCard({
  item,
  isPosted,
  isHidden,
  isDeleted,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
}: {
  item: BespokeVisualItem
  isPosted: boolean
  isHidden: boolean
  isDeleted: boolean
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  const total = item.slides.length
  const currentUrl = item.slides[slideIdx] || item.slides[0]
  const fullCaption = `${item.caption}\n\n${item.hashtags}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullCaption)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = fullCaption
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownloadCurrent = () => {
    const ext = total > 1 ? `-slide-0${slideIdx + 1}.png` : '.png'
    downloadUrl(currentUrl, `${item.id}${ext}`)
  }

  const handleDownloadAll = () => {
    item.slides.forEach((url, idx) => {
      setTimeout(() => {
        downloadUrl(url, `${item.id}-slide-0${idx + 1}.png`)
      }, idx * 280)
    })
  }

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition-colors sm:rounded-3xl ${
        isPosted ? 'border-emerald-300/80 bg-emerald-50/20' : 'border-border'
      }`}
    >
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left: Crisp Native 1080x1350 PNG Preview */}
        <div className="space-y-3 lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentUrl}
              alt={`${item.title} — slide ${slideIdx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            {total > 1 && (
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i - 1 + total) % total)}
                  aria-label="Previous slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-deep/85 text-white transition-colors hover:bg-royal-blue"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="rounded-full bg-navy-deep/85 px-3 py-1 font-mono text-xs font-bold text-white">
                  {slideIdx + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % total)}
                  aria-label="Next slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-deep/85 text-white transition-colors hover:bg-royal-blue"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadCurrent}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-navy-deep px-4 py-2.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue"
            >
              <Download className="h-3.5 w-3.5" />
              {total > 1 ? `Download Slide ${slideIdx + 1}` : 'Download 1080×1350 PNG'}
            </button>

            {total > 1 && (
              <button
                type="button"
                onClick={handleDownloadAll}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-white px-4 py-2.5 font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue"
              >
                <Download className="h-3.5 w-3.5" />
                All {total} PNGs
              </button>
            )}
          </div>
        </div>

        {/* Right: Metadata, Caption & Actions */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                    item.kind === 'carousel'
                      ? 'bg-royal-blue/10 text-royal-blue'
                      : 'bg-emerald-500/15 text-emerald-800'
                  }`}
                >
                  {item.kind === 'carousel' ? (
                    <>
                      <Images className="h-3 w-3" />
                      {total}-Slide Carousel
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3 w-3" />
                      1-Image Post
                    </>
                  )}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-text-mid">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {!isDeleted && (
                  <button
                    type="button"
                    onClick={() => onTogglePosted(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-semibold transition-colors ${
                      isPosted
                        ? 'bg-emerald-600 text-white'
                        : 'border border-border bg-white text-text-mid hover:border-navy-deep hover:text-navy-deep'
                    }`}
                  >
                    {isPosted ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Posted
                      </>
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" />
                        Mark Posted
                      </>
                    )}
                  </button>
                )}

                {!isDeleted && (
                  <button
                    type="button"
                    onClick={() => onToggleHidden(item.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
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
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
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

            <div>
              <h3 className="font-display text-lg font-bold text-navy-deep sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-text-muted">{item.styleNote}</p>
            </div>

            <div className="rounded-2xl border border-border bg-[#F8FAFC] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-text-muted">
                  Ready-to-post caption (IG / LinkedIn / X)
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-sans text-xs font-bold text-navy-deep border border-border transition-colors hover:border-royal-blue hover:text-royal-blue"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Caption
                    </>
                  )}
                </button>
              </div>
              <p className="whitespace-pre-line font-sans text-sm leading-relaxed text-text-dark">
                {item.caption}
              </p>
              <p className="mt-3 font-mono text-xs text-royal-blue">{item.hashtags}</p>
            </div>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pt-1">
              {item.slides.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                    slideIdx === idx ? 'border-royal-blue' : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`Thumb ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export function BespokeVisualsVaultSection({
  postedIds,
  hiddenIds,
  deletedIds,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
  onRestoreAll,
}: {
  postedIds: Record<string, boolean>
  hiddenIds: Record<string, boolean>
  deletedIds: Record<string, boolean>
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
  onRestoreAll: (bucket: 'hidden' | 'deleted', ids: string[]) => void
}) {
  const [kindFilter, setKindFilter] = useState<'all' | BespokeVisualKind>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'posted' | 'hidden' | 'deleted'>('all')

  const hiddenCount = useMemo(
    () => bespokeVisualsBank.filter((i) => Boolean(hiddenIds[i.id]) && !deletedIds[i.id]).length,
    [hiddenIds, deletedIds]
  )
  const deletedCount = useMemo(
    () => bespokeVisualsBank.filter((i) => Boolean(deletedIds[i.id])).length,
    [deletedIds]
  )

  const filtered = useMemo(() => {
    return bespokeVisualsBank.filter((item) => {
      const matchesKind = kindFilter === 'all' || item.kind === kindFilter
      const isPosted = Boolean(postedIds[item.id])
      const isHidden = Boolean(hiddenIds[item.id]) && !deletedIds[item.id]
      const isDeleted = Boolean(deletedIds[item.id])
      const matchesStatus =
        (statusFilter === 'all' && !isHidden && !isDeleted) ||
        (statusFilter === 'ready' && !isHidden && !isDeleted && !isPosted) ||
        (statusFilter === 'posted' && !isHidden && !isDeleted && isPosted) ||
        (statusFilter === 'hidden' && isHidden) ||
        (statusFilter === 'deleted' && isDeleted)
      return matchesKind && matchesStatus
    })
  }, [kindFilter, statusFilter, postedIds, hiddenIds, deletedIds])

  const activePool = useMemo(
    () => bespokeVisualsBank.filter((i) => !hiddenIds[i.id] && !deletedIds[i.id]),
    [hiddenIds, deletedIds]
  )
  const carouselCount = activePool.filter((i) => i.kind === 'carousel').length
  const singleCount = activePool.filter((i) => i.kind === 'single').length
  const totalPngs = activePool.reduce((sum, item) => sum + item.slides.length, 0)

  return (
    <div className="space-y-6">
      <div className="space-y-3 rounded-2xl border border-border bg-white p-4 sm:rounded-3xl sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-navy-deep sm:text-xl">
              Bespoke PNG Studio ({totalPngs} Full-Res 1080×1350 PNGs)
            </h2>
            <p className="mt-0.5 font-sans text-xs text-text-mid sm:text-sm">
              Print-sharp native PNG exports — zero SVG blur, zero repetitive templates, 100% honest copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all' as const, label: `All (${activePool.length})` },
              { id: 'carousel' as const, label: `5-Slide Carousels (${carouselCount})` },
              { id: 'single' as const, label: `1-Image Posts (${singleCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                  kindFilter === tab.id
                    ? 'bg-navy-deep text-white'
                    : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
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

          {(statusFilter === 'hidden' || statusFilter === 'deleted') && filtered.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onRestoreAll(
                  statusFilter,
                  filtered.map((i) => i.id)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-deep px-3 py-1 font-sans text-xs font-bold text-white hover:bg-royal-blue"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {statusFilter === 'hidden' ? 'Unhide All Shown' : 'Restore All Shown'}
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-6">
          {filtered.map((item) => (
            <BespokeVisualCard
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
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center sm:rounded-3xl">
          <p className="font-display text-lg font-bold text-navy-deep">
            No bespoke PNGs in this view
          </p>
          <p className="mt-1 font-sans text-sm text-text-muted">
            Switch status or format filters above to view your active, hidden, or deleted visuals.
          </p>
        </div>
      )}
    </div>
  )
}
