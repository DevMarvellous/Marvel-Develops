/**
 * Extended HTML5 Canvas Renderers (Pack A — AI & SEO Templates 31–40).
 * Pure, dependency-free Canvas 2D layouts matching motion-renderer.ts conventions.
 * Safe vertical zone: y in [172, H - 78] for both 800x800 and 800x1000 exports.
 */

import { drawBrandIcon, drawHumanAvatar } from '@/lib/motion-brand-icons'

export type ExtraRendererFn = (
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

type Colors = Parameters<ExtraRendererFn>[5]

function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2))
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.arcTo(x + w, y, x + w, y + h, rad)
  ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad)
  ctx.arcTo(x, y, x + w, y, rad)
  ctx.closePath()
}

function getSafeZone(H: number) {
  const top = 176
  const bottom = H - 82
  const height = bottom - top
  const midY = (top + bottom) / 2
  return { top, bottom, height, midY }
}

function nodeAt(nodes: string[], index: number, fallback: string): string {
  const val = nodes[index]?.trim()
  return val ? val : fallback
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  return `rgba(${r},${g},${b},${alpha})`
}

function drawStatusPill(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  bgColor: string,
  borderColor: string,
  textColor: string,
  maxW: number,
  fontSize = 12
) {
  ctx.save()
  ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, monospace`
  const tw = Math.min(maxW - 24, ctx.measureText(text).width)
  const pw = tw + 24
  const ph = fontSize + 14
  rr(ctx, cx - pw / 2, cy - ph / 2, pw, ph, ph / 2)
  ctx.fillStyle = bgColor
  ctx.fill()
  ctx.strokeStyle = borderColor
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.fillStyle = textColor
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, cx, cy + 0.5, tw + 4)
  ctx.restore()
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  color: string
) {
  const innerR = outerR * 0.45
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const x = cx + Math.cos(angle) * r
    const y = cy + Math.sin(angle) * r
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function easeOutCubic(p: number): number {
  const c = Math.max(0, Math.min(1, p))
  return 1 - Math.pow(1 - c, 3)
}

function bezierPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t
  const tt = t * t
  const uu = u * u
  const uuu = uu * u
  const ttt = tt * t
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ]
}

// ---------------------------------------------------------------------------
// 1. video-ai-pipeline — Sprocket Filmstrip + Live Multi-Track NLE Timeline
// ---------------------------------------------------------------------------
function renderVideoAiPipeline(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const stageLabels = [
    nodeAt(nodes, 0, 'Script'),
    nodeAt(nodes, 1, 'Visuals'),
    nodeAt(nodes, 2, 'Edit'),
    nodeAt(nodes, 3, 'Publish'),
  ]
  const stageCodes = ['01 · SCRIPT', '02 · FRAMES', '03 · RENDER', '04 · EXPORT']
  const activeIdx = Math.floor(t * 4) % 4

  // Vertical sizing adapts smoothly to 800x800 and 800x1000
  const railH = Math.min(258, Math.max(210, height * 0.45))
  const gapY = Math.min(34, Math.max(18, height * 0.055))
  const tlH = Math.min(212, Math.max(176, height * 0.36))
  const totalBlockH = railH + gapY + tlH + 46
  const startY = top + Math.max(0, (height - totalBlockH) / 2)

  // Filmstrip outer cinema rail
  const railX = padX
  const railY = startY
  rr(ctx, railX, railY, innerW, railH, 20)
  ctx.fillStyle = dark ? '#081220' : '#0F172A'
  ctx.fill()
  ctx.strokeStyle = dark ? '#334155' : '#1E293B'
  ctx.lineWidth = 2
  ctx.stroke()

  // Sprocket holes top & bottom
  ctx.fillStyle = dark ? '#1E293B' : '#334155'
  const holeCount = 16
  const holeStep = (innerW - 36) / holeCount
  for (let i = 0; i < holeCount; i++) {
    const hx = railX + 18 + i * holeStep + 3
    rr(ctx, hx, railY + 9, holeStep - 12, 10, 3)
    ctx.fill()
    rr(ctx, hx, railY + railH - 19, holeStep - 12, 10, 3)
    ctx.fill()
  }

  // 4 Storyboard Frames inside the rail
  const cardGap = 16
  const framePadX = 18
  const frameW = (innerW - framePadX * 2 - cardGap * 3) / 4
  const frameY = railY + 30
  const frameH = railH - 60

  for (let i = 0; i < 4; i++) {
    const fx = railX + framePadX + i * (frameW + cardGap)
    const isActive = i === activeIdx
    const isDone = i < activeIdx

    // Connector chevron between frames
    if (i < 3) {
      const ax = fx + frameW + cardGap / 2
      const ay = frameY + frameH / 2
      ctx.strokeStyle = i < activeIdx ? green : i === activeIdx ? gold : '#475569'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(ax - 4, ay - 7)
      ctx.lineTo(ax + 4, ay)
      ctx.lineTo(ax - 4, ay + 7)
      ctx.stroke()
    }

    rr(ctx, fx, frameY, frameW, frameH, 14)
    ctx.fillStyle = isActive ? '#172554' : dark ? '#11223A' : '#1E293B'
    ctx.fill()
    ctx.strokeStyle = isActive ? gold : isDone ? green : '#334155'
    ctx.lineWidth = isActive ? 2.5 : 1.5
    ctx.stroke()

    // Active glow bar
    if (isActive) {
      rr(ctx, fx + 10, frameY + 8, frameW - 20, 4, 2)
      ctx.fillStyle = gold
      ctx.fill()
    }

    // Mini visual badge / avatar
    const iconCY = frameY + frameH * 0.36
    if (i === 0) {
      drawHumanAvatar(ctx, fx + frameW / 2, iconCY, 42)
    } else {
      drawBrandIcon(ctx, stageLabels[i], fx + frameW / 2, iconCY, 42, `0${i + 1}`)
    }

    // Label
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '800 15px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(stageLabels[i], fx + frameW / 2, frameY + frameH * 0.68, frameW - 14)

    // Stage code
    ctx.fillStyle = isActive ? '#FCD34D' : isDone ? '#6EE7B7' : '#94A3B8'
    ctx.font = '700 10px ui-monospace, monospace'
    ctx.fillText(stageCodes[i], fx + frameW / 2, frameY + frameH * 0.85, frameW - 14)
  }

  // Multi-Track NLE Timeline Panel
  const tlY = railY + railH + gapY
  rr(ctx, railX, tlY, innerW, tlH, 18)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.stroke()

  // Timeline header strip
  const headH = 38
  ctx.save()
  rr(ctx, railX, tlY, innerW, headH, 18)
  ctx.clip()
  ctx.fillStyle = dark ? '#0F223D' : '#F1F5F9'
  ctx.fillRect(railX, tlY, innerW, headH)
  ctx.restore()

  ctx.strokeStyle = border
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(railX, tlY + headH)
  ctx.lineTo(railX + innerW, tlY + headH)
  ctx.stroke()

  // Timecode ticks
  const secVal = String(Math.floor(t * 60)).padStart(2, '0')
  ctx.fillStyle = textMain
  ctx.font = '700 12px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(`TIMELINE  00:00:${secVal} / 00:01:00`, railX + 18, tlY + headH / 2, 260)

  drawStatusPill(
    ctx,
    '1080p · 60 FPS · $0',
    railX + innerW - 92,
    tlY + headH / 2,
    hexToRgba(green, dark ? 0.2 : 0.14),
    green,
    dark ? '#6EE7B7' : '#047857',
    160,
    11
  )

  // 3 Editing Tracks
  const trackLabels = ['VIDEO', 'VOICE', 'CAPS']
  const trackColors = [blue, green, gold]
  const labelColW = 76
  const trackAreaX = railX + labelColW + 10
  const trackAreaW = innerW - labelColW - 28
  const trackZoneY = tlY + headH + 14
  const trackStep = (tlH - headH - 26) / 3
  const trackH = trackStep - 8

  for (let r = 0; r < 3; r++) {
    const ty = trackZoneY + r * trackStep
    ctx.fillStyle = textSub
    ctx.font = '700 11px ui-monospace, monospace'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(trackLabels[r], railX + 18, ty + trackH / 2, labelColW - 16)

    // Track lane bg
    rr(ctx, trackAreaX, ty, trackAreaW, trackH, 8)
    ctx.fillStyle = dark ? '#0B192C' : '#F1F5F9'
    ctx.fill()

    // Colored clip blocks
    const segCount = r === 0 ? 4 : r === 1 ? 3 : 6
    const segGap = 6
    const segW = (trackAreaW - segGap * (segCount - 1) - 8) / segCount
    for (let s = 0; s < segCount; s++) {
      const sx = trackAreaX + 4 + s * (segW + segGap)
      const ratio = (s + 0.5) / segCount
      const passed = ratio <= t
      rr(ctx, sx, ty + 4, segW, trackH - 8, 6)
      ctx.fillStyle = hexToRgba(trackColors[r], passed ? (dark ? 0.5 : 0.32) : dark ? 0.2 : 0.14)
      ctx.fill()
      ctx.strokeStyle = hexToRgba(trackColors[r], passed ? 0.95 : 0.45)
      ctx.lineWidth = 1.2
      ctx.stroke()

      // Waveform bars inside VOICE track
      if (r === 1) {
        ctx.fillStyle = hexToRgba(green, passed ? 0.95 : 0.55)
        const bars = 12
        const barStep = (segW - 12) / bars
        for (let b = 0; b < bars; b++) {
          const amp = 0.25 + 0.65 * Math.abs(Math.sin(b * 0.9 + s * 2.1 + t * Math.PI * 2))
          const bh = Math.max(4, (trackH - 16) * amp)
          ctx.fillRect(
            sx + 6 + b * barStep,
            ty + trackH / 2 - bh / 2,
            Math.max(2, barStep - 2.5),
            bh
          )
        }
      }
    }
  }

  // Sweeping Playhead Line across all tracks
  const headX = trackAreaX + 6 + t * (trackAreaW - 12)
  ctx.strokeStyle = gold
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.moveTo(headX, tlY + headH - 2)
  ctx.lineTo(headX, tlY + tlH - 6)
  ctx.stroke()

  ctx.fillStyle = gold
  ctx.beginPath()
  ctx.moveTo(headX - 7, tlY + headH - 6)
  ctx.lineTo(headX + 7, tlY + headH - 6)
  ctx.lineTo(headX, tlY + headH + 4)
  ctx.closePath()
  ctx.fill()

  // Bottom clean caption pill
  const pillY = tlY + tlH + 28
  drawStatusPill(
    ctx,
    `STAGE ${activeIdx + 1}/4 · ${stageLabels[activeIdx].toUpperCase()} RUNNING`,
    W / 2,
    pillY,
    dark ? '#162E50' : '#EFF6FF',
    blue,
    dark ? '#FCD34D' : blue,
    innerW - 20,
    12
  )
}

// ---------------------------------------------------------------------------
// 2. prompt-layers — Isometric Stacked Blueprint + Leader Legend Cards
// ---------------------------------------------------------------------------
function renderPromptLayers(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height, midY } = getSafeZone(H)
  const layerNames = [
    nodeAt(nodes, 0, 'System Role'),
    nodeAt(nodes, 1, 'Context & Docs'),
    nodeAt(nodes, 2, 'Constraints'),
    nodeAt(nodes, 3, 'Verified Output'),
  ]
  const layerHints = [
    'Persona · Tone · Rules',
    'Brand · Facts · Examples',
    'Format · Length · Limits',
    'Ready-to-ship Answer',
  ]
  const layerColors = [blue, '#3B82F6', gold, green]
  const activeIdx = Math.floor(t * 4) % 4
  const breathe = Math.sin(t * Math.PI * 2) * 5

  // Left isometric stack geometry
  const stackCX = W * 0.285
  const rx = 132
  const ry = 42
  const depth = 14
  const totalStackSpan = Math.min(340, height * 0.62)
  const stepY = totalStackSpan / 3
  const baseTopY = midY - totalStackSpan / 2 - 6

  // Vertical backbone energy beam
  ctx.save()
  ctx.strokeStyle = hexToRgba(blue, dark ? 0.35 : 0.25)
  ctx.lineWidth = 3
  ctx.setLineDash([6, 6])
  ctx.beginPath()
  ctx.moveTo(stackCX, baseTopY - 24)
  ctx.lineTo(stackCX, baseTopY + totalStackSpan + 36)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()

  // Travelling scan pulse down the backbone
  const pulseY = baseTopY + ((t * 1.0) % 1) * totalStackSpan
  ctx.fillStyle = gold
  ctx.beginPath()
  ctx.arc(stackCX, pulseY, 6, 0, Math.PI * 2)
  ctx.fill()

  // Right legend card coordinates
  const cardX = W * 0.515
  const cardW = W - cardX - 38
  const cardH = Math.min(88, Math.max(70, (height - 76) / 4.4))
  const cardGap = Math.min(20, Math.max(12, (height - 76 - cardH * 4) / 3))
  const legendStartY = midY - (cardH * 4 + cardGap * 3) / 2

  // Draw bottom-to-top so upper isometric slabs overlap cleanly
  for (let i = 3; i >= 0; i--) {
    const isActive = i === activeIdx
    const floatOffset = isActive ? -7 : breathe * (i - 1.5) * 0.35
    const ly = baseTopY + i * stepY + floatOffset
    const accent = layerColors[i]

    // Slab side thickness (extrusion)
    ctx.beginPath()
    ctx.moveTo(stackCX - rx, ly)
    ctx.lineTo(stackCX, ly + ry)
    ctx.lineTo(stackCX + rx, ly)
    ctx.lineTo(stackCX + rx, ly + depth)
    ctx.lineTo(stackCX, ly + ry + depth)
    ctx.lineTo(stackCX - rx, ly + depth)
    ctx.closePath()
    ctx.fillStyle = isActive
      ? hexToRgba(accent, 0.85)
      : dark
        ? '#0F223D'
        : '#CBD5E1'
    ctx.fill()

    // Slab top diamond
    ctx.beginPath()
    ctx.moveTo(stackCX, ly - ry)
    ctx.lineTo(stackCX + rx, ly)
    ctx.lineTo(stackCX, ly + ry)
    ctx.lineTo(stackCX - rx, ly)
    ctx.closePath()
    ctx.fillStyle = isActive
      ? dark
        ? hexToRgba(accent, 0.42)
        : hexToRgba(accent, 0.24)
      : dark
        ? '#162E50'
        : '#FFFFFF'
    ctx.fill()
    ctx.strokeStyle = isActive ? accent : border
    ctx.lineWidth = isActive ? 3 : 1.75
    ctx.stroke()

    // Inner blueprint grid lines on each slab
    ctx.strokeStyle = hexToRgba(accent, isActive ? 0.45 : 0.18)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(stackCX - rx * 0.45, ly - ry * 0.45)
    ctx.lineTo(stackCX + rx * 0.45, ly + ry * 0.45)
    ctx.moveTo(stackCX + rx * 0.45, ly - ry * 0.45)
    ctx.lineTo(stackCX - rx * 0.45, ly + ry * 0.45)
    ctx.stroke()

    // Label tag centered on diamond
    ctx.fillStyle = isActive ? (dark ? '#FFFFFF' : '#0B192C') : textSub
    ctx.font = '800 13px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`L${i + 1}`, stackCX, ly, 60)

    // Orthogonal leader line connecting slab right tip -> legend card
    const cyCard = legendStartY + i * (cardH + cardGap) + cardH / 2
    const tipX = stackCX + rx
    const elbowX = tipX + (cardX - tipX) * 0.45
    ctx.strokeStyle = isActive ? accent : border
    ctx.lineWidth = isActive ? 2.5 : 1.5
    ctx.beginPath()
    ctx.moveTo(tipX + 2, ly)
    ctx.lineTo(elbowX, ly)
    ctx.lineTo(elbowX, cyCard)
    ctx.lineTo(cardX, cyCard)
    ctx.stroke()

    ctx.fillStyle = isActive ? accent : border
    ctx.beginPath()
    ctx.arc(tipX + 2, ly, isActive ? 5 : 3.5, 0, Math.PI * 2)
    ctx.fill()

    // Legend card on right
    const cyTop = legendStartY + i * (cardH + cardGap)
    rr(ctx, cardX, cyTop, cardW, cardH, 16)
    ctx.fillStyle = isActive ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isActive ? accent : border
    ctx.lineWidth = isActive ? 2.5 : 1.5
    ctx.stroke()

    // Left accent stripe
    rr(ctx, cardX + 8, cyTop + 14, 5, cardH - 28, 3)
    ctx.fillStyle = isActive ? accent : hexToRgba(accent, 0.35)
    ctx.fill()

    // Icon badge
    if (i === 0) {
      drawHumanAvatar(ctx, cardX + 42, cyTop + cardH / 2, 38)
    } else {
      drawBrandIcon(ctx, layerNames[i], cardX + 42, cyTop + cardH / 2, 38, `L${i + 1}`)
    }

    // Text
    ctx.fillStyle = textMain
    ctx.font = '800 17px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(layerNames[i], cardX + 74, cyTop + cardH * 0.37, cardW - 90)

    ctx.fillStyle = isActive ? (dark ? '#FCD34D' : blue) : textSub
    ctx.font = '600 12px system-ui, sans-serif'
    ctx.fillText(layerHints[i], cardX + 74, cyTop + cardH * 0.68, cardW - 90)
  }

  // Bottom stack pill
  const footerPillY = Math.min(H - 96, legendStartY + cardH * 4 + cardGap * 3 + 32)
  drawStatusPill(
    ctx,
    `ACTIVE LAYER ${activeIdx + 1}/4 · ${layerNames[activeIdx].toUpperCase()}`,
    W / 2,
    footerPillY,
    dark ? '#162E50' : '#EFF6FF',
    layerColors[activeIdx],
    dark ? '#FFFFFF' : '#0B192C',
    W - 90,
    12
  )
}

// ---------------------------------------------------------------------------
// 3. voice-clone-flow — Studio Dual-Wave Oscilloscope + Audio Equalizer
// ---------------------------------------------------------------------------
function renderVoiceCloneFlow(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const steps = [
    nodeAt(nodes, 0, 'Mic Input'),
    nodeAt(nodes, 1, 'Noise Clean'),
    nodeAt(nodes, 2, 'Voice Model'),
    nodeAt(nodes, 3, 'Export Audio'),
  ]
  const activeIdx = Math.floor(t * 4) % 4

  const heroH = Math.min(126, height * 0.24)
  const scopeH = Math.min(186, height * 0.34)
  const chipH = Math.min(92, height * 0.18)
  const gap = Math.min(28, Math.max(16, (height - heroH - scopeH - chipH - 42) / 2))
  const startY = top + Math.max(0, (height - (heroH + scopeH + chipH + gap * 2)) / 2)

  // Top Band: Source Voice <-> Neural EQ <-> Cloned Voice
  const leftX = padX + 94
  const rightX = W - padX - 94
  const heroCY = startY + heroH / 2

  // Left Source Avatar Card
  rr(ctx, padX, startY, 188, heroH, 18)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = activeIdx === 0 ? gold : border
  ctx.lineWidth = activeIdx === 0 ? 2.5 : 1.5
  ctx.stroke()
  drawHumanAvatar(ctx, leftX, heroCY - 12, 52)
  ctx.fillStyle = textMain
  ctx.font = '800 13px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('SOURCE VOICE', leftX, heroCY + 31, 166)
  ctx.fillStyle = textSub
  ctx.font = '600 11px ui-monospace, monospace'
  ctx.fillText('48 kHz · RAW', leftX, heroCY + 48, 166)

  // Right Cloned Voice Card
  rr(ctx, W - padX - 188, startY, 188, heroH, 18)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = activeIdx >= 2 ? green : border
  ctx.lineWidth = activeIdx >= 2 ? 2.5 : 1.5
  ctx.stroke()
  drawBrandIcon(ctx, steps[2], rightX, heroCY - 12, 52, 'AI')
  ctx.fillStyle = textMain
  ctx.font = '800 13px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('CLONED OUTPUT', rightX, heroCY + 31, 166)
  ctx.fillStyle = green
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.fillText('SYNC 99.2% · $0', rightX, heroCY + 48, 166)

  // Center Animated Equalizer Bars between cards
  const eqX = padX + 204
  const eqW = innerW - 408
  const barCount = 24
  const barGap = 4
  const barW = Math.max(3, (eqW - barGap * (barCount - 1)) / barCount)
  for (let b = 0; b < barCount; b++) {
    const p = b / (barCount - 1)
    const env = Math.sin(p * Math.PI)
    const wave = 0.25 + 0.75 * Math.abs(Math.sin(t * Math.PI * 4 - b * 0.48))
    const bh = Math.max(8, (heroH - 36) * env * wave)
    const bx = eqX + b * (barW + barGap)
    ctx.fillStyle = p < 0.38 ? blue : p < 0.68 ? gold : green
    rr(ctx, bx, heroCY - bh / 2, barW, bh, 3)
    ctx.fill()
  }

  // Center Recessed Dual-Wave Oscilloscope Monitor
  const scopeY = startY + heroH + gap
  rr(ctx, padX, scopeY, innerW, scopeH, 20)
  ctx.fillStyle = dark ? '#06101E' : '#0F172A'
  ctx.fill()
  ctx.strokeStyle = dark ? '#334155' : '#1E293B'
  ctx.lineWidth = 2
  ctx.stroke()

  // dB gridlines
  ctx.strokeStyle = 'rgba(148,163,184,0.16)'
  ctx.lineWidth = 1
  for (let g = 1; g <= 3; g++) {
    const gy = scopeY + (scopeH / 4) * g
    ctx.beginPath()
    ctx.moveTo(padX + 18, gy)
    ctx.lineTo(padX + innerW - 18, gy)
    ctx.stroke()
  }
  for (let v = 1; v < 8; v++) {
    const vx = padX + (innerW / 8) * v
    ctx.beginPath()
    ctx.moveTo(vx, scopeY + 14)
    ctx.lineTo(vx, scopeY + scopeH - 14)
    ctx.stroke()
  }

  // Scope top badge
  ctx.fillStyle = '#94A3B8'
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('NEURAL WAVEFORM MATCH · LIVE', padX + 20, scopeY + 22, 280)

  ctx.fillStyle = '#6EE7B7'
  ctx.textAlign = 'right'
  ctx.fillText('LATENCY 140ms', padX + innerW - 20, scopeY + 22, 160)

  // Draw Reference Wave (blue) + Cloned Wave (emerald)
  const waveMidY = scopeY + scopeH * 0.56
  const ampMax = scopeH * 0.28
  const phase = t * Math.PI * 2
  const samples = 110
  const drawWave = (stroke: string, freqMul: number, phaseShift: number, lw: number) => {
    ctx.beginPath()
    for (let i = 0; i <= samples; i++) {
      const p = i / samples
      const wx = padX + 18 + p * (innerW - 36)
      const env = Math.sin(p * Math.PI)
      const yVal =
        Math.sin(p * Math.PI * freqMul - phase + phaseShift) * 0.65 +
        Math.sin(p * Math.PI * (freqMul * 2.1) + phase * 2) * 0.35
      const wy = waveMidY + yVal * ampMax * env
      if (i === 0) ctx.moveTo(wx, wy)
      else ctx.lineTo(wx, wy)
    }
    ctx.strokeStyle = stroke
    ctx.lineWidth = lw
    ctx.stroke()
  }

  drawWave('rgba(59,130,246,0.75)', 6, 0, 2.5)
  drawWave('#10B981', 6, 0.28, 3)

  // Glowing sweep dot tracking along cloned wave
  const dotP = (t * 1.0) % 1
  const dotX = padX + 18 + dotP * (innerW - 36)
  const dotEnv = Math.sin(dotP * Math.PI)
  const dotVal =
    Math.sin(dotP * Math.PI * 6 - phase + 0.28) * 0.65 +
    Math.sin(dotP * Math.PI * 12.6 + phase * 2) * 0.35
  const dotY = waveMidY + dotVal * ampMax * dotEnv
  ctx.fillStyle = gold
  ctx.beginPath()
  ctx.arc(dotX, dotY, 6.5, 0, Math.PI * 2)
  ctx.fill()

  // Bottom 4-step studio pipeline chips
  const chipY = scopeY + scopeH + gap
  const chipGap = 14
  const chipW = (innerW - chipGap * 3) / 4

  for (let i = 0; i < 4; i++) {
    const cxLeft = padX + i * (chipW + chipGap)
    const isActive = i === activeIdx
    const isDone = i < activeIdx

    if (i < 3) {
      const lx1 = cxLeft + chipW
      const lx2 = lx1 + chipGap
      const ly = chipY + chipH / 2
      ctx.strokeStyle = isDone ? green : border
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(lx1, ly)
      ctx.lineTo(lx2, ly)
      ctx.stroke()
      if (isActive) {
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(lx1 + (lx2 - lx1) * ((t * 4) % 1), ly, 4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    rr(ctx, cxLeft, chipY, chipW, chipH, 16)
    ctx.fillStyle = isActive ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isActive ? gold : isDone ? green : border
    ctx.lineWidth = isActive ? 2.5 : 1.5
    ctx.stroke()

    drawBrandIcon(ctx, steps[i], cxLeft + chipW / 2, chipY + 30, 34, `0${i + 1}`)

    ctx.fillStyle = textMain
    ctx.font = '800 14px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(steps[i], cxLeft + chipW / 2, chipY + chipH - 22, chipW - 14)
  }
}

// ---------------------------------------------------------------------------
// 4. mcp-tool-grid — Central MCP Protocol Bus + 4 Docked Tool Sockets
// ---------------------------------------------------------------------------
function renderMcpToolGrid(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height, midY } = getSafeZone(H)
  const cx = W / 2
  const tools = [
    nodeAt(nodes, 0, 'GitHub'),
    nodeAt(nodes, 1, 'Google Drive'),
    nodeAt(nodes, 2, 'Slack'),
    nodeAt(nodes, 3, 'Supabase'),
  ]
  const latencies = ['18ms', '24ms', '14ms', '31ms']
  const activeIdx = Math.floor(t * 4) % 4

  // Card dimensions
  const toolW = 248
  const toolH = Math.min(114, height * 0.22)
  const offsetX = W * 0.31
  const offsetY = Math.min(184, Math.max(148, height * 0.305))
  const positions: [number, number][] = [
    [cx - offsetX, midY - offsetY],
    [cx + offsetX, midY - offsetY],
    [cx + offsetX, midY + offsetY],
    [cx - offsetX, midY + offsetY],
  ]

  // Orthogonal circuit bus rails between center hub & each tool
  const pMove = (t * 2) % 1
  for (let i = 0; i < 4; i++) {
    const [tx, ty] = positions[i]
    const isActive = i === activeIdx
    const isTop = ty < midY
    const elbowY = isTop ? ty + toolH / 2 + 26 : ty - toolH / 2 - 26
    const portX = tx < cx ? cx - 64 : cx + 64
    const portY = isTop ? midY - 58 : midY + 58

    ctx.strokeStyle = isActive ? gold : dark ? '#334155' : '#CBD5E1'
    ctx.lineWidth = isActive ? 3.5 : 2.2
    ctx.beginPath()
    ctx.moveTo(tx, isTop ? ty + toolH / 2 : ty - toolH / 2)
    ctx.lineTo(tx, elbowY)
    ctx.lineTo(portX, elbowY)
    ctx.lineTo(portX, portY)
    ctx.stroke()

    // Socket dots
    ctx.fillStyle = isActive ? gold : green
    ctx.beginPath()
    ctx.arc(portX, portY, 5, 0, Math.PI * 2)
    ctx.fill()

    // Travelling JSON-RPC packet along orthogonal path
    const segs: [number, number][] = [
      [tx, isTop ? ty + toolH / 2 : ty - toolH / 2],
      [tx, elbowY],
      [portX, elbowY],
      [portX, portY],
    ]
    const prog = isActive ? pMove : (pMove + i * 0.25) % 1
    // Go outward on active, inward on idle
    const u = i % 2 === 0 ? prog : 1 - prog
    let px = segs[0][0]
    let py = segs[0][1]
    if (u < 0.28) {
      const k = u / 0.28
      px = segs[0][0] + (segs[1][0] - segs[0][0]) * k
      py = segs[0][1] + (segs[1][1] - segs[0][1]) * k
    } else if (u < 0.72) {
      const k = (u - 0.28) / 0.44
      px = segs[1][0] + (segs[2][0] - segs[1][0]) * k
      py = segs[1][1] + (segs[2][1] - segs[1][1]) * k
    } else {
      const k = (u - 0.72) / 0.28
      px = segs[2][0] + (segs[3][0] - segs[2][0]) * k
      py = segs[2][1] + (segs[3][1] - segs[2][1]) * k
    }
    ctx.fillStyle = isActive ? gold : i % 2 === 0 ? blue : green
    ctx.beginPath()
    ctx.arc(px, py, isActive ? 7 : 5, 0, Math.PI * 2)
    ctx.fill()
  }

  // Draw 4 Docked Tool Cards
  for (let i = 0; i < 4; i++) {
    const [tx, ty] = positions[i]
    const isActive = i === activeIdx
    const x = tx - toolW / 2
    const y = ty - toolH / 2

    rr(ctx, x, y, toolW, toolH, 18)
    ctx.fillStyle = isActive ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isActive ? gold : border
    ctx.lineWidth = isActive ? 3 : 1.75
    ctx.stroke()

    drawBrandIcon(ctx, tools[i], x + 42, ty, 48, `T${i + 1}`)

    ctx.fillStyle = textMain
    ctx.font = '800 18px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(tools[i], x + 78, ty - 14, toolW - 94)

    // Live status dot + latency
    ctx.fillStyle = green
    ctx.beginPath()
    ctx.arc(x + 83, ty + 16, 4.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = isActive ? (dark ? '#FCD34D' : blue) : textSub
    ctx.font = '700 12px ui-monospace, monospace'
    ctx.fillText(
      isActive ? `CALLING · ${latencies[i]}` : `CONNECTED · ${latencies[i]}`,
      x + 95,
      ty + 16,
      toolW - 110
    )
  }

  // Central MCP Server Hub
  const hubW = 248
  const hubH = 116
  const hx = cx - hubW / 2
  const hy = midY - hubH / 2

  // Pulse ring around hub
  const pulseP = (t * 2) % 1
  rr(
    ctx,
    hx - pulseP * 14,
    hy - pulseP * 14,
    hubW + pulseP * 28,
    hubH + pulseP * 28,
    26
  )
  ctx.strokeStyle = hexToRgba(blue, (1 - pulseP) * 0.45)
  ctx.lineWidth = 2.5
  ctx.stroke()

  rr(ctx, hx, hy, hubW, hubH, 22)
  ctx.fillStyle = dark ? '#081220' : '#0B192C'
  ctx.fill()
  ctx.strokeStyle = gold
  ctx.lineWidth = 3
  ctx.stroke()

  drawHumanAvatar(ctx, hx + 46, midY, 50)

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 19px system-ui, sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('MCP SERVER', hx + 84, midY - 14, hubW - 96)

  ctx.fillStyle = '#6EE7B7'
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.fillText('JSON-RPC 2.0 · LIVE', hx + 84, midY + 12, hubW - 96)

  // Bottom legend pill inside safe zone
  drawStatusPill(
    ctx,
    '1 PROTOCOL · 4 LIVE TOOLS · $0 OPEN STANDARD',
    cx,
    Math.min(H - 96, midY + offsetY + toolH / 2 + 34),
    dark ? '#162E50' : '#EFF6FF',
    border,
    dark ? '#CBD5E1' : '#334155',
    W - 88,
    11
  )
}

// ---------------------------------------------------------------------------
// 5. llm-arena-race — Head-to-Head Token Speed Race Leaderboard
// ---------------------------------------------------------------------------
function renderLlmArenaRace(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const models = [
    nodeAt(nodes, 0, 'Groq'),
    nodeAt(nodes, 1, 'Gemini'),
    nodeAt(nodes, 2, 'Claude'),
    nodeAt(nodes, 3, 'ChatGPT'),
  ]

  // Distinct realistic speeds & final scores (winner = index 0)
  const finalPct = [0.98, 0.88, 0.79, 0.71]
  const tokPerSec = [320, 148, 96, 82]
  const barColors = [green, blue, gold, '#8B5CF6']
  const raceDur = 0.72
  const raceProg = Math.min(1, t / raceDur)

  const panelH = Math.min(448, height - 58)
  const panelY = top + (height - panelH - 42) / 2

  rr(ctx, padX, panelY, innerW, panelH, 22)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.stroke()

  // Panel top header
  const headH = 50
  ctx.save()
  rr(ctx, padX, panelY, innerW, headH, 22)
  ctx.clip()
  ctx.fillStyle = dark ? '#0F223D' : '#F1F5F9'
  ctx.fillRect(padX, panelY, innerW, headH)
  ctx.restore()

  ctx.strokeStyle = border
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(padX, panelY + headH)
  ctx.lineTo(padX + innerW, panelY + headH)
  ctx.stroke()

  ctx.fillStyle = textMain
  ctx.font = '800 13px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('LIVE TOKEN RACE · 120-TOK PROMPT', padX + 20, panelY + headH / 2, innerW - 180)

  ctx.fillStyle = raceProg >= 1 ? green : gold
  ctx.textAlign = 'right'
  ctx.fillText(
    raceProg >= 1 ? 'FINISHED' : `RUNNING ${(raceProg * 1.4).toFixed(1)}s`,
    padX + innerW - 20,
    panelY + headH / 2,
    140
  )

  // 4 Racing Lanes
  const laneAreaY = panelY + headH + 14
  const laneStep = (panelH - headH - 28) / 4
  const laneH = laneStep - 10
  const trackX = padX + 220
  const trackW = innerW - 318

  // Finish line
  ctx.save()
  ctx.strokeStyle = hexToRgba(gold, 0.55)
  ctx.lineWidth = 2
  ctx.setLineDash([6, 6])
  ctx.beginPath()
  ctx.moveTo(trackX + trackW, laneAreaY - 2)
  ctx.lineTo(trackX + trackW, laneAreaY + laneStep * 4 - 10)
  ctx.stroke()
  ctx.restore()

  for (let i = 0; i < 4; i++) {
    const ly = laneAreaY + i * laneStep
    const cy = ly + laneH / 2
    const speedCurve = easeOutCubic(Math.min(1, raceProg * (1 + (3 - i) * 0.14)))
    const fillFrac = finalPct[i] * speedCurve
    const isWinner = i === 0 && raceProg > 0.55

    // Subtle row highlight for leader
    rr(ctx, padX + 14, ly, innerW - 28, laneH, 14)
    ctx.fillStyle = isWinner
      ? dark
        ? 'rgba(16,185,129,0.12)'
        : 'rgba(16,185,129,0.08)'
      : dark
        ? '#0E2038'
        : '#F8FAFC'
    ctx.fill()
    ctx.strokeStyle = isWinner ? green : border
    ctx.lineWidth = isWinner ? 2 : 1
    ctx.stroke()

    // Rank badge
    rr(ctx, padX + 24, cy - 16, 32, 32, 9)
    ctx.fillStyle = i === 0 ? gold : dark ? '#1E3A5F' : '#E2E8F0'
    ctx.fill()
    ctx.fillStyle = i === 0 ? '#0B192C' : textSub
    ctx.font = '800 13px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`#${i + 1}`, padX + 40, cy + 0.5, 28)

    // Brand logo + name
    drawBrandIcon(ctx, models[i], padX + 82, cy, 40, `M${i + 1}`)
    ctx.fillStyle = textMain
    ctx.font = '800 16px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(models[i], padX + 112, cy - (isWinner ? 7 : 0), 100)

    if (isWinner) {
      ctx.fillStyle = gold
      ctx.font = '800 10px ui-monospace, monospace'
      ctx.fillText('★ FASTEST', padX + 112, cy + 12, 98)
    }

    // Track rail
    const barH = 22
    rr(ctx, trackX, cy - barH / 2, trackW, barH, 11)
    ctx.fillStyle = dark ? '#091525' : '#E2E8F0'
    ctx.fill()

    // Animated fill bar
    const fw = Math.max(20, trackW * fillFrac)
    rr(ctx, trackX, cy - barH / 2, fw, barH, 11)
    ctx.fillStyle = barColors[i]
    ctx.fill()

    // Leading glow tip
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(trackX + fw - 7, cy, 4.5, 0, Math.PI * 2)
    ctx.fill()

    // Live tok/s readout
    const curTok = Math.round(tokPerSec[i] * speedCurve)
    ctx.fillStyle = isWinner ? green : textMain
    ctx.font = '800 14px ui-monospace, monospace'
    ctx.textAlign = 'right'
    ctx.fillText(`${curTok}`, padX + innerW - 26, cy - 6, 70)

    ctx.fillStyle = textSub
    ctx.font = '600 10px ui-monospace, monospace'
    ctx.fillText('tok/s', padX + innerW - 26, cy + 10, 70)
  }

  // Bottom status bar
  drawStatusPill(
    ctx,
    raceProg >= 1
      ? `WINNER: ${models[0].toUpperCase()} (${tokPerSec[0]} TOK/S) · $0 BENCH`
      : 'BENCHMARKING SPEED & THROUGHPUT · LIVE',
    W / 2,
    panelY + panelH + 28,
    dark ? '#162E50' : '#EFF6FF',
    raceProg >= 1 ? green : blue,
    dark ? '#FCD34D' : blue,
    innerW - 20,
    12
  )
}

