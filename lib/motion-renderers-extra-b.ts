/**
 * Extra Coded Motion Studio Renderers — Pack B (10 templates):
 * Social/Creator Funnels, Growth Analytics, Infrastructure/Security, & Offers.
 *
 * Conventions:
 * - Safe canvas draw zone: y in [172, H - 78], x in [28, W - 28] (safe on 800x800 & 800x1000).
 * - Uses authentic SVG brand logos via drawBrandIcon and pixel avatar via drawHumanAvatar.
 * - Global USD ($) copy only — zero local currency symbols.
 * - Every ctx.fillText() passes an explicit maxWidth.
 */

import { drawBrandIcon, drawHumanAvatar } from '@/lib/motion-brand-icons'

export type ExtraRendererFnB = (
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: {
    dark: boolean
    bg: string
    cardBg: string
    border: string
    textMain: string
    textSub: string
    blue: string
    gold: string
    green: string
  }
) => void

type Colors = Parameters<ExtraRendererFnB>[5]

function roundRect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2)
  c.beginPath()
  c.moveTo(x + rad, y)
  c.arcTo(x + w, y, x + w, y + h, rad)
  c.arcTo(x + w, y + h, x, y + h, rad)
  c.arcTo(x, y + h, x, y, rad)
  c.arcTo(x, y, x + w, y, rad)
  c.closePath()
}

function getNode(nodes: string[], i: number, fallback: string): string {
  const val = nodes[i]
  return val && val.trim().length > 0 ? val.trim() : fallback
}

function getBounds(H: number) {
  const top = 172
  const bottom = H - 78
  const h = bottom - top
  return { top, bottom, h, cy: top + h / 2 }
}

function wave(t: number, offset = 0): number {
  return 0.5 - 0.5 * Math.cos((t + offset) * Math.PI * 2)
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string | null,
  text: string,
  textColor: string,
  font = '700 12px ui-monospace, monospace'
) {
  roundRect(ctx, x, y, w, h, h / 2)
  ctx.fillStyle = fill
  ctx.fill()
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = 1.5
    ctx.stroke()
  }
  ctx.fillStyle = textColor
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x + w / 2, y + h / 2 + 0.5, w - 12)
  ctx.textBaseline = 'alphabetic'
}

function drawCardFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  c: Colors,
  r = 22
) {
  roundRect(ctx, x, y, w, h, r)
  ctx.fillStyle = c.cardBg
  ctx.fill()
  ctx.strokeStyle = c.border
  ctx.lineWidth = 2
  ctx.stroke()
}

function cubicPoint(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  u: number
): number {
  const inv = 1 - u
  return inv * inv * inv * p0 + 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u * p3
}

/**
 * 1. dm-funnel-steps
 * Tapered social DM conversion funnel with guide walls, animated flowing leads,
 * real brand icons, pixel founder avatar, and bottom conversion summary bar.
 */
function renderDmFunnelSteps(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom } = getBounds(H)
  const cx = W / 2
  const stageMeta = [
    { sub: 'Keyword Comment / Story Reply', rate: '100%', count: '2,400', fill: c.blue },
    { sub: 'Instant Auto-DM Qualifier', rate: '44%', count: '1,056', fill: '#2563EB' },
    { sub: 'Free Asset + Follow-Up', rate: '19%', count: '456', fill: '#0D9488' },
    { sub: 'Booked Discovery Call', rate: '7.5%', count: '180', fill: c.green },
  ]
  const widths = [W * 0.84, W * 0.74, W * 0.64, W * 0.54]
  const activeIdx = Math.floor(t * 4) % 4

  const funnelTop = top + 12
  const funnelBottom = bottom - 68
  const funnelH = funnelBottom - funnelTop
  const stepGap = funnelH / 4
  const cardH = Math.min(84, stepGap - 20)

  // Subtle tapered funnel silhouette guide walls behind tiers
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(cx - widths[0] / 2 - 14, funnelTop)
  ctx.lineTo(cx + widths[0] / 2 + 14, funnelTop)
  ctx.lineTo(cx + widths[3] / 2 + 10, funnelBottom - 6)
  ctx.lineTo(cx - widths[3] / 2 - 10, funnelBottom - 6)
  ctx.closePath()
  ctx.fillStyle = c.dark ? 'rgba(29,78,216,0.08)' : 'rgba(29,78,216,0.045)'
  ctx.fill()
  ctx.strokeStyle = c.dark ? 'rgba(59,130,246,0.22)' : 'rgba(29,78,216,0.16)'
  ctx.lineWidth = 1.5
  ctx.setLineDash([6, 6])
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()

  // Falling lead particles along funnel axis
  for (let pIdx = 0; pIdx < 6; pIdx++) {
    const u = (t * 1.15 + pIdx / 6) % 1
    const py = funnelTop + u * (funnelBottom - funnelTop - 16)
    const spread = (1 - u * 0.65) * 44
    const px = cx + Math.sin(u * Math.PI * 3 + pIdx * 1.9) * spread
    ctx.beginPath()
    ctx.arc(px, py, 3.8, 0, Math.PI * 2)
    ctx.fillStyle = pIdx % 2 === 0 ? c.gold : c.green
    ctx.globalAlpha = 0.65
    ctx.fill()
  }
  ctx.globalAlpha = 1

  for (let i = 0; i < 4; i++) {
    const meta = stageMeta[i]
    const label = getNode(nodes, i, ['Reel Comment', 'WhatsApp DM', 'Free Guide', 'Booked Call'][i])
    const w = widths[i]
    const x = cx - w / 2
    const y = funnelTop + i * stepGap + 6
    const active = i === activeIdx
    const iconSize = Math.min(42, cardH - 22)

    roundRect(ctx, x, y, w, cardH, 16)
    ctx.fillStyle = active ? meta.fill : c.cardBg
    ctx.fill()
    ctx.strokeStyle = active ? c.gold : c.border
    ctx.lineWidth = active ? 3 : 2
    ctx.stroke()

    // Left accent strip
    roundRect(ctx, x + 8, y + 12, 5, cardH - 24, 3)
    ctx.fillStyle = active ? c.gold : meta.fill
    ctx.fill()

    // Real icon
    drawBrandIcon(ctx, label, x + 44, y + cardH / 2, iconSize)

    // Title + subtitle
    const textX = x + 44 + iconSize / 2 + 14
    const pillW = Math.min(82, w * 0.21)
    const textMaxW = Math.max(80, w - (textX - x) - pillW - 24)
    ctx.textAlign = 'left'
    ctx.fillStyle = active ? '#FFFFFF' : c.textMain
    ctx.font = '800 19px system-ui, sans-serif'
    ctx.fillText(label, textX, y + cardH * 0.42, textMaxW)
    ctx.fillStyle = active ? '#FEF3C7' : c.textSub
    ctx.font = '600 12.5px system-ui, sans-serif'
    ctx.fillText(meta.sub, textX, y + cardH * 0.72, textMaxW)

    // Right conversion rate pill
    drawPill(
      ctx,
      x + w - pillW - 12,
      y + (cardH - 28) / 2,
      pillW,
      28,
      active ? 'rgba(11,25,44,0.34)' : c.dark ? '#0B192C' : '#EFF6FF',
      active ? c.gold : null,
      meta.rate,
      active ? '#FCD34D' : c.dark ? '#93C5FD' : c.blue,
      '800 13px ui-monospace, monospace'
    )

    // Left side volume annotation outside narrower tiers
    if (w < W * 0.79) {
      ctx.fillStyle = c.textSub
      ctx.font = '700 11px ui-monospace, monospace'
      ctx.textAlign = 'right'
      ctx.fillText(meta.count, x - 12, y + cardH / 2 + 4, (W - w) / 2 - 28)
    }

    // Connector chevron between stages
    if (i < 3) {
      const cyNext = y + cardH + (stepGap - cardH) / 2
      ctx.fillStyle = active ? c.gold : c.border
      ctx.beginPath()
      ctx.moveTo(cx - 9, cyNext - 5)
      ctx.lineTo(cx + 9, cyNext - 5)
      ctx.lineTo(cx, cyNext + 6)
      ctx.closePath()
      ctx.fill()
    }
  }

  // Bottom summary bar with founder avatar
  const barY = bottom - 50
  const barW = Math.min(W - 88, 660)
  const barX = cx - barW / 2
  roundRect(ctx, barX, barY, barW, 42, 21)
  ctx.fillStyle = c.dark ? '#0F223D' : '#ECFDF5'
  ctx.fill()
  ctx.strokeStyle = c.green
  ctx.lineWidth = 1.8
  ctx.stroke()

  drawHumanAvatar(ctx, barX + 24, barY + 21, 30)
  ctx.textAlign = 'left'
  ctx.fillStyle = c.textMain
  ctx.font = '700 13.5px system-ui, sans-serif'
  ctx.fillText('Zero cold spam · DM replies route straight to calendar', barX + 48, barY + 25, barW - 160)

  drawPill(
    ctx,
    barX + barW - 102,
    barY + 8,
    92,
    26,
    c.green,
    null,
    '24/7 AUTO',
    '#042F2E',
    '800 11px ui-monospace, monospace'
  )
}

