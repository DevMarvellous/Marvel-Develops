'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Film, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { MarvelGifEncoder } from '@/lib/gif-encoder'

type TemplateKey = 'workflow' | 'stack' | 'compare'

const PRESETS: Record<
  TemplateKey,
  { badge: string; title: string; nodes: string; footer: string }
> = {
  workflow: {
    badge: 'MARVEL DEVELOPS · AUTOMATION',
    title: 'How My ₦0 AI System Runs',
    nodes: 'Form / DM, Gemini + Groq, Google Sheets, Instant Email',
    footer: "marveldevelops.com  ·  Comment 'AI' for the free guide",
  },
  stack: {
    badge: 'GOOGLE AI ECOSYSTEM · 2027',
    title: 'My ₦0 Daily AI Creator Stack',
    nodes: 'Gemini Pro, Antigravity, Google Flow, NotebookLM',
    footer: "marveldevelops.com  ·  Comment 'TOOLS' for the full list",
  },
  compare: {
    badge: 'BEFORE VS AFTER · REAL SPEED',
    title: '1 Prompt vs. 1 Real System',
    nodes: 'Manual Replies, AI Auto-Reply, Static Post, Coded Motion GIF',
    footer: 'marveldevelops.com/learn  ·  Built in code, ₦0 AI credits',
  },
}

function roundRect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