// ---------------------------------------------------------------------------
// 6. schema-graph — JSON-LD Entity Knowledge Graph + Live Code Highlight Card
// ---------------------------------------------------------------------------
function renderSchemaGraph(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const entities = [
    nodeAt(nodes, 0, 'Person'),
    nodeAt(nodes, 1, 'Service'),
    nodeAt(nodes, 2, 'FAQPage'),
    nodeAt(nodes, 3, 'Review'),
  ]
  const predicates = ['author', 'hasOffer', 'mainEntity', 'aggregate']
  const activeIdx = Math.floor(t * 4) % 4

  const graphH = Math.min(340, height * 0.62)
  const codeH = Math.min(156, height * 0.28)
  const gapY = Math.min(24, Math.max(14, height - graphH - codeH - 12))
  const startY = top + Math.max(0, (height - graphH - codeH - gapY) / 2)

  // Graph panel center
  const cx = W / 2
  const gcy = startY + graphH / 2
  const rx = Math.min(258, innerW * 0.355)
  const ry = Math.min(108, graphH * 0.32)

  const coords: [number, number][] = [
    [cx - rx, gcy - ry],
    [cx + rx, gcy - ry],
    [cx + rx, gcy + ry],
    [cx - rx, gcy + ry],
  ]

  // Curved edges with predicate pills & travelling pulse
  const p = (t * 2) % 1
  for (let i = 0; i < 4; i++) {
    const [tx, ty] = coords[i]
    const isActive = i === activeIdx
    const c1: [number, number] = [cx, ty]
    const c2: [number, number] = [tx, gcy]

    ctx.strokeStyle = isActive ? gold : dark ? '#334155' : '#CBD5E1'
    ctx.lineWidth = isActive ? 3 : 2
    ctx.beginPath()
    ctx.moveTo(cx, gcy)
    ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], tx, ty)
    ctx.stroke()

    // Travelling packet
    const pt = bezierPoint([cx, gcy], c1, c2, [tx, ty], isActive ? p : (p + i * 0.25) % 1)
    ctx.fillStyle = isActive ? gold : green
    ctx.beginPath()
    ctx.arc(pt[0], pt[1], isActive ? 6.5 : 4.5, 0, Math.PI * 2)
    ctx.fill()

    // Midpoint predicate pill
    const mid = bezierPoint([cx, gcy], c1, c2, [tx, ty], 0.56)
    rr(ctx, mid[0] - 42, mid[1] - 11, 84, 22, 11)
    ctx.fillStyle = isActive ? gold : dark ? '#0F223D' : '#F1F5F9'
    ctx.fill()
    ctx.strokeStyle = isActive ? gold : border
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = isActive ? '#0B192C' : textSub
    ctx.font = '700 10px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(predicates[i], mid[0], mid[1] + 0.5, 76)
  }

  // Surrounding 4 entity cards
  const ew = 196
  const eh = 74
  for (let i = 0; i < 4; i++) {
    const [tx, ty] = coords[i]
    const isActive = i === activeIdx
    rr(ctx, tx - ew / 2, ty - eh / 2, ew, eh, 16)
    ctx.fillStyle = isActive ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isActive ? gold : border
    ctx.lineWidth = isActive ? 2.8 : 1.75
    ctx.stroke()

    drawBrandIcon(ctx, entities[i], tx - ew / 2 + 34, ty, 38, `{}`)

    ctx.fillStyle = textMain
    ctx.font = '800 15px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(entities[i], tx - ew / 2 + 64, ty - 8, ew - 76)

    ctx.fillStyle = isActive ? green : textSub
    ctx.font = '700 10px ui-monospace, monospace'
    ctx.fillText(`@type: Entity`, tx - ew / 2 + 64, ty + 12, ew - 76)
  }

  // Center @graph Anchor Hub
  ctx.beginPath()
  ctx.arc(cx, gcy, 54, 0, Math.PI * 2)
  ctx.fillStyle = dark ? '#081220' : '#0B192C'
  ctx.fill()
  ctx.strokeStyle = gold
  ctx.lineWidth = 3.5
  ctx.stroke()
  drawHumanAvatar(ctx, cx, gcy - 8, 42)
  ctx.fillStyle = '#FCD34D'
  ctx.font = '800 11px ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('@graph', cx, gcy + 27, 84)

  // Bottom JSON-LD Preview Code Drawer
  const codeY = startY + graphH + gapY
  rr(ctx, padX, codeY, innerW, codeH, 18)
  ctx.fillStyle = dark ? '#06101E' : '#0F172A'
  ctx.fill()
  ctx.strokeStyle = dark ? '#334155' : '#1E293B'
  ctx.lineWidth = 2
  ctx.stroke()

  // Window header inside code card
  ctx.fillStyle = '#94A3B8'
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('application/ld+json', padX + 20, codeY + 22, 240)

  drawStatusPill(
    ctx,
    '✓ VALID RICH RESULT',
    padX + innerW - 98,
    codeY + 22,
    'rgba(16,185,129,0.2)',
    green,
    '#6EE7B7',
    170,
    10
  )

  const lines = [
    `{ "@context": "https://schema.org", "@graph": [`,
    `    { "@type": "${entities[0]}", "${predicates[0]}": "verified" },`,
    `    { "@type": "${entities[1]}", "${predicates[1]}": "global $0" },`,
    `    { "@type": "${entities[2]}", "${predicates[2]}": "${entities[3]}" }`,
    `] }`,
  ]
  const lineStartY = codeY + 46
  const lineH = (codeH - 56) / 5
  for (let l = 0; l < lines.length; l++) {
    const isHL = l === Math.min(3, activeIdx + 1) || (activeIdx === 3 && l === 3)
    const ly = lineStartY + l * lineH
    if (isHL) {
      rr(ctx, padX + 14, ly - 3, innerW - 28, lineH, 6)
      ctx.fillStyle = hexToRgba(blue, 0.35)
      ctx.fill()
    }
    ctx.fillStyle = isHL ? '#FCD34D' : l === 0 || l === 4 ? '#94A3B8' : '#CBD5E1'
    ctx.font = '600 12px ui-monospace, monospace'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(lines[l], padX + 24, ly + lineH / 2 - 2, innerW - 48)
  }
}

