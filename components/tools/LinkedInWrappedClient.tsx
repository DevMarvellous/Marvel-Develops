'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  Upload,
  Download,
  Film,
  Sparkles,
  Image as ImageIcon,
  ChevronDown,
  Check,
  Send,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react'
import {
  DEMO_WRAPPED_DATA,
  parseLinkedInExportFile,
  type LinkedInWrappedData,
} from '@/lib/tools/linkedin-export-parser'

type ThemeId = 'indigo' | 'obsidian' | 'paper' | 'emerald' | 'violet'
type CardFormat = 'portrait' | 'square'

interface CardTheme {
  id: ThemeId
  name: string
  bgStart: string
  bgEnd: string
  glowA: string
  glowB: string
  panelBg: string
  panelBorder: string
  inkPrimary: string
  inkMuted: string
  accent: string
  accentText: string
  swatch: string
}

const THEMES: CardTheme[] = [
  {
    id: 'indigo',
    name: 'Midnight Indigo',
    bgStart: '#0B1120',
    bgEnd: '#1E1B4B',
    glowA: 'rgba(124, 58, 237, 0.42)',
    glowB: 'rgba(79, 70, 229, 0.35)',
    panelBg: 'rgba(255, 255, 255, 0.06)',
    panelBorder: 'rgba(255, 255, 255, 0.14)',
    inkPrimary: '#FFFFFF',
    inkMuted: '#CBD5E1',
    accent: '#F59E0B',
    accentText: '#0F172A',
    swatch: '#4F46E5',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Gold',
    bgStart: '#09090B',
    bgEnd: '#18181B',
    glowA: 'rgba(242, 169, 0, 0.34)',
    glowB: 'rgba(255, 180, 0, 0.18)',
    panelBg: 'rgba(255, 255, 255, 0.055)',
    panelBorder: 'rgba(242, 169, 0, 0.28)',
    inkPrimary: '#FFFFFF',
    inkMuted: '#D4D4D8',
    accent: '#F2A900',
    accentText: '#09090B',
    swatch: '#F2A900',
  },
  {
    id: 'paper',
    name: 'Editorial Paper',
    bgStart: '#F8FAFC',
    bgEnd: '#EEF2FF',
    glowA: 'rgba(79, 70, 229, 0.14)',
    glowB: 'rgba(245, 158, 11, 0.14)',
    panelBg: 'rgba(255, 255, 255, 0.88)',
    panelBorder: 'rgba(15, 23, 42, 0.10)',
    inkPrimary: '#0F172A',
    inkMuted: '#475569',
    accent: '#4F46E5',
    accentText: '#FFFFFF',
    swatch: '#E2E8F0',
  },
  {
    id: 'emerald',
    name: 'Emerald Studio',
    bgStart: '#022C22',
    bgEnd: '#0F172A',
    glowA: 'rgba(16, 185, 129, 0.35)',
    glowB: 'rgba(52, 211, 153, 0.16)',
    panelBg: 'rgba(255, 255, 255, 0.06)',
    panelBorder: 'rgba(52, 211, 153, 0.24)',
    inkPrimary: '#FFFFFF',
    inkMuted: '#A7F3D0',
    accent: '#34D399',
    accentText: '#022C22',
    swatch: '#10B981',
  },
  {
    id: 'violet',
    name: 'Royal Violet',
    bgStart: '#170B2B',
    bgEnd: '#2E1065',
    glowA: 'rgba(168, 85, 247, 0.42)',
    glowB: 'rgba(56, 189, 248, 0.22)',
    panelBg: 'rgba(255, 255, 255, 0.07)',
    panelBorder: 'rgba(216, 180, 254, 0.24)',
    inkPrimary: '#FFFFFF',
    inkMuted: '#DDD6FE',
    accent: '#38BDF8',
    accentText: '#0F172A',
    swatch: '#9333EA',
  },
]