/**
 * 2. thread-hook-cards
 * Perspective-stacked viral thread card deck with smooth card rotation,
 * author avatar, platform logo, hook tags, wireframe copy lines, and live engagement.
 */
function renderThreadHookCards(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h, cy } = getBounds(H)
  const slots = ['1/4 HOOK', '2/4 INSIGHT', '3/4 PROOF', '4/4 CTA']
  const subtitles = [
    'Stop the scroll with one bold truth.',
    'Break the idea into 3 crisp steps.',
    'Show the before/after metric cleanly.',
    'Invite replies with a single action.',
  ]
  const metrics = [
    { likes: 482, reposts: 118, saves: 264 },
    { likes: 319, reposts: 84, saves: 201 },
    { likes: 614, reposts: 159, saves: 392 },
    { likes: 278, reposts: 67, saves: 148 },
  ]

  const cardW = Math.min(540, W * 0.68)
  const cardH = Math.min(340, h * 0.66)
  const activeFloat = t * 4
  const activeIdx = Math.floor(activeFloat) % 4
  const localP = activeFloat - Math.floor(activeFloat)
  // Smooth ease at transition tail (last 22% of each card's turn)
  const slideOut = localP > 0.78 ? (localP - 0.78) / 0.22 : 0
  const eased = slideOut * slideOut * (3 - 2 * slideOut)

  // Draw from back (depth 3) to front (depth 0)
  for (let depth = 3; depth >= 0; depth--) {
    const idx = (activeIdx + depth) % 4
    const node = getNode(nodes, idx, ['Bold Hook', '3-Step Story', 'Real Proof', 'Direct CTA'][idx])
    const isFront = depth === 0

    let dx = depth * 26
    let dy = depth * -12
    let rot = depth * 0.028
    let scale = 1 - depth * 0.055
    let alpha = 1 - depth * 0.22

    if (isFront && eased > 0) {
      dx = -eased * 150
      dy = eased * 18
      rot = -eased * 0.09
      alpha = 1 - eased * 0.85
    } else if (!isFront && eased > 0) {
      dx -= eased * 26
      dy += eased * 12
      rot -= eased * 0.028
      scale += eased * 0.055
      alpha += eased * 0.22
    }

    ctx.save()
    ctx.translate(W / 2 - 22 + dx, cy + 4 + dy)
    ctx.rotate(rot)
    ctx.scale(scale, scale)
    ctx.globalAlpha = clamp(alpha, 0, 1)

    // Soft depth shadow
    roundRect(ctx, -cardW / 2 + 8, -cardH / 2 + 12, cardW, cardH, 24)
    ctx.fillStyle = c.dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.12)'
    ctx.fill()

    // Card surface
    roundRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 24)
    ctx.fillStyle = isFront ? c.cardBg : c.dark ? '#112542' : '#F1F5F9'
    ctx.fill()
    ctx.strokeStyle = isFront ? (idx === 0 ? c.gold : c.blue) : c.border
    ctx.lineWidth = isFront ? 3 : 2
    ctx.stroke()

    const lx = -cardW / 2 + 28
    const rx = cardW / 2 - 28
    const ty = -cardH / 2 + 26

    // Author row
    drawHumanAvatar(ctx, lx + 24, ty + 24, 46)
    ctx.textAlign = 'left'
    ctx.fillStyle = c.textMain
    ctx.font = '800 16px system-ui, sans-serif'
    ctx.fillText('Marvellous Adepoju', lx + 60, ty + 20, cardW - 180)
    ctx.fillStyle = c.textSub
    ctx.font = '600 12px ui-monospace, monospace'
    ctx.fillText('@marveldevelops', lx + 60, ty + 39, cardW - 180)

    // Platform brand icon
    drawBrandIcon(ctx, idx === 3 ? 'LinkedIn' : node, rx - 20, ty + 24, 38)

    // Slot badge
    drawPill(
      ctx,
      lx,
      ty + 64,
      118,
      26,
      idx === 0 ? c.gold : idx === 2 ? c.green : c.blue,
      null,
      slots[idx],
      idx === 0 || idx === 2 ? '#0B192C' : '#FFFFFF',
      '800 11.5px ui-monospace, monospace'
    )

    // Main hook title
    ctx.fillStyle = c.textMain
    ctx.font = '800 28px system-ui, sans-serif'
    ctx.fillText(node, lx, ty + 132, cardW - 56)

    // Subtitle
    ctx.fillStyle = c.textSub
    ctx.font = '600 16px system-ui, sans-serif'
    ctx.fillText(subtitles[idx], lx, ty + 162, cardW - 56)

    // Clean editorial body preview bars
    const barY = ty + 186
    const lineWidths = [cardW - 84, cardW - 132, cardW - 190]
    lineWidths.forEach((lw, li) => {
      roundRect(ctx, lx, barY + li * 16, lw, 7, 3.5)
      ctx.fillStyle = c.dark ? 'rgba(148,163,184,0.28)' : 'rgba(71,85,105,0.16)'
      ctx.fill()
    })

    // Divider & engagement footer
    const footY = cardH / 2 - 52
    ctx.strokeStyle = c.border
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(lx, footY)
    ctx.lineTo(rx, footY)
    ctx.stroke()

    const boost = isFront ? 1 + Math.sin(localP * Math.PI) * 0.14 : 1
    const m = metrics[idx]
    ctx.font = '700 13px ui-monospace, monospace'
    ctx.fillStyle = isFront ? '#F87171' : c.textSub
    ctx.fillText(`♥ ${Math.round(m.likes * boost)}`, lx, footY + 28, 100)
    ctx.fillStyle = isFront ? c.green : c.textSub
    ctx.fillText(`↻ ${Math.round(m.reposts * boost)}`, lx + 96, footY + 28, 100)
    ctx.fillStyle = isFront ? c.gold : c.textSub
    ctx.fillText(`★ ${Math.round(m.saves * boost)}`, lx + 190, footY + 28, 100)

    ctx.textAlign = 'right'
    ctx.fillStyle = c.textSub
    ctx.font = '700 12px ui-monospace, monospace'
    ctx.fillText('SWIPE THREAD →', rx, footY + 28, 140)

    ctx.restore()
  }

  // Bottom progress dots + tip pill
  const dotY = bottom - 34
  const totalDots = 4
  for (let i = 0; i < totalDots; i++) {
    const isAct = i === activeIdx
    const dw = isAct ? 32 : 10
    const dx = W / 2 - 42 + i * 24 + (i > activeIdx ? 18 : 0)
    roundRect(ctx, dx, dotY - 5, dw, 10, 5)
    ctx.fillStyle = isAct ? c.gold : c.border
    ctx.fill()
  }

  ctx.textAlign = 'center'
  ctx.fillStyle = c.textSub
  ctx.font = '700 12px ui-monospace, monospace'
  ctx.fillText('HIGH-RETENTION THREAD ARCHITECTURE', W / 2, top + 14, W - 80)
}

/**
 * 3. newsletter-growth
 * Substack/email newsletter subscriber growth dashboard with KPI chips,
 * glowing bezier area chart, animated playhead, and brand milestone pins.
 */
