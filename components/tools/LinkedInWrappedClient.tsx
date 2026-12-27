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
  type LinkedInWrappedData,
  parseLinkedInExportFile,
} from '@/lib/tools/linkedin-export-parser'

type MetricKey =
  | 'impressions'
  | 'newFollowers'
  | 'totalFollowers'
  | 'engagements'
  | 'activeDays'
  | 'membersReached'
  | 'engagementRate'
  | 'topPost'

interface MetricOption {
  key: MetricKey
  label: string
  getValue: (d: LinkedInWrappedData) => string
}

const METRIC_OPTIONS: MetricOption[] = [
  { key: 'impressions', label: 'Impressions', getValue: (d) => formatCompactNum(d.totalImpressions) },
  { key: 'newFollowers', label: 'New followers', getValue: (d) => formatCompactNum(d.newFollowers) },
  { key: 'totalFollowers', label: 'Total followers', getValue: (d) => formatCompactNum(d.totalFollowers) },
  { key: 'engagements', label: 'Engagements', getValue: (d) => formatCompactNum(d.totalEngagements) },
  { key: 'activeDays', label: 'Active days', getValue: (d) => String(d.activeDays) },
  { key: 'membersReached', label: 'Members reached', getValue: (d) => formatCompactNum(d.membersReached) },
  { key: 'engagementRate', label: 'Engagement rate', getValue: (d) => `${d.engagementRate}%` },
  { key: 'topPost', label: 'Top post reach', getValue: (d) => formatCompactNum(d.topPostImpressions) },
]

