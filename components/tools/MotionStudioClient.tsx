'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Film, Sparkles, CheckCircle2, AlertCircle, Search } from 'lucide-react'
import { MarvelGifEncoder } from '@/lib/gif-encoder'
import { preloadBrandLogos, SUPPORTED_LOGO_HINT } from '@/lib/motion-brand-icons'
import {
  CATEGORIES,
  PRESETS,
  TEMPLATES,
  type TemplateCategory,
  type TemplateKey,
} from '@/lib/motion-templates'
import { renderMotionFrame, type HookEffect } from '@/lib/motion-renderer'

export function MotionStudioClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const exportingRef = useRef(false)

  const [mode, setMode] = useState<'coded' | 'convert'>('coded')
  const [category, setCategory] = useState<TemplateCategory>('all')
  const [search, setSearch] = useState('')
  const [template, setTemplate] = useState<TemplateKey>('seo-aeo')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [size, setSize] = useState<'800x800' | '800x1000'>('800x800')
  const [hookEffect, setHookEffect] = useState<HookEffect>('flash')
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
    msg: 'Pick any of the 30 templates, edit text, and tap Download LinkedIn GIF.',
  })

  const [canvasW, canvasH] = size.split('x').map(Number)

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

  const handleTemplateChange = (next: TemplateKey) => {
    setTemplate(next)
    setBadge(PRESETS[next].badge)
    setTitle(PRESETS[next].title)
    setNodesText(PRESETS[next].nodes)
    setFooterText(PRESETS[next].footer)
  }

  // Preload all 42 official brand SVG logos on mount
  useEffect(() => {
    let active = true
    preloadBrandLogos().then(() => {
      if (active) setLogosReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Live preview loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    let rafId = 0
    const startTs = performance.now()
    const loop = (now: number) => {
      if (!exportingRef.current) {
        renderMotionFrame(ctx, canvas.width, canvas.height, ((now - startTs) % 4000) / 4000, {
          template,
          theme,
          badge,
          title,
          nodesText,
          footerText,
          hookEffect,
        })
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [template, theme, badge, title, nodesText, footerText, hookEffect, canvasW, canvasH, logosReady])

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
    setStatus({ type: 'idle', msg: 'Ensuring official brand logos are loaded...' })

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
          hookEffect,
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
      <div className="mb-8 text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          30 CODED TEMPLATES · 43 REAL LOGOS · FREE
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Coded LinkedIn GIF &amp; Video Studio
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          Generate crisp looping moving graphics under 5 MB — upload via LinkedIn&apos;s{' '}
          <strong className="text-white">Photo button</strong> so it autoplays with zero play bar.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[390px_1fr] lg:items-start">
        {/* Controls */}
        <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0F233E] p-5 shadow-xl">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#0B192C] p-1">
            <button
              type="button"
              onClick={() => setMode('coded')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                mode === 'coded' ? 'bg-royal-blue text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Coded GIFs (30)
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
                    placeholder="Filter templates or logos (e.g. SEO, Claude, GitHub)"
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

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Opening Hook FX
                </label>
                <select
                  value={hookEffect}
                  onChange={(e) => setHookEffect(e.target.value as HookEffect)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                >
                  <option value="flash">Flash Sweep (Hook)</option>
                  <option value="glitch">Tech Glitch Snap</option>
                  <option value="shutter">Cinema Shutter Reveal</option>
                  <option value="shockwave">Electric Shockwave</option>
                  <option value="none">None (Clean Loop)</option>
                </select>
              </div>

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
                <p className="mt-1 text-[10px] leading-snug text-slate-400">
                  Auto-logo brands: {SUPPORTED_LOGO_HINT}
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

        {/* Live Canvas Preview */}
        <div className="flex flex-col items-center gap-3">
          <canvas
            ref={canvasRef}
            width={canvasW}
            height={canvasH}
            className="w-full max-w-[580px] rounded-2xl border border-slate-800 shadow-2xl"
          />
          <p className="font-mono text-[11px] text-slate-400">
            {logosReady ? 'All 43 official brand logos + pixel avatar loaded ✓' : 'Loading official brand SVG logos...'}
          </p>
          <video ref={videoRef} className="hidden" muted playsInline crossOrigin="anonymous" />
        </div>
      </div>
    </div>
  )
}
