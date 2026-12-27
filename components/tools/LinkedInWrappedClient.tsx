'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  Upload,
  Download,
  Film,
  Image as ImageIcon,
  ExternalLink,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react'
import {
  DEMO_WRAPPED_DATA,
  parseLinkedInExportFile,
} from '@/lib/tools/linkedin-export-parser'

interface PresetColor {
  id: string
  name: string
  hex: string
}

const PRESET_COLORS: PresetColor[] = [
  { id: 'purple', name: 'Purple', hex: '#7C3AED' },
  { id: 'blue', name: 'Blue', hex: '#2563EB' },
  { id: 'cyan', name: 'Cyan', hex: '#0891B2' },
  { id: 'green', name: 'Emerald', hex: '#059669' },
  { id: 'gold', name: 'Gold', hex: '#CA8A04' },
  { id: 'orange', name: 'Orange', hex: '#EA580C' },
  { id: 'red', name: 'Red', hex: '#DC2626' },
  { id: 'pink', name: 'Pink', hex: '#DB2777' },
  { id: 'silver', name: 'Silver', hex: '#737373' },
]

interface StatItem {
  value: string
  label: string
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const num = parseInt(normalized, 16)
  if (Number.isNaN(num)) return [124, 58, 237]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function lightenRgb([r, g, b]: [number, number, number], amount: number): string {
  const nr = Math.min(255, Math.round(r + (255 - r) * amount))
  const ng = Math.min(255, Math.round(g + (255 - g) * amount))
  const nb = Math.min(255, Math.round(b + (255 - b) * amount))
  return `rgb(${nr}, ${ng}, ${nb})`
}

function formatCompactNum(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '0'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 10_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  return Math.round(n).toLocaleString('en-US')
}

function parseNumericDisplay(raw: string): { num: number; suffix: string; hasDecimal: boolean } {
  const cleaned = raw.trim().replace(/,/g, '')
  const match = cleaned.match(/^([0-9]*\.?[0-9]+)\s*([KMB+%]*)$/i)
  if (!match) return { num: 0, suffix: '', hasDecimal: false }
  return {
    num: parseFloat(match[1]) || 0,
    suffix: match[2] || '',
    hasDecimal: match[1].includes('.'),
  }
}

export function LinkedInWrappedClient() {
  const [accentHex, setAccentHex] = useState('#7C3AED')
  const [displayName, setDisplayName] = useState('Marvellous Adepoju')
  const [dateRangeLabel, setDateRangeLabel] = useState('JAN 1 TO DEC 27')
  const [yearTag, setYearTag] = useState('2026')
  const [showWatermark, setShowWatermark] = useState(true)
  const [isManualExpanded, setIsManualExpanded] = useState(false)
  const [hasUserData, setHasUserData] = useState(false)

  // Photo state + crop controls
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null)
  const [photoZoom, setPhotoZoom] = useState(1)
  const [photoPanY, setPhotoPanY] = useState(0)

  // 4 floating poster stats (editable directly or populated from LinkedIn export)
  const [stats, setStats] = useState<StatItem[]>([
    { value: formatCompactNum(DEMO_WRAPPED_DATA.totalImpressions), label: 'Impressions' },
    { value: formatCompactNum(DEMO_WRAPPED_DATA.newFollowers), label: 'New followers' },
    { value: formatCompactNum(DEMO_WRAPPED_DATA.totalEngagements), label: 'Engagements' },
    { value: `${DEMO_WRAPPED_DATA.engagementRate}%`, label: 'Engagement rate' },
  ])

