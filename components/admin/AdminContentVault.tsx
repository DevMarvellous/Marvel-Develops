'use client'

import { useState, useEffect, useMemo } from 'react'
import {
  Copy,
  Check,
  Download,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  Circle,
  FileText,
  Smartphone,
  Share2,
  Loader2,
  FolderOpen,
  Search,
  Eye,
  EyeOff,
  Trash2,
  RotateCcw,
} from 'lucide-react'
import {
  contentBank,
  contentPillars,
  type ContentPillar,
  type ContentPost,
} from '@/lib/content-bank'
import {
  nonCarouselBank,
  PLATFORM_ORDER,
  PLATFORM_PLAYBOOKS,
  type NonCarouselPlatform,
} from '@/lib/non-carousel-bank'
import { NonCarouselVaultSection } from '@/components/admin/NonCarouselVaultSection'
import { SingleVisualsVaultSection } from '@/components/admin/SingleVisualsVaultSection'
import { BespokeVisualsVaultSection } from '@/components/admin/BespokeVisualsVaultSection'
import { AdminInstallAppButton } from '@/components/admin/AdminPwaRegister'
import { renderCarouselSlideSvg, type CarouselTemplate } from '@/lib/carousel-svg'
import { singleVisualsBank } from '@/lib/single-visuals-bank'
import { bespokeVisualsBank } from '@/lib/bespoke-visuals-bank'

const STORAGE_KEY = 'marvel_content_vault_posted_v1'
const HIDDEN_STORAGE_KEY = 'marvel_content_vault_hidden_v1'
const DELETED_STORAGE_KEY = 'marvel_content_vault_deleted_v1'
const CANVA_FOLDER_URL = 'https://www.canva.com/folder/FAHcqPaq6ds'
const CAROUSEL_PAGE_SIZE = 8

type VaultFormatTab = 'bespoke-png' | 'carousels' | 'single-visuals' | NonCarouselPlatform
type CopyTab = 'instagram' | 'linkedin' | 'x' | 'video'
type VaultStatusFilter = 'all' | 'ready' | 'posted' | 'hidden' | 'deleted'

/**
 * Converts a 1080x1350 SVG string into a crisp 1080x1350 PNG Blob natively in the browser.
 */
async function svgToPngBlob(svgString: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    const img = new window.Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = 1080
        canvas.height = 1350
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(url)
          reject(new Error('Canvas context unavailable'))
          return
        }
        ctx.drawImage(img, 0, 0, 1080, 1350)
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