export function MotionStudioClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const exportingRef = useRef(false)

  const [mode, setMode] = useState<'coded' | 'convert'>('coded')
  const [template, setTemplate] = useState<TemplateKey>('workflow')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [size, setSize] = useState<'800x800' | '800x1000'>('800x800')

  const [badge, setBadge] = useState(PRESETS.workflow.badge)
  const [title, setTitle] = useState(PRESETS.workflow.title)
  const [nodesText, setNodesText] = useState(PRESETS.workflow.nodes)
  const [footerText, setFooterText] = useState(PRESETS.workflow.footer)

  // Video converter controls
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [vidDur, setVidDur] = useState(4)
  const [vidFps, setVidFps] = useState(12)
  const [vidWidth, setVidWidth] = useState(720)

  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<{ type: 'idle' | 'ok' | 'err'; msg: string }>({
    type: 'idle',
    msg: 'Edit any text and tap Download LinkedIn GIF — runs 100% in your browser.',
  })

  const [canvasW, canvasH] = size.split('x').map(Number)

  const handleTemplateChange = (next: TemplateKey) => {
    setTemplate(next)
    setBadge(PRESETS[next].badge)
    setTitle(PRESETS[next].title)
    setNodesText(PRESETS[next].nodes)
    setFooterText(PRESETS[next].footer)
  }

  const drawFrame = (ctx: CanvasRenderingContext2D, W: number, H: number, t: number) => {
    const dark = theme === 'dark'
    const bg = dark ? '#0B192C' : '#F8FAFC'
    const cardBg = dark ? '#162E50' : '#FFFFFF'
    const border = dark ? '#334155' : '#E2E8F0'
    const textMain = dark ? '#FFFFFF' : '#0B192C'
    const textSub = dark ? '#CBD5E1' : '#475569'
    const blue = '#1D4ED8'
    const gold = '#F59E0B'
    const green = '#10B981'

    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)

    ctx.fillStyle = dark ? '#1E293B' : '#E2E8F0'
    for (let gx = 32; gx < W; gx += 40) {
      for (let gy = 32; gy < H; gy += 40) {
        ctx.fillRect(gx, gy, 2, 2)
      }
    }

    // Header Badge
    const cleanBadge = badge.trim()
    ctx.font = '700 16px system-ui, -apple-system, sans-serif'
    const bw = Math.min(W - 60, ctx.measureText(cleanBadge).width + 32)
    roundRect(ctx, (W - bw) / 2, 46, bw, 34, 17)
    ctx.fillStyle = dark ? '#162E50' : '#EFF6FF'
    ctx.fill()
    ctx.strokeStyle = blue
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.fillStyle = dark ? '#FCD34D' : blue
    ctx.textAlign = 'center'
    ctx.fillText(cleanBadge, W / 2, 69, W - 80)

    // Title
    ctx.fillStyle = textMain
    ctx.font = '800 36px system-ui, -apple-system, sans-serif'
    ctx.fillText(title.trim(), W / 2, 134, W - 64)

    const nodes = nodesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    while (nodes.length < 4) nodes.push(`Step ${nodes.length + 1}`)

    if (template === 'workflow') {
      const startY = 196
      const gap = Math.min(130, (H - 335) / 3.4)
      const boxW = W * 0.68
      const boxH = 74
      const boxX = (W - boxW) / 2
      const activeStep = Math.floor(t * 4) % 4

      ctx.strokeStyle = border
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(W / 2, startY + boxH)
      ctx.lineTo(W / 2, startY + 3 * gap)
      ctx.stroke()

      const pulseY = startY + boxH / 2 + t * (3 * gap)
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(W / 2, pulseY, 10, 0, Math.PI * 2)
      ctx.fill()

      for (let i = 0; i < 4; i++) {
        const y = startY + i * gap
        const isActive = i === activeStep
        roundRect(ctx, boxX, y, boxW, boxH, 16)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 3 : 2
        ctx.stroke()

        ctx.fillStyle = isActive ? gold : dark ? '#0B192C' : '#EFF6FF'
        ctx.beginPath()
        ctx.arc(boxX + 40, y + boxH / 2, 18, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = isActive ? '#0B192C' : blue
        ctx.font = '800 16px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(`0${i + 1}`, boxX + 40, y + boxH / 2 + 6)

        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '700 22px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], boxX + 74, y + boxH / 2 + 7, boxW - 185)

        ctx.fillStyle = isActive ? '#FCD34D' : green
        ctx.font = '700 13px system-ui, sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(isActive ? 'RUNNING...' : 'READY', boxX + boxW - 20, y + boxH / 2 + 5)
      }
    } else if (template === 'stack') {
      const cx = W / 2
      const cy = H * 0.52
      const rx = W * 0.28
      const ry = H * 0.21
      const positions: [number, number][] = [
        [cx - rx, cy - ry],
        [cx + rx, cy - ry],
        [cx + rx, cy + ry],
        [cx - rx, cy + ry],
      ]

      for (let i = 0; i < 4; i++) {
        const [nx, ny] = positions[i]
        ctx.strokeStyle = border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(nx, ny)
        ctx.stroke()

        const phase = (t + i * 0.25) % 1
        ctx.fillStyle = i % 2 === 0 ? gold : '#3B82F6'
        ctx.beginPath()
        ctx.arc(cx + (nx - cx) * phase, cy + (ny - cy) * phase, 8, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < 4; i++) {
        const [nx, ny] = positions[i]
        const pulse = Math.sin(t * Math.PI * 2 - i * 1.5) > 0.4
        roundRect(ctx, nx - 112, ny - 40, 224, 80, 18)
        ctx.fillStyle = pulse ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = pulse ? gold : border
        ctx.lineWidth = 2.5
        ctx.stroke()
        ctx.fillStyle = pulse ? '#FFFFFF' : textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], nx, ny + 7, 200)
      }

      const hubR = 72 + Math.sin(t * Math.PI * 4) * 4
      ctx.fillStyle = '#0B192C'
      ctx.beginPath()
      ctx.arc(cx, cy, hubR, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 4
      ctx.stroke()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('YOU', cx, cy - 2)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 13px system-ui, sans-serif'
      ctx.fillText('₦0 / MONTH', cx, cy + 20)
    } else {
      const ease = 0.5 - 0.5 * Math.cos(Math.min(1, t * 1.6) * Math.PI)
      const cardW = W * 0.8
      const cardX = (W - cardW) / 2
      const bars = [
        { label: nodes[0], pct: 0.25, color: '#EF4444', val: '2 hrs/day' },
        { label: nodes[1], pct: 0.92, color: green, val: '5 sec' },
        { label: nodes[2], pct: 0.34, color: '#64748B', val: 'Scrolled past' },
        { label: nodes[3], pct: 0.95, color: blue, val: '3x Stops' },
      ]
      for (let i = 0; i < 4; i++) {
        const y = 200 + i * 124
        roundRect(ctx, cardX, y, cardW, 96, 16)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = border
        ctx.lineWidth = 2
        ctx.stroke()

        ctx.fillStyle = textMain
        ctx.font = '700 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(bars[i].label, cardX + 22, y + 36, cardW - 150)

        ctx.fillStyle = bars[i].color
        ctx.font = '800 17px system-ui, sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(bars[i].val, cardX + cardW - 22, y + 36)

        const trackW = cardW - 44
        roundRect(ctx, cardX + 22, y + 54, trackW, 20, 10)
        ctx.fillStyle = dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()

        const fillW = Math.max(24, trackW * bars[i].pct * ease)
        roundRect(ctx, cardX + 22, y + 54, fillW, 20, 10)
        ctx.fillStyle = bars[i].color
        ctx.fill()
      }
    }

    ctx.fillStyle = textSub
    ctx.font = '600 17px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(footerText.trim(), W / 2, H - 34, W - 56)
  }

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
        drawFrame(ctx, canvas.width, canvas.height, ((now - startTs) % 4000) / 4000)
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  })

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
    setStatus({ type: 'idle', msg: 'Encoding 48 crisp frames into LinkedIn GIF...' })

    try {
      await new Promise((r) => setTimeout(r, 30))
      const fps = 12
      const totalFrames = 48
      const delayMs = Math.round(1000 / fps)
      const encoder = new MarvelGifEncoder(canvas.width, canvas.height)

      for (let f = 0; f < totalFrames; f++) {
        drawFrame(ctx, canvas.width, canvas.height, f / totalFrames)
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
          FREE LINKEDIN MOVING IMAGE STUDIO · ₦0 AI CREDITS
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Coded LinkedIn GIF &amp; Video Converter
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
          Generate crisp looping moving graphics under 5 MB — upload via LinkedIn&apos;s{' '}
          <strong className="text-white">Photo button</strong> so it autoplays with zero play bar.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[370px_1fr] lg:items-start">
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
              Coded GIFs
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
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Template
                </label>
                <select
                  value={template}
                  onChange={(e) => handleTemplateChange(e.target.value as TemplateKey)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                >
                  <option value="workflow">1. AI Automation Flow (Glowing Pulses)</option>
                  <option value="stack">2. ₦0 Google AI Stack (Connected Hub)</option>
                  <option value="compare">3. Before vs. After Impact Bars</option>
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
                  4 Steps (comma separated)
                </label>
                <input
                  value={nodesText}
                  onChange={(e) => setNodesText(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Footer Line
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
                <span>{busy ? 'Encoding GIF...' : 'Download LinkedIn GIF (< 4.5 MB)'}</span>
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
        <div className="flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={canvasW}
            height={canvasH}
            className="w-full max-w-[560px] rounded-2xl border border-slate-800 shadow-2xl"
          />
          <video ref={videoRef} className="hidden" muted playsInline crossOrigin="anonymous" />
        </div>
      </div>
    </div>
  )
}