function buildStatsFromSelection(data: LinkedInWrappedData, keys: MetricKey[]): StatItem[] {
  return keys.slice(0, 4).map((k) => {
    const opt = METRIC_OPTIONS.find((m) => m.key === k) ?? METRIC_OPTIONS[0]
    return { value: opt.getValue(data), label: opt.label }
  })
}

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
  const [nameTouched, setNameTouched] = useState(false)
  const [dateRangeLabel, setDateRangeLabel] = useState('JAN 1 TO DEC 27')
  const [yearTag, setYearTag] = useState('2026')
  const [showWatermark, setShowWatermark] = useState(true)
  const [hasUserData, setHasUserData] = useState(false)
  const [parsedData, setParsedData] = useState<LinkedInWrappedData>(DEMO_WRAPPED_DATA)
  const [selectedMetrics, setSelectedMetrics] = useState<MetricKey[]>([
    'impressions',
    'newFollowers',
    'engagements',
    'activeDays',
  ])

  // Photo state + crop controls
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null)
  const [photoZoom, setPhotoZoom] = useState(1)
  const [photoPanY, setPhotoPanY] = useState(0)

  // 4 floating poster stats (editable directly or populated from LinkedIn export)
  const [stats, setStats] = useState<StatItem[]>(() =>
    buildStatsFromSelection(DEMO_WRAPPED_DATA, [
      'impressions',
      'newFollowers',
      'engagements',
      'activeDays',
    ])
  )

  const [parseMessage, setParseMessage] = useState<string | null>(null)
  const [parseError, setParseError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const [exportingVideo, setExportingVideo] = useState(false)
  const [videoNotice, setVideoNotice] = useState<string | null>(null)
  const [downloadsUnlocked, setDownloadsUnlocked] = useState(false)
  const [pendingAction, setPendingAction] = useState<'video' | 'image' | null>(null)
  const [unlockEmail, setUnlockEmail] = useState('')
  const [unlockSending, setUnlockSending] = useState(false)
  const [unlockError, setUnlockError] = useState<string | null>(null)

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
  const isRecordingRef = useRef<boolean>(false)

  useEffect(() => {
    try {
      if (localStorage.getItem('md_wrapped_video_unlocked_v1') === '1') {
        setDownloadsUnlocked(true)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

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

  // Gentle live ribbon breathing animation on the preview canvas (pauses cleanly while recording video)
  useEffect(() => {
    const start = performance.now()
    const loop = (now: number) => {
      if (!isRecordingRef.current) {
        const elapsed = (now - start) / 1000
        drawPoster(elapsed * 0.65, 1)
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [drawPoster, photoDataUrl])

  const handleToggleMetric = (key: MetricKey) => {
    setSelectedMetrics((prev) => {
      let next: MetricKey[]
      if (prev.includes(key)) {
        if (prev.length <= 1) return prev
        next = prev.filter((k) => k !== key)
      } else if (prev.length < 4) {
        next = [...prev, key]
      } else {
        // Replace the 4th slot with the newly picked metric so selection always feels effortless
        next = [...prev.slice(0, 3), key]
      }
      setStats(buildStatsFromSelection(parsedData, next))
      return next
    })
  }

  const handleExportUpload = async (file: File | null) => {
    if (!file) return
    setParseError(null)
    setParseMessage(null)
    try {
      const parsed = await parseLinkedInExportFile(file)
      setParsedData(parsed)
      const rangeUpper = parsed.dateRangeLabel
        .replace(/\s*–\s*/g, ' TO ')
        .replace(/,\s*\d{4}/g, '')
        .toUpperCase()
      const yrMatch = parsed.dateRangeLabel.match(/\b(20\d{2})\b/g)
      if (yrMatch && yrMatch.length > 0) setYearTag(yrMatch[yrMatch.length - 1])
      setDateRangeLabel(rangeUpper || 'CUSTOM PERIOD')

      if (parsed.inferredHandle && !nameTouched) {
        setDisplayName(`@${parsed.inferredHandle}`)
      }

      setStats(buildStatsFromSelection(parsed, selectedMetrics))
      setHasUserData(true)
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

  const runPngDownload = () => {
    drawPoster(0.8, 1)
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
    link.download = `${slug}-linkedin-wrapped.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  }

  const handleDownloadPng = () => {
    if (downloadsUnlocked) {
      runPngDownload()
    } else {
      setPendingAction('image')
    }
  }

  const runVideoAnimationDownload = async () => {
    const srcCanvas = canvasRef.current
    if (!srcCanvas || typeof MediaRecorder === 'undefined') {
      setVideoNotice('Video animation export is not supported on this browser. Please use Download as an image (.png).')
      return
    }
    setVideoNotice(null)
    setExportingVideo(true)
    isRecordingRef.current = true

    let stream: MediaStream | null = null
    try {
      // Dedicated 720x900 offscreen canvas (exact 4:5 portrait) so mobile & desktop encode smoothly with zero dropped frames
      const recCanvas = document.createElement('canvas')
      recCanvas.width = 720
      recCanvas.height = 900
      const recCtx = recCanvas.getContext('2d')
      if (!recCtx || !recCanvas.captureStream) {
        throw new Error('Canvas stream unavailable')
      }

      // Prefer native H.264 MP4 (plays on iPhone, Android, WhatsApp, LinkedIn & VLC), then VP8 WebM (far more compatible than VP9)
      const candidates = [
        'video/mp4;codecs=avc1.42E01E',
        'video/mp4;codecs=avc1',
        'video/mp4',
        'video/webm;codecs=vp8',
        'video/webm',
      ]
      const mimeType = candidates.find((c) => MediaRecorder.isTypeSupported(c)) || ''
      const isMp4 = mimeType.includes('mp4')
      const ext = isMp4 ? 'mp4' : 'webm'

      stream = recCanvas.captureStream(30)
      const videoTrack = stream.getVideoTracks()[0] as (MediaStreamTrack & { requestFrame?: () => void }) | undefined

      const recorderOptions: MediaRecorderOptions = mimeType
        ? { mimeType, videoBitsPerSecond: 3_000_000 }
        : { videoBitsPerSecond: 3_000_000 }
      const recorder = new MediaRecorder(stream, recorderOptions)
      const chunks: BlobPart[] = []
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data)
      }

      const done = new Promise<Blob>((resolve, reject) => {
        recorder.onerror = () => reject(new Error('Recorder error'))
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType || 'video/webm' })
          resolve(blob)
        }
      })

      const paintFrame = (phase: number, reveal: number) => {
        drawPoster(phase, reveal)
        recCtx.clearRect(0, 0, 720, 900)
        recCtx.drawImage(srcCanvas, 0, 0, 720, 900)
        if (videoTrack && typeof videoTrack.requestFrame === 'function') {
          videoTrack.requestFrame()
        }
      }

      // Paint first frame before starting recorder so frame 0 is never blank
      paintFrame(0, 0.05)
      // Use 200ms timeslice so chunks flush continuously and container headers stay valid
      recorder.start(200)

      const totalMs = 3600
      const startTime = performance.now()
      await new Promise<void>((resolve) => {
        const step = (now: number) => {
          const elapsed = now - startTime
          const t = Math.min(1, elapsed / 1700)
          paintFrame((elapsed / 1000) * 1.15, t)
          if (elapsed < totalMs) {
            requestAnimationFrame(step)
          } else {
            paintFrame((totalMs / 1000) * 1.15, 1)
            resolve()
          }
        }
        requestAnimationFrame(step)
      })

      if (recorder.state !== 'inactive') {
        recorder.stop()
      }
      const blob = await done
      if (blob.size < 5000) {
        throw new Error('Generated video was empty')
      }

      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'linkedin'
      a.href = url
      a.download = `${slug}-linkedin-wrapped.${ext}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      setTimeout(() => URL.revokeObjectURL(url), 5000)

      if (!isMp4) {
        setVideoNotice('Downloaded as .webm (your browser does not support native MP4 recording). Plays smoothly in Chrome, Edge, LinkedIn desktop, and modern players.')
      }
    } catch {
      setVideoNotice('Could not render video animation on this device. Please use Download as an image (.png).')
    } finally {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop())
      }
      isRecordingRef.current = false
      setExportingVideo(false)
    }
  }

  const handleDownloadVideoAnimation = () => {
    if (downloadsUnlocked) {
      void runVideoAnimationDownload()
    } else {
      setPendingAction('video')
    }
  }

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUnlockError(null)
    const cleanEmail = unlockEmail.trim()
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setUnlockError('Please enter a valid email address.')
      return
    }
    const actionToRun = pendingAction || 'image'
    setUnlockSending(true)
    try {
      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: displayName || 'LinkedIn Creator',
          email: cleanEmail,
          tool:
            actionToRun === 'video'
              ? 'LinkedIn Wrapped (Video Animation)'
              : 'LinkedIn Wrapped (HD Image)',
          note: `Range: ${dateRangeLabel} | ${stats.map((s) => `${s.label}: ${s.value}`).join(', ')}`,
          honeypot,
        }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        setUnlockError(j.error || 'Could not unlock right now. Please try again.')
        return
      }
      try {
        localStorage.setItem('md_wrapped_video_unlocked_v1', '1')
      } catch {
        // ignore
      }
      setDownloadsUnlocked(true)
      setPendingAction(null)
      if (actionToRun === 'video') {
        void runVideoAnimationDownload()
      } else {
        runPngDownload()
      }
    } catch {
      setUnlockError('Network error. Please try again.')
    } finally {
      setUnlockSending(false)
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

            <p className="text-[13px] text-[#6B6863]">
              Runs right in your browser. Never sent or saved anywhere — or edit any field below by hand.
            </p>
          </div>

          {/* Step 03: Make It Yours (Always visible so Name, Photo & 8-Stat Picker are effortless to find) */}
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
                  <label className="block text-xs font-semibold text-[#4A4845]">Your name or @handle</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setNameTouched(true)
                      setDisplayName(e.target.value)
                    }}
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
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6863]">
                  Profile Photo
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DEDAD3] bg-[#FAF8FF] px-4 py-2.5 text-sm font-semibold text-[#111111] hover:border-[#6D28D9]">
                    <ImageIcon className="h-4 w-4 text-[#6D28D9]" />
                    {photoDataUrl ? 'Change profile photo' : 'Upload your profile photo'}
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

              {/* Pick any 4 stats from 8 LinkedIn metrics */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6863]">
                    Choose which 4 stats to show
                  </label>
                  <span className="font-mono text-[11px] font-bold text-[#6D28D9]">
                    {selectedMetrics.length}/4 selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {METRIC_OPTIONS.map((opt) => {
                    const active = selectedMetrics.includes(opt.key)
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleToggleMetric(opt.key)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                            : 'border-[#DEDAD3] bg-[#FBFAF8] text-[#4A4845] hover:border-[#6D28D9] hover:text-[#111111]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        <span>{opt.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 2x2 Editable Numbers & Labels */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6B6863]">
                  Fine-tune your 4 card slots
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
                onClick={handleDownloadVideoAnimation}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60"
                style={{ backgroundColor: accentHex }}
              >
                <Film className="h-4 w-4" />
                {exportingVideo
                  ? 'Rendering video animation...'
                  : downloadsUnlocked
                    ? 'Download Video Animation'
                    : 'Unlock Free Video Animation'}
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DEDAD3] bg-white px-5 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
              >
                <Download className="h-4 w-4" />
                {downloadsUnlocked ? 'Download as an image' : 'Unlock HD Image'}
              </button>
            </div>

            {pendingAction && !downloadsUnlocked && (
              <form
                onSubmit={handleUnlockSubmit}
                className="rounded-xl border border-[#B79DF3] bg-[#FAF8FF] p-4 space-y-2.5"
              >
                <p className="text-xs font-bold text-[#111111]">
                  Enter your email once to unlock free unlimited HD Image &amp; Video Animation downloads:
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={unlockEmail}
                    onChange={(e) => setUnlockEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 rounded-lg border border-[#DEDAD3] bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#6D28D9] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={unlockSending}
                    className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors disabled:opacity-60"
                  >
                    {unlockSending ? 'Unlocking...' : 'Unlock & Download'}
                  </button>
                </div>
                {unlockError && <p className="text-xs font-medium text-red-600">{unlockError}</p>}
              </form>
            )}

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