  const [parseMessage, setParseMessage] = useState<string | null>(null)
  const [parseError, setParseError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const [exportingVideo, setExportingVideo] = useState(false)
  const [videoNotice, setVideoNotice] = useState<string | null>(null)

  // Optional growth note lead box
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [leadSending, setLeadSending] = useState(false)
  const [leadSent, setLeadSent] = useState(false)
  const [leadError, setLeadError] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const photoImgRef = useRef<HTMLImageElement | null>(null)
  const rafRef = useRef<number>(0)

  const drawPoster = useCallback(
    (phase = 0, reveal = 1) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const W = 1080
      const H = 1350
      if (canvas.width !== W) canvas.width = W
      if (canvas.height !== H) canvas.height = H

      const rgb = hexToRgb(accentHex)
      const [r, g, b] = rgb
      const softTint = lightenRgb(rgb, 0.58)
      const brightTint = lightenRgb(rgb, 0.78)

      const ease = 1 - Math.pow(1 - Math.min(1, Math.max(0, reveal)), 3)

      // 1. Deep Obsidian / Tinted Midnight Base
      const base = ctx.createLinearGradient(0, 0, 0, H)
      base.addColorStop(0, `rgb(${Math.round(r * 0.08)}, ${Math.round(g * 0.06)}, ${Math.round(b * 0.14)})`)
      base.addColorStop(0.55, '#07060B')
      base.addColorStop(1, '#040307')
      ctx.fillStyle = base
      ctx.fillRect(0, 0, W, H)

      // 2. Ambient Upper Aurora Glow
      const aura = ctx.createRadialGradient(W * 0.5, 290, 40, W * 0.5, 290, 620)
      aura.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.58)`)
      aura.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.18)`)
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, W, H)

      // 3. Undulating Luminous Neon Ribbon Waves (top half behind avatar & title)
      ctx.save()
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const yBase = 165 + wIdx * 105
        const amp = 48 + wIdx * 14
        const freq = 0.0042 + wIdx * 0.0007
        const speed = phase * (1 + wIdx * 0.35)

        ctx.beginPath()
        ctx.moveTo(-40, yBase + Math.sin(speed) * amp)
        for (let x = -40; x <= W + 40; x += 24) {
          const y =
            yBase +
            Math.sin(x * freq + speed + wIdx * 1.4) * amp +
            Math.cos(x * freq * 0.5 - speed * 0.7) * 22
          ctx.lineTo(x, y)
        }
        ctx.lineTo(W + 40, yBase + 220)
        ctx.lineTo(-40, yBase + 220)
        ctx.closePath()

        const ribbonGrad = ctx.createLinearGradient(0, yBase - amp, W, yBase + 160)
        ribbonGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.05 + wIdx * 0.03})`)
        ribbonGrad.addColorStop(0.5, `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 35)}, ${Math.min(255, b + 45)}, ${0.28 - wIdx * 0.05})`)
        ribbonGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.04)`)
        ctx.fillStyle = ribbonGrad
        ctx.fill()

        // Crisp luminous top edge line on each wave
        ctx.beginPath()
        for (let x = -40; x <= W + 40; x += 20) {
          const y =
            yBase +
            Math.sin(x * freq + speed + wIdx * 1.4) * amp +
            Math.cos(x * freq * 0.5 - speed * 0.7) * 22
          if (x === -40) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = `rgba(${Math.min(255, r + 85)}, ${Math.min(255, g + 75)}, ${Math.min(255, b + 95)}, ${0.42 - wIdx * 0.09})`
        ctx.lineWidth = 2.5
        ctx.stroke()
      }
      ctx.restore()

      // Lower subtle glow behind floating numerals
      const lowerGlow = ctx.createRadialGradient(W * 0.5, 980, 30, W * 0.5, 980, 520)
      lowerGlow.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.16)`)
      lowerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = lowerGlow
      ctx.fillRect(0, 0, W, H)

      // 4. Centered Circular Portrait with Crisp White + Accent Gradient Ring
      const cx = W / 2
      const cy = 265
      const avatarR = 132

      // Outer luminous halo
      ctx.save()
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.75)`
      ctx.shadowBlur = 46
      const ringGrad = ctx.createLinearGradient(cx - avatarR, cy - avatarR, cx + avatarR, cy + avatarR)
      ringGrad.addColorStop(0, '#FFFFFF')
      ringGrad.addColorStop(0.5, softTint)
      ringGrad.addColorStop(1, accentHex)
      ctx.beginPath()
      ctx.arc(cx, cy, avatarR + 12, 0, Math.PI * 2)
      ctx.fillStyle = ringGrad
      ctx.fill()
      ctx.restore()

      // White crisp inner rim
      ctx.beginPath()
      ctx.arc(cx, cy, avatarR + 5, 0, Math.PI * 2)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()

      // Photo or clean placeholder circle
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, avatarR, 0, Math.PI * 2)
      ctx.clip()

      if (photoImgRef.current) {
        const img = photoImgRef.current
        const baseScale = Math.max((avatarR * 2) / img.width, (avatarR * 2) / img.height)
        const scale = baseScale * photoZoom
        const drawW = img.width * scale
        const drawH = img.height * scale
        const offsetX = cx - drawW / 2
        const offsetY = cy - drawH / 2 + photoPanY * (avatarR * 0.65)
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
      } else {
        const phGrad = ctx.createLinearGradient(cx - avatarR, cy - avatarR, cx + avatarR, cy + avatarR)
        phGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.85)`)
        phGrad.addColorStop(1, '#18142B')
        ctx.fillStyle = phGrad
        ctx.fillRect(cx - avatarR, cy - avatarR, avatarR * 2, avatarR * 2)

        const initials = displayName
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() || '')
          .join('')
        ctx.font = '800 68px "Inter", sans-serif'
        ctx.fillStyle = 'rgba(255,255,255,0.92)'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(initials || 'YOU', cx, cy + 4)
      }
      ctx.restore()

      // 5. Editorial Title Lockup: Bold "LinkedIn" + Italic Serif "Wrapped"
      ctx.save()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'alphabetic'

      ctx.font = '900 108px "Inter", sans-serif'
      const liWidth = ctx.measureText('LinkedIn ').width
      ctx.font = 'italic 400 124px "Instrument Serif", Georgia, serif'
      const wrWidth = ctx.measureText('Wrapped').width
      const totalTitleW = liWidth + wrWidth
      const titleStartX = cx - totalTitleW / 2
      const titleY = 556

      ctx.textAlign = 'left'
      ctx.font = '900 108px "Inter", sans-serif'
      ctx.fillStyle = '#FFFFFF'
      ctx.fillText('LinkedIn ', titleStartX, titleY)

      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.65)`
      ctx.shadowBlur = 28
      ctx.font = 'italic 400 124px "Instrument Serif", Georgia, serif'
      ctx.fillStyle = brightTint
      ctx.fillText('Wrapped', titleStartX + liWidth, titleY + 2)
      ctx.restore()

      // 6. Monospace Year Pill: >_ MY 2026
      const pillLabel = `>_  MY ${yearTag || '2026'}`
      ctx.save()
      ctx.font = '700 26px "JetBrains Mono", monospace'
      const pw = ctx.measureText(pillLabel).width + 54
      const ph = 52
      const px = cx - pw / 2
      const py = 594
      ctx.beginPath()
      ctx.roundRect(px, py, pw, ph, 14)
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.22)`
      ctx.fill()
      ctx.lineWidth = 1.6
      ctx.strokeStyle = `rgba(${Math.min(255, r + 60)}, ${Math.min(255, g + 50)}, ${Math.min(255, b + 65)}, 0.55)`
      ctx.stroke()

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = brightTint
      ctx.fillText(pillLabel, cx, py + ph / 2 + 1)
      ctx.restore()

      // 7. Pure Editorial 2x2 Floating Stat Grid (ZERO BOXES OR BORDERS!)
      const colLeftX = W * 0.27
      const colRightX = W * 0.73
      const rowTopY = 815
      const rowBotY = 1045

      const coords = [
        [colLeftX, rowTopY],
        [colRightX, rowTopY],
        [colLeftX, rowBotY],
        [colRightX, rowBotY],
      ]

      stats.slice(0, 4).forEach((stat, idx) => {
        const [sx, sy] = coords[idx]
        const parsed = parseNumericDisplay(stat.value)
        let displayVal = stat.value || '0'
        if (reveal < 1 && parsed.num > 0) {
          const cur = parsed.num * ease
          displayVal = parsed.hasDecimal
            ? `${cur.toFixed(1)}${parsed.suffix}`
            : `${Math.round(cur).toLocaleString('en-US')}${parsed.suffix}`
        }

        ctx.save()
        ctx.textAlign = 'center'
        ctx.textBaseline = 'alphabetic'

        // Subtle numeral vertical gradient tint
        const numGrad = ctx.createLinearGradient(sx, sy - 95, sx, sy + 10)
        numGrad.addColorStop(0, '#FFFFFF')
        numGrad.addColorStop(0.55, brightTint)
        numGrad.addColorStop(1, softTint)

        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.45)`
        ctx.shadowBlur = 24
        ctx.font = '900 108px "Inter", sans-serif'
        ctx.fillStyle = numGrad
        ctx.fillText(displayVal, sx, sy)

        ctx.shadowBlur = 0
        ctx.font = '600 28px "Inter", sans-serif'
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)'
        ctx.fillText(stat.label || '', sx, sy + 48)
        ctx.restore()
      })

      // Hairline divider before footer strip
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(86, 1185)
      ctx.lineTo(W - 86, 1185)
      ctx.stroke()

      // 8. Poster Footer Strip (Name left · Exact Date Range right · Optional watermark bottom)
      ctx.save()
      ctx.textBaseline = 'alphabetic'
      ctx.font = '700 30px "Inter", sans-serif'
      ctx.fillStyle = '#FFFFFF'
      ctx.textAlign = 'left'
      ctx.fillText(displayName || 'Your Name', 86, 1244)

      ctx.font = '700 24px "JetBrains Mono", monospace'
      ctx.fillStyle = brightTint
      ctx.textAlign = 'right'
      ctx.fillText((dateRangeLabel || 'CUSTOM PERIOD').toUpperCase(), W - 86, 1242)

      if (showWatermark) {
        ctx.textAlign = 'center'
        ctx.font = '500 21px "JetBrains Mono", monospace'
        ctx.fillStyle = 'rgba(255, 255, 255, 0.50)'
        ctx.fillText('Make yours at marveldevelops.com/wrapped', W / 2, 1304)
      }
      ctx.restore()
    },
    [accentHex, displayName, dateRangeLabel, yearTag, showWatermark, stats, photoZoom, photoPanY]
  )

  // Gentle live ribbon breathing animation on the preview canvas
  useEffect(() => {
    let start = performance.now()
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000
      drawPoster(elapsed * 0.65, 1)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [drawPoster, photoDataUrl])

  const handleExportUpload = async (file: File | null) => {
    if (!file) return
    setParseError(null)
    setParseMessage(null)
    try {
      const parsed = await parseLinkedInExportFile(file)
      const rangeUpper = parsed.dateRangeLabel
        .replace(/\s*–\s*/g, ' TO ')
        .replace(/,\s*\d{4}/g, '')
        .toUpperCase()
      const yrMatch = parsed.dateRangeLabel.match(/\b(20\d{2})\b/g)
      if (yrMatch && yrMatch.length > 0) setYearTag(yrMatch[yrMatch.length - 1])
      setDateRangeLabel(rangeUpper || 'CUSTOM PERIOD')

      setStats([
        { value: formatCompactNum(parsed.totalImpressions), label: 'Impressions' },
        { value: formatCompactNum(parsed.newFollowers), label: 'New followers' },
        { value: formatCompactNum(parsed.totalEngagements), label: 'Engagements' },
        {
          value: parsed.activeDays > 0 ? String(parsed.activeDays) : `${parsed.engagementRate}%`,
          label: parsed.activeDays > 0 ? 'Active days' : 'Engagement rate',
        },
      ])
      setHasUserData(true)
      setIsManualExpanded(true)
      setParseMessage(`Loaded "${file.name}" (${parsed.dateRangeLabel}) right in your browser.`)
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Could not read that file.')
    }
  }

  const handlePhotoUpload = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : null
      if (!res) return
      const img = new window.Image()
      img.onload = () => {
        photoImgRef.current = img
        setPhotoDataUrl(res)
        setPhotoZoom(1)
        setPhotoPanY(0)
      }
      img.src = res
    }
    reader.readAsDataURL(file)
  }

  const handleDownloadPng = () => {
    drawPoster(0.8, 1)
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
    link.download = `${slug}-linkedin-wrapped.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  }

  const handleDownloadMovingCard = async () => {
    const canvas = canvasRef.current
    if (!canvas || typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      setVideoNotice('Moving card export works best in Chrome, Edge & Firefox. Download the PNG image on this browser.')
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
      const done = new Promise<void>((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
          a.href = url
          a.download = `${slug}-linkedin-wrapped.webm`
          a.click()
          setTimeout(() => URL.revokeObjectURL(url), 4000)
          resolve()
        }
      })

      recorder.start()
      const startTime = performance.now()
      const totalMs = 3600
      const step = (now: number) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / 1700)
        drawPoster((elapsed / 1000) * 1.1, t)
        if (elapsed < totalMs) {
          requestAnimationFrame(step)
        } else {
          recorder.stop()
        }
      }
      requestAnimationFrame(step)
      await done
    } catch {
      setVideoNotice('Could not render moving card here—please use Download as an image (.png).')
    } finally {
      setExportingVideo(false)
    }
  }

  const updateStat = (index: number, field: keyof StatItem, val: string) => {
    setStats((prev) => prev.map((s, i) => (i === index ? { ...s, [field]: val } : s)))
    setHasUserData(true)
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
          note: `Range: ${dateRangeLabel} | ${stats.map((s) => `${s.label}: ${s.value}`).join(', ')}`,
          honeypot,
        }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        setLeadError(j.error || 'Could not send right now.')
      } else {
        setLeadSent(true)
      }
    } catch {
      setLeadError('Network error—please try again.')
    } finally {
      setLeadSending(false)
    }
  }

  const [ar, ag, ab] = hexToRgb(accentHex)

  return (
    <div className="space-y-16">
      {/* Exact 2-Column Editorial Layout: Steps Left · Sticky Glowing Poster Right */}
      <div className="grid gap-12 lg:grid-cols-[minmax(0,608px)_440px] lg:gap-16 items-start justify-between">
        {/* LEFT COLUMN: Steps 01–04 */}
        <div className="space-y-5">
          {/* Step 01 */}
          <div className="rounded-[20px] border border-[#E7E4DF] bg-white p-6 sm:p-7 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.08)] space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[13px] font-bold tracking-[0.14em] text-[#6D28D9]">
                01
              </span>
              <h2 className="font-sans text-[22px] font-extrabold tracking-[-0.025em] text-[#111111]">
                Export your LinkedIn data
              </h2>
            </div>

            <ol className="space-y-2 text-[15px] leading-relaxed text-[#4A4845] list-decimal list-inside">
              <li>Open your LinkedIn analytics on a desktop computer.</li>
              <li>Pick <strong>any date range</strong> you want (90 days, 365 days, or custom).</li>
              <li>Click <strong>Export</strong> in the top-right to save your Excel file.</li>
            </ol>

            <a
              href="https://www.linkedin.com/analytics/creator/content/?metricType=IMPRESSIONS&timeRange=past_365_days"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#DEDAD3] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9]"
            >
              Open my LinkedIn analytics
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Step 02 */}
          <div className="rounded-[20px] border border-[#E7E4DF] bg-white p-6 sm:p-7 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.08)] space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[13px] font-bold tracking-[0.14em] text-[#6D28D9]">
                02
              </span>
              <h2 className="font-sans text-[22px] font-extrabold tracking-[-0.025em] text-[#111111]">
                Upload the file
              </h2>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                handleExportUpload(e.dataTransfer.files?.[0] ?? null)
              }}
              className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] border-[1.6px] border-dashed px-5 py-7 text-center transition-colors ${
                isDragging
                  ? 'border-[#6D28D9] bg-[#F1EBFF]'
                  : 'border-[#B79DF3] bg-[#FAF8FF] hover:border-[#6D28D9]'
              }`}
            >
              <Upload className="h-6 w-6 text-[#6D28D9]" />
              <span className="text-[15px] font-bold text-[#111111]">
                Choose your Excel file or drop it here
              </span>
              <span className="text-[13px] text-[#5B5854]">
                Starts with <code className="font-mono text-xs">AggregateAnalytics</code> (.xlsx or .csv)
              </span>
              <input
                type="file"
                accept=".xlsx,.csv"
                className="hidden"
                onChange={(e) => handleExportUpload(e.target.files?.[0] ?? null)}
              />
            </label>

            {parseMessage && (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                {parseMessage}
              </p>
            )}
            {parseError && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {parseError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <span className="text-[#6B6863]">
                Runs right in your browser. Never sent or saved anywhere.
              </span>
              <button
                type="button"
                onClick={() => setIsManualExpanded((v) => !v)}
                className="font-semibold text-[#6D28D9] underline underline-offset-4 hover:opacity-80"
              >
                {isManualExpanded ? 'Hide customizer' : 'No file? Type your numbers in by hand'}
              </button>
            </div>
          </div>

          {/* Step 03: Make It Yours */}
          {isManualExpanded && (
            <div className="rounded-[20px] border border-[#E7E4DF] bg-white p-6 sm:p-7 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.08)] space-y-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[13px] font-bold tracking-[0.14em] text-[#6D28D9]">
                  03
                </span>
                <h2 className="font-sans text-[22px] font-extrabold tracking-[-0.025em] text-[#111111]">
                  Make it yours
                </h2>
              </div>

              {/* 9 Circular Swatches + Custom Color Picker */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6863]">
                  Color Theme
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {PRESET_COLORS.map((c) => {
                    const active = accentHex.toLowerCase() === c.hex.toLowerCase()
                    return (
                      <button
                        key={c.id}
                        type="button"
                        title={c.name}
                        onClick={() => setAccentHex(c.hex)}
                        className={`h-8 w-8 rounded-full transition-transform ${
                          active
                            ? 'scale-110 ring-2 ring-[#111111] ring-offset-2'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    )
                  })}
                  <label
                    title="Pick any custom color"
                    className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DEDAD3] overflow-hidden"
                    style={{
                      background:
                        'conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                    }}
                  >
                    <input
                      type="color"
                      value={accentHex}
                      onChange={(e) => setAccentHex(e.target.value)}
                      className="h-10 w-10 cursor-pointer opacity-0"
                    />
                  </label>
                </div>
              </div>

              {/* Name + Date Range */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#4A4845]">Your name</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="First and last name"
                    className="w-full rounded-xl border border-[#DEDAD3] bg-[#FBFAF8] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#4A4845]">Date range</label>
                  <input
                    type="text"
                    value={dateRangeLabel}
                    onChange={(e) => setDateRangeLabel(e.target.value)}
                    placeholder="JAN 1 TO DEC 27"
                    className="w-full rounded-xl border border-[#DEDAD3] bg-[#FBFAF8] px-3.5 py-2.5 font-mono text-xs uppercase text-[#111111] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload + Crop Sliders */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DEDAD3] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] hover:border-[#6D28D9]">
                    <ImageIcon className="h-4 w-4 text-[#6D28D9]" />
                    {photoDataUrl ? 'Change photo' : 'Add your photo'}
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
                      className="text-xs font-semibold text-[#6B6863] hover:text-red-600"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {photoDataUrl && (
                  <div className="grid gap-3 sm:grid-cols-2 rounded-xl bg-[#FBFAF8] border border-[#E7E4DF] p-3">
                    <label className="space-y-1 text-xs font-medium text-[#4A4845]">
                      <span>Zoom</span>
                      <input
                        type="range"
                        min={1}
                        max={2.2}
                        step={0.05}
                        value={photoZoom}
                        onChange={(e) => setPhotoZoom(parseFloat(e.target.value))}
                        className="w-full accent-[#6D28D9]"
                      />
                    </label>
                    <label className="space-y-1 text-xs font-medium text-[#4A4845]">
                      <span>Vertical position</span>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={photoPanY}
                        onChange={(e) => setPhotoPanY(parseFloat(e.target.value))}
                        className="w-full accent-[#6D28D9]"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* 2x2 Editable Numbers & Labels */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6863]">
                  Your four numbers
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {stats.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#E7E4DF] bg-[#FBFAF8] p-2.5 space-y-1.5"
                    >
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) => updateStat(idx, 'value', e.target.value)}
                        placeholder="e.g. 248K"
                        className="w-full rounded-lg border border-[#DEDAD3] bg-white px-2.5 py-1.5 font-sans text-sm font-extrabold text-[#111111] focus:border-[#6D28D9] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={st.label}
                        onChange={(e) => updateStat(idx, 'label', e.target.value)}
                        placeholder="Label"
                        className="w-full rounded-lg border border-transparent bg-transparent px-1 py-0.5 text-xs font-medium text-[#4A4845] focus:border-[#DEDAD3] focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Attribution Checkbox */}
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#4A4845]">
                <input
                  type="checkbox"
                  checked={showWatermark}
                  onChange={(e) => setShowWatermark(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#6D28D9]"
                />
                <span>Show the link at the bottom so others can make theirs</span>
              </label>
            </div>
          )}

          {/* Step 04: Download & Post */}
          <div className="rounded-[20px] border border-[#E7E4DF] bg-white p-6 sm:p-7 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.08)] space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[13px] font-bold tracking-[0.14em] text-[#6D28D9]">
                04
              </span>
              <h2 className="font-sans text-[22px] font-extrabold tracking-[-0.025em] text-[#111111]">
                Download and post it
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={exportingVideo}
                onClick={handleDownloadMovingCard}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60"
                style={{ backgroundColor: accentHex }}
              >
                <Film className="h-4 w-4" />
                {exportingVideo ? 'Rendering moving card...' : 'Download the moving card'}
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DEDAD3] bg-white px-5 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
              >
                <Download className="h-4 w-4" />
                Download as an image
              </button>
            </div>

            {videoNotice && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                {videoNotice}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Glowing 1080x1350 Poster Canvas */}
        <div className="lg:sticky lg:top-20 space-y-3">
          <div
            className="overflow-hidden rounded-[20px] transition-shadow duration-300"
            style={{
              boxShadow: `0 30px 60px -24px rgba(${ar}, ${ag}, ${ab}, 0.48)`,
            }}
          >
            <canvas
              ref={canvasRef}
              className="block w-full h-auto"
              style={{ aspectRatio: '1080 / 1350' }}
            />
          </div>
          <p className="text-center text-[13px] font-medium text-[#6B6863]">
            {hasUserData
              ? 'Live preview — ready to download in 1080 × 1350 (4:5 LinkedIn portrait).'
              : 'Example preview — upload your Excel file or click "Type your numbers in by hand".'}
          </p>
        </div>
      </div>

      {/* Subtle Optional Newsletter / Growth CTA */}
      <div className="rounded-[24px] border border-[#E7E4DF] bg-white p-7 sm:p-9 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.06)] grid gap-6 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            Built by Marvellous Adepoju
          </p>
          <h3 className="font-sans text-2xl font-black tracking-tight text-[#111111]">
            Want those LinkedIn views to turn into real clients?
          </h3>
          <p className="text-sm leading-relaxed text-[#4A4845]">
            Drop your email for practical website, SEO, and AI-automation notes—or jump straight to
            my{' '}
            <Link href="/tools/linkedin-optimizer" className="font-semibold text-[#6D28D9] underline">
              AI LinkedIn Profile Optimizer
            </Link>
            .
          </p>
        </div>

        <div className="lg:col-span-6">
          {leadSent ? (
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
              <Check className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>Thanks! You&apos;re on the list.</span>
            </div>
          ) : (
            <form onSubmit={handleLeadSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                name="hp_wr"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <input
                type="text"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="First name"
                className="sm:w-36 rounded-xl border border-[#DEDAD3] bg-[#FBFAF8] px-3.5 py-3 text-sm text-[#111111] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
              />
              <input
                type="email"
                required
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-xl border border-[#DEDAD3] bg-[#FBFAF8] px-3.5 py-3 text-sm text-[#111111] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={leadSending}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#111111] px-5 py-3 text-sm font-bold text-white hover:bg-[#6D28D9] transition-colors disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {leadSending ? 'Sending...' : 'Join'}
              </button>
              {leadError && <p className="text-xs text-red-600">{leadError}</p>}
            </form>
          )}
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-[#6B6863]">
            <Link href="/tools" className="inline-flex items-center gap-1 hover:text-[#6D28D9]">
              More Free Tools
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/#contact" className="inline-flex items-center gap-1 hover:text-[#6D28D9]">
              Work With Marvellous
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
