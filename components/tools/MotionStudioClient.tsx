'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Download,
  Film,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sliders,
  Type,
} from 'lucide-react'
import { MarvelGifEncoder } from '@/lib/gif-encoder'
import { preloadBrandLogos, SUPPORTED_LOGO_HINT } from '@/lib/motion-brand-icons'
import {
  CATEGORIES,
  PRESETS,
  TEMPLATES,
  type TemplateCategory,
  type TemplateKey,
} from '@/lib/motion-templates'
import { HOOK_EFFECT_OPTIONS, type HookEffect } from '@/lib/motion-hook-fx'
import { renderMotionFrame } from '@/lib/motion-renderer'

const QUICK_BRANDS = [
  'You',
  'Gemini',
  'Antigravity',
  'Google',
  'ChatGPT',
  'Claude',
  'Perplexity',
  'Bing',
  'LinkedIn',
  'X',
  'Sheets',
  'n8n',
]

export function MotionStudioClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const exportingRef = useRef(false)
  const startTsRef = useRef<number>(0)

  const [mode, setMode] = useState<'coded' | 'convert'>('coded')
  const [panelTab, setPanelTab] = useState<'design' | 'text'>('design')
  const [category, setCategory] = useState<TemplateCategory>('all')
  const [search, setSearch] = useState('')
  const [template, setTemplate] = useState<TemplateKey>('seo-aeo')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [size, setSize] = useState<'800x800' | '800x1000'>('800x800')
  const [hookEnabled, setHookEnabled] = useState(true)
  const [hookEffect, setHookEffect] = useState<HookEffect>(PRESETS['seo-aeo'].defaultHook)
  const [logosReady, setLogosReady] = useState(false)

  const [badge, setBadge] = useState(PRESETS['seo-aeo'].badge)
  const [title, setTitle] = useState(PRESETS['seo-aeo'].title)
  const [nodesText, setNodesText] = useState(PRESETS['seo-aeo'].nodes)
  const [footerText, setFooterText] = useState(PRESETS['seo-aeo'].footer)

  // Video converter controls
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [vidDur, setVidDur] = useState(4)
  const [vidFps, setVidFps] = useState(12)
  const [vidWidth, setVidWidth] = useState(720)

  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<{ type: 'idle' | 'ok' | 'err'; msg: string }>({
    type: 'idle',
    msg: 'Flip through 50 templates, edit any text, and tap Download LinkedIn GIF.',
  })

  const [canvasW, canvasH] = size.split('x').map(Number)
  const effectiveHook: HookEffect = hookEnabled ? hookEffect : 'none'

  const filteredTemplates = TEMPLATES.filter((t) => {
    const matchCat = category === 'all' || t.category === category
    const q = search.trim().toLowerCase()
    const matchSearch =
      !q ||
      t.label.toLowerCase().includes(q) ||
      t.nodes.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  const activeIdxInFiltered = filteredTemplates.findIndex((t) => t.key === template)

  const replayHook = () => {
    startTsRef.current = performance.now()
  }

  const handleTemplateChange = (next: TemplateKey) => {
    setTemplate(next)
    setHookEffect(PRESETS[next].defaultHook)
    setBadge(PRESETS[next].badge)
    setTitle(PRESETS[next].title)
    setNodesText(PRESETS[next].nodes)
    setFooterText(PRESETS[next].footer)
    startTsRef.current = performance.now()
  }

  const stepTemplate = (delta: number) => {
    if (filteredTemplates.length === 0) return
    const current = activeIdxInFiltered === -1 ? 0 : activeIdxInFiltered
    const nextIdx = (current + delta + filteredTemplates.length) % filteredTemplates.length
    handleTemplateChange(filteredTemplates[nextIdx].key)
  }

  const insertBrandChip = (brand: string) => {
    const parts = nodesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.some((p) => p.toLowerCase() === brand.toLowerCase())) return
    if (parts.length < 4) {
      setNodesText([...parts, brand].join(', '))
    } else {
      parts[3] = brand
      setNodesText(parts.join(', '))
    }
  }

  // Preload all official brand SVG logos + pixel face on mount
  useEffect(() => {
    let active = true
    preloadBrandLogos().then(() => {
      if (active) setLogosReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Live preview loop (supports instant Replay Hook reset via startTsRef)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    if (startTsRef.current === 0) {
      startTsRef.current = performance.now()
    }

    let rafId = 0
    const loop = (now: number) => {
      if (!exportingRef.current) {
        const elapsed = Math.max(0, now - startTsRef.current)
        renderMotionFrame(ctx, canvas.width, canvas.height, (elapsed % 4000) / 4000, {
          template,
          theme,
          badge,
          title,
          nodesText,
          footerText,
          hookEffect: effectiveHook,
        })
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [template, theme, badge, title, nodesText, footerText, effectiveHook, canvasW, canvasH, logosReady])

  const triggerDownload = (bytes: Uint8Array, filename: string) => {
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'image/gif' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
    return blob.size
  }

  const handleExportCodedGif = async () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    exportingRef.current = true
    setBusy(true)
    setStatus({ type: 'idle', msg: 'Preparing official brand logos...' })

    try {
      await preloadBrandLogos()
      const fps = 12
      const totalFrames = 48
      const delayMs = Math.round(1000 / fps)
      const encoder = new MarvelGifEncoder(canvas.width, canvas.height)

      for (let f = 0; f < totalFrames; f++) {
        renderMotionFrame(ctx, canvas.width, canvas.height, f / totalFrames, {
          template,
          theme,
          badge,
          title,
          nodesText,
          footerText,
          hookEffect: effectiveHook,
        })
        const rgba = ctx.getImageData(0, 0, canvas.width, canvas.height).data
        encoder.addFrame(rgba, delayMs)
        if (f % 8 === 0) {
          setStatus({ type: 'idle', msg: `Encoding frame ${f + 1} / ${totalFrames}...` })
          await new Promise((r) => setTimeout(r, 0))
        }
      }

      const bytes = encoder.finish()
      const sizeBytes = triggerDownload(bytes, `marvel-${template}-linkedin.gif`)
      const mb = (sizeBytes / (1024 * 1024)).toFixed(2)
      setStatus({
        type: sizeBytes < 5 * 1024 * 1024 ? 'ok' : 'err',
        msg:
          sizeBytes < 5 * 1024 * 1024
            ? `Downloaded marvel-${template}-linkedin.gif (${mb} MB) — LinkedIn Photo Ready!`
            : `Exported (${mb} MB) — over 5 MB limit, switch to Square 1:1.`,
      })
    } catch {
      setStatus({ type: 'err', msg: 'Export failed — please retry.' })
    } finally {
      exportingRef.current = false
      setBusy(false)
    }
  }

  const handleConvertVideo = async () => {
    if (!videoFile) {
      setStatus({ type: 'err', msg: 'Select a short .mp4 or .webm video file first.' })
      return
    }
    const video = videoRef.current
    if (!video) return

    exportingRef.current = true
    setBusy(true)
    setStatus({ type: 'idle', msg: 'Loading video frames...' })

    const objUrl = URL.createObjectURL(videoFile)
    try {
      video.src = objUrl
      await new Promise<void>((resolve, reject) => {
        video.onloadedmetadata = () => resolve()
        video.onerror = () => reject(new Error('Unsupported video format'))
      })

      const targetW = vidWidth
      const targetH = Math.max(2, Math.round((video.videoHeight / video.videoWidth) * targetW))
      const dur = Math.min(vidDur, video.duration || 4)
      const totalFrames = Math.max(8, Math.round(dur * vidFps))

      const tmp = document.createElement('canvas')
      tmp.width = targetW
      tmp.height = targetH
      const tctx = tmp.getContext('2d', { willReadFrequently: true })
      if (!tctx) throw new Error('Canvas unavailable')

      const encoder = new MarvelGifEncoder(targetW, targetH)
      for (let f = 0; f < totalFrames; f++) {
        video.currentTime = (f / totalFrames) * dur
        await new Promise<void>((res) => {
          video.onseeked = () => res()
        })
        tctx.drawImage(video, 0, 0, targetW, targetH)
        encoder.addFrame(tctx.getImageData(0, 0, targetW, targetH).data, Math.round(1000 / vidFps))
        setStatus({ type: 'idle', msg: `Converting frame ${f + 1} / ${totalFrames}...` })
      }

      const bytes = encoder.finish()
      const sizeBytes = triggerDownload(bytes, 'marvel-video-linkedin.gif')
      const mb = (sizeBytes / (1024 * 1024)).toFixed(2)
      setStatus({
        type: sizeBytes < 5 * 1024 * 1024 ? 'ok' : 'err',
        msg:
          sizeBytes < 5 * 1024 * 1024
            ? `Converted marvel-video-linkedin.gif (${mb} MB) — LinkedIn Photo Ready!`
            : `Converted (${mb} MB) — over 5 MB, try 640px width or 3s duration.`,
      })
    } catch {
      setStatus({ type: 'err', msg: 'Could not read that video file. Try a standard MP4 clip.' })
    } finally {
      URL.revokeObjectURL(objUrl)
      exportingRef.current = false
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5">
      <div className="mb-7 text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          50 CODED TEMPLATES · 43 REAL LOGOS · FREE
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Coded LinkedIn GIF &amp; Video Studio
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          Export crisp looping GIFs under 5 MB — upload via LinkedIn&apos;s{' '}
          <strong className="text-white">Photo button</strong> so it autoplays with zero play bar.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr] lg:items-start lg:gap-8">
        {/* Controls Panel (below preview on mobile, left column on desktop) */}
        <div className="order-2 space-y-4 rounded-2xl border border-slate-800 bg-[#0F233E] p-5 shadow-xl lg:order-1">
          {/* Primary Mode Switch */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#0B192C] p-1">
            <button
              type="button"
              onClick={() => setMode('coded')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                mode === 'coded' ? 'bg-royal-blue text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Coded GIFs (50)
            </button>
            <button
              type="button"
              onClick={() => setMode('convert')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                mode === 'convert' ? 'bg-royal-blue text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              Video → GIF
            </button>
          </div>

          {mode === 'coded' ? (
            <div className="space-y-4">
              {/* Compact Sub-Tabs so sidebar stays short & uncluttered */}
              <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800 pb-3">
                <button
                  type="button"
                  onClick={() => setPanelTab('design')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                    panelTab === 'design'
                      ? 'bg-slate-800 text-amber-300 ring-1 ring-amber-400/40'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <Sliders className="h-3.5 w-3.5" />
                  Design &amp; Templates
                </button>
                <button
                  type="button"
                  onClick={() => setPanelTab('text')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                    panelTab === 'text'
                      ? 'bg-slate-800 text-amber-300 ring-1 ring-amber-400/40'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <Type className="h-3.5 w-3.5" />
                  Edit Text &amp; Logos
                </button>
              </div>

              {panelTab === 'design' ? (
                <div className="space-y-3.5">
                  {/* Category Pills */}
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Category
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((c) => (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() => {
                            setCategory(c.key)
                            const list =
                              c.key === 'all'
                                ? TEMPLATES
                                : TEMPLATES.filter((t) => t.category === c.key)
                            if (list.length > 0 && !list.some((t) => t.key === template)) {
                              handleTemplateChange(list[0].key)
                            }
                          }}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                            category === c.key
                              ? 'bg-amber-400 text-[#0B192C]'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search + Template Selector */}
                  <div className="space-y-2">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search templates or logos (e.g. SEO, Claude)"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500"
                      />
                    </div>
                    <select
                      value={template}
                      onChange={(e) => handleTemplateChange(e.target.value as TemplateKey)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    >
                      {filteredTemplates.map((t, idx) => (
                        <option key={t.key} value={t.key}>
                          {idx + 1}. {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Theme + Size */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Theme
                      </label>
                      <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value as 'dark' | 'light')}
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                      >
                        <option value="dark">Dark Navy</option>
                        <option value="light">Clean Light</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Size
                      </label>
                      <select
                        value={size}
                        onChange={(e) => setSize(e.target.value as '800x800' | '800x1000')}
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                      >
                        <option value="800x800">Square 1:1</option>
                        <option value="800x1000">Portrait 4:5</option>
                      </select>
                    </div>
                  </div>

                  {/* Opening Hook FX + ON/OFF Switch + Replay */}
                  <div className="rounded-xl border border-slate-800 bg-[#0B192C]/80 p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
                        Opening Hook FX
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={replayHook}
                          disabled={!hookEnabled}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-amber-400/60 hover:text-amber-300 disabled:opacity-40"
                          title="Replay opening hook from frame 0"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Replay
                        </button>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={hookEnabled}
                          onClick={() => {
                            setHookEnabled((prev) => {
                              const next = !prev
                              if (next) startTsRef.current = performance.now()
                              return next
                            })
                          }}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide transition ${
                            hookEnabled
                              ? 'bg-emerald-500 text-[#0B192C]'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {hookEnabled ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>

                    <select
                      value={hookEffect}
                      disabled={!hookEnabled}
                      onChange={(e) => {
                        setHookEffect(e.target.value as HookEffect)
                        startTsRef.current = performance.now()
                      }}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white transition disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {HOOK_EFFECT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Badge
                    </label>
                    <input
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Headline
                    </label>
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      4 Steps / Brands (comma separated)
                    </label>
                    <input
                      value={nodesText}
                      onChange={(e) => setNodesText(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    />
                    {/* 1-Tap Quick-Insert Brand Chips */}
                    <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
                      {QUICK_BRANDS.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => insertBrandChip(brand)}
                          className="shrink-0 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
                        >
                          + {brand}
                        </button>
                      ))}
                    </div>
                    <p className="mt-1 text-[10px] leading-snug text-slate-400">
                      All auto-logo brands: {SUPPORTED_LOGO_HINT}
                    </p>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Footer Callout
                    </label>
                    <input
                      value={footerText}
                      onChange={(e) => setFooterText(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>
              )}

              {/* Permanently Visible Primary Export CTA */}
              <button
                type="button"
                disabled={busy}
                onClick={handleExportCodedGif}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal-blue px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-600 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                <span>{busy ? 'Encoding GIF...' : 'Download LinkedIn GIF (< 5 MB)'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Short Video (.mp4 / .webm)
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Duration (1–6s)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    step={0.5}
                    value={vidDur}
                    onChange={(e) => setVidDur(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    FPS (8–15)
                  </label>
                  <input
                    type="number"
                    min={8}
                    max={15}
                    value={vidFps}
                    onChange={(e) => setVidFps(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Width
                </label>
                <select
                  value={vidWidth}
                  onChange={(e) => setVidWidth(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                >
                  <option value={640}>640px (Smallest · Fastest)</option>
                  <option value={720}>720px (Crisp · Under 5 MB)</option>
                  <option value={840}>840px (HD · Short clips)</option>
                </select>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleConvertVideo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-extrabold text-[#0B192C] transition hover:bg-amber-300 disabled:opacity-50"
              >
                <Film className="h-4 w-4" />
                <span>{busy ? 'Converting...' : 'Convert Video → LinkedIn GIF'}</span>
              </button>
            </div>
          )}

          {/* Status Box */}
          <div
            className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
              status.type === 'ok'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : status.type === 'err'
                ? 'border-red-500/40 bg-red-500/10 text-red-200'
                : 'border-slate-700 bg-[#0B192C] text-slate-300'
            }`}
          >
            {status.type === 'ok' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : status.type === 'err' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            ) : null}
            <span>{status.msg}</span>
          </div>
        </div>

        {/* Live Canvas Preview (FIRST on mobile, sticky right column on desktop) */}
        <div className="order-1 flex flex-col items-center gap-3 lg:order-2 lg:sticky lg:top-24">
          <canvas
            ref={canvasRef}
            width={canvasW}
            height={canvasH}
            className="w-full max-w-[580px] rounded-2xl border border-slate-800 shadow-2xl"
          />

          {/* 1-Tap Prev / Next Template Flipper */}
          {mode === 'coded' && (
            <div className="flex w-full max-w-[580px] items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0F233E] px-3 py-2">
              <button
                type="button"
                onClick={() => stepTemplate(-1)}
                disabled={filteredTemplates.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-amber-400 hover:text-amber-300 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <div className="min-w-0 flex-1 text-center">
                <p className="truncate text-xs font-bold text-white">
                  {PRESETS[template].label}
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  {filteredTemplates.length > 0
                    ? `${activeIdxInFiltered === -1 ? 1 : activeIdxInFiltered + 1} / ${filteredTemplates.length} · Hook: ${hookEnabled ? hookEffect : 'OFF'}`
                    : 'No matching templates'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => stepTemplate(1)}
                disabled={filteredTemplates.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-amber-400 hover:text-amber-300 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <p className="font-mono text-[11px] text-slate-400">
            {logosReady
              ? 'All 43 official brand logos + pixel avatar loaded ✓'
              : 'Loading official brand SVG logos...'}
          </p>
          <video ref={videoRef} className="hidden" muted playsInline crossOrigin="anonymous" />
        </div>
      </div>
    </div>
  )
}