function renderNewsletterGrowth(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h } = getBounds(H)
  const padX = 44
  const frameX = padX
  const frameY = top + 8
  const frameW = W - padX * 2
  const frameH = h - 16
  drawCardFrame(ctx, frameX, frameY, frameW, frameH, c, 24)

  // Live animated counter (smooth ramp + settle)
  const prog = clamp(0.18 + wave(t * 0.5) * 0.82, 0.18, 1)
  const subs = Math.round(1200 + Math.pow(prog, 1.45) * 11280)

  // Top 3 KPI chips
  const kpiY = frameY + 20
  const kpiGap = 14
  const kpiW = (frameW - 48 - kpiGap * 2) / 3
  const kpis = [
    { label: 'SUBSCRIBERS', val: subs.toLocaleString('en-US'), accent: c.green },
    { label: 'AVG OPEN RATE', val: '54.2%', accent: c.blue },
    { label: 'PAID AD SPEND', val: '$0 / MO', accent: c.gold },
  ]
  kpis.forEach((k, i) => {
    const kx = frameX + 24 + i * (kpiW + kpiGap)
    roundRect(ctx, kx, kpiY, kpiW, 64, 14)
    ctx.fillStyle = c.dark ? '#0B192C' : '#F8FAFC'
    ctx.fill()
    ctx.strokeStyle = c.border
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.textAlign = 'left'
    ctx.fillStyle = c.textSub
    ctx.font = '700 11px ui-monospace, monospace'
    ctx.fillText(k.label, kx + 14, kpiY + 22, kpiW - 24)
    ctx.fillStyle = k.accent
    ctx.font = '800 22px system-ui, sans-serif'
    ctx.fillText(k.val, kx + 14, kpiY + 49, kpiW - 24)
  })

  // Chart bounds
  const chartX = frameX + 56
  const chartY = kpiY + 92
  const chartW = frameW - 86
  const chartH = frameH - 196
  const chartBottom = chartY + chartH

  // Gridlines + Y-axis labels
  const yLabels = ['12k', '9k', '6k', '3k', '0']
  for (let i = 0; i < 5; i++) {
    const gy = chartY + (chartH / 4) * i
    ctx.strokeStyle = c.dark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(chartX, gy)
    ctx.lineTo(chartX + chartW, gy)
    ctx.stroke()

    ctx.textAlign = 'right'
    ctx.fillStyle = c.textSub
    ctx.font = '600 11px ui-monospace, monospace'
    ctx.fillText(yLabels[i], chartX - 10, gy + 4, 42)
  }

  // Growth curve function (exponential compounding with headroom for top pins)
  const curveY = (u: number) => chartBottom - (0.06 + Math.pow(u, 1.85) * 0.78) * chartH
  const steps = 64

  // Faint background full trajectory
  ctx.beginPath()
  for (let s = 0; s <= steps; s++) {
    const u = s / steps
    const px = chartX + u * chartW
    const py = curveY(u)
    if (s === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.strokeStyle = c.dark ? 'rgba(148,163,184,0.22)' : 'rgba(71,85,105,0.18)'
  ctx.lineWidth = 2.5
  ctx.setLineDash([6, 6])
  ctx.stroke()
  ctx.setLineDash([])

  // Active illuminated gradient fill up to animated scan u
  const headU = 0.12 + t * 0.86
  ctx.beginPath()
  ctx.moveTo(chartX, chartBottom)
  for (let s = 0; s <= steps; s++) {
    const u = (s / steps) * headU
    ctx.lineTo(chartX + u * chartW, curveY(u))
  }
  ctx.lineTo(chartX + headU * chartW, chartBottom)
  ctx.closePath()
  const grad = ctx.createLinearGradient(0, chartY, 0, chartBottom)
  grad.addColorStop(0, c.dark ? 'rgba(16,185,129,0.42)' : 'rgba(16,185,129,0.28)')
  grad.addColorStop(1, 'rgba(16,185,129,0.01)')
  ctx.fillStyle = grad
  ctx.fill()

  // Active stroke
  ctx.beginPath()
  for (let s = 0; s <= steps; s++) {
    const u = (s / steps) * headU
    const px = chartX + u * chartW
    const py = curveY(u)
    if (s === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.strokeStyle = c.green
  ctx.lineWidth = 4
  ctx.stroke()

  // 4 Milestone pins tied to nodes
  const msUs = [0.16, 0.42, 0.68, 0.92]
  const activeMs = Math.min(3, Math.floor(t * 4))
  msUs.forEach((mu, i) => {
    const mx = chartX + mu * chartW
    const my = curveY(mu)
    const reached = headU >= mu
    const isAct = i === activeMs
    const lbl = getNode(nodes, i, ['Substack', 'LinkedIn', 'Free Guide', 'Clients'][i])

    // Pin stem
    const pinY = Math.max(chartY + 20, my - 52)
    ctx.strokeStyle = reached ? c.gold : c.border
    ctx.lineWidth = isAct ? 2.2 : 1.4
    ctx.beginPath()
    ctx.moveTo(mx, my)
    ctx.lineTo(mx, pinY + 18)
    ctx.stroke()

    // Glowing curve node
    ctx.beginPath()
    ctx.arc(mx, my, isAct ? 9 : 6, 0, Math.PI * 2)
    ctx.fillStyle = reached ? c.gold : c.cardBg
    ctx.fill()
    ctx.strokeStyle = c.green
    ctx.lineWidth = 2.5
    ctx.stroke()

    // Icon badge above curve
    drawBrandIcon(ctx, lbl, mx, pinY, isAct ? 38 : 32)
  })

  // Sweeping head beacon
  const hx = chartX + headU * chartW
  const hy = curveY(headU)
  ctx.beginPath()
  ctx.arc(hx, hy, 14 + Math.sin(t * Math.PI * 8) * 3, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(245,158,11,0.22)'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(hx, hy, 6.5, 0, Math.PI * 2)
  ctx.fillStyle = c.gold
  ctx.fill()

  // Bottom legend strip with 4 labeled milestone chips
  const stripY = frameY + frameH - 64
  const chipGap = 10
  const chipW = (frameW - 48 - chipGap * 3) / 4
  for (let i = 0; i < 4; i++) {
    const cxChip = frameX + 24 + i * (chipGap + chipW)
    const isAct = i === activeMs
    const lbl = getNode(nodes, i, ['Substack', 'LinkedIn', 'Free Guide', 'Clients'][i])
    roundRect(ctx, cxChip, stripY, chipW, 42, 12)
    ctx.fillStyle = isAct ? c.blue : c.dark ? '#0B192C' : '#F1F5F9'
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 2 : 1.2
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = isAct ? '#FCD34D' : c.textSub
    ctx.font = '700 10px ui-monospace, monospace'
    ctx.fillText(`PHASE 0${i + 1}`, cxChip + chipW / 2, stripY + 15, chipW - 12)
    ctx.fillStyle = isAct ? '#FFFFFF' : c.textMain
    ctx.font = '800 12.5px system-ui, sans-serif'
    ctx.fillText(lbl, cxChip + chipW / 2, stripY + 32, chipW - 12)
  }

  // Axis label cleanly beneath chart axis
  ctx.textAlign = 'center'
  ctx.fillStyle = c.textSub
  ctx.font = '600 11px ui-monospace, monospace'
  ctx.fillText('WEEKS 1 → 52  •  COMPOUNDING AUDIENCE EQUITY', chartX + chartW / 2, chartBottom + 16, chartW)
}

/**
 * 4. course-launch-arc
 * Sweeping launch trajectory arc (Waitlist -> Tease -> Open Cart -> Enroll)
 * with glowing meteor tracker, 4 arched milestone cards, and instructor avatar.
 */
function renderCourseLaunchArc(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h } = getBounds(H)
  const x0 = 66
  const x3 = W - 66
  const arcBaseY = top + h * 0.49
  const arcPeakY = top + 34

  // Background dashed parabolic launch trajectory
  const arcPt = (u: number) => ({
    x: x0 + (x3 - x0) * u,
    y: arcBaseY - Math.sin(u * Math.PI) * (arcBaseY - arcPeakY),
  })

  // Ambient halo band under arc
  ctx.beginPath()
  for (let i = 0; i <= 50; i++) {
    const p = arcPt(i / 50)
    if (i === 0) ctx.moveTo(p.x, p.y)
    else ctx.lineTo(p.x, p.y)
  }
  ctx.strokeStyle = c.dark ? 'rgba(59,130,246,0.16)' : 'rgba(29,78,216,0.12)'
  ctx.lineWidth = 18
  ctx.lineCap = 'round'
  ctx.stroke()

  ctx.beginPath()
  for (let i = 0; i <= 50; i++) {
    const p = arcPt(i / 50)
    if (i === 0) ctx.moveTo(p.x, p.y)
    else ctx.lineTo(p.x, p.y)
  }
  ctx.strokeStyle = c.border
  ctx.lineWidth = 2.5
  ctx.setLineDash([7, 7])
  ctx.stroke()
  ctx.setLineDash([])

  // Active arc trail
  const headU = t
  ctx.beginPath()
  for (let i = 0; i <= 40; i++) {
    const p = arcPt((i / 40) * headU)
    if (i === 0) ctx.moveTo(p.x, p.y)
    else ctx.lineTo(p.x, p.y)
  }
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 4.5
  ctx.stroke()

  // Center launch hub inside the arch
  const hubY = top + h * 0.36
  drawHumanAvatar(ctx, W / 2, hubY - 12, 54)
  drawPill(
    ctx,
    W / 2 - 84,
    hubY + 26,
    168,
    28,
    c.dark ? '#162E50' : '#EFF6FF',
    c.blue,
    '14-DAY LAUNCH ARC',
    c.dark ? '#FCD34D' : c.blue,
    '800 11px ui-monospace, monospace'
  )

  // 4 launch phase cards aligned beneath their arc anchor points
  const phases = [
    { day: 'DAYS 1–3', meta: 'Waitlist Opens', u: 0.08, color: c.blue },
    { day: 'DAYS 4–7', meta: 'Proof & Teasers', u: 0.32, color: '#2563EB' },
    { day: 'DAYS 8–11', meta: 'Open Cart', u: 0.68, color: c.gold },
    { day: 'DAYS 12–14', meta: 'Doors Close', u: 0.92, color: c.green },
  ]
  const activeIdx = Math.floor(t * 4) % 4
  const cardGap = 14
  const cardW = (W - 72 - cardGap * 3) / 4
  const cardH = Math.min(186, h * 0.35)
  const cardTopBase = bottom - cardH - 18

  phases.forEach((ph, i) => {
    const p = arcPt(ph.u)
    const cxCard = 36 + i * (cardW + cardGap) + cardW / 2
    const archLift = i === 1 || i === 2 ? -18 : 0
    const cyTop = cardTopBase + archLift
    const active = i === activeIdx
    const lbl = getNode(nodes, i, ['Waitlist', 'Teasers', 'Stripe Open', 'Close Cart'][i])

    // Connector stem from arc dot down to card
    ctx.strokeStyle = active ? c.gold : c.border
    ctx.lineWidth = active ? 3 : 1.8
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    ctx.lineTo(cxCard, cyTop)
    ctx.stroke()

    // Anchor dot on arc
    ctx.beginPath()
    ctx.arc(p.x, p.y, active ? 10 : 7, 0, Math.PI * 2)
    ctx.fillStyle = active ? c.gold : c.cardBg
    ctx.fill()
    ctx.strokeStyle = ph.color
    ctx.lineWidth = 3
    ctx.stroke()

    // Phase card
    roundRect(ctx, cxCard - cardW / 2, cyTop, cardW, cardH, 18)
    ctx.fillStyle = active ? (c.dark ? '#1E3A5F' : '#EFF6FF') : c.cardBg
    ctx.fill()
    ctx.strokeStyle = active ? c.gold : c.border
    ctx.lineWidth = active ? 3 : 2
    ctx.stroke()

    // Top day pill
    drawPill(
      ctx,
      cxCard - (cardW - 28) / 2,
      cyTop + 14,
      cardW - 28,
      24,
      active ? ph.color : c.dark ? '#0B192C' : '#F1F5F9',
      null,
      ph.day,
      active && ph.color === c.gold ? '#0B192C' : active ? '#FFFFFF' : c.textSub,
      '800 10.5px ui-monospace, monospace'
    )

    // Brand logo
    drawBrandIcon(ctx, lbl, cxCard, cyTop + 68, 42)

    // Node name & meta
    ctx.textAlign = 'center'
    ctx.fillStyle = c.textMain
    ctx.font = '800 15.5px system-ui, sans-serif'
    ctx.fillText(lbl, cxCard, cyTop + cardH - 42, cardW - 20)

    ctx.fillStyle = active ? c.gold : c.textSub
    ctx.font = '600 12px system-ui, sans-serif'
    ctx.fillText(ph.meta, cxCard, cyTop + cardH - 20, cardW - 20)
  })

  // Sweeping glowing meteor head
  const mp = arcPt(headU)
  ctx.beginPath()
  ctx.arc(mp.x, mp.y, 18, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(245,158,11,0.28)'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(mp.x, mp.y, 8, 0, Math.PI * 2)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 3
  ctx.stroke()
}

/**
 * 5. viral-retention-curve
 * Dual-line audience retention comparison chart (Viral Hook vs Generic Intro),
 * animated playhead scrubber, +51% delta badge, and 4 hook tactic chips.
 */
function renderViralRetentionCurve(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h } = getBounds(H)
  const fx = 42
  const fy = top + 10
  const fw = W - 84
  const fh = h - 20
  drawCardFrame(ctx, fx, fy, fw, fh, c, 24)

  // Legend row
  drawPill(ctx, fx + 22, fy + 18, 212, 30, 'rgba(16,185,129,0.16)', c.green, '● VIRAL HOOK  72% HOLD', c.green, '800 11.5px ui-monospace, monospace')
  drawPill(ctx, fx + 244, fy + 18, 224, 30, 'rgba(239,68,68,0.12)', '#EF4444', '● GENERIC INTRO  21%', '#EF4444', '800 11.5px ui-monospace, monospace')

  const scrubU = t
  const secs = Math.round(scrubU * 60)
  drawPill(
    ctx,
    fx + fw - 122,
    fy + 18,
    100,
    30,
    c.dark ? '#0B192C' : '#F1F5F9',
    c.border,
    `0:${String(secs).padStart(2, '0')} / 1:00`,
    c.textMain,
    '800 12px ui-monospace, monospace'
  )

  const cx = fx + 62
  const cy = fy + 74
  const cw = fw - 92
  const ch = fh - 178
  const cBottom = cy + ch

  // Grid lines
  const yPct = ['100%', '75%', '50%', '25%', '0%']
  for (let i = 0; i < 5; i++) {
    const gy = cy + (ch / 4) * i
    ctx.strokeStyle = c.dark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(cx, gy)
    ctx.lineTo(cx + cw, gy)
    ctx.stroke()

    ctx.textAlign = 'right'
    ctx.fillStyle = c.textSub
    ctx.font = '600 11px ui-monospace, monospace'
    ctx.fillText(yPct[i], cx - 10, gy + 4, 46)
  }

  const xTicks = [
    { u: 0, lbl: '0s' },
    { u: 0.14, lbl: '3s Hook' },
    { u: 0.42, lbl: '15s' },
    { u: 0.72, lbl: '35s' },
    { u: 1, lbl: '60s Loop' },
  ]
  xTicks.forEach((tk) => {
    ctx.textAlign = tk.u === 0 ? 'left' : tk.u === 1 ? 'right' : 'center'
    ctx.fillStyle = c.textSub
    ctx.font = '600 11px ui-monospace, monospace'
    ctx.fillText(tk.lbl, cx + tk.u * cw, cBottom + 20, 74)
  })

  // Retention math functions (return 0..1)
  const genericRet = (u: number) => 0.16 + 0.84 * Math.exp(-u * 6.5)
  const viralRet = (u: number) => {
    const base = 0.68 + 0.32 * Math.exp(-u * 2.1)
    const bump = Math.sin(u * Math.PI * 5) * 0.025 * (1 - u * 0.4)
    return clamp(base + bump, 0.64, 1)
  }

  // Shaded attention-saved gap between curves
  ctx.beginPath()
  for (let i = 0; i <= 50; i++) {
    const u = i / 50
    const px = cx + u * cw
    const py = cBottom - viralRet(u) * ch
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  for (let i = 50; i >= 0; i--) {
    const u = i / 50
    ctx.lineTo(cx + u * cw, cBottom - genericRet(u) * ch)
  }
  ctx.closePath()
  ctx.fillStyle = c.dark ? 'rgba(16,185,129,0.16)' : 'rgba(16,185,129,0.12)'
  ctx.fill()

  // Generic curve
  ctx.beginPath()
  for (let i = 0; i <= 60; i++) {
    const u = i / 60
    const px = cx + u * cw
    const py = cBottom - genericRet(u) * ch
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.strokeStyle = '#EF4444'
  ctx.lineWidth = 3
  ctx.setLineDash([7, 6])
  ctx.stroke()
  ctx.setLineDash([])

  // Viral curve
  ctx.beginPath()
  for (let i = 0; i <= 60; i++) {
    const u = i / 60
    const px = cx + u * cw
    const py = cBottom - viralRet(u) * ch
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.strokeStyle = c.green
  ctx.lineWidth = 4.5
  ctx.stroke()

  // Vertical animated playhead scrubber
  const sx = cx + scrubU * cw
  const vy = cBottom - viralRet(scrubU) * ch
  const gy = cBottom - genericRet(scrubU) * ch
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(sx, cy)
  ctx.lineTo(sx, cBottom)
  ctx.stroke()

  // Scrubber markers
  ctx.beginPath()
  ctx.arc(sx, vy, 7.5, 0, Math.PI * 2)
  ctx.fillStyle = c.green
  ctx.fill()
  ctx.strokeStyle = '#FFFFFF'
  ctx.lineWidth = 2.5
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(sx, gy, 6, 0, Math.PI * 2)
  ctx.fillStyle = '#EF4444'
  ctx.fill()
  ctx.strokeStyle = '#FFFFFF'
  ctx.lineWidth = 2
  ctx.stroke()

  // Floating delta callout
  const delta = Math.round((viralRet(scrubU) - genericRet(scrubU)) * 100)
  if (delta > 3) {
    const badgeW = 98
    const bx = clamp(sx - badgeW / 2, cx + 4, cx + cw - badgeW - 4)
    const by = clamp((vy + gy) / 2 - 14, cy + 4, cBottom - 34)
    drawPill(ctx, bx, by, badgeW, 28, c.gold, null, `+${delta}% HELD`, '#0B192C', '800 12px ui-monospace, monospace')
  }

  // Bottom 4 retention lever chips
  const chipY = bottom - 76
  const gap = 12
  const chipW = (fw - 44 - gap * 3) / 4
  const actChip = Math.min(3, Math.floor(scrubU * 4))
  for (let i = 0; i < 4; i++) {
    const xChip = fx + 22 + i * (chipW + gap)
    const isAct = i === actChip
    const lbl = getNode(nodes, i, ['Pattern Cut', 'Open Loop', 'Proof Frame', 'Seamless Loop'][i])
    roundRect(ctx, xChip, chipY, chipW, 48, 12)
    ctx.fillStyle = isAct ? c.blue : c.dark ? '#0B192C' : '#F1F5F9'
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 2 : 1.5
    ctx.stroke()

    drawBrandIcon(ctx, lbl, xChip + 24, chipY + 24, 30)
    ctx.textAlign = 'left'
    ctx.fillStyle = isAct ? '#FFFFFF' : c.textMain
    ctx.font = '800 12.5px system-ui, sans-serif'
    ctx.fillText(lbl, xChip + 46, chipY + 28, chipW - 56)
  }
}

/**
 * 6. api-rate-shield
 * Live API traffic gateway: request bursts hit an energy rate-limit shield;
 * spam 429 packets deflect off with sparks while valid 200 packets route to services.
 */
function renderApiRateShield(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h, cy } = getBounds(H)
  const shieldX = W * 0.43
  const rightCardX = W * 0.61
  const rightCardW = W - rightCardX - 42

  // Top telemetry bar
  drawPill(ctx, 42, top + 10, 178, 30, 'rgba(239,68,68,0.14)', '#EF4444', '429 BLOCKED: 1,420/m', '#EF4444', '800 11px ui-monospace, monospace')
  drawPill(ctx, W / 2 - 90, top + 10, 180, 30, 'rgba(245,158,11,0.16)', c.gold, 'LIMIT: 100 REQ / SEC', c.dark ? '#FCD34D' : '#B45309', '800 11px ui-monospace, monospace')
  drawPill(ctx, W - 210, top + 10, 168, 30, 'rgba(16,185,129,0.15)', c.green, '200 OK: 99.98% UP', c.green, '800 11px ui-monospace, monospace')

  // Left traffic origin badge
  const srcX = 96
  const srcY = cy
  roundRect(ctx, 42, srcY - 82, 118, 164, 20)
  ctx.fillStyle = c.cardBg
  ctx.fill()
  ctx.strokeStyle = c.border
  ctx.lineWidth = 2
  ctx.stroke()

  drawHumanAvatar(ctx, srcX + 5, srcY - 22, 48)
  ctx.textAlign = 'center'
  ctx.fillStyle = c.textMain
  ctx.font = '800 14px system-ui, sans-serif'
  ctx.fillText('LIVE', srcX + 5, srcY + 26, 98)
  ctx.fillText('TRAFFIC', srcX + 5, srcY + 44, 98)
  ctx.fillStyle = c.textSub
  ctx.font = '700 10px ui-monospace, monospace'
  ctx.fillText('BOTS + USERS', srcX + 5, srcY + 64, 102)

  // Protected backend lanes (4 services)
  const lanesTop = top + 66
  const lanesBottom = bottom - 52
  const laneStep = (lanesBottom - lanesTop) / 4
  const cardH = Math.min(78, laneStep - 16)
  const activeIdx = Math.floor(t * 4) % 4

  for (let i = 0; i < 4; i++) {
    const laneY = lanesTop + i * laneStep + laneStep / 2
    const active = i === activeIdx
    const lbl = getNode(nodes, i, ['Cloudflare', 'Next.js API', 'Supabase', 'Stripe'][i])

    // Valid lane path from shield to service
    ctx.strokeStyle = active ? c.green : c.border
    ctx.lineWidth = active ? 3 : 2
    ctx.beginPath()
    ctx.moveTo(shieldX + 18, cy + (i - 1.5) * 38)
    ctx.bezierCurveTo(
      shieldX + 72,
      cy + (i - 1.5) * 38,
      rightCardX - 48,
      laneY,
      rightCardX,
      laneY
    )
    ctx.stroke()

    // Traveling green valid packet
    const u = (t * 1.4 + i * 0.25) % 1
    const px = cubicPoint(shieldX + 18, shieldX + 72, rightCardX - 48, rightCardX, u)
    const py = cubicPoint(cy + (i - 1.5) * 38, cy + (i - 1.5) * 38, laneY, laneY, u)
    ctx.beginPath()
    ctx.arc(px, py, 6, 0, Math.PI * 2)
    ctx.fillStyle = c.green
    ctx.fill()

    // Backend service card
    roundRect(ctx, rightCardX, laneY - cardH / 2, rightCardW, cardH, 16)
    ctx.fillStyle = active ? (c.dark ? '#1E3A5F' : '#EFF6FF') : c.cardBg
    ctx.fill()
    ctx.strokeStyle = active ? c.green : c.border
    ctx.lineWidth = active ? 2.5 : 1.8
    ctx.stroke()

    drawBrandIcon(ctx, lbl, rightCardX + 38, laneY, Math.min(40, cardH - 22))
    ctx.textAlign = 'left'
    ctx.fillStyle = c.textMain
    ctx.font = '800 17px system-ui, sans-serif'
    ctx.fillText(lbl, rightCardX + 68, laneY - 3, rightCardW - 110)
    ctx.fillStyle = c.green
    ctx.font = '700 11px ui-monospace, monospace'
    ctx.fillText('200 OK · PROTECTED', rightCardX + 68, laneY + 17, rightCardW - 110)
  }

  // Incoming mixed request packets from origin to shield
  for (let i = 0; i < 8; i++) {
    const isBlocked = i % 2 === 1
    const u = (t * 1.65 + i * 0.125) % 1
    const startY = srcY + ((i % 4) - 1.5) * 32
    const targetY = cy + ((i % 4) - 1.5) * 44

    if (!isBlocked) {
      const px = 160 + (shieldX - 178) * u
      const py = startY + (targetY - startY) * u
      ctx.beginPath()
      ctx.arc(px, py, 5.5, 0, Math.PI * 2)
      ctx.fillStyle = c.green
      ctx.fill()
    } else if (u < 0.65) {
      const pu = u / 0.65
      const px = 160 + (shieldX - 180) * pu
      const py = startY + (targetY - startY) * pu
      ctx.beginPath()
      ctx.arc(px, py, 5.5, 0, Math.PI * 2)
      ctx.fillStyle = '#EF4444'
      ctx.fill()
    } else {
      // Bounce / deflect off shield with spark fade
      const bu = (u - 0.65) / 0.35
      const dir = i % 4 < 2 ? -1 : 1
      const px = shieldX - 20 - bu * 56
      const py = targetY + dir * bu * 48
      ctx.globalAlpha = 1 - bu
      ctx.beginPath()
      ctx.arc(px, py, 5, 0, Math.PI * 2)
      ctx.fillStyle = c.gold
      ctx.fill()
      ctx.strokeStyle = '#EF4444'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(shieldX - 16, targetY, 6 + bu * 16, 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalAlpha = 1
    }
  }

  // Curved Energy Rate Shield wall
  const shTop = top + 62
  const shBot = bottom - 52
  const pulseW = 14 + Math.sin(t * Math.PI * 6) * 4
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(shieldX - 10, shTop)
  ctx.quadraticCurveTo(shieldX + 34, cy, shieldX - 10, shBot)
  ctx.strokeStyle = c.dark ? 'rgba(59,130,246,0.28)' : 'rgba(29,78,216,0.2)'
  ctx.lineWidth = pulseW + 10
  ctx.lineCap = 'round'
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(shieldX - 10, shTop)
  ctx.quadraticCurveTo(shieldX + 34, cy, shieldX - 10, shBot)
  ctx.strokeStyle = c.blue
  ctx.lineWidth = 7
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(shieldX - 10, shTop + 14)
  ctx.quadraticCurveTo(shieldX + 26, cy, shieldX - 10, shBot - 14)
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 2.5
  ctx.setLineDash([12, 10])
  ctx.lineDashOffset = -t * 90
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()

  // Bottom status legend
  const legY = bottom - 34
  drawPill(ctx, W / 2 - 200, legY, 400, 28, c.dark ? '#0F223D' : '#EFF6FF', c.border, 'DDoS & ABUSIVE BOTS DROPPED BEFORE REACHING DB', c.textSub, '700 11px ui-monospace, monospace')

  // Suppress unused variable if H changes ratio
  void h
}

/**
 * 7. edge-cache-map
 * Stylized global CDN edge network map with vector continent silhouettes,
 * pulsing origin hub, 4 regional POP nodes, animated latency pings, and hit pills.
 */
function renderEdgeCacheMap(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h } = getBounds(H)
  const mx = 40
  const my = top + 10
  const mw = W - 80
  const mh = h - 20
  drawCardFrame(ctx, mx, my, mw, mh, c, 24)

  const mapAreaH = mh - 104
  const mapTop = my + 24

  // Faint lat/long coordinate grid
  ctx.strokeStyle = c.dark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.06)'
  ctx.lineWidth = 1
  for (let gx = 1; gx < 8; gx++) {
    const px = mx + (mw / 8) * gx
    ctx.beginPath()
    ctx.moveTo(px, mapTop)
    ctx.lineTo(px, mapTop + mapAreaH)
    ctx.stroke()
  }
  for (let gy = 1; gy < 5; gy++) {
    const py = mapTop + (mapAreaH / 5) * gy
    ctx.beginPath()
    ctx.moveTo(mx + 16, py)
    ctx.lineTo(mx + mw - 16, py)
    ctx.stroke()
  }

  // Stylized simplified continent polygons (normalized 0..1 inside map box)
  const mapPoly = (pts: [number, number][]) => {
    ctx.beginPath()
    pts.forEach(([nx, ny], i) => {
      const px = mx + 24 + nx * (mw - 48)
      const py = mapTop + ny * mapAreaH
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    })
    ctx.closePath()
    ctx.fillStyle = c.dark ? '#1E3A5F' : '#DBEAFE'
    ctx.fill()
    ctx.strokeStyle = c.dark ? 'rgba(147,197,253,0.22)' : 'rgba(29,78,216,0.18)'
    ctx.lineWidth = 1.4
    ctx.stroke()
  }

  // North America
  mapPoly([[0.05, 0.16], [0.22, 0.12], [0.30, 0.28], [0.24, 0.44], [0.16, 0.47], [0.09, 0.34]])
  // South America
  mapPoly([[0.22, 0.54], [0.30, 0.56], [0.33, 0.72], [0.26, 0.90], [0.21, 0.78]])
  // Europe
  mapPoly([[0.43, 0.16], [0.56, 0.14], [0.59, 0.29], [0.46, 0.32], [0.42, 0.24]])
  // Africa
  mapPoly([[0.43, 0.38], [0.58, 0.38], [0.62, 0.58], [0.54, 0.84], [0.47, 0.74], [0.41, 0.50]])
  // Asia
  mapPoly([[0.60, 0.14], [0.89, 0.18], [0.92, 0.42], [0.80, 0.54], [0.66, 0.46], [0.59, 0.32]])
  // Oceania
  mapPoly([[0.79, 0.66], [0.91, 0.68], [0.92, 0.82], [0.81, 0.84]])

  // Regional Edge POP coordinates
  const toScreen = (nx: number, ny: number): [number, number] => [
    mx + 24 + nx * (mw - 48),
    mapTop + ny * mapAreaH,
  ]
  const origin = toScreen(0.5, 0.26)
  const pops = [
    { pos: toScreen(0.19, 0.30), region: 'US-EAST', ms: '14ms', fallback: 'Vercel' },
    { pos: toScreen(0.51, 0.56), region: 'AFRICA', ms: '18ms', fallback: 'Cloudflare' },
    { pos: toScreen(0.76, 0.36), region: 'ASIA-PAC', ms: '21ms', fallback: 'Next.js' },
    { pos: toScreen(0.26, 0.68), region: 'LATAM', ms: '19ms', fallback: 'GitHub' },
  ]
  const activeIdx = Math.floor(t * 4) % 4

  // Arched glowing routes from origin to edge POPs
  pops.forEach((pop, i) => {
    const isAct = i === activeIdx
    const midX = (origin[0] + pop.pos[0]) / 2
    const midY = Math.min(origin[1], pop.pos[1]) - 46

    ctx.beginPath()
    ctx.moveTo(origin[0], origin[1])
    ctx.quadraticCurveTo(midX, midY, pop.pos[0], pop.pos[1])
    ctx.strokeStyle = isAct ? c.gold : c.dark ? 'rgba(59,130,246,0.45)' : 'rgba(29,78,216,0.35)'
    ctx.lineWidth = isAct ? 3.5 : 2
    ctx.stroke()

    // Traveling cache-sync packet along quadratic curve
    const u = (t * 1.35 + i * 0.25) % 1
    const inv = 1 - u
    const px = inv * inv * origin[0] + 2 * inv * u * midX + u * u * pop.pos[0]
    const py = inv * inv * origin[1] + 2 * inv * u * midY + u * u * pop.pos[1]
    ctx.beginPath()
    ctx.arc(px, py, 5.5, 0, Math.PI * 2)
    ctx.fillStyle = isAct ? c.gold : c.green
    ctx.fill()

    // Expanding ping ring at edge POP
    const pr = ((t * 1.2 + i * 0.25) % 1)
    ctx.beginPath()
    ctx.arc(pop.pos[0], pop.pos[1], 10 + pr * 28, 0, Math.PI * 2)
    ctx.strokeStyle = c.green
    ctx.globalAlpha = (1 - pr) * 0.65
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.globalAlpha = 1

    // POP core node
    ctx.beginPath()
    ctx.arc(pop.pos[0], pop.pos[1], isAct ? 9 : 7, 0, Math.PI * 2)
    ctx.fillStyle = isAct ? c.gold : c.green
    ctx.fill()
    ctx.strokeStyle = '#FFFFFF'
    ctx.lineWidth = 2
    ctx.stroke()

    // Latency micro-pill
    drawPill(
      ctx,
      pop.pos[0] - 34,
      pop.pos[1] + 14,
      68,
      21,
      c.dark ? 'rgba(11,25,44,0.88)' : 'rgba(255,255,255,0.92)',
      isAct ? c.gold : c.border,
      pop.ms,
      isAct ? c.gold : c.green,
      '800 10.5px ui-monospace, monospace'
    )
  })

  // Pulsing origin hub
  const oPulse = 14 + Math.sin(t * Math.PI * 6) * 4
  ctx.beginPath()
  ctx.arc(origin[0], origin[1], oPulse + 6, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(29,78,216,0.28)'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(origin[0], origin[1], 12, 0, Math.PI * 2)
  ctx.fillStyle = c.blue
  ctx.fill()
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 3
  ctx.stroke()
  drawPill(ctx, origin[0] - 44, origin[1] - 34, 88, 22, c.blue, c.gold, 'ORIGIN EU', '#FFFFFF', '800 10px ui-monospace, monospace')

  // Top live cache hit badge
  drawPill(ctx, mx + 22, my + 16, 174, 28, 'rgba(16,185,129,0.16)', c.green, 'CACHE HIT RATIO: 96%', c.green, '800 11px ui-monospace, monospace')
  drawPill(ctx, mx + mw - 164, my + 16, 142, 28, c.dark ? '#0B192C' : '#EFF6FF', c.blue, 'TTFB < 25ms', c.dark ? '#FCD34D' : c.blue, '800 11px ui-monospace, monospace')

  // Bottom 4 POP legend cards
  const chipY = bottom - 76
  const gap = 12
  const chipW = (mw - 44 - gap * 3) / 4
  pops.forEach((pop, i) => {
    const isAct = i === activeIdx
    const cxChip = mx + 22 + i * (chipW + gap)
    const lbl = getNode(nodes, i, pop.fallback)
    roundRect(ctx, cxChip, chipY, chipW, 50, 12)
    ctx.fillStyle = isAct ? c.blue : c.dark ? '#0B192C' : '#F1F5F9'
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 2 : 1.5
    ctx.stroke()

    drawBrandIcon(ctx, lbl, cxChip + 24, chipY + 25, 30)
    ctx.textAlign = 'left'
    ctx.fillStyle = isAct ? '#FFFFFF' : c.textMain
    ctx.font = '800 12.5px system-ui, sans-serif'
    ctx.fillText(lbl, cxChip + 45, chipY + 21, chipW - 55)
    ctx.fillStyle = isAct ? '#FCD34D' : c.green
    ctx.font = '700 10.5px ui-monospace, monospace'
    ctx.fillText(`${pop.region} · ${pop.ms}`, cxChip + 45, chipY + 37, chipW - 55)
  })
}

/**
 * 8. auth-security-layers
 * Concentric zero-trust defense rings with rotating verification radar sweep,
 * center founder/vault core, and 4 synced right-hand security layer cards.
 */
function renderAuthSecurityLayers(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h, cy } = getBounds(H)
  const ringCx = W * 0.31
  const maxR = Math.min(182, h * 0.37)
  const radii = [maxR, maxR * 0.78, maxR * 0.56, maxR * 0.36]
  const ringColors = [c.blue, '#0D9488', c.gold, c.green]
  const layerMeta = [
    { tag: 'L1 · EDGE', sub: 'TLS 1.3 + HSTS Headers' },
    { tag: 'L2 · RATE', sub: 'IP Throttle + Bot Shield' },
    { tag: 'L3 · AUTH', sub: 'HMAC Signed HttpOnly Cookie' },
    { tag: 'L4 · DATA', sub: 'Timing-Safe Verify + Sanitize' },
  ]
  const activeIdx = Math.floor(t * 4) % 4

  // Concentric rings
  for (let i = 0; i < 4; i++) {
    const r = radii[i]
    const isAct = i === activeIdx
    ctx.beginPath()
    ctx.arc(ringCx, cy, r, 0, Math.PI * 2)
    ctx.fillStyle = c.dark
      ? isAct
        ? 'rgba(29,78,216,0.18)'
        : 'rgba(22,46,80,0.52)'
      : isAct
        ? 'rgba(29,78,216,0.10)'
        : 'rgba(226,232,240,0.45)'
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : ringColors[i]
    ctx.lineWidth = isAct ? 4 : 2.2
    ctx.stroke()

    // Orbiting security node tick on each ring
    const ang = t * Math.PI * 2 * (i % 2 === 0 ? 1 : -1) + i * 1.35
    const ox = ringCx + Math.cos(ang) * r
    const oy = cy + Math.sin(ang) * r
    ctx.beginPath()
    ctx.arc(ox, oy, 6, 0, Math.PI * 2)
    ctx.fillStyle = isAct ? c.gold : ringColors[i]
    ctx.fill()
  }

  // Rotating radar sweep wedge
  const sweepAng = t * Math.PI * 2 - Math.PI / 2
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(ringCx, cy)
  ctx.arc(ringCx, cy, maxR, sweepAng - 0.52, sweepAng)
  ctx.closePath()
  ctx.fillStyle = c.dark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.16)'
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(ringCx, cy)
  ctx.lineTo(ringCx + Math.cos(sweepAng) * maxR, cy + Math.sin(sweepAng) * maxR)
  ctx.strokeStyle = c.green
  ctx.lineWidth = 2.5
  ctx.stroke()
  ctx.restore()

  // Center secured avatar core
  drawHumanAvatar(ctx, ringCx, cy, Math.max(46, Math.round(radii[3] * 1.05)))

  // Status pill below concentric rings
  drawPill(
    ctx,
    ringCx - 88,
    Math.min(bottom - 38, cy + maxR + 22),
    176,
    28,
    'rgba(16,185,129,0.16)',
    c.green,
    'FAIL-CLOSED SECURITY',
    c.green,
    '800 11px ui-monospace, monospace'
  )

  // Right-hand 4 stacked layer cards
  const rx = W * 0.57
  const rw = W - rx - 38
  const listTop = top + 28
  const listH = bottom - listTop - 24
  const step = listH / 4
  const cardH = Math.min(92, step - 18)

  for (let i = 0; i < 4; i++) {
    const meta = layerMeta[i]
    const lbl = getNode(nodes, i, ['Cloudflare', 'Rate Limit', 'HMAC Auth', 'Sanitize'][i])
    const cyCard = listTop + i * step + (step - cardH) / 2
    const isAct = i === activeIdx

    // Connector line from corresponding ring edge
    const anchorY = cy + (i - 1.5) * 44
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 2.5 : 1.5
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(ringCx + radii[i] * 0.92, anchorY)
    ctx.lineTo(rx, cyCard + cardH / 2)
    ctx.stroke()
    ctx.setLineDash([])

    roundRect(ctx, rx, cyCard, rw, cardH, 16)
    ctx.fillStyle = isAct ? c.blue : c.cardBg
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 3 : 2
    ctx.stroke()

    drawBrandIcon(ctx, lbl, rx + 38, cyCard + cardH / 2, Math.min(42, cardH - 22))

    ctx.textAlign = 'left'
    ctx.fillStyle = isAct ? '#FCD34D' : ringColors[i]
    ctx.font = '800 10.5px ui-monospace, monospace'
    ctx.fillText(meta.tag, rx + 70, cyCard + 24, rw - 150)

    ctx.fillStyle = isAct ? '#FFFFFF' : c.textMain
    ctx.font = '800 17.5px system-ui, sans-serif'
    ctx.fillText(lbl, rx + 70, cyCard + cardH * 0.54, rw - 150)

    ctx.fillStyle = isAct ? '#E0E7FF' : c.textSub
    ctx.font = '600 12px system-ui, sans-serif'
    ctx.fillText(meta.sub, rx + 70, cyCard + cardH * 0.78, rw - 92)

    drawPill(
      ctx,
      rx + rw - 76,
      cyCard + 14,
      62,
      22,
      isAct ? c.green : 'rgba(16,185,129,0.16)',
      null,
      'PASS ✓',
      isAct ? '#042F2E' : c.green,
      '800 10px ui-monospace, monospace'
    )
  }
}

/**
 * 9. price-value-stack
 * High-converting global USD offer value stack with ascending anchor rows,
 * live stacking progress bar, animated strikethrough total, and final fixed offer.
 */
function renderPriceValueStack(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom } = getBounds(H)
  const fx = 48
  const fw = W - 96
  const rows = [
    { val: '$2,500', sub: 'Core production build & responsive architecture', frac: 0.96, fallback: 'Next.js Site' },
    { val: '$1,800', sub: 'Automated lead capture, CRM & email flows', frac: 0.78, fallback: 'n8n Flows' },
    { val: '$950', sub: 'SEO schema, Bing IndexNow & AI-search setup', frac: 0.58, fallback: 'Google SEO' },
    { val: '$650', sub: 'Security hardening, analytics & handover docs', frac: 0.44, fallback: 'Cloudflare' },
  ]

  const totalBarH = 98
  const stackTop = top + 14
  const stackBottom = bottom - totalBarH - 22
  const stackH = stackBottom - stackTop
  const step = stackH / 4
  const rowH = Math.min(86, step - 14)

  // Animated reveal index cycling smoothly
  const cyclePos = t * 5
  const activeIdx = Math.min(3, Math.floor(cyclePos))
  const showTotal = cyclePos >= 3.2

  for (let i = 0; i < 4; i++) {
    const r = rows[i]
    const y = stackTop + i * step + (step - rowH) / 2
    const isAct = i === activeIdx
    const lbl = getNode(nodes, i, r.fallback)

    roundRect(ctx, fx, y, fw, rowH, 16)
    ctx.fillStyle = isAct ? (c.dark ? '#1E3A5F' : '#EFF6FF') : c.cardBg
    ctx.fill()
    ctx.strokeStyle = isAct ? c.gold : c.border
    ctx.lineWidth = isAct ? 3 : 2
    ctx.stroke()

    // Value proportion progress bar along bottom edge of row
    const innerW = fw - 28
    roundRect(ctx, fx + 14, y + rowH - 8, innerW * r.frac, 4, 2)
    ctx.fillStyle = isAct ? c.gold : c.blue
    ctx.globalAlpha = isAct ? 0.9 : 0.45
    ctx.fill()
    ctx.globalAlpha = 1

    // Brand logo
    drawBrandIcon(ctx, lbl, fx + 44, y + (rowH - 6) / 2, Math.min(44, rowH - 24))

    // Item label + description
    ctx.textAlign = 'left'
    ctx.fillStyle = c.textMain
    ctx.font = '800 19.5px system-ui, sans-serif'
    ctx.fillText(lbl, fx + 82, y + rowH * 0.4, fw - 230)
    ctx.fillStyle = c.textSub
    ctx.font = '600 13px system-ui, sans-serif'
    ctx.fillText(r.sub, fx + 82, y + rowH * 0.68, fw - 230)

    // Right value badge
    drawPill(
      ctx,
      fx + fw - 134,
      y + (rowH - 36) / 2 - 2,
      116,
      36,
      isAct ? c.gold : c.dark ? '#0B192C' : '#F1F5F9',
      isAct ? null : c.border,
      `${r.val} ✓`,
      isAct ? '#0B192C' : c.green,
      '800 15px ui-monospace, monospace'
    )
  }

  // Bottom total value vs final offer banner
  const by = bottom - totalBarH - 6
  roundRect(ctx, fx, by, fw, totalBarH, 20)
  ctx.fillStyle = c.dark ? '#0F223D' : '#0B192C'
  ctx.fill()
  ctx.strokeStyle = showTotal ? c.green : c.gold
  ctx.lineWidth = 3
  ctx.stroke()

  // Left side: Total anchor value with animated strikethrough
  ctx.textAlign = 'left'
  ctx.fillStyle = '#94A3B8'
  ctx.font = '700 12px ui-monospace, monospace'
  ctx.fillText('COMBINED STANDALONE VALUE', fx + 28, by + 32, 270)

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 34px system-ui, sans-serif'
  ctx.fillText('$5,900', fx + 28, by + 72, 160)

  const strikeProg = clamp((t * 1.6) % 1.2, 0, 1)
  ctx.strokeStyle = '#EF4444'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(fx + 24, by + 61)
  ctx.lineTo(fx + 24 + 128 * strikeProg, by + 56)
  ctx.stroke()

  // Save badge centered
  drawPill(ctx, fx + 196, by + 36, 98, 28, 'rgba(16,185,129,0.22)', c.green, 'SAVE 75%', '#6EE7B7', '800 12px ui-monospace, monospace')

  // Right side: Final bundled offer pill
  const offerW = Math.min(258, fw * 0.42)
  roundRect(ctx, fx + fw - offerW - 18, by + 16, offerW, totalBarH - 32, 14)
  ctx.fillStyle = c.green
  ctx.fill()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#042F2E'
  ctx.font = '800 11px ui-monospace, monospace'
  ctx.fillText('BUNDLED FIXED SCOPE', fx + fw - offerW / 2 - 18, by + 38, offerW - 20)
  ctx.font = '900 30px system-ui, sans-serif'
  ctx.fillText('$1,490', fx + fw - offerW / 2 - 18, by + 70, offerW - 20)
}

/**
 * 10. roi-multiplier-bars
 * Side-by-side compounding ROI bar chart contrasting baseline vs optimized return,
 * curved growth multiplier arc arrow, 4.2x ROI badge, and global USD counters.
 */
function renderRoiMultiplierBars(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  c: Colors
) {
  const { top, bottom, h } = getBounds(H)
  const fx = 42
  const fy = top + 10
  const fw = W - 84
  const fh = h - 20
  drawCardFrame(ctx, fx, fy, fw, fh, c, 24)

  // Header comparison counters
  const ease = 0.25 + 0.75 * clamp(Math.sin(t * Math.PI), 0, 1)
  const returnVal = Math.round(1000 + 3200 * ease)

  ctx.textAlign = 'left'
  ctx.fillStyle = c.textSub
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.fillText('BASELINE INPUT', fx + 28, fy + 30, 140)
  ctx.fillStyle = c.textMain
  ctx.font = '800 26px system-ui, sans-serif'
  ctx.fillText('$1,000', fx + 28, fy + 58, 150)

  ctx.fillStyle = c.textSub
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.fillText('OPTIMIZED RETURN', fx + 188, fy + 30, 170)
  ctx.fillStyle = c.green
  ctx.font = '800 26px system-ui, sans-serif'
  ctx.fillText(`$${returnVal.toLocaleString('en-US')}`, fx + 188, fy + 58, 170)

  drawPill(
    ctx,
    fx + fw - 148,
    fy + 22,
    122,
    38,
    c.gold,
    null,
    '4.2× ROI ↑',
    '#0B192C',
    '900 15px ui-monospace, monospace'
  )

  // Chart region
  const cx = fx + 54
  const cy = fy + 92
  const cw = fw - 84
  const ch = fh - 208
  const floorY = cy + ch

  // Horizontal dashed gridlines
  const labelsY = ['$4k', '$3k', '$2k', '$1k', '$0']
  for (let i = 0; i < 5; i++) {
    const gy = cy + (ch / 4) * i
    ctx.strokeStyle = c.dark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(cx, gy)
    ctx.lineTo(cx + cw, gy)
    ctx.stroke()

    ctx.textAlign = 'right'
    ctx.fillStyle = c.textSub
    ctx.font = '600 11px ui-monospace, monospace'
    ctx.fillText(labelsY[i], cx - 10, gy + 4, 42)
  }

  const groups = [
    { base: 0.24, opt: 0.38, mult: '1.6×', color: c.blue, fallback: 'Month 1' },
    { base: 0.25, opt: 0.56, mult: '2.2×', color: '#2563EB', fallback: 'Month 2' },
    { base: 0.24, opt: 0.77, mult: '3.2×', color: c.green, fallback: 'Month 3' },
    { base: 0.25, opt: 0.96, mult: '4.2×', color: c.gold, fallback: 'Month 4' },
  ]
  const activeIdx = Math.floor(t * 4) % 4
  const colSlot = cw / 4
  const barW = Math.min(44, colSlot * 0.29)
  const barGap = 8

  let firstTopX = 0
  let firstTopY = 0
  let lastTopX = 0
  let lastTopY = 0

  groups.forEach((g, i) => {
    const slotCenter = cx + colSlot * i + colSlot / 2
    const isAct = i === activeIdx
    const lbl = getNode(nodes, i, g.fallback)
    const grow = clamp(0.6 + 0.4 * Math.sin(t * Math.PI * 2 - i * 0.55) * 0.5 + 0.2, 0.55, 1)

    // Baseline bar (left)
    const bH = g.base * ch
    const bx = slotCenter - barW - barGap / 2
    roundRect(ctx, bx, floorY - bH, barW, bH, 8)
    ctx.fillStyle = c.dark ? '#334155' : '#CBD5E1'
    ctx.fill()

    // Optimized bar (right)
    const oH = g.opt * ch * (i === activeIdx ? 1 : 0.92 + 0.08 * grow)
    const ox = slotCenter + barGap / 2
    roundRect(ctx, ox, floorY - oH, barW, oH, 8)
    ctx.fillStyle = g.color
    ctx.fill()
    if (isAct) {
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2.5
      ctx.stroke()
    }

    // Track multiplier arc endpoints
    if (i === 0) {
      firstTopX = ox + barW / 2
      firstTopY = floorY - oH - 18
    }
    if (i === 3) {
      lastTopX = ox + barW / 2
      lastTopY = floorY - oH - 22
    }

    // Multiplier value tag above bar
    ctx.textAlign = 'center'
    ctx.fillStyle = isAct ? c.gold : c.textMain
    ctx.font = '800 13px ui-monospace, monospace'
    ctx.fillText(g.mult, ox + barW / 2, floorY - oH - 8, barW + 24)

    // X-axis icon + label
    drawBrandIcon(ctx, lbl, slotCenter, floorY + 28, 30)
    ctx.fillStyle = isAct ? c.gold : c.textMain
    ctx.font = '800 12.5px system-ui, sans-serif'
    ctx.fillText(lbl, slotCenter, floorY + 58, colSlot - 14)
  })

  // Sweeping multiplier arc arrow connecting Month 1 peak to Month 4 peak
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(firstTopX, firstTopY)
  ctx.quadraticCurveTo(cx + cw * 0.48, cy - 8, lastTopX - 18, lastTopY + 8)
  ctx.strokeStyle = c.gold
  ctx.lineWidth = 3
  ctx.setLineDash([8, 6])
  ctx.lineDashOffset = -t * 70
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()

  // Bottom mini legend
  const legY = bottom - 38
  ctx.fillStyle = c.dark ? '#334155' : '#CBD5E1'
  roundRect(ctx, W / 2 - 148, legY + 3, 12, 12, 3)
  ctx.fill()
  ctx.textAlign = 'left'
  ctx.fillStyle = c.textSub
  ctx.font = '700 11.5px ui-monospace, monospace'
  ctx.fillText('MANUAL BASELINE', W / 2 - 130, legY + 13, 130)

  ctx.fillStyle = c.green
  roundRect(ctx, W / 2 + 12, legY + 3, 12, 12, 3)
  ctx.fill()
  ctx.fillStyle = c.textSub
  ctx.fillText('SYSTEMIZED RETURN', W / 2 + 30, legY + 13, 150)
}

export const EXTRA_RENDERERS_B: Record<string, ExtraRendererFnB> = {
  'dm-funnel-steps': renderDmFunnelSteps,
  'thread-hook-cards': renderThreadHookCards,
  'newsletter-growth': renderNewsletterGrowth,
  'course-launch-arc': renderCourseLaunchArc,
  'viral-retention-curve': renderViralRetentionCurve,
  'api-rate-shield': renderApiRateShield,
  'edge-cache-map': renderEdgeCacheMap,
  'auth-security-layers': renderAuthSecurityLayers,
  'price-value-stack': renderPriceValueStack,
  'roi-multiplier-bars': renderRoiMultiplierBars,
}