function PostVaultCard({
  post,
  isPosted,
  isHidden,
  isDeleted,
  onTogglePosted,
  onToggleHidden,
  onToggleDeleted,
}: {
  post: ContentPost
  isPosted: boolean
  isHidden: boolean
  isDeleted: boolean
  onTogglePosted: (id: string) => void
  onToggleHidden: (id: string) => void
  onToggleDeleted: (id: string) => void
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [template, setTemplate] = useState<CarouselTemplate>(post.defaultTemplate || 'editorial')
  const [activeTab, setActiveTab] = useState<CopyTab>('instagram')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [exporting, setExporting] = useState<'idle' | 'single' | 'all'>('idle')

  const totalSlides = post.slides.length
  const renderOpts = useMemo(
    () => ({ visualEdition: post.visualEdition }),
    [post.visualEdition]
  )
  const currentSvg = useMemo(
    () => renderCarouselSlideSvg(post.slides[slideIdx], slideIdx, totalSlides, template, renderOpts),
    [post.slides, slideIdx, totalSlides, template, renderOpts]
  )

  const svgDataUri = useMemo(
    () => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(currentSvg)}`,
    [currentSvg]
  )

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Fallback for older mobile browsers
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    }
  }

  const handleDownloadSingleSlide = async () => {
    setExporting('single')
    try {
      const blob = await svgToPngBlob(currentSvg)
      const filename = `${post.id}-slide-${String(slideIdx + 1).padStart(2, '0')}.png`
      const file = new File([blob], filename, { type: 'image/png' })

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({ files: [file], title: post.title }).catch(() => {
          triggerDownload(blob, filename)
        })
      } else {
        triggerDownload(blob, filename)
      }
    } finally {
      setExporting('idle')
    }
  }

  const handleDownloadAllSlides = async () => {
    setExporting('all')
    try {
      const files: File[] = []
      const blobs: { blob: Blob; filename: string }[] = []

      for (let i = 0; i < totalSlides; i++) {
        const svg = renderCarouselSlideSvg(post.slides[i], i, totalSlides, template, renderOpts)
        const blob = await svgToPngBlob(svg)
        const filename = `${post.id}-slide-${String(i + 1).padStart(2, '0')}.png`
        blobs.push({ blob, filename })
        files.push(new File([blob], filename, { type: 'image/png' }))
      }

      // On iPhone Safari/Chrome, Web Share API saves ALL carousel slides straight into Photos in 1 tap!
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files })
      ) {
        await navigator.share({ files, title: post.title }).catch(() => {
          blobs.forEach(({ blob, filename }, i) => {
            setTimeout(() => triggerDownload(blob, filename), i * 220)
          })
        })
      } else {
        blobs.forEach(({ blob, filename }, i) => {
          setTimeout(() => triggerDownload(blob, filename), i * 220)
        })
      }
    } finally {
      setExporting('idle')
    }
  }

  const handlePrintLinkedInPdf = () => {
    const win = window.open('', '_blank')
    if (!win) return

    const pagesHtml = post.slides
      .map((slide, idx) => {
        const svg = renderCarouselSlideSvg(slide, idx, totalSlides, template, renderOpts)
        return `<div class="slide-page">${svg}</div>`
      })
      .join('')

    win.document.write(`<!doctype html>
<html>
<head>
  <title>${post.title} — LinkedIn Carousel PDF</title>
  <style>
    @page { size: 1080px 1350px; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0A0F1E; }
    .slide-page { width: 1080px; height: 1350px; page-break-after: always; break-after: page; overflow: hidden; }
    .slide-page:last-child { page-break-after: auto; break-after: auto; }
    svg { width: 100%; height: 100%; display: block; }
  </style>
</head>
<body>
  ${pagesHtml}
  <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`)
    win.document.close()
  }

  const activeCopyText =
    activeTab === 'instagram'
      ? post.instagramCaption
      : activeTab === 'linkedin'
      ? post.linkedinPost
      : activeTab === 'x'
      ? post.xPost
      : post.videoScript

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
            {post.batch}
          </span>
          <span className="rounded-full bg-royal-blue/10 px-2.5 py-1 font-mono text-[11px] font-bold text-royal-blue sm:px-3">
            {post.pillar}
          </span>
          <span className="rounded-full bg-slate-200/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-text-mid">
            {post.slides.length} Slides · {post.hookType}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!isDeleted && (
            <button
              type="button"
              onClick={() => onTogglePosted(post.id)}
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
              onClick={() => onToggleHidden(post.id)}
              title={isHidden ? 'Unhide this item' : 'Hide this item'}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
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
            onClick={() => onToggleDeleted(post.id)}
            title={isDeleted ? 'Restore from deleted' : 'Delete item'}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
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

      {/* Main Split: Left Slide Carousel Preview | Right Copy & Scripts */}
      <div className="grid gap-5 p-3.5 sm:gap-6 sm:p-6 lg:grid-cols-12">
        {/* Left: 4:5 Slide Preview + Instant Download Controls */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl border border-border bg-navy-deep shadow-md sm:max-w-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={svgDataUri}
              alt={`${post.title} — Slide ${slideIdx + 1}`}
              className="h-full w-full object-contain"
            />

            {/* Prev / Next Overlay Buttons */}
            <button
              type="button"
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              disabled={slideIdx === 0}
              aria-label="Previous slide"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white backdrop-blur transition-opacity hover:bg-black/75 disabled:opacity-25"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((i) => Math.min(totalSlides - 1, i + 1))}
              disabled={slideIdx === totalSlides - 1}
              aria-label="Next slide"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white backdrop-blur transition-opacity hover:bg-black/75 disabled:opacity-25"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur">
              Slide {slideIdx + 1} of {totalSlides}
            </span>
          </div>

          {/* Slide Selector Dots */}
          <div className="flex items-center justify-center gap-1.5">
            {post.slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === slideIdx ? 'w-6 bg-royal-blue' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          {/* 1-Tap Brand-Consistent Style Switcher (5 Marvel Develops Editions) */}
          <div className="mx-auto flex w-full max-w-[320px] flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-[#F8FAFC] p-1 sm:max-w-[360px]">
            {(
              [
                { id: 'editorial', label: 'Navy' },
                { id: 'swiss', label: 'Obsidian' },
                { id: 'blueprint', label: 'Emerald' },
                { id: 'kinetic', label: 'Warm Paper' },
                { id: 'prism', label: 'Crimson' },
              ] as const
            ).map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setTemplate(tpl.id)}
                className={`rounded-xl px-2.5 py-1.5 font-sans text-[11px] font-bold transition-colors ${
                  template === tpl.id
                    ? 'bg-navy-deep text-white shadow-xs'
                    : 'text-text-mid hover:text-navy-deep'
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          {/* 1-Tap Save / Export Actions (iPhone Share Sheet + Desktop Download + LinkedIn PDF) */}
          <div className="mx-auto grid w-full max-w-[320px] grid-cols-2 gap-2 sm:max-w-[360px] sm:gap-2.5">
            <button
              type="button"
              onClick={handleDownloadAllSlides}
              disabled={exporting !== 'idle'}
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-royal-blue px-4 py-3 font-sans text-xs font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-dark disabled:opacity-60 sm:text-sm"
            >
              {exporting === 'all' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Rendering {totalSlides} HD Slides...
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Save All {totalSlides} Slides (1080×1350 PNG)
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadSingleSlide}
              disabled={exporting !== 'idle'}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2.5 font-sans text-xs font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue disabled:opacity-60"
            >
              {exporting === 'single' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              Slide {slideIdx + 1} PNG
            </button>

            <button
              type="button"
              onClick={handlePrintLinkedInPdf}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2.5 font-sans text-xs font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue"
            >
              <FileText className="h-3.5 w-3.5" />
              LinkedIn PDF
            </button>

            {post.canvaEditUrl && (
              <a
                href={post.canvaEditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 font-sans text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-100"
              >
                Open Editable Version in Canva
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Right: Attached Platform Captions & Video Script */}
        <div className="flex min-w-0 flex-col lg:col-span-7">
          <h2 className="font-display text-lg font-bold leading-snug text-navy-deep sm:text-2xl">
            {post.title}
          </h2>

          {/* Platform Tabs */}
          <div className="mt-4 flex w-full min-w-0 flex-nowrap gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'instagram', label: '📸 IG Caption' },
                { id: 'linkedin', label: '💼 LinkedIn' },
                { id: 'x', label: '𝕏 Post' },
                { id: 'video', label: '🎬 iPhone Script' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-sans text-xs font-bold transition-colors sm:px-3.5 ${
                  activeTab === tab.id
                    ? 'bg-navy-deep text-white'
                    : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Script Box */}
          <div className="mt-3 min-w-0 flex-1 rounded-2xl border border-border bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                {activeTab === 'instagram'
                  ? 'Instagram / TikTok Caption'
                  : activeTab === 'linkedin'
                  ? 'LinkedIn Body (No External Links — High Reach)'
                  : activeTab === 'x'
                  ? 'X Post (xAI Algorithm Tuned)'
                  : '45–60s Talking-Head Script'}
              </span>

              <button
                type="button"
                onClick={() => handleCopy(activeCopyText, `${post.id}-${activeTab}`)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-royal-blue px-3.5 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue-dark"
              >
                {copiedKey === `${post.id}-${activeTab}` ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Text
                  </>
                )}
              </button>
            </div>

            <pre className="max-h-72 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-navy-deep/90">
              {activeCopyText}
            </pre>
          </div>

          {/* LinkedIn First Comment Callout */}
          {activeTab === 'linkedin' && (
            <div className="mt-3 min-w-0 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-800">
                  LinkedIn First Comment (Paste Link Here)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(post.linkedinFirstComment, `${post.id}-li-comment`)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-600 px-3 py-1 font-sans text-[11px] font-bold text-white hover:bg-amber-700"
                >
                  {copiedKey === `${post.id}-li-comment` ? (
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
                {post.linkedinFirstComment}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export function AdminContentVault() {
  const [formatTab, setFormatTab] = useState<VaultFormatTab>('bespoke-png')
  const [selectedBatch, setSelectedBatch] = useState<string>('All')
  const [selectedPillar, setSelectedPillar] = useState<'All' | ContentPillar>('All')
  const [statusFilter, setStatusFilter] = useState<VaultStatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(CAROUSEL_PAGE_SIZE)
  const [postedIds, setPostedIds] = useState<Record<string, boolean>>({})
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({})
  const [deletedIds, setDeletedIds] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setPostedIds(JSON.parse(saved))
      const savedHidden = localStorage.getItem(HIDDEN_STORAGE_KEY)
      if (savedHidden) setHiddenIds(JSON.parse(savedHidden))
      const savedDeleted = localStorage.getItem(DELETED_STORAGE_KEY)
      if (savedDeleted) setDeletedIds(JSON.parse(savedDeleted))
    } catch {
      // Ignore storage read errors
    }
  }, [])

  useEffect(() => {
    setVisibleCount(CAROUSEL_PAGE_SIZE)
  }, [selectedBatch, selectedPillar, statusFilter, searchQuery])

  const persistMap = (key: string, value: Record<string, boolean>) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage write errors
    }
  }

  const togglePosted = (id: string) => {
    setPostedIds((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      persistMap(STORAGE_KEY, next)
      return next
    })
  }

  const toggleHidden = (id: string) => {
    setHiddenIds((prev) => {
      const nextVal = !prev[id]
      const next = { ...prev }
      if (nextVal) next[id] = true
      else delete next[id]
      persistMap(HIDDEN_STORAGE_KEY, next)
      return next
    })
    setDeletedIds((prev) => {
      if (!prev[id]) return prev
      const next = { ...prev }
      delete next[id]
      persistMap(DELETED_STORAGE_KEY, next)
      return next
    })
  }

  const toggleDeleted = (id: string) => {
    setDeletedIds((prev) => {
      const nextVal = !prev[id]
      const next = { ...prev }
      if (nextVal) next[id] = true
      else delete next[id]
      persistMap(DELETED_STORAGE_KEY, next)
      return next
    })
    setHiddenIds((prev) => {
      if (!prev[id]) return prev
      const next = { ...prev }
      delete next[id]
      persistMap(HIDDEN_STORAGE_KEY, next)
      return next
    })
  }

  const restoreIdsFrom = (bucket: 'hidden' | 'deleted', ids: string[]) => {
    if (ids.length === 0) return
    const idSet = new Set(ids)
    if (bucket === 'hidden') {
      setHiddenIds((prev) => {
        const next = { ...prev }
        idSet.forEach((id) => delete next[id])
        persistMap(HIDDEN_STORAGE_KEY, next)
        return next
      })
    } else {
      setDeletedIds((prev) => {
        const next = { ...prev }
        idSet.forEach((id) => delete next[id])
        persistMap(DELETED_STORAGE_KEY, next)
        return next
      })
    }
  }

  const orderedBatchNames = useMemo(
    () => Array.from(new Set(contentBank.map((p) => p.batch))).reverse(),
    []
  )
  const batches = useMemo(() => ['All', ...orderedBatchNames], [orderedBatchNames])

  const carouselScopedForCounts = useMemo(() => {
    return contentBank.filter((p) => {
      if (statusFilter === 'hidden') return Boolean(hiddenIds[p.id]) && !deletedIds[p.id]
      if (statusFilter === 'deleted') return Boolean(deletedIds[p.id])
      return !hiddenIds[p.id] && !deletedIds[p.id]
    })
  }, [statusFilter, hiddenIds, deletedIds])

  const batchCounts = useMemo(() => {
    const map: Record<string, number> = { All: carouselScopedForCounts.length }
    for (const p of carouselScopedForCounts) {
      map[p.batch] = (map[p.batch] || 0) + 1
    }
    return map
  }, [carouselScopedForCounts])

  const pillarCounts = useMemo(() => {
    const scope =
      selectedBatch === 'All'
        ? carouselScopedForCounts
        : carouselScopedForCounts.filter((p) => p.batch === selectedBatch)
    const map: Record<string, number> = { All: scope.length }
    for (const p of scope) {
      map[p.pillar] = (map[p.pillar] || 0) + 1
    }
    return map
  }, [selectedBatch, carouselScopedForCounts])

  const platformCounts = useMemo(() => {
    const counts: Record<NonCarouselPlatform, number> = {
      'video-scripts': 0,
      'youtube-longform': 0,
      'x-threads': 0,
      'linkedin-text': 0,
      'substack-personal': 0,
      'youtube-community': 0,
      'beehiiv-digest': 0,
    }
    for (const item of nonCarouselBank) {
      if (!hiddenIds[item.id] && !deletedIds[item.id]) {
        counts[item.platform] += 1
      }
    }
    return counts
  }, [hiddenIds, deletedIds])

  const activeBespokeCount = useMemo(
    () => bespokeVisualsBank.filter((item) => !hiddenIds[item.id] && !deletedIds[item.id]).length,
    [hiddenIds, deletedIds]
  )
  const activeCarouselCount = useMemo(
    () => contentBank.filter((p) => !hiddenIds[p.id] && !deletedIds[p.id]).length,
    [hiddenIds, deletedIds]
  )
  const activeSingleCount = useMemo(
    () => singleVisualsBank.filter((item) => !hiddenIds[item.id] && !deletedIds[item.id]).length,
    [hiddenIds, deletedIds]
  )

  const carouselHiddenCount = useMemo(
    () => contentBank.filter((p) => Boolean(hiddenIds[p.id]) && !deletedIds[p.id]).length,
    [hiddenIds, deletedIds]
  )
  const carouselDeletedCount = useMemo(
    () => contentBank.filter((p) => Boolean(deletedIds[p.id])).length,
    [deletedIds]
  )

  const activeItemsIds = useMemo(() => {
    if (formatTab === 'bespoke-png') return bespokeVisualsBank.map((item) => item.id)
    if (formatTab === 'carousels') return contentBank.map((p) => p.id)
    if (formatTab === 'single-visuals') return singleVisualsBank.map((item) => item.id)
    return nonCarouselBank.filter((item) => item.platform === formatTab).map((item) => item.id)
  }, [formatTab])

  const activeTabHiddenCount = activeItemsIds.filter((id) => hiddenIds[id] && !deletedIds[id]).length
  const activeTabDeletedCount = activeItemsIds.filter((id) => deletedIds[id]).length
  const activeVisibleTabIds = activeItemsIds.filter((id) => !hiddenIds[id] && !deletedIds[id])
  const activePostedCount = activeVisibleTabIds.filter((id) => postedIds[id]).length
  const activeReadyCount = activeVisibleTabIds.length - activePostedCount

  const totalVisiblePieces =
    activeBespokeCount +
    activeCarouselCount +
    activeSingleCount +
    Object.values(platformCounts).reduce((sum, n) => sum + n, 0)

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return contentBank.filter((post) => {
      const matchesBatch = selectedBatch === 'All' || post.batch === selectedBatch
      const matchesPillar = selectedPillar === 'All' || post.pillar === selectedPillar
      const isPosted = Boolean(postedIds[post.id])
      const isHidden = Boolean(hiddenIds[post.id]) && !deletedIds[post.id]
      const isDeleted = Boolean(deletedIds[post.id])
      const matchesStatus =
        (statusFilter === 'all' && !isHidden && !isDeleted) ||
        (statusFilter === 'ready' && !isHidden && !isDeleted && !isPosted) ||
        (statusFilter === 'posted' && !isHidden && !isDeleted && isPosted) ||
        (statusFilter === 'hidden' && isHidden) ||
        (statusFilter === 'deleted' && isDeleted)
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.pillar.toLowerCase().includes(q) ||
        post.hookType.toLowerCase().includes(q) ||
        post.batch.toLowerCase().includes(q)
      return matchesBatch && matchesPillar && matchesStatus && matchesSearch
    })
  }, [selectedBatch, selectedPillar, statusFilter, searchQuery, postedIds, hiddenIds, deletedIds])

  const visiblePosts = useMemo(
    () => filteredPosts.slice(0, visibleCount),
    [filteredPosts, visibleCount]
  )
  const remainingCarousels = Math.max(0, filteredPosts.length - visiblePosts.length)

  const groupedBatches = useMemo(() => {
    const order = selectedBatch === 'All' ? orderedBatchNames : [selectedBatch]
    return order
      .map((batch) => ({
        batch,
        posts: visiblePosts.filter((p) => p.batch === batch),
      }))
      .filter((group) => group.posts.length > 0)
  }, [visiblePosts, selectedBatch, orderedBatchNames])

  const activeNonCarouselItems = useMemo(() => {
    if (formatTab === 'carousels' || formatTab === 'single-visuals') return []
    return nonCarouselBank.filter((item) => item.platform === formatTab)
  }, [formatTab])

  return (
    <div className="mx-auto min-w-0 max-w-6xl space-y-5 sm:space-y-8">
      {/* Mobile-First Vault Header */}
      <div className="min-w-0 rounded-2xl bg-navy-deep p-4 text-white shadow-lg sm:rounded-3xl sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
              <Smartphone className="h-3.5 w-3.5" />
              Daily Posting Hub · {totalVisiblePieces} Active Pieces
            </span>
            <h1 className="mt-2.5 font-display text-xl font-black tracking-tight sm:mt-3 sm:text-3xl">
              Marvel Develops Content Vault
            </h1>
            <p className="mt-1.5 max-w-xl font-sans text-xs leading-relaxed text-white/75 sm:text-sm">
              Bookmark to your iPhone Home Screen. Export 1080×1350 PNG carousels &amp; LinkedIn PDFs,
              or switch tabs below for X, Threads, LinkedIn text, personal Substack essays &amp; YouTube Community polls.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-col sm:items-end">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-full bg-royal-blue/25 px-3 py-1 font-bold text-blue-200">
                {activeReadyCount} Ready
              </span>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-bold text-emerald-300">
                {activePostedCount} Posted
              </span>
              {activeTabHiddenCount > 0 && (
                <span className="rounded-full bg-amber-500/20 px-3 py-1 font-bold text-amber-300">
                  {activeTabHiddenCount} Hidden
                </span>
              )}
              {activeTabDeletedCount > 0 && (
                <span className="rounded-full bg-red-500/20 px-3 py-1 font-bold text-red-300">
                  {activeTabDeletedCount} Deleted
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <AdminInstallAppButton />
              <a
                href={CANVA_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-sans text-xs font-bold text-navy-deep transition-colors hover:bg-gold sm:px-4"
              >
                <FolderOpen className="h-3.5 w-3.5 text-royal-blue" />
                Canva Folder
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Top-Level Format & Platform Switcher */}
      <div className="min-w-0 rounded-2xl border border-border bg-white p-2 shadow-xs sm:rounded-3xl sm:p-2.5">
        <div className="flex w-full min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0">
          <button
            type="button"
            onClick={() => setFormatTab('bespoke-png')}
            className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-xs font-bold transition-colors sm:text-sm ${
              formatTab === 'bespoke-png'
                ? 'bg-royal-blue text-white shadow-xs'
                : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
            }`}
          >
            Bespoke PNGs ({activeBespokeCount})
          </button>

          <button
            type="button"
            onClick={() => setFormatTab('carousels')}
            className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-xs font-bold transition-colors sm:text-sm ${
              formatTab === 'carousels'
                ? 'bg-navy-deep text-white shadow-xs'
                : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
            }`}
          >
            Legacy SVGs ({activeCarouselCount})
          </button>

          <button
            type="button"
            onClick={() => setFormatTab('single-visuals')}
            className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-xs font-bold transition-colors sm:text-sm ${
              formatTab === 'single-visuals'
                ? 'bg-navy-deep text-white shadow-xs'
                : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
            }`}
          >
            Single Visuals ({activeSingleCount})
          </button>

          {PLATFORM_ORDER.map((platformId) => {
            const pb = PLATFORM_PLAYBOOKS[platformId]
            return (
              <button
                key={platformId}
                type="button"
                onClick={() => setFormatTab(platformId)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-xs font-bold transition-colors sm:text-sm ${
                  formatTab === platformId
                    ? 'bg-royal-blue text-white shadow-xs'
                    : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
                }`}
              >
                {pb.label} ({platformCounts[platformId]})
              </button>
            )
          })}
        </div>
      </div>

      {formatTab === 'bespoke-png' ? (
        <BespokeVisualsVaultSection
          postedIds={postedIds}
          hiddenIds={hiddenIds}
          deletedIds={deletedIds}
          onTogglePosted={togglePosted}
          onToggleHidden={toggleHidden}
          onToggleDeleted={toggleDeleted}
          onRestoreAll={(bucket, ids) => restoreIdsFrom(bucket, ids)}
        />
      ) : formatTab === 'carousels' ? (
        <>
          {/* Search, Batch & Pillar Filters */}
          <div className="min-w-0 space-y-3 rounded-2xl border border-border bg-white p-3.5 shadow-xs sm:rounded-3xl sm:p-5">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative min-w-0 flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search titles, topics, batches..."
                  className="w-full rounded-full border border-border bg-[#F8FAFC] py-2 pl-10 pr-4 font-sans text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex w-full min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:w-auto">
                  {batches.map((batch) => (
                    <button
                      key={batch}
                      type="button"
                      onClick={() => setSelectedBatch(batch)}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                        selectedBatch === batch
                          ? 'bg-navy-deep text-white shadow-xs'
                          : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
                      }`}
                    >
                      {batch} · {batchCounts[batch] || 0}
                    </button>
                  ))}
                </div>

                <div className="flex w-fit max-w-full shrink-0 flex-wrap items-center gap-1 rounded-full border border-border bg-[#F8FAFC] p-1">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'ready', label: 'Ready' },
                      { id: 'posted', label: 'Posted' },
                      { id: 'hidden', label: `Hidden (${carouselHiddenCount})` },
                      { id: 'deleted', label: `Deleted (${carouselDeletedCount})` },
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
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-2 border-t border-border/70 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex w-full min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:pb-0">
                {contentPillars.map((pillar) => (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => setSelectedPillar(pillar)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      selectedPillar === pillar
                        ? 'bg-royal-blue text-white shadow-sm'
                        : 'border border-border bg-[#F8FAFC] text-text-mid hover:text-navy-deep'
                    }`}
                  >
                    {pillar} · {pillarCounts[pillar] || 0}
                  </button>
                ))}
              </div>

              <span className="shrink-0 font-mono text-xs font-semibold text-text-muted">
                Showing {visiblePosts.length} of {filteredPosts.length} carousels
              </span>
            </div>

            {(statusFilter === 'hidden' || statusFilter === 'deleted') && filteredPosts.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs">
                <span className="font-sans font-medium text-navy-deep">
                  Viewing {filteredPosts.length} {statusFilter} carousel{filteredPosts.length === 1 ? '' : 's'}. You can bring any of them back anytime.
                </span>
                <button
                  type="button"
                  onClick={() =>
                    restoreIdsFrom(
                      statusFilter,
                      filteredPosts.map((p) => p.id)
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

          {/* Grouped Batch Sections */}
          {groupedBatches.length > 0 ? (
            <div className="min-w-0 space-y-8 sm:space-y-10">
              {groupedBatches.map((group) => (
                <section key={group.batch} className="min-w-0 space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <h2 className="font-display text-lg font-black tracking-tight text-navy-deep sm:text-xl">
                      {group.batch}
                    </h2>
                    <span className="rounded-full bg-slate-200/70 px-3 py-1 font-mono text-xs font-bold text-text-mid">
                      {group.posts.length} {group.posts.length === 1 ? 'post' : 'posts'}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-6 sm:space-y-8">
                    {group.posts.map((post) => (
                      <PostVaultCard
                        key={post.id}
                        post={post}
                        isPosted={Boolean(postedIds[post.id])}
                        isHidden={Boolean(hiddenIds[post.id]) && !deletedIds[post.id]}
                        isDeleted={Boolean(deletedIds[post.id])}
                        onTogglePosted={togglePosted}
                        onToggleHidden={toggleHidden}
                        onToggleDeleted={toggleDeleted}
                      />
                    ))}
                  </div>
                </section>
              ))}

              {remainingCarousels > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + CAROUSEL_PAGE_SIZE)}
                    className="rounded-full bg-navy-deep px-5 py-2.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue sm:text-sm"
                  >
                    Load {Math.min(CAROUSEL_PAGE_SIZE, remainingCarousels)} More ({remainingCarousels} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredPosts.length)}
                    className="rounded-full border border-border bg-white px-5 py-2.5 font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue sm:text-sm"
                  >
                    Show All {filteredPosts.length}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center sm:rounded-3xl sm:p-12">
              <p className="font-display text-lg font-bold text-navy-deep">No posts match these filters</p>
              <p className="mt-1 font-sans text-sm text-text-muted">
                Clear your search or switch batch/topic filters above to see your queued carousels.
              </p>
            </div>
          )}
        </>
      ) : formatTab === 'single-visuals' ? (
        <SingleVisualsVaultSection
          items={singleVisualsBank}
          postedIds={postedIds}
          hiddenIds={hiddenIds}
          deletedIds={deletedIds}
          onTogglePosted={togglePosted}
          onToggleHidden={toggleHidden}
          onToggleDeleted={toggleDeleted}
          onRestoreAll={(bucket, ids) => restoreIdsFrom(bucket, ids)}
        />
      ) : (
        <NonCarouselVaultSection
          platform={formatTab}
          items={activeNonCarouselItems}
          postedIds={postedIds}
          hiddenIds={hiddenIds}
          deletedIds={deletedIds}
          onTogglePosted={togglePosted}
          onToggleHidden={toggleHidden}
          onToggleDeleted={toggleDeleted}
          onRestoreAll={(bucket, ids) => restoreIdsFrom(bucket, ids)}
        />
      )}
    </div>
  )
}
