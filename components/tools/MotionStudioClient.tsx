'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Film, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { MarvelGifEncoder } from '@/lib/gif-encoder'
import { drawBrandIcon } from '@/lib/motion-brand-icons'

type TemplateCategory = 'all' | 'ai' | 'seo' | 'social' | 'compare'

type TemplateKey =
  | 'seo-aeo'
  | 'antigravity-hub'
  | 'social-repurpose'
  | 'tool-matrix'
  | 'workflow'
  | 'stack'
  | 'compare'
  | 'terminal'
  | 'prompt-upgrade'
  | 'agent-loop'
  | 'model-router'
  | 'timeline'
  | 'token-meter'
  | 'stat-flip'

interface TemplateMeta {
  key: TemplateKey
  label: string
  category: Exclude<TemplateCategory, 'all'>
  badge: string
  title: string
  nodes: string
  footer: string
}

const TEMPLATES: TemplateMeta[] = [
  {
    key: 'seo-aeo',
    label: 'SEO & AI Search Radar (Logos)',
    category: 'seo',
    badge: 'SEO + AEO / GEO · 2027',
    title: 'Rank Across Search & AI',
    nodes: 'Google, ChatGPT, Perplexity, Bing',
    footer: "marveldevelops.com  ·  Comment 'SEARCH' for the GEO kit",
  },
  {
    key: 'antigravity-hub',
    label: 'Antigravity Agent Hub (Logos)',
    category: 'ai',
    badge: 'GOOGLE ANTIGRAVITY STACK',
    title: 'One Agent, Full Creative Stack',
    nodes: 'Gemini, Google Flow, Nano Banana, VS Code',
    footer: "marveldevelops.com  ·  Comment 'ANTIGRAVITY' for the PDF",
  },
  {
    key: 'social-repurpose',
    label: '1 Idea → 4 Platforms (Logos)',
    category: 'social',
    badge: 'LOW-FRICTION CONTENT ENGINE',
    title: '1 Build -> 4 Platforms',
    nodes: 'LinkedIn, X, Instagram, Substack',
    footer: 'marveldevelops.com/tools/motion-studio  ·  Coded GIF',
  },
  {
    key: 'tool-matrix',
    label: '2×2 Brand Logo Spotlight Grid',
    category: 'ai',
    badge: 'FREE AI TOOLS · ZERO HYPE',
    title: '4 AI Models Worth Knowing',
    nodes: 'Gemini, Claude, ChatGPT, Perplexity',
    footer: "marveldevelops.com  ·  Comment 'SKILLS' for the starter pack",
  },
  {
    key: 'workflow',
    label: 'AI Pipeline Flow (Glowing Pulses)',
    category: 'ai',
    badge: 'MARVEL DEVELOPS · AUTOMATION',
    title: 'How My ₦0 AI System Runs',
    nodes: 'WhatsApp, Gemini + Groq, Google Sheets, Gmail',
    footer: "marveldevelops.com  ·  Comment 'INBOX' for the setup",
  },
  {
    key: 'stack',
    label: '₦0 AI Stack Hub (Connected)',
    category: 'ai',
    badge: 'GOOGLE AI ECOSYSTEM · 2027',
    title: 'My ₦0 Daily AI Creator Stack',
    nodes: 'Gemini, Antigravity, Google Flow, NotebookLM',
    footer: "marveldevelops.com  ·  Comment 'TOOLS' for the full list",
  },
  {
    key: 'terminal',
    label: 'Live AI Agent Terminal',
    category: 'ai',
    badge: 'AI AGENT TERMINAL · LIVE LOG',
    title: 'Watching an AI Agent Ship',
    nodes: 'Read codebase & find bug, Patch 2 files cleanly, Run TypeScript check, Zero errors — ready to ship',
    footer: "marveldevelops.com  ·  Comment 'AGENTS' for the free spec",
  },
  {
    key: 'prompt-upgrade',
    label: 'Lazy Prompt → Pro Prompt Split',
    category: 'compare',
    badge: 'PROMPT ENGINEERING · UPGRADE',
    title: 'Stop Writing Lazy Prompts',
    nodes: 'Build me a cool website, Goal + Real Audience, Exact Design Rules, Output Format & Limits',
    footer: "marveldevelops.com  ·  Comment 'UNVIBE' for the 11 rules",
  },
  {
    key: 'agent-loop',
    label: 'How an AI Agent Thinks (Orbit Loop)',
    category: 'ai',
    badge: 'HOW AI AGENTS ACTUALLY THINK',
    title: 'The 4-Step AI Agent Loop',
    nodes: 'Plan, Tool Call, Observe, Verify',
    footer: "marveldevelops.com  ·  Comment 'AGENTS' for the architecture",
  },
  {
    key: 'model-router',
    label: 'Smart AI Model Router / Fallback',
    category: 'ai',
    badge: 'ZERO-DOWNTIME AI ROUTING',
    title: 'Smart AI Model Fallback',
    nodes: 'Groq (Fast Primary), Gemini (Auto Fallback), Clean Verified Reply, ₦0 / Month API Cost',
    footer: "marveldevelops.com  ·  Comment 'CHATBOT' for the setup",
  },
  {
    key: 'timeline',
    label: '60-Second AI Build Timeline',
    category: 'social',
    badge: '60-SECOND AI BUILD TIMELINE',
    title: 'From Idea to Live Link',
    nodes: 'Clear 1-Line Spec, Antigravity Codes, Auto-Check & Polish, Live on Vercel',
    footer: "marveldevelops.com  ·  Comment 'ANTIGRAVITY' for the PDF",
  },
  {
    key: 'token-meter',
    label: 'AI Context Window & Memory Gauge',
    category: 'ai',
    badge: 'AI MEMORY · CONTEXT ROT FIX',
    title: 'Why Long AI Chats Break',
    nodes: 'System Rules (Locked), Recent 10 Turns, Compacted Summary, Old Noisy Logs (Drop)',
    footer: "marveldevelops.com  ·  Comment 'AGENTS' for compaction rules",
  },
  {
    key: 'compare',
    label: 'Before vs. After Impact Bars',
    category: 'compare',
    badge: 'BEFORE VS AFTER · REAL SPEED',
    title: '1 Prompt vs. 1 Real System',
    nodes: 'Manual Replies, AI Auto-Reply, Static Post, Coded Motion GIF',
    footer: 'marveldevelops.com/learn  ·  Built in code, ₦0 AI credits',
  },
  {
    key: 'stat-flip',
    label: '3-Card Viral Hook Cascade',
    category: 'social',
    badge: '3 RULES · NO AI SLOP',
    title: 'Make AI Output Look Human',
    nodes: 'Cut Vague Buzzwords, Lock Exact Constraints, Show Real Screen Proof, Save this for your next prompt',
    footer: 'marveldevelops.com/tools/motion-studio  ·  Coded GIF',
  },
]