// ---------------------------------------------------------------------------
// 7. keyword-cluster — Organic Pillar Gravity Bubble Map
// ---------------------------------------------------------------------------
function renderKeywordCluster(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height, midY } = getSafeZone(H)
  const cx = W / 2
  const mapCY = midY - 22
  const labels = [
    nodeAt(nodes, 0, 'AI SEO'),
    nodeAt(nodes, 1, 'How-To'),
    nodeAt(nodes, 2, 'Tools'),
    nodeAt(nodes, 3, 'Local'),
  ]
  const intents = ['PILLAR CORE', 'INFORMATIONAL', 'COMMERCIAL', 'LOCAL INTENT']
  const intentColors = [blue, green, gold, '#3B82F6']
  const activeIdx = 1 + (Math.floor(t * 3) % 3)

  // Soft gravitational concentric rings
  const maxR = Math.min(250, height * 0.43)
  for (let r = 1; r <= 3; r++) {
    const rad = (maxR / 3) * r
    ctx.beginPath()
    ctx.arc(cx, mapCY, rad, 0, Math.PI * 2)
    ctx.strokeStyle = dark
      ? `rgba(148,163,184,${0.18 - r * 0.03})`
      : `rgba(15,23,42,${0.1 - r * 0.02})`
    ctx.lineWidth = 1.5
    ctx.setLineDash(r === 2 ? [5, 7] : [])
    ctx.stroke()
    ctx.setLineDash([])
  }

  // 3 Cluster node centers with gentle orbital drift
  const angles = [-Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85, Math.PI / 2]
  const orbitR = Math.min(182, height * 0.31)
  const subClusters: { x: number; y: number; r: number }[] = []

  const satLabels = [
    ['guide', 'tips'],
    ['free', 'best'],
    ['near me', 'cost'],
  ]

  for (let i = 0; i < 3; i++) {
    const wobble = Math.sin(t * Math.PI * 2 + i * 2.1) * 7
    const ang = angles[i]
    const bx = cx + Math.cos(ang) * orbitR
    const by = mapCY + Math.sin(ang) * orbitR * 0.84 + wobble
    subClusters.push({ x: bx, y: by, r: 58 })

    const isActive = activeIdx === i + 1
    const c = intentColors[i + 1]

    // Satellite micro keyword dots
    for (let s = 0; s < 2; s++) {
      const sang = ang + (s === 0 ? -0.78 : 0.78)
      const sd = 98
      const sx = bx + Math.cos(sang) * sd
      const sy = by + Math.sin(sang) * sd * 0.82
      ctx.strokeStyle = hexToRgba(c, isActive ? 0.8 : 0.32)
      ctx.lineWidth = isActive ? 2 : 1.2
      ctx.beginPath()
      ctx.moveTo(bx, by)
      ctx.lineTo(sx, sy)
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(sx, sy, isActive ? 24 : 20, 0, Math.PI * 2)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = isActive ? c : border
      ctx.lineWidth = 1.5
      ctx.stroke()

      ctx.fillStyle = textSub
      ctx.font = '700 10px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(satLabels[i][s], sx, sy + 0.5, 38)
    }

    // Filament connecting Pillar -> Cluster
    ctx.strokeStyle = isActive ? c : border
    ctx.lineWidth = isActive ? 3.5 : 2
    ctx.beginPath()
    ctx.moveTo(cx, mapCY)
    ctx.lineTo(bx, by)
    ctx.stroke()

    // Pulsing signal dot flowing from Pillar -> Active Cluster
    if (isActive) {
      const p = (t * 3) % 1
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(cx + (bx - cx) * p, mapCY + (by - mapCY) * p, 6, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Draw the 3 Cluster Bubbles
  for (let i = 0; i < 3; i++) {
    const { x, y, r } = subClusters[i]
    const isActive = activeIdx === i + 1
    const c = intentColors[i + 1]
    if (isActive) {
      ctx.beginPath()
      ctx.arc(x, y, r + 9 + Math.sin(t * Math.PI * 6) * 3, 0, Math.PI * 2)
      ctx.fillStyle = hexToRgba(c, 0.16)
      ctx.fill()
    }
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = isActive ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isActive ? c : border
    ctx.lineWidth = isActive ? 3 : 2
    ctx.stroke()

    drawBrandIcon(ctx, labels[i + 1], x, y - 16, 32, `C${i + 1}`)
    ctx.fillStyle = textMain
    ctx.font = '800 14px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(labels[i + 1], x, y + 14, r * 1.65)

    ctx.fillStyle = isActive ? c : textSub
    ctx.font = '700 9px ui-monospace, monospace'
    ctx.fillText(intents[i + 1].split(' ')[0], x, y + 32, r * 1.45)
  }

  // Central Core Pillar Bubble
  ctx.beginPath()
  ctx.arc(cx, mapCY, 76, 0, Math.PI * 2)
  ctx.fillStyle = hexToRgba(blue, 0.16)
  ctx.fill()

  ctx.beginPath()
  ctx.arc(cx, mapCY, 68, 0, Math.PI * 2)
  ctx.fillStyle = blue
  ctx.fill()
  ctx.strokeStyle = gold
  ctx.lineWidth = 3.5
  ctx.stroke()

  drawBrandIcon(ctx, labels[0], cx, mapCY - 18, 36, 'SEO')
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 16px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(labels[0], cx, mapCY + 16, 114)
  ctx.fillStyle = '#FCD34D'
  ctx.font = '700 10px ui-monospace, monospace'
  ctx.fillText('CORE PILLAR', cx, mapCY + 34, 108)

  // Bottom Intent Summary Ribbon
  const ribbonY = Math.min(H - 102, top + height - 22)
  const ribbonW = W - 80
  rr(ctx, W / 2 - ribbonW / 2, ribbonY - 22, ribbonW, 44, 22)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = intentColors[activeIdx]
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = textMain
  ctx.font = '800 13px system-ui, sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(
    `CLUSTER: ${labels[activeIdx]}`,
    W / 2 - ribbonW / 2 + 24,
    ribbonY,
    ribbonW * 0.48
  )

  drawStatusPill(
    ctx,
    `${intents[activeIdx]} · HIGH ROI`,
    W / 2 + ribbonW / 2 - 122,
    ribbonY,
    hexToRgba(intentColors[activeIdx], dark ? 0.24 : 0.14),
    intentColors[activeIdx],
    dark ? '#FFFFFF' : '#0B192C',
    210,
    11
  )
}

// ---------------------------------------------------------------------------
// 8. page-speed-gauge — Lighthouse Radial Speedometer + 4 Core Web Vital Rings
// ---------------------------------------------------------------------------
function renderPageSpeedGauge(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const metrics = [
    nodeAt(nodes, 0, 'Performance'),
    nodeAt(nodes, 1, 'Accessibility'),
    nodeAt(nodes, 2, 'Best Practices'),
    nodeAt(nodes, 3, 'SEO'),
  ]
  const targets = [98, 100, 96, 100]
  const subLabels = ['LCP 0.9s', 'WCAG AA', 'HTTPS + CSP', 'INDEXABLE']

  // Smooth sweep up to 98 and gentle breathing hold
  const sweep = easeOutCubic(Math.min(1, t / 0.58))
  const heroR = Math.min(126, height * 0.24)
  const gaugeCX = W / 2
  const gaugeCY = top + Math.min(182, height * 0.34)

  // Hero radial track (240 degree arc)
  const startAng = Math.PI * 0.78
  const fullSweep = Math.PI * 1.44
  const score = Math.round(98 * sweep)
  const activeColor = score >= 90 ? green : score >= 50 ? gold : '#EF4444'

  // Soft outer backdrop card behind speedometer
  const heroCardW = Math.min(430, innerW)
  const heroCardH = heroR * 2 + 12
  rr(ctx, gaugeCX - heroCardW / 2, top + 4, heroCardW, heroCardH, 24)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.stroke()

  const arcCY = top + 4 + heroCardH * 0.56
  // Tick marks around outer arc
  for (let i = 0; i <= 20; i++) {
    const a = startAng + (fullSweep / 20) * i
    const r1 = heroR - 14
    const r2 = heroR - (i % 5 === 0 ? 4 : 9)
    ctx.strokeStyle = i / 20 <= sweep * 0.98 ? activeColor : border
    ctx.lineWidth = i % 5 === 0 ? 2.5 : 1.5
    ctx.beginPath()
    ctx.moveTo(gaugeCX + Math.cos(a) * r1, arcCY + Math.sin(a) * r1)
    ctx.lineTo(gaugeCX + Math.cos(a) * r2, arcCY + Math.sin(a) * r2)
    ctx.stroke()
  }

  // Track bg arc
  ctx.beginPath()
  ctx.arc(gaugeCX, arcCY, heroR - 28, startAng, startAng + fullSweep)
  ctx.strokeStyle = dark ? '#0F223D' : '#E2E8F0'
  ctx.lineWidth = 18
  ctx.lineCap = 'round'
  ctx.stroke()

  // Progress arc
  ctx.beginPath()
  ctx.arc(gaugeCX, arcCY, heroR - 28, startAng, startAng + fullSweep * (score / 100))
  ctx.strokeStyle = activeColor
  ctx.lineWidth = 18
  ctx.lineCap = 'round'
  ctx.stroke()

  // Glowing needle indicator dot
  const tipAng = startAng + fullSweep * (score / 100)
  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(
    gaugeCX + Math.cos(tipAng) * (heroR - 28),
    arcCY + Math.sin(tipAng) * (heroR - 28),
    6,
    0,
    Math.PI * 2
  )
  ctx.fill()

  // Center Score Text
  ctx.fillStyle = activeColor
  ctx.font = '800 58px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(String(score), gaugeCX, arcCY - 8, 130)

  ctx.fillStyle = textSub
  ctx.font = '700 11px ui-monospace, monospace'
  ctx.fillText('LIGHTHOUSE SCORE', gaugeCX, arcCY + 30, 160)

  ctx.fillStyle = textMain
  ctx.font = '800 13px system-ui, sans-serif'
  ctx.fillText('FAST MOBILE + DESKTOP', gaugeCX, arcCY + 84, 220)

  // Bottom 4 Core Web Vital Mini-Ring Cards
  const cardsY = top + 4 + heroCardH + Math.max(20, (height - heroCardH - 68) * 0.25)
  const cardGap = 14
  const cW = (innerW - cardGap * 3) / 4
  const cH = Math.min(182, Math.max(150, H - 82 - cardsY - 52))

  for (let i = 0; i < 4; i++) {
    const cxLeft = padX + i * (cW + cardGap)
    const cxMid = cxLeft + cW / 2
    const val = Math.round(targets[i] * easeOutCubic(Math.min(1, t / 0.62 - i * 0.05)))
    const ringR = Math.min(36, cH * 0.24)
    const ringCY = cardsY + ringR + 22

    rr(ctx, cxLeft, cardsY, cW, cH, 18)
    ctx.fillStyle = cardBg
    ctx.fill()
    ctx.strokeStyle = val >= 95 ? hexToRgba(green, 0.7) : border
    ctx.lineWidth = val >= 95 ? 2 : 1.5
    ctx.stroke()

    // Mini track
    ctx.beginPath()
    ctx.arc(cxMid, ringCY, ringR, 0, Math.PI * 2)
    ctx.strokeStyle = dark ? '#0F223D' : '#E2E8F0'
    ctx.lineWidth = 7
    ctx.stroke()

    // Mini progress
    ctx.beginPath()
    ctx.arc(
      cxMid,
      ringCY,
      ringR,
      -Math.PI / 2,
      -Math.PI / 2 + (Math.PI * 2 * val) / 100
    )
    ctx.strokeStyle = i === 0 ? green : i === 1 ? blue : i === 2 ? gold : green
    ctx.lineWidth = 7
    ctx.lineCap = 'round'
    ctx.stroke()

    ctx.fillStyle = textMain
    ctx.font = '800 20px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(val), cxMid, ringCY + 1, ringR * 1.5)

    ctx.fillStyle = textMain
    ctx.font = '800 13px system-ui, sans-serif'
    ctx.fillText(metrics[i], cxMid, ringCY + ringR + 26, cW - 14)

    ctx.fillStyle = green
    ctx.font = '700 10px ui-monospace, monospace'
    ctx.fillText(subLabels[i], cxMid, ringCY + ringR + 46, cW - 14)
  }

  // Silence unused warning for gaugeCY in responsive bounds
  void gaugeCY

  drawStatusPill(
    ctx,
    '✓ ALL CORE WEB VITALS PASS · STATIC + EDGE · $0',
    W / 2,
    Math.min(H - 96, cardsY + cH + 30),
    hexToRgba(green, dark ? 0.2 : 0.14),
    green,
    dark ? '#6EE7B7' : '#047857',
    innerW - 20,
    11
  )
}

// ---------------------------------------------------------------------------
// 9. local-seo-map — Stylized Vector City Map + Radar Pin + Local 3-Pack
// ---------------------------------------------------------------------------
function renderLocalSeoMap(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const padX = 36
  const innerW = W - padX * 2
  const places = [
    nodeAt(nodes, 0, 'Your Business'),
    nodeAt(nodes, 1, 'Google Maps'),
    nodeAt(nodes, 2, 'Local Pack #2'),
    nodeAt(nodes, 3, 'Local Pack #3'),
  ]
  const distances = ['0.4 km', '1.2 km', '1.9 km']
  const ratings = ['5.0 (48)', '4.7 (31)', '4.5 (19)']
  const activeRow = Math.floor(t * 3) % 3

  const mapH = Math.min(286, height * 0.54)
  const listH = Math.min(206, height * 0.37)
  const gapY = Math.min(24, Math.max(14, height - mapH - listH))
  const startY = top + Math.max(0, (height - mapH - listH - gapY) / 2)

  // Map container
  const mapX = padX
  const mapY = startY
  ctx.save()
  rr(ctx, mapX, mapY, innerW, mapH, 22)
  ctx.fillStyle = dark ? '#0A1C33' : '#EBF2F8'
  ctx.fill()
  ctx.clip()

  // Stylized park polygons
  ctx.fillStyle = dark ? 'rgba(16,185,129,0.12)' : 'rgba(16,185,129,0.18)'
  rr(ctx, mapX + 34, mapY + 28, 128, 84, 18)
  ctx.fill()
  rr(ctx, mapX + innerW - 156, mapY + mapH - 96, 130, 74, 18)
  ctx.fill()

  // River curve
  ctx.strokeStyle = dark ? 'rgba(59,130,246,0.22)' : 'rgba(59,130,246,0.28)'
  ctx.lineWidth = 28
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(mapX - 20, mapY + mapH * 0.72)
  ctx.bezierCurveTo(
    mapX + innerW * 0.28,
    mapY + mapH * 0.5,
    mapX + innerW * 0.65,
    mapY + mapH * 0.92,
    mapX + innerW + 20,
    mapY + mapH * 0.42
  )
  ctx.stroke()

  // City street grid
  ctx.strokeStyle = dark ? '#1E3A5F' : '#FFFFFF'
  ctx.lineWidth = 6
  for (let vx = 1; vx <= 5; vx++) {
    const sx = mapX + (innerW / 6) * vx
    ctx.beginPath()
    ctx.moveTo(sx, mapY)
    ctx.lineTo(sx, mapY + mapH)
    ctx.stroke()
  }
  for (let hy = 1; hy <= 3; hy++) {
    const sy = mapY + (mapH / 4) * hy
    ctx.beginPath()
    ctx.moveTo(mapX, sy)
    ctx.lineTo(mapX + innerW, sy)
    ctx.stroke()
  }

  // Radar pulses from central #1 Business HQ
  const hqX = mapX + innerW * 0.46
  const hqY = mapY + mapH * 0.48
  for (let r = 0; r < 3; r++) {
    const phase = (t + r / 3) % 1
    ctx.beginPath()
    ctx.arc(hqX, hqY, 22 + phase * 180, 0, Math.PI * 2)
    ctx.strokeStyle = hexToRgba(blue, (1 - phase) * (dark ? 0.6 : 0.45))
    ctx.lineWidth = 2.5
    ctx.stroke()
  }

  // Secondary pins linked with dashed arcs
  const pinPts: [number, number][] = [
    [mapX + innerW * 0.21, mapY + mapH * 0.34],
    [mapX + innerW * 0.77, mapY + mapH * 0.31],
    [mapX + innerW * 0.72, mapY + mapH * 0.74],
  ]
  for (let i = 0; i < 3; i++) {
    const [px, py] = pinPts[i]
    const isSel = i === activeRow
    ctx.save()
    ctx.strokeStyle = isSel ? gold : hexToRgba(textSub, 0.45)
    ctx.lineWidth = isSel ? 2.5 : 1.5
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(hqX, hqY)
    ctx.lineTo(px, py)
    ctx.stroke()
    ctx.restore()

    // Pin teardrop circle
    ctx.beginPath()
    ctx.arc(px, py, isSel ? 17 : 13, 0, Math.PI * 2)
    ctx.fillStyle = isSel ? gold : i === 0 ? green : blue
    ctx.fill()
    ctx.strokeStyle = '#FFFFFF'
    ctx.lineWidth = 2.5
    ctx.stroke()

    ctx.fillStyle = isSel ? '#0B192C' : '#FFFFFF'
    ctx.font = '800 12px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`#${i + 1}`, px, py + 0.5, 24)
  }

  // HQ Hero Pin with Human Avatar
  ctx.beginPath()
  ctx.moveTo(hqX - 10, hqY + 18)
  ctx.lineTo(hqX + 10, hqY + 18)
  ctx.lineTo(hqX, hqY + 34)
  ctx.closePath()
  ctx.fillStyle = gold
  ctx.fill()

  drawHumanAvatar(ctx, hqX, hqY, 48)

  // Floating map search query pill
  rr(ctx, mapX + 18, mapY + 16, 266, 36, 18)
  ctx.fillStyle = dark ? 'rgba(11,25,44,0.92)' : 'rgba(255,255,255,0.96)'
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 1.5
  ctx.stroke()

  drawBrandIcon(ctx, places[1], mapX + 38, mapY + 34, 24, 'G')
  ctx.fillStyle = textMain
  ctx.font = '700 12px system-ui, sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('"best software near me"', mapX + 58, mapY + 34, 214)

  ctx.restore()

  // Crisp map border on top of clip
  rr(ctx, mapX, mapY, innerW, mapH, 22)
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.stroke()

  // Bottom Local 3-Pack Result Card
  const listY = mapY + mapH + gapY
  rr(ctx, padX, listY, innerW, listH, 20)
  ctx.fillStyle = cardBg
  ctx.fill()
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.stroke()

  const headH = 38
  ctx.fillStyle = textSub
  ctx.font = '800 11px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('GOOGLE LOCAL 3-PACK · LIVE RANKINGS', padX + 20, listY + headH / 2, 340)

  drawStatusPill(
    ctx,
    'TOP 3 VERIFIED',
    padX + innerW - 84,
    listY + headH / 2,
    hexToRgba(green, dark ? 0.2 : 0.14),
    green,
    dark ? '#6EE7B7' : '#047857',
    136,
    10
  )

  const rowAreaY = listY + headH + 4
  const rowStep = (listH - headH - 14) / 3
  const rowNames = [places[0], places[2], places[3]]

  for (let i = 0; i < 3; i++) {
    const ry = rowAreaY + i * rowStep
    const isTop = i === 0
    const isHL = i === activeRow

    rr(ctx, padX + 14, ry, innerW - 28, rowStep - 8, 12)
    ctx.fillStyle = isHL
      ? dark
        ? 'rgba(29,78,216,0.22)'
        : '#EFF6FF'
      : dark
        ? '#0E2038'
        : '#F8FAFC'
    ctx.fill()
    ctx.strokeStyle = isTop ? gold : isHL ? blue : border
    ctx.lineWidth = isTop || isHL ? 2 : 1
    ctx.stroke()

    const rcy = ry + (rowStep - 8) / 2
    ctx.fillStyle = isTop ? gold : textSub
    ctx.font = '800 14px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`#${i + 1}`, padX + 38, rcy, 30)

    ctx.fillStyle = textMain
    ctx.font = '800 15px system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(rowNames[i], padX + 60, rcy, 210)

    // 5 Gold vector stars
    const starX = padX + innerW * 0.44
    for (let s = 0; s < 5; s++) {
      drawStar(ctx, starX + s * 16, rcy, 6, i === 2 && s === 4 ? border : gold)
    }

    ctx.fillStyle = textSub
    ctx.font = '600 12px ui-monospace, monospace'
    ctx.textAlign = 'left'
    ctx.fillText(ratings[i], starX + 86, rcy + 0.5, 90)

    ctx.fillStyle = isTop ? green : textSub
    ctx.font = '700 12px ui-monospace, monospace'
    ctx.textAlign = 'right'
    ctx.fillText(`${distances[i]} · OPEN`, padX + innerW - 28, rcy + 0.5, 130)
  }
}

// ---------------------------------------------------------------------------
// 10. content-pillar-tree — Top-Down Architectural Hierarchy Tree
// ---------------------------------------------------------------------------
function renderContentPillarTree(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  nodes: string[],
  colors: Colors
) {
  const { dark, cardBg, border, textMain, textSub, blue, gold, green } = colors
  const { top, height } = getSafeZone(H)
  const cx = W / 2
  const padX = 36
  const innerW = W - padX * 2
  const labels = [
    nodeAt(nodes, 0, 'Flagship Guide'),
    nodeAt(nodes, 1, 'LinkedIn'),
    nodeAt(nodes, 2, 'YouTube'),
    nodeAt(nodes, 3, 'Substack'),
  ]
  const leafLabels = [
    ['Carousel', 'Checklist'],
    ['Short Clip', 'Breakdown'],
    ['Deep Essay', 'Free Kit'],
  ]
  const activeBranch = Math.floor(t * 3) % 3
  const subP = (t * 3) % 1

  const rootH = Math.min(88, height * 0.17)
  const midH = Math.min(92, height * 0.18)
  const leafH = Math.min(62, height * 0.12)
  const gap1 = Math.min(82, Math.max(48, (height - rootH - midH - leafH - 54) * 0.52))
  const gap2 = Math.min(72, Math.max(42, (height - rootH - midH - leafH - 54) * 0.48))
  const rootY = top + Math.max(0, (height - (rootH + gap1 + midH + gap2 + leafH + 46)) / 2)
  const midY = rootY + rootH + gap1
  const leafY = midY + midH + gap2

  const rootW = Math.min(352, innerW * 0.58)
  const midGap = 20
  const midW = (innerW - midGap * 2) / 3
  const midCenters = [
    padX + midW / 2,
    padX + midW + midGap + midW / 2,
    padX + (midW + midGap) * 2 + midW / 2,
  ]

  // Connectors: Root -> 3 Mid Nodes
  for (let i = 0; i < 3; i++) {
    const mx = midCenters[i]
    const isAct = i === activeBranch
    const p0: [number, number] = [cx, rootY + rootH]
    const p1: [number, number] = [cx, rootY + rootH + gap1 * 0.55]
    const p2: [number, number] = [mx, midY - gap1 * 0.45]
    const p3: [number, number] = [mx, midY]

    ctx.strokeStyle = isAct ? gold : dark ? '#334155' : '#CBD5E1'
    ctx.lineWidth = isAct ? 3.5 : 2
    ctx.beginPath()
    ctx.moveTo(p0[0], p0[1])
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1])
    ctx.stroke()

    if (isAct) {
      const pt = bezierPoint(p0, p1, p2, p3, Math.min(1, subP * 1.4))
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(pt[0], pt[1], 6.5, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Connectors: Each Mid Node -> 2 Leaf Chips
  const leafGap = 10
  const leafW = (midW - leafGap) / 2
  for (let i = 0; i < 3; i++) {
    const mx = midCenters[i]
    const isAct = i === activeBranch
    const baseL = padX + i * (midW + midGap)
    for (let s = 0; s < 2; s++) {
      const lx = baseL + s * (leafW + leafGap) + leafW / 2
      const p0: [number, number] = [mx, midY + midH]
      const p1: [number, number] = [mx, midY + midH + gap2 * 0.55]
      const p2: [number, number] = [lx, leafY - gap2 * 0.45]
      const p3: [number, number] = [lx, leafY]

      ctx.strokeStyle = isAct ? green : dark ? '#334155' : '#CBD5E1'
      ctx.lineWidth = isAct ? 2.5 : 1.75
      ctx.beginPath()
      ctx.moveTo(p0[0], p0[1])
      ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1])
      ctx.stroke()

      if (isAct && subP > 0.35) {
        const lp = Math.min(1, (subP - 0.35) / 0.65)
        const pt = bezierPoint(p0, p1, p2, p3, lp)
        ctx.fillStyle = green
        ctx.beginPath()
        ctx.arc(pt[0], pt[1], 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  // Root Pillar Card
  rr(ctx, cx - rootW / 2, rootY, rootW, rootH, 20)
  ctx.fillStyle = blue
  ctx.fill()
  ctx.strokeStyle = gold
  ctx.lineWidth = 3
  ctx.stroke()

  drawHumanAvatar(ctx, cx - rootW / 2 + 44, rootY + rootH / 2, 48)
  ctx.fillStyle = '#FCD34D'
  ctx.font = '700 10px ui-monospace, monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('1 CORE PILLAR', cx - rootW / 2 + 84, rootY + rootH * 0.34, rootW - 102)
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 19px system-ui, sans-serif'
  ctx.fillText(labels[0], cx - rootW / 2 + 84, rootY + rootH * 0.64, rootW - 102)

  // 3 Mid-Tier Channel Cards
  for (let i = 0; i < 3; i++) {
    const bx = padX + i * (midW + midGap)
    const isAct = i === activeBranch
    rr(ctx, bx, midY, midW, midH, 16)
    ctx.fillStyle = isAct ? (dark ? '#1B3863' : '#EFF6FF') : cardBg
    ctx.fill()
    ctx.strokeStyle = isAct ? gold : border
    ctx.lineWidth = isAct ? 2.8 : 1.75
    ctx.stroke()

    drawBrandIcon(ctx, labels[i + 1], bx + midW / 2, midY + 30, 38, `0${i + 1}`)
    ctx.fillStyle = textMain
    ctx.font = '800 15px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(labels[i + 1], bx + midW / 2, midY + midH - 22, midW - 18)
  }

  // 6 Micro-Asset Leaf Chips
  for (let i = 0; i < 3; i++) {
    const isAct = i === activeBranch
    const baseL = padX + i * (midW + midGap)
    for (let s = 0; s < 2; s++) {
      const lx = baseL + s * (leafW + leafGap)
      const lit = isAct && subP > 0.55
      rr(ctx, lx, leafY, leafW, leafH, 12)
      ctx.fillStyle = lit
        ? dark
          ? 'rgba(16,185,129,0.22)'
          : 'rgba(16,185,129,0.14)'
        : cardBg
      ctx.fill()
      ctx.strokeStyle = lit ? green : border
      ctx.lineWidth = lit ? 2 : 1.5
      ctx.stroke()

      ctx.fillStyle = lit ? (dark ? '#6EE7B7' : '#047857') : textMain
      ctx.font = '700 13px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(leafLabels[i][s], lx + leafW / 2, leafY + leafH / 2 - 6, leafW - 12)

      ctx.fillStyle = textSub
      ctx.font = '600 9px ui-monospace, monospace'
      ctx.fillText('ASSET', lx + leafW / 2, leafY + leafH / 2 + 12, leafW - 12)
    }
  }

  // Bottom KPI ribbon
  drawStatusPill(
    ctx,
    `1 PILLAR → 3 CHANNELS → 6 ASSETS · ${labels[activeBranch + 1].toUpperCase()} ACTIVE`,
    cx,
    Math.min(H - 96, leafY + leafH + 34),
    dark ? '#162E50' : '#EFF6FF',
    activeBranch === 1 ? green : blue,
    dark ? '#FCD34D' : blue,
    innerW - 16,
    11
  )
}

export const EXTRA_RENDERERS_A: Record<string, ExtraRendererFn> = {
  'video-ai-pipeline': renderVideoAiPipeline,
  'prompt-layers': renderPromptLayers,
  'voice-clone-flow': renderVoiceCloneFlow,
  'mcp-tool-grid': renderMcpToolGrid,
  'llm-arena-race': renderLlmArenaRace,
  'schema-graph': renderSchemaGraph,
  'keyword-cluster': renderKeywordCluster,
  'page-speed-gauge': renderPageSpeedGauge,
  'local-seo-map': renderLocalSeoMap,
  'content-pillar-tree': renderContentPillarTree,
}