function formatCompact(n: number): string {
  if (!Number.isFinite(n)) return '0'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toLocaleString('en-US')
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

export function LinkedInWrappedClient() {
  const [data, setData] = useState<LinkedInWrappedData>(DEMO_WRAPPED_DATA)
  const [displayName, setDisplayName] = useState('Your Name')
  const [tagline, setTagline] = useState('Founder · Builder · Creator')
  const [cardTitle, setCardTitle] = useState('LINKEDIN WRAPPED')
  const [themeId, setThemeId] = useState<ThemeId>('indigo')
  const [format, setFormat] = useState<CardFormat>('portrait')
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null)

  // Stat visibility toggles
  const [showEngagements, setShowEngagements] = useState(true)
  const [showFollowers, setShowFollowers] = useState(true)
  const [showTopDay, setShowTopDay] = useState(true)
  const [showChart, setShowChart] = useState(true)

  const [parseStatus, setParseStatus] = useState<string>(DEMO_WRAPPED_DATA.sourceSummary)
  const [parseError, setParseError] = useState<string | null>(null)
  const [showGuide, setShowGuide] = useState(false)
  const [exportingVideo, setExportingVideo] = useState(false)
  const [videoNotice, setVideoNotice] = useState<string | null>(null)

  // Optional growth audit lead box
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [leadSending, setLeadSending] = useState(false)
  const [leadSent, setLeadSent] = useState(false)
  const [leadError, setLeadError] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const photoImgRef = useRef<HTMLImageElement | null>(null)

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0]
  const canvasW = 1080
  const canvasH = format === 'portrait' ? 1350 : 1080

  const renderCardToCanvas = useCallback(
    (progress = 1) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const W = canvasW
      const H = canvasH
      if (canvas.width !== W) canvas.width = W
      if (canvas.height !== H) canvas.height = H

      const ease = 1 - Math.pow(1 - Math.min(1, Math.max(0, progress)), 3)

      // 1. Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, W, H)
      bgGrad.addColorStop(0, theme.bgStart)
      bgGrad.addColorStop(1, theme.bgEnd)
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, W, H)

      // Ambient studio radial glows
      const glow1 = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 520)
      glow1.addColorStop(0, theme.glowA)
      glow1.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow1
      ctx.fillRect(0, 0, W, H)

      const glow2 = ctx.createRadialGradient(W * 0.15, H * 0.85, 20, W * 0.15, H * 0.85, 480)
      glow2.addColorStop(0, theme.glowB)
      glow2.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow2
      ctx.fillRect(0, 0, W, H)

      // Subtle dot grid
      ctx.fillStyle =
        theme.id === 'paper' ? 'rgba(15, 23, 42, 0.055)' : 'rgba(255, 255, 255, 0.055)'
      for (let gx = 48; gx < W; gx += 48) {
        for (let gy = 48; gy < H; gy += 48) {
          ctx.beginPath()
          ctx.arc(gx, gy, 1.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      const pad = 72
      const contentW = W - pad * 2
      const isPortrait = format === 'portrait'

      // 2. Top Header: Badge + Exact Date Range Pill
      ctx.save()
      ctx.font = '700 22px "JetBrains Mono", monospace'
      const dateText = data.dateRangeLabel || 'Custom Period'
      const dateW = ctx.measureText(dateText).width + 44
      drawRoundedRect(ctx, pad, 66, dateW, 46, 23)
      ctx.fillStyle = theme.panelBg
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = theme.panelBorder
      ctx.stroke()
      ctx.fillStyle = theme.accent
      ctx.fillText(dateText, pad + 22, 97)

      // Top-right Title tag
      ctx.font = '800 22px "Plus Jakarta Sans", sans-serif'
      ctx.fillStyle = theme.inkMuted
      ctx.textAlign = 'right'
      ctx.fillText(cardTitle.toUpperCase(), W - pad, 97)
      ctx.textAlign = 'left'
      ctx.restore()

      // 3. Profile Identity Row (Photo + Name + Tagline)
      const profileY = isPortrait ? 160 : 142
      const avatarSize = isPortrait ? 132 : 112

      if (photoImgRef.current) {
        const img = photoImgRef.current
        ctx.save()
        drawRoundedRect(ctx, pad, profileY, avatarSize, avatarSize, 32)
        ctx.clip()
        // Cover-crop center/top
        const imgRatio = img.width / img.height
        let sx = 0
        let sy = 0
        let sw = img.width
        let sh = img.height
        if (imgRatio > 1) {
          sw = img.height
          sx = (img.width - sw) / 2
        } else {
          sh = img.width
          sy = Math.max(0, (img.height - sh) * 0.2)
        }
        ctx.drawImage(img, sx, sy, sw, sh, pad, profileY, avatarSize, avatarSize)
        ctx.restore()

        // Crisp accent ring around photo
        drawRoundedRect(ctx, pad, profileY, avatarSize, avatarSize, 32)
        ctx.lineWidth = 3
        ctx.strokeStyle = theme.accent
        ctx.stroke()
      } else {
        drawRoundedRect(ctx, pad, profileY, avatarSize, avatarSize, 32)
        ctx.fillStyle = theme.panelBg
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = theme.accent
        ctx.stroke()

        const initials = displayName
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() || '')
          .join('') || 'IN'
        ctx.font = '800 44px "Plus Jakarta Sans", sans-serif'
        ctx.fillStyle = theme.accent
        ctx.textAlign = 'center'
        ctx.fillText(initials, pad + avatarSize / 2, profileY + avatarSize / 2 + 16)
        ctx.textAlign = 'left'
      }

      const textX = pad + avatarSize + 30
      ctx.font = `800 ${isPortrait ? 52 : 44}px "Plus Jakarta Sans", sans-serif`
      ctx.fillStyle = theme.inkPrimary
      ctx.fillText(displayName.slice(0, 28), textX, profileY + (isPortrait ? 58 : 48))

      ctx.font = `500 ${isPortrait ? 26 : 23}px "Inter", sans-serif`
      ctx.fillStyle = theme.inkMuted
      ctx.fillText(tagline.slice(0, 44), textX, profileY + (isPortrait ? 102 : 88))

      // 4. Hero Metric Panel (Total Impressions)
      const heroY = isPortrait ? 344 : 292
      const heroH = isPortrait ? 250 : 210
      drawRoundedRect(ctx, pad, heroY, contentW, heroH, 32)
      ctx.fillStyle = theme.panelBg
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = theme.panelBorder
      ctx.stroke()

      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = theme.accent
      ctx.fillText('TOTAL IMPRESSIONS', pad + 40, heroY + 58)

      const animatedImp = Math.round(data.totalImpressions * ease)
      ctx.font = `900 ${isPortrait ? 116 : 96}px "Plus Jakarta Sans", sans-serif`
      ctx.fillStyle = theme.inkPrimary
      ctx.fillText(animatedImp.toLocaleString('en-US'), pad + 38, heroY + (isPortrait ? 182 : 154))

      if (data.membersReached > 0) {
        ctx.font = '600 24px "Inter", sans-serif'
        ctx.fillStyle = theme.inkMuted
        ctx.fillText(
          `${formatCompact(Math.round(data.membersReached * ease))} unique members reached`,
          pad + 40,
          heroY + (isPortrait ? 224 : 188)
        )
      }

      // 5. Secondary Stat Cards Grid
      const statCards: { label: string; value: string; sub?: string }[] = []
      if (showEngagements) {
        statCards.push({
          label: 'ENGAGEMENTS',
          value: formatCompact(Math.round(data.totalEngagements * ease)),
          sub: data.engagementRate > 0 ? `${data.engagementRate}% eng. rate` : undefined,
        })
      }
      if (showFollowers) {
        statCards.push({
          label: 'NEW FOLLOWERS',
          value: `+${formatCompact(Math.round(data.newFollowers * ease))}`,
          sub: data.activeDays > 0 ? `${data.activeDays} active days` : undefined,
        })
      }
      if (showTopDay) {
        statCards.push({
          label: data.topPostImpressions > 0 ? 'TOP POST' : 'PEAK DAY',
          value: formatCompact(
            Math.round(
              (data.topPostImpressions > 0 ? data.topPostImpressions : data.bestDayImpressions) *
                ease
            )
          ),
          sub: data.topPostDate || data.bestDayLabel || data.bestMonthLabel,
        })
      }

      const gridY = heroY + heroH + 26
      const gridH = isPortrait ? 205 : 178
      if (statCards.length > 0) {
        const gap = 22
        const cardW = (contentW - gap * (statCards.length - 1)) / statCards.length
        statCards.forEach((sc, idx) => {
          const cx = pad + idx * (cardW + gap)
          drawRoundedRect(ctx, cx, gridY, cardW, gridH, 26)
          ctx.fillStyle = theme.panelBg
          ctx.fill()
          ctx.lineWidth = 1.5
          ctx.strokeStyle = theme.panelBorder
          ctx.stroke()

          ctx.font = '700 18px "JetBrains Mono", monospace'
          ctx.fillStyle = theme.inkMuted
          ctx.fillText(sc.label, cx + 28, gridY + 48)

          ctx.font = `800 ${statCards.length === 3 ? 52 : 62}px "Plus Jakarta Sans", sans-serif`
          ctx.fillStyle = theme.inkPrimary
          ctx.fillText(sc.value, cx + 28, gridY + (isPortrait ? 124 : 112))

          if (sc.sub) {
            ctx.font = '600 20px "Inter", sans-serif'
            ctx.fillStyle = theme.accent
            ctx.fillText(sc.sub.slice(0, 22), cx + 28, gridY + (isPortrait ? 168 : 150))
          }
        })
      }

      // 6. Monthly Momentum Bar Chart
      const chartY = gridY + (statCards.length > 0 ? gridH + 28 : 0)
      const footerY = H - 72
      const chartH = footerY - chartY - 36

      if (showChart && data.monthlySeries.length > 0 && chartH > 150) {
        drawRoundedRect(ctx, pad, chartY, contentW, chartH, 28)
        ctx.fillStyle = theme.panelBg
        ctx.fill()
        ctx.lineWidth = 1.5
        ctx.strokeStyle = theme.panelBorder
        ctx.stroke()

        ctx.font = '700 20px "JetBrains Mono", monospace'
        ctx.fillStyle = theme.inkMuted
        ctx.fillText('IMPRESSIONS MOMENTUM', pad + 34, chartY + 48)

        if (data.bestMonthLabel) {
          ctx.textAlign = 'right'
          ctx.fillStyle = theme.accent
          ctx.fillText(`PEAK: ${data.bestMonthLabel.toUpperCase()}`, W - pad - 34, chartY + 48)
          ctx.textAlign = 'left'
        }

        const bars = data.monthlySeries
        const maxVal = Math.max(...bars.map((b) => b.impressions), 1)
        const innerPadX = 44
        const barAreaW = contentW - innerPadX * 2
        const barGap = 18
        const barW = (barAreaW - barGap * (bars.length - 1)) / bars.length
        const maxBarH = chartH - 128
        const baseY = chartY + chartH - 54

        bars.forEach((b, idx) => {
          const bx = pad + innerPadX + idx * (barW + barGap)
          const ratio = b.impressions / maxVal
          const bh = Math.max(14, maxBarH * ratio * ease)
          const by = baseY - bh
          const isPeak = b.impressions === maxVal

          drawRoundedRect(ctx, bx, by, barW, bh, 12)
          ctx.fillStyle = isPeak
            ? theme.accent
            : theme.id === 'paper'
            ? 'rgba(79, 70, 229, 0.25)'
            : 'rgba(255, 255, 255, 0.22)'
          ctx.fill()

          ctx.font = '600 18px "JetBrains Mono", monospace'
          ctx.fillStyle = isPeak ? theme.accent : theme.inkMuted
          ctx.textAlign = 'center'
          ctx.fillText(b.label, bx + barW / 2, baseY + 30)
          ctx.textAlign = 'left'
        })
      }

      // 7. Subtle Shareable Footer Watermark
      ctx.font = '600 21px "JetBrains Mono", monospace'
      ctx.fillStyle = theme.inkMuted
      ctx.fillText('marveldevelops.com/wrapped', pad, H - 36)

      ctx.textAlign = 'right'
      ctx.fillStyle = theme.accent
      ctx.fillText('BUILT BY MARVEL DEVELOPS', W - pad, H - 36)
      ctx.textAlign = 'left'
    },
    [
      canvasW,
      canvasH,
      theme,
      format,
      data,
      cardTitle,
      displayName,
      tagline,
      showEngagements,
      showFollowers,
      showTopDay,
      showChart,
    ]
  )

  useEffect(() => {
    renderCardToCanvas(1)
  }, [renderCardToCanvas, photoDataUrl])

  const handleExportUpload = async (file: File | null) => {
    if (!file) return
    setParseError(null)
    try {
      const parsed = await parseLinkedInExportFile(file)
      setData(parsed)
      setParseStatus(parsed.sourceSummary)
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Could not parse that file.')
    }
  }

  const handlePhotoUpload = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null
      if (!result) return
      const img = new window.Image()
      img.onload = () => {
        photoImgRef.current = img
        setPhotoDataUrl(result)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }

  const handleDownloadPng = () => {
    renderCardToCanvas(1)
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    const safeName = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
    link.download = `${safeName}-linkedin-wrapped.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  }

  const handleDownloadMovingCard = async () => {
    const canvas = canvasRef.current
    if (!canvas || typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      setVideoNotice('Moving video export is supported in Chrome, Edge & Firefox. Use HD PNG on this browser.')
      return
    }
    setVideoNotice(null)
    setExportingVideo(true)

    try {
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm'
      const stream = canvas.captureStream(30)
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6_000_000 })
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data)
      }

      const donePromise = new Promise<void>((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          const safeName = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
          a.href = url
          a.download = `${safeName}-linkedin-wrapped.webm`
          a.click()
          setTimeout(() => URL.revokeObjectURL(url), 4000)
          resolve()
        }
      })

      recorder.start()
      const durationMs = 3600
      const startTime = performance.now()

      const animateFrame = (now: number) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / 1800)
        renderCardToCanvas(t)
        if (elapsed < durationMs) {
          requestAnimationFrame(animateFrame)
        } else {
          renderCardToCanvas(1)
          recorder.stop()
        }
      }
      requestAnimationFrame(animateFrame)
      await donePromise
    } catch {
      setVideoNotice('Could not record video on this browser—use the HD PNG button instead.')
    } finally {
      setExportingVideo(false)
      renderCardToCanvas(1)
    }
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLeadError(null)
    if (!leadEmail.trim()) {
      setLeadError('Please enter your email address.')
      return
    }
    setLeadSending(true)
    try {
      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim() || displayName,
          email: leadEmail.trim(),
          tool: 'LinkedIn Wrapped',
          note: `Period: ${data.dateRangeLabel} | Impressions: ${data.totalImpressions} | Followers: +${data.newFollowers}`,
          honeypot,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLeadError(json.error || 'Could not submit right now.')
      } else {
        setLeadSent(true)
      }
    } catch {
      setLeadError('Network error. Please try again.')
    } finally {
      setLeadSending(false)
    }
  }

  return (
    <div className="space-y-12">
      {/* Main Studio Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 1: Upload Export */}
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-extrabold text-navy-deep">
                1. Upload LinkedIn Export
              </h2>
              <button
                type="button"
                onClick={() => {
                  setData(DEMO_WRAPPED_DATA)
                  setParseStatus(DEMO_WRAPPED_DATA.sourceSummary)
                  setParseError(null)
                }}
                className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 font-sans text-xs font-semibold text-text-mid hover:border-royal-blue hover:text-royal-blue"
              >
                <RefreshCw className="h-3 w-3" />
                Demo Data
              </button>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-royal-blue/30 bg-royal-blue-soft/45 p-5 text-center transition-colors hover:border-royal-blue">
              <Upload className="h-6 w-6 text-royal-blue" />
              <span className="font-sans text-sm font-bold text-navy-deep">
                Drop LinkedIn Analytics (.xlsx or .csv)
              </span>
              <span className="font-sans text-xs text-text-mid">
                Any date range works (7, 28, 90, 365 days) · 100% private in browser
              </span>
              <input
                type="file"
                accept=".xlsx,.csv"
                className="hidden"
                onChange={(e) => handleExportUpload(e.target.files?.[0] ?? null)}
              />
            </label>

            {parseError && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
                {parseError}
              </p>
            )}
            <p className="font-sans text-xs leading-relaxed text-text-mid">{parseStatus}</p>

            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-gray-white px-3.5 py-2.5 text-left font-sans text-xs font-bold text-navy-deep"
            >
              <span>How to export from LinkedIn (30 seconds)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${showGuide ? 'rotate-180' : ''}`}
              />
            </button>
            {showGuide && (
              <ol className="space-y-1.5 rounded-xl bg-gray-white p-3.5 font-sans text-xs text-text-mid list-decimal list-inside">
                <li>Open LinkedIn on desktop and click <strong>Analytics</strong> under your profile.</li>
                <li>Click <strong>Post impressions</strong>, pick any date range you want (e.g. Past 90 or 365 days).</li>
                <li>Click <strong>Export</strong> at the top-right to download your <code>.xlsx</code> file, then drop it above.</li>
              </ol>
            )}
          </div>

          {/* Step 2: Profile & Photo */}
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-display text-lg font-extrabold text-navy-deep">
              2. Customize Your Identity &amp; Numbers
            </h2>

            <div className="flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-gray-white px-4 py-2 font-sans text-xs font-bold text-navy-deep hover:border-royal-blue">
                <ImageIcon className="h-4 w-4 text-royal-blue" />
                {photoDataUrl ? 'Change Photo' : 'Upload Your Photo'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e.target.files?.[0] ?? null)}
                />
              </label>
              {photoDataUrl && (
                <button
                  type="button"
                  onClick={() => {
                    photoImgRef.current = null
                    setPhotoDataUrl(null)
                  }}
                  className="text-xs font-semibold text-text-muted hover:text-red-600"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">Your Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">
                  Date Range Label
                </label>
                <input
                  type="text"
                  value={data.dateRangeLabel}
                  onChange={(e) => setData((p) => ({ ...p, dateRangeLabel: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">
                  Role / Headline
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">Card Title</label>
                <input
                  type="text"
                  value={cardTitle}
                  onChange={(e) => setCardTitle(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
            </div>

            {/* Editable Core Numbers */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-text-mid">Impressions</label>
                <input
                  type="number"
                  min={0}
                  value={data.totalImpressions}
                  onChange={(e) =>
                    setData((p) => ({ ...p, totalImpressions: Number(e.target.value) || 0 }))
                  }
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 font-mono text-xs text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-text-mid">Engagements</label>
                <input
                  type="number"
                  min={0}
                  value={data.totalEngagements}
                  onChange={(e) =>
                    setData((p) => ({ ...p, totalEngagements: Number(e.target.value) || 0 }))
                  }
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 font-mono text-xs text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-text-mid">
                  New Followers
                </label>
                <input
                  type="number"
                  min={0}
                  value={data.newFollowers}
                  onChange={(e) =>
                    setData((p) => ({ ...p, newFollowers: Number(e.target.value) || 0 }))
                  }
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 font-mono text-xs text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] font-semibold text-text-mid">
                  Top Post Impressions
                </label>
                <input
                  type="number"
                  min={0}
                  value={data.topPostImpressions}
                  onChange={(e) =>
                    setData((p) => ({ ...p, topPostImpressions: Number(e.target.value) || 0 }))
                  }
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 font-mono text-xs text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Theme, Format & Toggles */}
          <div className="rounded-3xl border border-border bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-display text-lg font-extrabold text-navy-deep">
              3. Theme &amp; Layout
            </h2>

            <div className="flex flex-wrap gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    themeId === t.id
                      ? 'border-navy-deep bg-navy-deep text-white'
                      : 'border-border bg-gray-white text-text-dark hover:border-royal-blue'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: t.swatch }}
                  />
                  {t.name}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFormat('portrait')}
                className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold ${
                  format === 'portrait'
                    ? 'border-royal-blue bg-royal-blue-soft text-royal-blue'
                    : 'border-border bg-gray-white text-text-mid'
                }`}
              >
                4:5 Portrait (LinkedIn Feed)
              </button>
              <button
                type="button"
                onClick={() => setFormat('square')}
                className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold ${
                  format === 'square'
                    ? 'border-royal-blue bg-royal-blue-soft text-royal-blue'
                    : 'border-border bg-gray-white text-text-mid'
                }`}
              >
                1:1 Square
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: 'Engagements', on: showEngagements, toggle: () => setShowEngagements((v) => !v) },
                { label: 'Followers', on: showFollowers, toggle: () => setShowFollowers((v) => !v) },
                { label: 'Top Post', on: showTopDay, toggle: () => setShowTopDay((v) => !v) },
                { label: 'Momentum Chart', on: showChart, toggle: () => setShowChart((v) => !v) },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.toggle}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${
                    item.on
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-border bg-gray-white text-text-muted'
                  }`}
                >
                  <Check className={`h-3 w-3 ${item.on ? 'opacity-100' : 'opacity-25'}`} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Preview + Export Actions */}
        <div className="lg:col-span-7 space-y-5 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-border bg-white p-4 sm:p-6 shadow-md space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-mid">
                <Sparkles className="h-3.5 w-3.5 text-royal-blue" />
                Live HD Preview ({canvasW} × {canvasH}px)
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-5 py-2.5 font-sans text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-dark"
                >
                  <Download className="h-4 w-4" />
                  Download HD PNG
                </button>
                <button
                  type="button"
                  disabled={exportingVideo}
                  onClick={handleDownloadMovingCard}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-navy-deep px-4 py-2.5 font-sans text-xs sm:text-sm font-bold text-white transition-colors hover:bg-slate-800 disabled:opacity-60"
                >
                  <Film className="h-4 w-4 text-gold" />
                  {exportingVideo ? 'Rendering Video...' : 'Moving Card (.webm)'}
                </button>
              </div>
            </div>

            {videoNotice && (
              <p className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
                {videoNotice}
              </p>
            )}

            <div className="flex justify-center rounded-2xl bg-slate-900/5 p-3 sm:p-5">
              <canvas
                ref={canvasRef}
                className="w-full max-w-[460px] rounded-2xl shadow-2xl border border-black/10"
                style={{ aspectRatio: `${canvasW} / ${canvasH}` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Optional Lead Capture / Growth Audit Card */}
      <div className="rounded-3xl bg-navy-deep p-7 sm:p-10 text-white grid gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 border border-gold/30 px-3 py-1 font-mono text-xs font-bold text-gold">
            Free Bonus · Optional
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight">
            Turn your LinkedIn impressions into booked clients.
          </h2>
          <p className="font-sans text-sm sm:text-base text-white/75 leading-relaxed">
            Want a quick personal note from me on turning your LinkedIn traffic into a high-converting
            website or automated inquiry funnel? Drop your email below.
          </p>
          <Link
            href="/tools/linkedin-optimizer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:text-white transition-colors pt-1"
          >
            Also try my free AI LinkedIn Profile Optimizer
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="lg:col-span-6">
          {leadSent ? (
            <div className="rounded-2xl border border-gold/35 bg-white/10 p-6 space-y-2">
              <p className="font-display text-lg font-bold text-white">You&apos;re in!</p>
              <p className="font-sans text-sm text-white/80">
                I received your note—I&apos;ll send over tailored ideas shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleLeadSubmit}
              className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3.5"
            >
              <input
                type="text"
                name="hp_wrapped"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="First Name"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Your Email *"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
                />
              </div>
              {leadError && <p className="text-xs text-red-400">{leadError}</p>}
              <button
                type="submit"
                disabled={leadSending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-sans text-sm font-bold text-navy-deep hover:bg-gold-light disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {leadSending ? 'Sending...' : 'Send Me Growth Ideas'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