const PRESETS = Object.fromEntries(TEMPLATES.map((t) => [t.key, t])) as Record<
  TemplateKey,
  TemplateMeta
>

const CATEGORIES: { key: TemplateCategory; label: string }[] = [
  { key: 'all', label: 'All (14)' },
  { key: 'ai', label: 'AI & Agents' },
  { key: 'seo', label: 'SEO & AEO' },
  { key: 'social', label: 'Social' },
  { key: 'compare', label: 'Compare' },
]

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
  const [category, setCategory] = useState<TemplateCategory>('all')
  const [template, setTemplate] = useState<TemplateKey>('seo-aeo')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [size, setSize] = useState<'800x800' | '800x1000'>('800x800')

  const [badge, setBadge] = useState(PRESETS['seo-aeo'].badge)
  const [title, setTitle] = useState(PRESETS['seo-aeo'].title)
  const [nodesText, setNodesText] = useState(PRESETS['seo-aeo'].nodes)
  const [footerText, setFooterText] = useState(PRESETS['seo-aeo'].footer)

  const filteredTemplates =
    category === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)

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

    if (template === 'seo-aeo') {
      // SEO & AI Search Radar with animated sonar rings + crisp brand logos
      const cx = W / 2
      const cy = H * 0.53
      const rx = W * 0.3
      const ry = H * 0.22
      const targets: [number, number][] = [
        [cx - rx, cy - ry],
        [cx + rx, cy - ry],
        [cx + rx, cy + ry],
        [cx - rx, cy + ry],
      ]

      // Expanding radar sonar rings
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const phase = (t + rIdx / 3) % 1
        const rad = 60 + phase * (Math.min(W, H) * 0.32)
        ctx.strokeStyle = dark ? `rgba(59,130,246,${(1 - phase) * 0.55})` : `rgba(29,78,216,${(1 - phase) * 0.4})`
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Connector beams + traveling packets
      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        ctx.strokeStyle = border
        ctx.lineWidth = 2.5
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke()

        const p = (t * 1.5 + i * 0.25) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(cx + (tx - cx) * p, cy + (ty - cy) * p, 7, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4 SEO/AEO platform logo cards
      const activeIdx = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        const isActive = i === activeIdx
        roundRect(ctx, tx - 118, ty - 44, 236, 88, 18)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 3 : 2
        ctx.stroke()

        drawBrandIcon(ctx, nodes[i], tx - 76, ty, 44)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 21px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], tx - 42, ty - 2, 148)
        ctx.fillStyle = isActive ? '#FCD34D' : green
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.fillText(isActive ? 'INDEXED ✓' : 'CRAWL OK', tx - 42, ty + 20, 140)
      }

      // Center Website Hub
      ctx.fillStyle = '#0B192C'
      ctx.beginPath(); ctx.arc(cx, cy, 66, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = gold; ctx.lineWidth = 4; ctx.stroke()
      drawBrandIcon(ctx, 'Website', cx, cy - 12, 34)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 14px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('YOUR SITE', cx, cy + 26, 110)
    } else if (template === 'antigravity-hub') {
      // Antigravity Agent Orchestrator Hub with Brand Icons
      const cx = W / 2
      const cy = H * 0.52
      const rx = W * 0.3
      const ry = H * 0.22
      const targets: [number, number][] = [
        [cx - rx, cy - ry],
        [cx + rx, cy - ry],
        [cx + rx, cy + ry],
        [cx - rx, cy + ry],
      ]

      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        ctx.strokeStyle = border
        ctx.lineWidth = 3
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke()

        // Bidirectional packets
        const pOut = (t + i * 0.25) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(cx + (tx - cx) * pOut, cy + (ty - cy) * pOut, 7, 0, Math.PI * 2)
        ctx.fill()

        const pIn = (1 - ((t + i * 0.25 + 0.5) % 1))
        ctx.fillStyle = '#3B82F6'
        ctx.beginPath()
        ctx.arc(cx + (tx - cx) * pIn, cy + (ty - cy) * pIn, 6, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        const pulse = Math.floor(t * 4) % 4 === i
        roundRect(ctx, tx - 118, ty - 42, 236, 84, 18)
        ctx.fillStyle = pulse ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = pulse ? gold : border
        ctx.lineWidth = pulse ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], tx - 76, ty, 44)
        ctx.fillStyle = pulse ? '#FFFFFF' : textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], tx - 42, ty + 6, 150)
      }

      // Antigravity Center Core
      const coreR = 72 + Math.sin(t * Math.PI * 4) * 3
      ctx.fillStyle = '#0B192C'
      ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = blue; ctx.lineWidth = 4; ctx.stroke()
      drawBrandIcon(ctx, 'Antigravity', cx, cy - 12, 40)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 13px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('ANTIGRAVITY', cx, cy + 30, 125)
    } else if (template === 'social-repurpose') {
      // 1 Idea (Left) -> 4 Social Platforms (Right) with brand logos
      const leftX = W * 0.2
      const rightX = W * 0.68
      const cy = H * 0.52

      for (let i = 0; i < 4; i++) {
        const ty = 215 + i * 124
        ctx.strokeStyle = border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(leftX + 76, cy)
        ctx.bezierCurveTo(W * 0.42, cy, W * 0.42, ty, rightX - 135, ty)
        ctx.stroke()

        // Traveling dot along bezier curve
        const u = (t + i * 0.22) % 1
        const inv = 1 - u
        const p0x = leftX + 76, p0y = cy
        const p1x = W * 0.42, p1y = cy
        const p2x = W * 0.42, p2y = ty
        const p3x = rightX - 135, p3y = ty
        const bx = inv * inv * inv * p0x + 3 * inv * inv * u * p1x + 3 * inv * u * u * p2x + u * u * u * p3x
        const by = inv * inv * inv * p0y + 3 * inv * inv * u * p1y + 3 * inv * u * u * p2y + u * u * u * p3y
        ctx.fillStyle = gold
        ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill()

        const active = Math.floor(t * 4) % 4 === i
        roundRect(ctx, rightX - 135, ty - 40, 290, 80, 16)
        ctx.fillStyle = active ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = active ? gold : border
        ctx.lineWidth = active ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], rightX - 96, ty, 44)
        ctx.fillStyle = active ? '#FFFFFF' : textMain
        ctx.font = '800 22px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], rightX - 60, ty + 7, 196)
      }

      // Left Seed Card
      roundRect(ctx, leftX - 76, cy - 72, 152, 144, 20)
      ctx.fillStyle = blue
      ctx.fill()
      ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.stroke()
      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 42px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('1', leftX, cy - 4, 100)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 16px system-ui, sans-serif'
      ctx.fillText('CORE IDEA', leftX, cy + 32, 128)
    } else if (template === 'tool-matrix') {
      // 2x2 Brand Logo Spotlight Grid
      const activeIdx = Math.floor(t * 4) % 4
      const cardW = W * 0.39
      const cardH = H * 0.27
      const gapX = 28
      const gapY = 28
      const startX = (W - (cardW * 2 + gapX)) / 2
      const startY = 198

      for (let i = 0; i < 4; i++) {
        const col = i % 2
        const row = Math.floor(i / 2)
        const x = startX + col * (cardW + gapX)
        const y = startY + row * (cardH + gapY)
        const isActive = i === activeIdx

        roundRect(ctx, x, y, cardW, cardH, 22)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 4 : 2
        ctx.stroke()

        drawBrandIcon(ctx, nodes[i], x + cardW / 2, y + cardH * 0.38, isActive ? 68 : 60)

        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 24px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], x + cardW / 2, y + cardH * 0.78, cardW - 32)
      }
    } else if (template === 'workflow') {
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

        drawBrandIcon(ctx, nodes[i], boxX + 42, y + boxH / 2, 40, `0${i + 1}`)

        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '700 22px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], boxX + 76, y + boxH / 2 + 7, boxW - 185)

        ctx.fillStyle = isActive ? '#FCD34D' : green
        ctx.font = '700 13px system-ui, sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(isActive ? 'RUNNING...' : 'READY', boxX + boxW - 20, y + boxH / 2 + 5, 100)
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
        roundRect(ctx, nx - 116, ny - 40, 232, 80, 18)
        ctx.fillStyle = pulse ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = pulse ? gold : border
        ctx.lineWidth = 2.5
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx - 78, ny, 40)
        ctx.fillStyle = pulse ? '#FFFFFF' : textMain
        ctx.font = '800 19px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], nx - 46, ny + 7, 152)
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
    } else if (template === 'compare') {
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
        ctx.fillText(bars[i].val, cardX + cardW - 22, y + 36, 140)

        const trackW = cardW - 44
        roundRect(ctx, cardX + 22, y + 54, trackW, 20, 10)
        ctx.fillStyle = dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()

        const fillW = Math.max(24, trackW * bars[i].pct * ease)
        roundRect(ctx, cardX + 22, y + 54, fillW, 20, 10)
        ctx.fillStyle = bars[i].color
        ctx.fill()
      }
    } else if (template === 'terminal') {
      const boxW = W * 0.84
      const boxH = H * 0.58
      const bx = (W - boxW) / 2
      const by = 185

      roundRect(ctx, bx, by, boxW, boxH, 18)
      ctx.fillStyle = '#0F172A'
      ctx.fill()
      ctx.strokeStyle = '#334155'
      ctx.lineWidth = 2
      ctx.stroke()

      // Window top bar
      roundRect(ctx, bx, by, boxW, 44, 18)
      ctx.fillStyle = '#1E293B'
      ctx.fill()
      ctx.fillRect(bx, by + 26, boxW, 18)
      const dots = ['#EF4444', '#F59E0B', '#10B981']
      dots.forEach((col, i) => {
        ctx.fillStyle = col
        ctx.beginPath()
        ctx.arc(bx + 26 + i * 22, by + 22, 6, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.fillStyle = '#94A3B8'
      ctx.font = '600 13px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('ai-agent — zsh', W / 2, by + 27, boxW - 140)

      // Typed command
      const cmd = '$ agent run --verify --ship'
      const chars = Math.min(cmd.length, Math.floor(Math.min(1, t * 3.2) * (cmd.length + 1)))
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 20px ui-monospace, monospace'
      ctx.textAlign = 'left'
      ctx.fillText(cmd.slice(0, chars), bx + 28, by + 92, boxW - 56)

      // Log lines revealed sequentially
      for (let i = 0; i < 4; i++) {
        const threshold = 0.25 + i * 0.16
        if (t >= threshold) {
          const ly = by + 162 + i * 68
          roundRect(ctx, bx + 24, ly - 30, boxW - 48, 52, 10)
          ctx.fillStyle = '#162E50'
          ctx.fill()
          ctx.strokeStyle = i === 3 ? gold : '#1E3A8A'
          ctx.lineWidth = 1.5
          ctx.stroke()

          ctx.fillStyle = i === 3 ? gold : green
          ctx.font = '800 18px ui-monospace, monospace'
          ctx.textAlign = 'left'
          ctx.fillText('✓', bx + 42, ly + 3, 24)

          ctx.fillStyle = '#F8FAFC'
          ctx.font = '600 19px ui-monospace, monospace'
          ctx.fillText(nodes[i], bx + 72, ly + 3, boxW - 110)
        }
      }

      // Blinking cursor
      if (Math.floor(t * 8) % 2 === 0) {
        const cy = by + 162 + Math.min(3, Math.floor(Math.max(0, t - 0.25) / 0.16)) * 68 + 46
        if (cy < by + boxH - 18) {
          ctx.fillStyle = '#3B82F6'
          ctx.fillRect(bx + 28, cy - 16, 12, 22)
        }
      }
    } else if (template === 'prompt-upgrade') {
      const colGap = 36
      const colW = (W - 96 - colGap) / 2
      const leftX = 48
      const rightX = leftX + colW + colGap
      const cardY = 200
      const cardH = H * 0.56
      const showPro = t > 0.22

      // Left (Lazy Prompt)
      roundRect(ctx, leftX, cardY, colW, cardH, 18)
      ctx.fillStyle = dark ? '#1E1B24' : '#FEF2F2'
      ctx.fill()
      ctx.strokeStyle = '#EF4444'
      ctx.lineWidth = 2.5
      ctx.stroke()

      ctx.fillStyle = '#EF4444'
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('LAZY PROMPT', leftX + colW / 2, cardY + 42, colW - 30)

      roundRect(ctx, leftX + 20, cardY + cardH / 2 - 52, colW - 40, 104, 14)
      ctx.fillStyle = dark ? '#0B192C' : '#FFFFFF'
      ctx.fill()
      ctx.fillStyle = textMain
      ctx.font = '700 22px system-ui, sans-serif'
      ctx.fillText(`"${nodes[0]}"`, leftX + colW / 2, cardY + cardH / 2 + 8, colW - 60)

      // Strike-through line
      if (showPro) {
        const strikeP = Math.min(1, (t - 0.22) * 3.5)
        ctx.strokeStyle = '#EF4444'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(leftX + 36, cardY + cardH / 2 + 2)
        ctx.lineTo(leftX + 36 + (colW - 72) * strikeP, cardY + cardH / 2 + 2)
        ctx.stroke()
      }

      // Glowing animated arrow between cards
      const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 6)
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(leftX + colW + colGap / 2, cardY + cardH / 2, 17 + pulse * 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#0B192C'
      ctx.font = '900 20px system-ui, sans-serif'
      ctx.fillText('→', leftX + colW + colGap / 2, cardY + cardH / 2 + 7, 30)

      // Right (Pro Prompt)
      roundRect(ctx, rightX, cardY, colW, cardH, 18)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = showPro ? green : border
      ctx.lineWidth = showPro ? 3 : 2
      ctx.stroke()

      ctx.fillStyle = green
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('ENGINEERED PROMPT', rightX + colW / 2, cardY + 42, colW - 30)

      for (let i = 1; i < 4; i++) {
        const rowY = cardY + 86 + (i - 1) * ((cardH - 120) / 3)
        const active = t >= 0.22 + (i - 1) * 0.18
        roundRect(ctx, rightX + 18, rowY, colW - 36, 78, 12)
        ctx.fillStyle = active ? blue : dark ? '#0B192C' : '#F1F5F9'
        ctx.fill()
        ctx.strokeStyle = active ? gold : border
        ctx.lineWidth = 1.5
        ctx.stroke()

        ctx.fillStyle = active ? '#FFFFFF' : textSub
        ctx.font = '700 19px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], rightX + colW / 2, rowY + 46, colW - 56)
      }
    } else if (template === 'agent-loop') {
      const cx = W / 2
      const cy = H * 0.52
      const R = Math.min(W, H) * 0.25

      // Orbit ring
      ctx.strokeStyle = border
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()

      // Active arc trail
      const angle = t * Math.PI * 2 - Math.PI / 2
      ctx.strokeStyle = blue
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.arc(cx, cy, R, angle - 1.1, angle)
      ctx.stroke()

      // Traveling signal orb
      const ox = cx + Math.cos(angle) * R
      const oy = cy + Math.sin(angle) * R
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(ox, oy, 13, 0, Math.PI * 2)
      ctx.fill()

      // 4 diamond nodes
      const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]
      const activeIdx = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const nx = cx + Math.cos(angles[i]) * R
        const ny = cy + Math.sin(angles[i]) * R
        const isActive = i === activeIdx
        roundRect(ctx, nx - 92, ny - 36, 184, 72, 16)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 3 : 2
        ctx.stroke()

        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 21px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], nx, ny + 8, 160)
      }

      // Center pill
      ctx.fillStyle = textMain
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('AI AGENT', cx, cy - 4, 150)
      ctx.fillStyle = gold
      ctx.font = '700 13px system-ui, sans-serif'
      ctx.fillText('AUTO-LOOPING', cx, cy + 20, 150)
    } else if (template === 'model-router') {
      const topY = 196
      const midY = H * 0.45
      const outY = H * 0.67
      const botY = H * 0.81
      const cx = W / 2
      const leftX = W * 0.28
      const rightX = W * 0.72
      const useFallback = t >= 0.5

      // Input pill
      roundRect(ctx, cx - 125, topY, 250, 56, 28)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = blue
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.fillStyle = textMain
      ctx.font = '800 19px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('User Prompt', cx, topY + 35, 220)

      // Branch connectors
      ctx.strokeStyle = !useFallback ? gold : border
      ctx.lineWidth = !useFallback ? 4 : 2.5
      ctx.beginPath(); ctx.moveTo(cx, topY + 56); ctx.lineTo(leftX, midY); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(leftX, midY + 76); ctx.lineTo(cx, outY); ctx.stroke()

      ctx.strokeStyle = useFallback ? gold : border
      ctx.lineWidth = useFallback ? 4 : 2.5
      ctx.beginPath(); ctx.moveTo(cx, topY + 56); ctx.lineTo(rightX, midY); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(rightX, midY + 76); ctx.lineTo(cx, outY); ctx.stroke()

      // Moving dot on active branch
      const localT = (t * 2) % 1
      const branchX = useFallback ? rightX : leftX
      const dotX = localT < 0.5
        ? cx + (branchX - cx) * (localT * 2)
        : branchX + (cx - branchX) * ((localT - 0.5) * 2)
      const dotY = localT < 0.5
        ? topY + 56 + (midY - (topY + 56)) * (localT * 2)
        : midY + 76 + (outY - (midY + 76)) * ((localT - 0.5) * 2)
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(dotX, dotY, 9, 0, Math.PI * 2)
      ctx.fill()

      // Primary & Fallback model boxes
      ;[
        { x: leftX, label: nodes[0], active: !useFallback },
        { x: rightX, label: nodes[1], active: useFallback },
      ].forEach((m) => {
        roundRect(ctx, m.x - 135, midY, 270, 76, 16)
        ctx.fillStyle = m.active ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = m.active ? gold : border
        ctx.lineWidth = m.active ? 3 : 2
        ctx.stroke()
        ctx.fillStyle = m.active ? '#FFFFFF' : textMain
        ctx.font = '800 19px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(m.label, m.x, midY + 34, 240)
        ctx.fillStyle = m.active ? '#FCD34D' : textSub
        ctx.font = '700 13px system-ui, sans-serif'
        ctx.fillText(m.active ? 'ACTIVE ROUTE' : 'STANDBY', m.x, midY + 58, 220)
      })

      // Output box
      roundRect(ctx, cx - 190, outY, 380, 68, 16)
      ctx.fillStyle = green
      ctx.fill()
      ctx.fillStyle = '#0B192C'
      ctx.font = '800 20px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(nodes[2], cx, outY + 41, 340)

      // Cost badge
      roundRect(ctx, cx - 150, botY, 300, 44, 22)
      ctx.fillStyle = dark ? '#162E50' : '#EFF6FF'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = dark ? '#FCD34D' : '#0B192C'
      ctx.font = '800 16px system-ui, sans-serif'
      ctx.fillText(nodes[3], cx, botY + 28, 270)
    } else if (template === 'timeline') {
      const railY = H * 0.5
      const padX = 86
      const span = W - padX * 2
      const times = ['0s', '15s', '45s', '60s']

      // Background rail
      roundRect(ctx, padX, railY - 5, span, 10, 5)
      ctx.fillStyle = border
      ctx.fill()

      // Active sweeping progress fill
      const fillSpan = span * t
      roundRect(ctx, padX, railY - 5, Math.max(12, fillSpan), 10, 5)
      ctx.fillStyle = blue
      ctx.fill()

      for (let i = 0; i < 4; i++) {
        const nx = padX + (span / 3) * i
        const reached = t >= i / 3.4
        const above = i % 2 === 0
        const cardY = above ? railY - 170 : railY + 70

        // Connector stem
        ctx.strokeStyle = reached ? gold : border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(nx, railY)
        ctx.lineTo(nx, above ? cardY + 96 : cardY)
        ctx.stroke()

        // Milestone dot
        ctx.fillStyle = reached ? gold : cardBg
        ctx.beginPath()
        ctx.arc(nx, railY, reached ? 16 : 12, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = blue
        ctx.lineWidth = 3
        ctx.stroke()

        // Time label
        ctx.fillStyle = reached ? gold : textSub
        ctx.font = '800 15px ui-monospace, monospace'
        ctx.textAlign = 'center'
        ctx.fillText(times[i], nx, above ? railY + 34 : railY - 22, 60)

        // Card (clamped horizontally inside canvas)
        const cw = 186
        const cxCard = Math.max(24, Math.min(W - cw - 24, nx - cw / 2))
        roundRect(ctx, cxCard, cardY, cw, 96, 14)
        ctx.fillStyle = reached ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = reached ? gold : border
        ctx.lineWidth = reached ? 2.5 : 2
        ctx.stroke()

        ctx.fillStyle = reached ? '#FFFFFF' : textMain
        ctx.font = '700 17px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], cxCard + cw / 2, cardY + 54, cw - 24)
      }
    } else if (template === 'token-meter') {
      const gx = W * 0.28
      const gy = H * 0.51
      const gr = 104
      const pct = 0.2 + t * 0.72

      // Track arc
      ctx.strokeStyle = border
      ctx.lineWidth = 22
      ctx.beginPath()
      ctx.arc(gx, gy, gr, 0, Math.PI * 2)
      ctx.stroke()

      // Active arc (green -> gold -> red)
      const gaugeColor = pct > 0.78 ? '#EF4444' : pct > 0.55 ? gold : green
      ctx.strokeStyle = gaugeColor
      ctx.lineWidth = 22
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(gx, gy, gr, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2)
      ctx.stroke()
      ctx.lineCap = 'butt'

      ctx.fillStyle = textMain
      ctx.font = '800 36px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`${Math.round(pct * 100)}%`, gx, gy + 8, 130)
      ctx.fillStyle = textSub
      ctx.font = '700 13px system-ui, sans-serif'
      ctx.fillText('CONTEXT USED', gx, gy + 34, 140)

      // 4 memory layer bars on right
      const rx = W * 0.48
      const rw = W * 0.46
      for (let i = 0; i < 4; i++) {
        const y = 225 + i * 106
        const active = pct > i * 0.22
        const warn = i === 3 && pct > 0.75
        roundRect(ctx, rx, y, rw, 78, 14)
        ctx.fillStyle = warn ? '#7F1D1D' : active ? cardBg : dark ? '#0F172A' : '#F1F5F9'
        ctx.fill()
        ctx.strokeStyle = warn ? '#EF4444' : active ? blue : border
        ctx.lineWidth = active ? 2.5 : 1.5
        ctx.stroke()

        ctx.fillStyle = warn ? '#FCA5A5' : textMain
        ctx.font = '700 18px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], rx + 18, y + 46, rw - 36)
      }
    } else {
      // stat-flip: 3-card viral hook cascade + bottom callout pill
      const activeIdx = Math.floor(t * 4) % 4
      const cardW = W * 0.8
      const cardX = (W - cardW) / 2
      for (let i = 0; i < 3; i++) {
        const y = 198 + i * 136
        const isActive = activeIdx === i
        roundRect(ctx, cardX, y, cardW, 110, 20)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 4 : 2
        ctx.stroke()

        ctx.fillStyle = isActive ? '#FCD34D' : blue
        ctx.font = '800 15px ui-monospace, monospace'
        ctx.textAlign = 'left'
        ctx.fillText(`RULE 0${i + 1}`, cardX + 28, y + 40, 120)

        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 28px system-ui, sans-serif'
        ctx.fillText(nodes[i], cardX + 28, y + 80, cardW - 56)
      }

      const pillActive = activeIdx === 3
      roundRect(ctx, cardX, 626, cardW, 74, 37)
      ctx.fillStyle = pillActive ? gold : dark ? '#162E50' : '#EFF6FF'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.fillStyle = pillActive ? '#0B192C' : dark ? '#FCD34D' : blue
      ctx.font = '800 21px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(nodes[3], W / 2, 671, cardW - 44)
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

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Template ({filteredTemplates.length})
                </label>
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
