/**
 * Modular HTML5 Canvas Renderer for all 30 Coded LinkedIn GIF Templates.
 * Uses real official brand SVG logos (preloaded via drawBrandIcon) and renders
 * a permanent, sleek marveldevelops.com watermark on every frame.
 */

import { drawBrandIcon, drawHumanAvatar } from '@/lib/motion-brand-icons'
import type { TemplateKey } from '@/lib/motion-templates'

export type HookEffect = 'flash' | 'glitch' | 'shutter' | 'shockwave' | 'none'

export interface RenderOptions {
  template: TemplateKey
  theme: 'dark' | 'light'
  badge: string
  title: string
  nodesText: string
  footerText: string
  hookEffect?: HookEffect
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

export function renderMotionFrame(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  opts: RenderOptions
) {
  const { template, theme, badge, title, nodesText, footerText, hookEffect = 'flash' } = opts
  const dark = theme === 'dark'
  const bg = dark ? '#0B192C' : '#F8FAFC'
  const cardBg = dark ? '#162E50' : '#FFFFFF'
  const border = dark ? '#334155' : '#E2E8F0'
  const textMain = dark ? '#FFFFFF' : '#0B192C'
  const textSub = dark ? '#CBD5E1' : '#475569'
  const blue = '#1D4ED8'
  const gold = '#F59E0B'
  const green = '#10B981'

  ctx.save()
  if (hookEffect === 'flash' && t < 0.18) {
    const settle = 1 + (1 - t / 0.18) * 0.03
    ctx.translate(W / 2, H / 2)
    ctx.scale(settle, settle)
    ctx.translate(-W / 2, -H / 2)
  } else if (hookEffect === 'glitch' && t < 0.14) {
    const shift = Math.sin(t * 240) * 6
    ctx.translate(shift, 0)
  }

  // Background + subtle dot grid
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
  ctx.font = '700 15px system-ui, -apple-system, sans-serif'
  const bw = Math.min(W - 60, ctx.measureText(cleanBadge).width + 32)
  roundRect(ctx, (W - bw) / 2, 38, bw, 32, 16)
  ctx.fillStyle = dark ? '#162E50' : '#EFF6FF'
  ctx.fill()
  ctx.strokeStyle = blue
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.fillStyle = dark ? '#FCD34D' : blue
  ctx.textAlign = 'center'
  ctx.fillText(cleanBadge, W / 2, 59, W - 80)

  // Title
  ctx.fillStyle = textMain
  ctx.font = '800 35px system-ui, -apple-system, sans-serif'
  ctx.fillText(title.trim(), W / 2, 122, W - 56)

  const nodes = nodesText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  while (nodes.length < 4) nodes.push(`Step ${nodes.length + 1}`)

  switch (template) {
    case 'seo-aeo': {
      const cx = W / 2
      const cy = H * 0.51
      const rx = W * 0.3
      const ry = H * 0.21
      const targets: [number, number][] = [
        [cx - rx, cy - ry],
        [cx + rx, cy - ry],
        [cx + rx, cy + ry],
        [cx - rx, cy + ry],
      ]
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const phase = (t + rIdx / 3) % 1
        const rad = 58 + phase * (Math.min(W, H) * 0.31)
        ctx.strokeStyle = dark
          ? `rgba(59,130,246,${(1 - phase) * 0.55})`
          : `rgba(29,78,216,${(1 - phase) * 0.4})`
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
        ctx.stroke()
      }
      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        ctx.strokeStyle = border
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(tx, ty)
        ctx.stroke()
        const p = (t * 1.5 + i * 0.25) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(cx + (tx - cx) * p, cy + (ty - cy) * p, 7, 0, Math.PI * 2)
        ctx.fill()
      }
      const activeIdx = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const [tx, ty] = targets[i]
        const isActive = i === activeIdx
        roundRect(ctx, tx - 118, ty - 42, 236, 84, 18)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], tx - 76, ty, 44)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], tx - 42, ty - 2, 148)
        ctx.fillStyle = isActive ? '#FCD34D' : green
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.fillText(isActive ? 'INDEXED ✓' : 'CRAWL OK', tx - 42, ty + 20, 140)
      }
      ctx.fillStyle = '#0B192C'
      ctx.beginPath()
      ctx.arc(cx, cy, 64, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 4
      ctx.stroke()
      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 13px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('LIVE SITE', cx, cy - 6, 106)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '700 12px system-ui, sans-serif'
      ctx.fillText('SEO + AEO', cx, cy + 16, 106)
      break
    }

    case 'seo-funnel': {
      const stages = [
        { label: 'Search Impressions', width: W * 0.82, color: blue, icon: nodes[0] },
        { label: 'Qualified Clicks', width: W * 0.66, color: '#2563EB', icon: nodes[1] },
        { label: 'AI Citations', width: W * 0.52, color: '#0D9488', icon: nodes[2] },
        { label: 'Direct Leads', width: W * 0.38, color: green, icon: nodes[3] },
      ]
      const activeIdx = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const s = stages[i]
        const y = 188 + i * 124
        const x = (W - s.width) / 2
        const active = i === activeIdx
        roundRect(ctx, x, y, s.width, 84, 18)
        ctx.fillStyle = active ? s.color : cardBg
        ctx.fill()
        ctx.strokeStyle = active ? gold : border
        ctx.lineWidth = active ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, s.icon, x + 46, y + 42, 42)
        ctx.fillStyle = active ? '#FFFFFF' : textMain
        ctx.font = '800 21px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(s.icon, x + 80, y + 36, s.width - 104)
        ctx.fillStyle = active ? '#FDE68A' : textSub
        ctx.font = '600 14px system-ui, sans-serif'
        ctx.fillText(s.label, x + 80, y + 60, s.width - 104)

        if (i < 3) {
          ctx.fillStyle = active ? gold : border
          ctx.beginPath()
          ctx.moveTo(W / 2 - 12, y + 92)
          ctx.lineTo(W / 2 + 12, y + 92)
          ctx.lineTo(W / 2, y + 114)
          ctx.closePath()
          ctx.fill()
        }
      }
      break
    }

    case 'aeo-citation': {
      const leftX = W * 0.27
      const rightX = W * 0.74
      const cy = H * 0.51
      const activeIdx = Math.floor(t * 4) % 4

      for (let i = 0; i < 4; i++) {
        const ty = 200 + i * 118
        const isActive = i === activeIdx
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 3.5 : 2
        ctx.beginPath()
        ctx.moveTo(leftX + 118, ty)
        ctx.bezierCurveTo(W * 0.52, ty, W * 0.48, cy, rightX - 118, cy)
        ctx.stroke()

        const u = (t + i * 0.2) % 1
        const inv = 1 - u
        const px =
          inv * inv * inv * (leftX + 118) +
          3 * inv * inv * u * (W * 0.52) +
          3 * inv * u * u * (W * 0.48) +
          u * u * u * (rightX - 118)
        const py =
          inv * inv * inv * ty +
          3 * inv * inv * u * ty +
          3 * inv * u * u * cy +
          u * u * u * cy
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(px, py, 6, 0, Math.PI * 2)
        ctx.fill()

        roundRect(ctx, leftX - 150, ty - 38, 268, 76, 15)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], leftX - 112, ty, 38, `0${i + 1}`)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '700 18px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], leftX - 80, ty + 6, 178)
      }

      // Cited Answer Card on right
      roundRect(ctx, rightX - 118, cy - 118, 236, 236, 22)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = green
      ctx.lineWidth = 3.5
      ctx.stroke()
      drawBrandIcon(ctx, 'Perplexity', rightX, cy - 58, 52)
      ctx.fillStyle = green
      ctx.font = '800 14px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('SOURCE CITED ✓', rightX, cy + 4, 200)
      ctx.fillStyle = textMain
      ctx.font = '800 21px system-ui, sans-serif'
      ctx.fillText('Your Brand', rightX, cy + 38, 200)
      ctx.fillStyle = textSub
      ctx.font = '600 14px system-ui, sans-serif'
      ctx.fillText('Recommended in AI answers', rightX, cy + 66, 200)
      break
    }

    case 'indexnow-ping': {
      const cx = W / 2
      const cy = H * 0.51
      for (let k = 0; k < 3; k++) {
        const p = (t + k / 3) % 1
        ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - p) * 0.7})`
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(cx, cy, 48 + p * 240, 0, Math.PI * 2)
        ctx.stroke()
      }
      const angles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75]
      const dist = Math.min(W, H) * 0.31
      for (let i = 0; i < 4; i++) {
        const nx = cx + Math.cos(angles[i]) * dist
        const ny = cy + Math.sin(angles[i]) * dist
        const hit = (t * 2 + i * 0.25) % 1 > 0.5
        roundRect(ctx, nx - 102, ny - 38, 204, 76, 16)
        ctx.fillStyle = hit ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = hit ? gold : border
        ctx.lineWidth = hit ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx - 64, ny, 40)
        ctx.fillStyle = hit ? '#FFFFFF' : textMain
        ctx.font = '800 19px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], nx - 34, ny + 6, 126)
      }
      ctx.fillStyle = blue
      ctx.beginPath()
      ctx.arc(cx, cy, 64, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 4
      ctx.stroke()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('PUBLISH', cx, cy - 4, 110)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('PING 200 OK', cx, cy + 18, 110)
      break
    }

    case 'seo-audit-radar': {
      const cardW = W * 0.82
      const cardX = (W - cardW) / 2
      const checks = ['Core Web Vitals', 'IndexNow Ready', 'AI llms.txt & Schema', 'SSL + Fast Edge CDN']
      for (let i = 0; i < 4; i++) {
        const y = 186 + i * 108
        const passed = t >= i * 0.2
        roundRect(ctx, cardX, y, cardW, 82, 16)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = passed ? green : border
        ctx.lineWidth = passed ? 2.5 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], cardX + 46, y + 41, 42)
        ctx.fillStyle = textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], cardX + 82, y + 35, cardW - 220)
        ctx.fillStyle = textSub
        ctx.font = '600 14px system-ui, sans-serif'
        ctx.fillText(checks[i], cardX + 82, y + 58, cardW - 220)

        roundRect(ctx, cardX + cardW - 122, y + 23, 98, 36, 18)
        ctx.fillStyle = passed ? green : dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()
        ctx.fillStyle = passed ? '#0B192C' : textSub
        ctx.font = '800 13px ui-monospace, monospace'
        ctx.textAlign = 'center'
        ctx.fillText(passed ? 'PASS ✓' : 'SCAN...', cardX + cardW - 73, y + 46, 86)
      }
      // Bottom animated score strip
      const score = Math.round(70 + Math.min(1, t * 1.4) * 28)
      roundRect(ctx, W / 2 - 140, 626, 280, 56, 28)
      ctx.fillStyle = blue
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`TOTAL SCORE: ${score}/100`, W / 2, 661, 250)
      break
    }

    case 'antigravity-hub': {
      const cx = W / 2
      const cy = H * 0.51
      const rx = W * 0.3
      const ry = H * 0.21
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
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(tx, ty)
        ctx.stroke()
        const pOut = (t + i * 0.25) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(cx + (tx - cx) * pOut, cy + (ty - cy) * pOut, 7, 0, Math.PI * 2)
        ctx.fill()
        const pIn = 1 - ((t + i * 0.25 + 0.5) % 1)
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
        ctx.font = '800 19px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], tx - 42, ty + 6, 150)
      }
      const coreR = 70 + Math.sin(t * Math.PI * 4) * 3
      ctx.fillStyle = '#0B192C'
      ctx.beginPath()
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = blue
      ctx.lineWidth = 4
      ctx.stroke()
      drawBrandIcon(ctx, 'Antigravity', cx, cy - 12, 46)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 12px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('ANTIGRAVITY', cx, cy + 32, 122)
      break
    }

    case 'social-repurpose': {
      const leftX = W * 0.2
      const rightX = W * 0.68
      const cy = H * 0.5
      for (let i = 0; i < 4; i++) {
        const ty = 200 + i * 124
        ctx.strokeStyle = border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(leftX + 76, cy)
        ctx.bezierCurveTo(W * 0.42, cy, W * 0.42, ty, rightX - 135, ty)
        ctx.stroke()

        const u = (t + i * 0.22) % 1
        const inv = 1 - u
        const bx =
          inv * inv * inv * (leftX + 76) +
          3 * inv * inv * u * (W * 0.42) +
          3 * inv * u * u * (W * 0.42) +
          u * u * u * (rightX - 135)
        const by =
          inv * inv * inv * cy +
          3 * inv * inv * u * cy +
          3 * inv * u * u * ty +
          u * u * u * ty
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(bx, by, 7, 0, Math.PI * 2)
        ctx.fill()

        const active = Math.floor(t * 4) % 4 === i
        roundRect(ctx, rightX - 135, ty - 40, 290, 80, 16)
        ctx.fillStyle = active ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = active ? gold : border
        ctx.lineWidth = active ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], rightX - 94, ty, 44)
        ctx.fillStyle = active ? '#FFFFFF' : textMain
        ctx.font = '800 22px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], rightX - 58, ty + 7, 194)
      }
      roundRect(ctx, leftX - 76, cy - 72, 152, 144, 20)
      ctx.fillStyle = blue
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 3
      ctx.stroke()
      drawHumanAvatar(ctx, leftX, cy - 26, 48)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('1 IDEA', leftX, cy + 20, 128)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '700 13px ui-monospace, monospace'
      ctx.fillText('4 OUTPUTS', leftX, cy + 44, 128)
      break
    }

    case 'tool-matrix': {
      const activeIdx = Math.floor(t * 4) % 4
      const cardW = W * 0.39
      const cardH = H * 0.27
      const gapX = 28
      const gapY = 26
      const startX = (W - (cardW * 2 + gapX)) / 2
      const startY = 186
      for (let i = 0; i < 4; i++) {
        const x = startX + (i % 2) * (cardW + gapX)
        const y = startY + Math.floor(i / 2) * (cardH + gapY)
        const isActive = i === activeIdx
        roundRect(ctx, x, y, cardW, cardH, 22)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 4 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], x + cardW / 2, y + cardH * 0.4, isActive ? 72 : 64)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 23px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], x + cardW / 2, y + cardH * 0.8, cardW - 32)
      }
      break
    }

    case 'workflow': {
      const startY = 184
      const gap = Math.min(126, (H - 340) / 3.3)
      const boxW = W * 0.72
      const boxH = 74
      const boxX = (W - boxW) / 2
      const activeStep = Math.floor(t * 4) % 4
      ctx.strokeStyle = border
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(W / 2, startY + boxH)
      ctx.lineTo(W / 2, startY + 3 * gap)
      ctx.stroke()
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(W / 2, startY + boxH / 2 + t * (3 * gap), 10, 0, Math.PI * 2)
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
        drawBrandIcon(ctx, nodes[i], boxX + 42, y + boxH / 2, 42, `0${i + 1}`)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '700 22px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], boxX + 78, y + boxH / 2 + 7, boxW - 190)
        ctx.fillStyle = isActive ? '#FCD34D' : green
        ctx.font = '700 13px ui-monospace, monospace'
        ctx.textAlign = 'right'
        ctx.fillText(isActive ? 'RUNNING...' : 'READY', boxX + boxW - 20, y + boxH / 2 + 5, 100)
      }
      break
    }

    case 'stack': {
      const cx = W / 2
      const cy = H * 0.51
      const rx = W * 0.29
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
        roundRect(ctx, nx - 118, ny - 40, 236, 80, 18)
        ctx.fillStyle = pulse ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = pulse ? gold : border
        ctx.lineWidth = 2.5
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx - 78, ny, 42)
        ctx.fillStyle = pulse ? '#FFFFFF' : textMain
        ctx.font = '800 19px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], nx - 44, ny + 7, 152)
      }
      const hubR = 68 + Math.sin(t * Math.PI * 4) * 4
      ctx.fillStyle = '#0B192C'
      ctx.beginPath()
      ctx.arc(cx, cy, hubR, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 4
      ctx.stroke()
      drawHumanAvatar(ctx, cx, cy - 16, 48)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('YOU', cx, cy + 22, 110)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('$0 / MONTH', cx, cy + 40, 110)
      break
    }

    case 'multi-agent-swarm': {
      const topY = 186
      const botY = 390
      const cx = W / 2
      // Coordinator card
      roundRect(ctx, cx - 180, topY, 360, 88, 20)
      ctx.fillStyle = '#0B192C'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 3.5
      ctx.stroke()
      drawBrandIcon(ctx, nodes[0], cx - 122, topY + 44, 48)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.textAlign = 'left'
      ctx.fillText('COORDINATOR AGENT', cx - 86, topY + 34, 240)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.fillText(nodes[0], cx - 86, topY + 62, 240)

      // 3 Worker columns
      const colW = (W - 96 - 32) / 3
      for (let i = 0; i < 3; i++) {
        const wx = 48 + i * (colW + 16)
        const wcx = wx + colW / 2
        ctx.strokeStyle = border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(cx, topY + 88)
        ctx.lineTo(wcx, botY)
        ctx.stroke()

        const p = (t + i * 0.3) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(cx + (wcx - cx) * p, topY + 88 + (botY - (topY + 88)) * p, 7, 0, Math.PI * 2)
        ctx.fill()

        roundRect(ctx, wx, botY, colW, 250, 20)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = Math.floor(t * 3) % 3 === i ? gold : border
        ctx.lineWidth = 3
        ctx.stroke()

        drawBrandIcon(ctx, nodes[i + 1], wcx, botY + 56, 56)
        ctx.fillStyle = textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i + 1], wcx, botY + 114, colW - 20)

        // Live progress bar inside worker card
        const prog = (t * 1.4 + i * 0.25) % 1
        roundRect(ctx, wx + 22, botY + 150, colW - 44, 16, 8)
        ctx.fillStyle = dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()
        roundRect(ctx, wx + 22, botY + 150, Math.max(16, (colW - 44) * prog), 16, 8)
        ctx.fillStyle = i === 1 ? green : blue
        ctx.fill()

        ctx.fillStyle = green
        ctx.font = '700 13px ui-monospace, monospace'
        ctx.fillText(prog > 0.8 ? 'DONE ✓' : 'WORKING...', wcx, botY + 206, colW - 24)
      }
      break
    }

    case 'rag-pipeline': {
      const cardW = W * 0.2
      const gap = 22
      const totalW = cardW * 4 + gap * 3
      const sx = (W - totalW) / 2
      const cy = H * 0.5
      const active = Math.floor(t * 4) % 4
      const subLabels = ['DOCS', 'FILES', 'VECTORS', 'ANSWER']
      for (let i = 0; i < 4; i++) {
        const x = sx + i * (cardW + gap)
        const isOn = i === active
        roundRect(ctx, x, cy - 108, cardW, 216, 18)
        ctx.fillStyle = isOn ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isOn ? gold : border
        ctx.lineWidth = isOn ? 3.5 : 2
        ctx.stroke()

        drawBrandIcon(ctx, nodes[i], x + cardW / 2, cy - 34, 52)
        ctx.fillStyle = isOn ? '#FFFFFF' : textMain
        ctx.font = '800 16px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], x + cardW / 2, cy + 28, cardW - 14)

        ctx.fillStyle = isOn ? '#FCD34D' : green
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.fillText(subLabels[i], x + cardW / 2, cy + 62, cardW - 14)

        if (i < 3) {
          ctx.fillStyle = gold
          ctx.font = '900 22px system-ui, sans-serif'
          ctx.fillText('→', x + cardW + gap / 2, cy + 8, 22)
        }
      }
      // Subtle scanning bar beneath
      const scanW = totalW * t
      roundRect(ctx, sx, cy + 138, totalW, 12, 6)
      ctx.fillStyle = dark ? '#1E293B' : '#E2E8F0'
      ctx.fill()
      roundRect(ctx, sx, cy + 138, Math.max(18, scanW), 12, 6)
      ctx.fillStyle = gold
      ctx.fill()
      break
    }

    case 'chat-ui-demo': {
      const boxW = W * 0.8
      const bx = (W - boxW) / 2
      const by = 176
      const boxH = 440
      roundRect(ctx, bx, by, boxW, boxH, 22)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = border
      ctx.lineWidth = 2.5
      ctx.stroke()

      // Header bar inside chat
      roundRect(ctx, bx, by, boxW, 66, 22)
      ctx.fillStyle = '#0B192C'
      ctx.fill()
      ctx.fillRect(bx, by + 40, boxW, 26)
      drawBrandIcon(ctx, nodes[0], bx + 42, by + 33, 38)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 18px system-ui, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(`${nodes[0]} Assistant`, bx + 72, by + 31, boxW - 160)
      ctx.fillStyle = green
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('● ONLINE · $0/MO', bx + 72, by + 51, 180)

      // User message bubble + human pixel avatar
      roundRect(ctx, bx + boxW - 382, by + 98, 298, 62, 18)
      ctx.fillStyle = blue
      ctx.fill()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '600 17px system-ui, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText('Can you book a call & email me?', bx + boxW - 358, by + 135, 258)
      drawHumanAvatar(ctx, bx + boxW - 54, by + 129, 44)

      // Typing indicator or full AI reply
      if (t < 0.42) {
        roundRect(ctx, bx + 32, by + 190, 120, 52, 18)
        ctx.fillStyle = dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()
        for (let d = 0; d < 3; d++) {
          const bounce = Math.sin(t * 28 + d * 1.4) * 5
          ctx.fillStyle = gold
          ctx.beginPath()
          ctx.arc(bx + 64 + d * 28, by + 216 + bounce, 6, 0, Math.PI * 2)
          ctx.fill()
        }
      } else {
        roundRect(ctx, bx + 32, by + 190, boxW - 120, 108, 18)
        ctx.fillStyle = dark ? '#0B192C' : '#EFF6FF'
        ctx.fill()
        ctx.strokeStyle = green
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = textMain
        ctx.font = '700 18px system-ui, sans-serif'
        ctx.fillText(`Done! Logged to ${nodes[3]}`, bx + 56, by + 234, boxW - 168)
        ctx.fillStyle = green
        ctx.font = '600 15px system-ui, sans-serif'
        ctx.fillText(`& sent your ${nodes[2]} link instantly.`, bx + 56, by + 266, boxW - 168)
      }

      // Bottom powered-by icon strip
      for (let i = 0; i < 4; i++) {
        drawBrandIcon(ctx, nodes[i], bx + 92 + i * ((boxW - 184) / 3), by + boxH - 46, 42)
      }
      break
    }

    case 'dual-orbit': {
      const cx = W / 2
      const cy = H * 0.51
      const R = Math.min(W, H) * 0.255
      ctx.strokeStyle = border
      ctx.lineWidth = 3
      ctx.setLineDash([8, 8])
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      // Inner ring
      ctx.strokeStyle = dark ? 'rgba(29,78,216,0.45)' : 'rgba(29,78,216,0.28)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.58, 0, Math.PI * 2)
      ctx.stroke()

      for (let i = 0; i < 4; i++) {
        const ang = t * Math.PI * 2 + (i * Math.PI) / 2
        const nx = cx + Math.cos(ang) * R
        const ny = cy + Math.sin(ang) * R
        roundRect(ctx, nx - 44, ny - 44, 88, 88, 22)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = gold
        ctx.lineWidth = 2.5
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx, ny - 8, 44)
        ctx.fillStyle = textMain
        ctx.font = '700 11px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], nx, ny + 30, 76)
      }

      ctx.fillStyle = blue
      ctx.beginPath()
      ctx.arc(cx, cy, 56, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 3.5
      ctx.stroke()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '800 16px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('2027', cx, cy - 3, 90)
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('AI STACK', cx, cy + 17, 90)
      break
    }

    case 'lead-magnet-flywheel': {
      const cx = W / 2
      const cy = H * 0.51
      const R = Math.min(W, H) * 0.25
      ctx.strokeStyle = border
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()
      const ang = t * Math.PI * 2 - Math.PI / 2
      ctx.strokeStyle = gold
      ctx.lineWidth = 8
      ctx.beginPath()
      ctx.arc(cx, cy, R, ang - 1.3, ang)
      ctx.stroke()

      const pts = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]
      const act = Math.floor(t * 4) % 4
      const roles = ['REACH', 'SHARE', 'CAPTURE', 'CLOSE']
      for (let i = 0; i < 4; i++) {
        const nx = cx + Math.cos(pts[i]) * R
        const ny = cy + Math.sin(pts[i]) * R
        const on = i === act
        roundRect(ctx, nx - 92, ny - 38, 184, 76, 18)
        ctx.fillStyle = on ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = on ? gold : border
        ctx.lineWidth = on ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx - 54, ny, 40)
        ctx.fillStyle = on ? '#FFFFFF' : textMain
        ctx.font = '800 16px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], nx - 26, ny - 2, 108)
        ctx.fillStyle = on ? '#FCD34D' : green
        ctx.font = '700 11px ui-monospace, monospace'
        ctx.fillText(roles[i], nx - 26, ny + 18, 104)
      }
      ctx.fillStyle = textMain
      ctx.font = '800 18px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('FLYWHEEL', cx, cy + 6, 130)
      break
    }

    case 'carousel-hook': {
      const idx = Math.floor(t * 4) % 4
      const localT = (t * 4) % 1
      const scale = 0.92 + Math.min(1, localT * 5) * 0.08
      ctx.save()
      ctx.translate(W / 2, H * 0.5)
      ctx.scale(scale, scale)
      roundRect(ctx, -W * 0.41, -150, W * 0.82, 300, 28)
      ctx.fillStyle = idx % 2 === 0 ? blue : '#0F233E'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 4
      ctx.stroke()

      ctx.fillStyle = '#FCD34D'
      ctx.font = '800 18px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText(`0${idx + 1} / 04`, 0, -68, 200)

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '900 46px system-ui, sans-serif'
      ctx.fillText(nodes[idx], 0, 14, W * 0.72)

      // Progress dots
      for (let d = 0; d < 4; d++) {
        ctx.fillStyle = d === idx ? gold : 'rgba(255,255,255,0.28)'
        ctx.beginPath()
        ctx.arc(-45 + d * 30, 92, d === idx ? 9 : 6, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
      break
    }

    case 'notification-stack': {
      const msgs = ['New comment: "AI"', 'Lead row added to CRM', 'Primary-Inbox reply sent', 'WhatsApp ping received']
      const cw = W * 0.78
      const cx = (W - cw) / 2
      for (let i = 0; i < 4; i++) {
        const show = t >= i * 0.18
        if (!show) continue
        const slide = Math.min(1, (t - i * 0.18) * 5)
        const y = 186 + i * 124 + (1 - slide) * 28
        roundRect(ctx, cx, y, cw, 92, 20)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = i === 3 ? green : blue
        ctx.lineWidth = 2.5
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], cx + 50, y + 46, 46)
        ctx.fillStyle = textMain
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], cx + 88, y + 38, cw - 190)
        ctx.fillStyle = textSub
        ctx.font = '600 15px system-ui, sans-serif'
        ctx.fillText(msgs[i], cx + 88, y + 65, cw - 160)
        ctx.fillStyle = green
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.textAlign = 'right'
        ctx.fillText('NOW', cx + cw - 24, y + 36, 60)
      }
      break
    }

    case 'roadmap-ladder': {
      const colW = (W - 108) / 4
      const baseY = H - 155
      const heights = [150, 245, 340, 440]
      const act = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const x = 42 + i * (colW + 8)
        const h = heights[i] * (0.45 + 0.55 * Math.min(1, Math.max(0, (t * 1.4 - i * 0.15) * 2)))
        const y = baseY - h
        roundRect(ctx, x, y, colW - 6, h, 16)
        ctx.fillStyle = i === act ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = i === act ? gold : border
        ctx.lineWidth = i === act ? 3 : 2
        ctx.stroke()

        drawBrandIcon(ctx, nodes[i], x + (colW - 6) / 2, y - 34, 46)
        ctx.fillStyle = i === act ? '#FFFFFF' : textMain
        ctx.font = '800 17px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], x + (colW - 6) / 2, y + 34, colW - 22)
        ctx.fillStyle = i === act ? '#FCD34D' : green
        ctx.font = '800 13px ui-monospace, monospace'
        ctx.fillText(`LVL ${i + 1}`, x + (colW - 6) / 2, baseY - 18, colW - 20)
      }
      break
    }

    case 'git-deploy': {
      const railY = H * 0.48
      const sx = 96
      const span = W - sx * 2
      roundRect(ctx, sx, railY - 6, span, 12, 6)
      ctx.fillStyle = border
      ctx.fill()
      roundRect(ctx, sx, railY - 6, Math.max(16, span * t), 12, 6)
      ctx.fillStyle = green
      ctx.fill()

      const labels = ['CODE', 'PUSH', 'BUILD', 'LIVE']
      for (let i = 0; i < 4; i++) {
        const nx = sx + (span / 3) * i
        const reached = t >= i / 3.3
        roundRect(ctx, nx - 64, railY - 122, 128, 92, 16)
        ctx.fillStyle = reached ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = reached ? gold : border
        ctx.lineWidth = reached ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], nx, railY - 82, 42)
        ctx.fillStyle = reached ? '#FFFFFF' : textMain
        ctx.font = '700 13px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], nx, railY - 42, 114)

        ctx.fillStyle = reached ? green : cardBg
        ctx.beginPath()
        ctx.arc(nx, railY, 15, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = '#0B192C'
        ctx.lineWidth = 3
        ctx.stroke()

        ctx.fillStyle = reached ? gold : textSub
        ctx.font = '800 13px ui-monospace, monospace'
        ctx.fillText(labels[i], nx, railY + 42, 100)
      }
      // Status pill
      roundRect(ctx, W / 2 - 155, railY + 96, 310, 50, 25)
      ctx.fillStyle = '#0B192C'
      ctx.fill()
      ctx.strokeStyle = green
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.fillStyle = green
      ctx.font = '800 16px ui-monospace, monospace'
      ctx.fillText(t > 0.85 ? 'STATUS: DEPLOYED ✓' : 'PIPELINE RUNNING...', W / 2, railY + 127, 280)
      break
    }

    case 'zero-db-stack': {
      const roles = ['FRONTEND & EDGE', 'FREE CRM & LOGS', 'EMAIL DELIVERY', 'DNS & SECURITY']
      const cw = W * 0.78
      const cx = (W - cw) / 2
      const act = Math.floor(t * 4) % 4
      for (let i = 0; i < 4; i++) {
        const y = 186 + i * 120
        const on = i === act
        roundRect(ctx, cx, y, cw, 92, 18)
        ctx.fillStyle = on ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = on ? gold : border
        ctx.lineWidth = on ? 3.5 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], cx + 52, y + 46, 48)
        ctx.fillStyle = on ? '#FCD34D' : blue
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.textAlign = 'left'
        ctx.fillText(roles[i], cx + 92, y + 36, cw - 200)
        ctx.fillStyle = on ? '#FFFFFF' : textMain
        ctx.font = '800 24px system-ui, sans-serif'
        ctx.fillText(nodes[i], cx + 92, y + 66, cw - 200)
        ctx.fillStyle = on ? '#FFFFFF' : green
        ctx.font = '800 18px ui-monospace, monospace'
        ctx.textAlign = 'right'
        ctx.fillText('$0', cx + cw - 28, y + 54, 70)
      }
      break
    }

    case 'webhook-bridge': {
      const lx = W * 0.24
      const rx = W * 0.76
      for (let row = 0; row < 2; row++) {
        const y = 270 + row * 190
        ctx.strokeStyle = row === 0 ? blue : green
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(lx + 115, y)
        ctx.lineTo(rx - 115, y)
        ctx.stroke()
        const p = (t + row * 0.35) % 1
        ctx.fillStyle = gold
        ctx.beginPath()
        ctx.arc(lx + 115 + (rx - lx - 230) * p, y, 10, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = textSub
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.textAlign = 'center'
        ctx.fillText(row === 0 ? 'HTTP POST JSON →' : 'WEBHOOK TRIGGER →', W / 2, y - 20, 220)

        ;[
          { x: lx, label: nodes[row * 2] },
          { x: rx, label: nodes[row * 2 + 1] },
        ].forEach((n) => {
          roundRect(ctx, n.x - 115, y - 54, 230, 108, 20)
          ctx.fillStyle = cardBg
          ctx.fill()
          ctx.strokeStyle = gold
          ctx.lineWidth = 2.5
          ctx.stroke()
          drawBrandIcon(ctx, n.label, n.x, y - 10, 44)
          ctx.fillStyle = textMain
          ctx.font = '800 18px system-ui, sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(n.label, n.x, y + 36, 204)
        })
      }
      break
    }

    case 'cost-stack': {
      const cw = W * 0.82
      const cx = (W - cw) / 2
      const savings = ['$29/mo', '$20/mo', '$15/mo', '$49/mo']
      for (let i = 0; i < 4; i++) {
        const y = 186 + i * 120
        const [paid, free] = nodes[i].split(/→|->/).map((s) => s.trim())
        const showSwap = t >= i * 0.16
        roundRect(ctx, cx, y, cw, 92, 16)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = showSwap ? green : border
        ctx.lineWidth = 2.5
        ctx.stroke()

        // Paid side (struck through)
        drawBrandIcon(ctx, paid || nodes[i], cx + 44, y + 46, 38)
        ctx.fillStyle = '#94A3B8'
        ctx.font = '700 19px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(paid || nodes[i], cx + 74, y + 44, 150)
        ctx.fillStyle = '#EF4444'
        ctx.font = '700 13px ui-monospace, monospace'
        ctx.fillText(savings[i], cx + 74, y + 66, 90)
        if (showSwap) {
          ctx.strokeStyle = '#EF4444'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.moveTo(cx + 70, y + 42)
          ctx.lineTo(cx + 195, y + 42)
          ctx.stroke()
        }

        // Arrow
        ctx.fillStyle = gold
        ctx.font = '900 22px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('→', cx + cw * 0.44, y + 54, 30)

        // Free replacement
        if (free) {
          drawBrandIcon(ctx, free, cx + cw * 0.54, y + 46, 42)
          ctx.fillStyle = showSwap ? green : textMain
          ctx.font = '800 20px system-ui, sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText(free, cx + cw * 0.54 + 34, y + 46, cw * 0.32)
          ctx.fillStyle = gold
          ctx.font = '800 12px ui-monospace, monospace'
          ctx.fillText('$0 / MONTH', cx + cw * 0.54 + 34, y + 66, 120)
        }
      }
      break
    }

    case 'compare': {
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
        const y = 188 + i * 120
        roundRect(ctx, cardX, y, cardW, 92, 16)
        ctx.fillStyle = cardBg
        ctx.fill()
        ctx.strokeStyle = border
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = textMain
        ctx.font = '700 20px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(bars[i].label, cardX + 22, y + 34, cardW - 160)
        ctx.fillStyle = bars[i].color
        ctx.font = '800 17px system-ui, sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(bars[i].val, cardX + cardW - 22, y + 34, 140)
        const trackW = cardW - 44
        roundRect(ctx, cardX + 22, y + 52, trackW, 20, 10)
        ctx.fillStyle = dark ? '#0B192C' : '#E2E8F0'
        ctx.fill()
        roundRect(ctx, cardX + 22, y + 52, Math.max(24, trackW * bars[i].pct * ease), 20, 10)
        ctx.fillStyle = bars[i].color
        ctx.fill()
      }
      break
    }

    case 'terminal': {
      const boxW = W * 0.84
      const boxH = H * 0.56
      const bx = (W - boxW) / 2
      const by = 178
      roundRect(ctx, bx, by, boxW, boxH, 18)
      ctx.fillStyle = '#0F172A'
      ctx.fill()
      ctx.strokeStyle = '#334155'
      ctx.lineWidth = 2
      ctx.stroke()
      roundRect(ctx, bx, by, boxW, 44, 18)
      ctx.fillStyle = '#1E293B'
      ctx.fill()
      ctx.fillRect(bx, by + 26, boxW, 18)
      ;['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
        ctx.fillStyle = col
        ctx.beginPath()
        ctx.arc(bx + 26 + i * 22, by + 22, 6, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.fillStyle = '#94A3B8'
      ctx.font = '600 13px ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('ai-agent — zsh', W / 2, by + 27, boxW - 140)
      const cmd = '$ agent run --verify --ship'
      const chars = Math.min(cmd.length, Math.floor(Math.min(1, t * 3.2) * (cmd.length + 1)))
      ctx.fillStyle = '#FCD34D'
      ctx.font = '700 20px ui-monospace, monospace'
      ctx.textAlign = 'left'
      ctx.fillText(cmd.slice(0, chars), bx + 28, by + 90, boxW - 56)
      for (let i = 0; i < 4; i++) {
        if (t >= 0.25 + i * 0.16) {
          const ly = by + 158 + i * 64
          roundRect(ctx, bx + 24, ly - 28, boxW - 48, 50, 10)
          ctx.fillStyle = '#162E50'
          ctx.fill()
          ctx.strokeStyle = i === 3 ? gold : '#1E3A8A'
          ctx.lineWidth = 1.5
          ctx.stroke()
          ctx.fillStyle = i === 3 ? gold : green
          ctx.font = '800 18px ui-monospace, monospace'
          ctx.textAlign = 'left'
          ctx.fillText('✓', bx + 42, ly + 4, 24)
          ctx.fillStyle = '#F8FAFC'
          ctx.font = '600 18px ui-monospace, monospace'
          ctx.fillText(nodes[i], bx + 72, ly + 4, boxW - 110)
        }
      }
      break
    }

    case 'prompt-upgrade': {
      const colGap = 34
      const colW = (W - 96 - colGap) / 2
      const leftX = 48
      const rightX = leftX + colW + colGap
      const cardY = 190
      const cardH = H * 0.54
      const showPro = t > 0.22
      roundRect(ctx, leftX, cardY, colW, cardH, 18)
      ctx.fillStyle = dark ? '#1E1B24' : '#FEF2F2'
      ctx.fill()
      ctx.strokeStyle = '#EF4444'
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.fillStyle = '#EF4444'
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('LAZY PROMPT', leftX + colW / 2, cardY + 40, colW - 30)
      roundRect(ctx, leftX + 20, cardY + cardH / 2 - 48, colW - 40, 96, 14)
      ctx.fillStyle = dark ? '#0B192C' : '#FFFFFF'
      ctx.fill()
      ctx.fillStyle = textMain
      ctx.font = '700 21px system-ui, sans-serif'
      ctx.fillText(`"${nodes[0]}"`, leftX + colW / 2, cardY + cardH / 2 + 8, colW - 58)
      if (showPro) {
        const strikeP = Math.min(1, (t - 0.22) * 3.5)
        ctx.strokeStyle = '#EF4444'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(leftX + 34, cardY + cardH / 2 + 2)
        ctx.lineTo(leftX + 34 + (colW - 68) * strikeP, cardY + cardH / 2 + 2)
        ctx.stroke()
      }
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(leftX + colW + colGap / 2, cardY + cardH / 2, 18, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#0B192C'
      ctx.font = '900 20px system-ui, sans-serif'
      ctx.fillText('→', leftX + colW + colGap / 2, cardY + cardH / 2 + 7, 28)

      roundRect(ctx, rightX, cardY, colW, cardH, 18)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = showPro ? green : border
      ctx.lineWidth = showPro ? 3 : 2
      ctx.stroke()
      ctx.fillStyle = green
      ctx.font = '800 15px system-ui, sans-serif'
      ctx.fillText('ENGINEERED PROMPT', rightX + colW / 2, cardY + 40, colW - 30)
      for (let i = 1; i < 4; i++) {
        const rowY = cardY + 84 + (i - 1) * ((cardH - 116) / 3)
        const active = t >= 0.22 + (i - 1) * 0.18
        roundRect(ctx, rightX + 18, rowY, colW - 36, 74, 12)
        ctx.fillStyle = active ? blue : dark ? '#0B192C' : '#F1F5F9'
        ctx.fill()
        ctx.strokeStyle = active ? gold : border
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.fillStyle = active ? '#FFFFFF' : textSub
        ctx.font = '700 18px system-ui, sans-serif'
        ctx.fillText(nodes[i], rightX + colW / 2, rowY + 44, colW - 52)
      }
      break
    }

    case 'agent-loop': {
      const cx = W / 2
      const cy = H * 0.51
      const R = Math.min(W, H) * 0.25
      ctx.strokeStyle = border
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()
      const angle = t * Math.PI * 2 - Math.PI / 2
      ctx.strokeStyle = blue
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.arc(cx, cy, R, angle - 1.1, angle)
      ctx.stroke()
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(cx + Math.cos(angle) * R, cy + Math.sin(angle) * R, 12, 0, Math.PI * 2)
      ctx.fill()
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
        ctx.font = '800 20px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], nx, ny + 7, 160)
      }
      ctx.fillStyle = textMain
      ctx.font = '800 22px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('AI AGENT', cx, cy - 4, 150)
      ctx.fillStyle = gold
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('AUTO-LOOPING', cx, cy + 18, 150)
      break
    }

    case 'model-router': {
      const topY = 186
      const midY = H * 0.43
      const outY = H * 0.65
      const botY = H * 0.78
      const cx = W / 2
      const leftX = W * 0.28
      const rightX = W * 0.72
      const useFallback = t >= 0.5
      roundRect(ctx, cx - 140, topY, 280, 56, 28)
      ctx.fillStyle = cardBg
      ctx.fill()
      ctx.strokeStyle = blue
      ctx.lineWidth = 2.5
      ctx.stroke()
      drawHumanAvatar(ctx, cx - 108, topY + 28, 38)
      ctx.fillStyle = textMain
      ctx.font = '800 18px system-ui, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText('User Prompt', cx - 80, topY + 34, 195)

      ctx.strokeStyle = !useFallback ? gold : border
      ctx.lineWidth = !useFallback ? 4 : 2.5
      ctx.beginPath()
      ctx.moveTo(cx, topY + 54)
      ctx.lineTo(leftX, midY)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(leftX, midY + 78)
      ctx.lineTo(cx, outY)
      ctx.stroke()

      ctx.strokeStyle = useFallback ? gold : border
      ctx.lineWidth = useFallback ? 4 : 2.5
      ctx.beginPath()
      ctx.moveTo(cx, topY + 54)
      ctx.lineTo(rightX, midY)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(rightX, midY + 78)
      ctx.lineTo(cx, outY)
      ctx.stroke()

      const localT = (t * 2) % 1
      const branchX = useFallback ? rightX : leftX
      const dotX =
        localT < 0.5
          ? cx + (branchX - cx) * (localT * 2)
          : branchX + (cx - branchX) * ((localT - 0.5) * 2)
      const dotY =
        localT < 0.5
          ? topY + 54 + (midY - (topY + 54)) * (localT * 2)
          : midY + 78 + (outY - (midY + 78)) * ((localT - 0.5) * 2)
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(dotX, dotY, 9, 0, Math.PI * 2)
      ctx.fill()

      ;[
        { x: leftX, label: nodes[0], active: !useFallback },
        { x: rightX, label: nodes[1], active: useFallback },
      ].forEach((m) => {
        roundRect(ctx, m.x - 138, midY, 276, 78, 16)
        ctx.fillStyle = m.active ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = m.active ? gold : border
        ctx.lineWidth = m.active ? 3 : 2
        ctx.stroke()
        drawBrandIcon(ctx, m.label, m.x - 94, midY + 39, 42)
        ctx.fillStyle = m.active ? '#FFFFFF' : textMain
        ctx.font = '800 18px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(m.label, m.x - 62, midY + 34, 184)
        ctx.fillStyle = m.active ? '#FCD34D' : textSub
        ctx.font = '700 12px ui-monospace, monospace'
        ctx.fillText(m.active ? 'ACTIVE ROUTE' : 'STANDBY', m.x - 62, midY + 56, 180)
      })

      roundRect(ctx, cx - 190, outY, 380, 66, 16)
      ctx.fillStyle = green
      ctx.fill()
      ctx.fillStyle = '#0B192C'
      ctx.font = '800 20px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(nodes[2], cx, outY + 40, 340)

      roundRect(ctx, cx - 150, botY, 300, 42, 21)
      ctx.fillStyle = dark ? '#162E50' : '#EFF6FF'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = dark ? '#FCD34D' : '#0B192C'
      ctx.font = '800 15px ui-monospace, monospace'
      ctx.fillText(nodes[3], cx, botY + 26, 270)
      break
    }

    case 'timeline': {
      const railY = H * 0.49
      const padX = 86
      const span = W - padX * 2
      const times = ['0s', '15s', '45s', '60s']
      roundRect(ctx, padX, railY - 5, span, 10, 5)
      ctx.fillStyle = border
      ctx.fill()
      roundRect(ctx, padX, railY - 5, Math.max(12, span * t), 10, 5)
      ctx.fillStyle = blue
      ctx.fill()
      for (let i = 0; i < 4; i++) {
        const nx = padX + (span / 3) * i
        const reached = t >= i / 3.4
        const above = i % 2 === 0
        const cardY = above ? railY - 178 : railY + 68
        ctx.strokeStyle = reached ? gold : border
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(nx, railY)
        ctx.lineTo(nx, above ? cardY + 106 : cardY)
        ctx.stroke()
        ctx.fillStyle = reached ? gold : cardBg
        ctx.beginPath()
        ctx.arc(nx, railY, reached ? 15 : 11, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = blue
        ctx.lineWidth = 3
        ctx.stroke()
        ctx.fillStyle = reached ? gold : textSub
        ctx.font = '800 14px ui-monospace, monospace'
        ctx.textAlign = 'center'
        ctx.fillText(times[i], nx, above ? railY + 32 : railY - 22, 60)

        const cw = 186
        const cxCard = Math.max(24, Math.min(W - cw - 24, nx - cw / 2))
        roundRect(ctx, cxCard, cardY, cw, 106, 14)
        ctx.fillStyle = reached ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = reached ? gold : border
        ctx.lineWidth = reached ? 2.5 : 2
        ctx.stroke()
        drawBrandIcon(ctx, nodes[i], cxCard + cw / 2, cardY + 36, 38, `0${i + 1}`)
        ctx.fillStyle = reached ? '#FFFFFF' : textMain
        ctx.font = '700 16px system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(nodes[i], cxCard + cw / 2, cardY + 84, cw - 20)
      }
      break
    }

    case 'token-meter': {
      const gx = W * 0.27
      const gy = H * 0.5
      const gr = 100
      const pct = 0.2 + t * 0.72
      ctx.strokeStyle = border
      ctx.lineWidth = 22
      ctx.beginPath()
      ctx.arc(gx, gy, gr, 0, Math.PI * 2)
      ctx.stroke()
      const gaugeColor = pct > 0.78 ? '#EF4444' : pct > 0.55 ? gold : green
      ctx.strokeStyle = gaugeColor
      ctx.lineWidth = 22
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(gx, gy, gr, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2)
      ctx.stroke()
      ctx.lineCap = 'butt'
      ctx.fillStyle = textMain
      ctx.font = '800 34px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`${Math.round(pct * 100)}%`, gx, gy + 8, 128)
      ctx.fillStyle = textSub
      ctx.font = '700 12px ui-monospace, monospace'
      ctx.fillText('CONTEXT USED', gx, gy + 32, 136)

      const rx = W * 0.47
      const rw = W * 0.47
      for (let i = 0; i < 4; i++) {
        const y = 212 + i * 104
        const active = pct > i * 0.22
        const warn = i === 3 && pct > 0.75
        roundRect(ctx, rx, y, rw, 76, 14)
        ctx.fillStyle = warn ? '#7F1D1D' : active ? cardBg : dark ? '#0F172A' : '#F1F5F9'
        ctx.fill()
        ctx.strokeStyle = warn ? '#EF4444' : active ? blue : border
        ctx.lineWidth = active ? 2.5 : 1.5
        ctx.stroke()
        ctx.fillStyle = warn ? '#FCA5A5' : textMain
        ctx.font = '700 18px system-ui, sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(nodes[i], rx + 18, y + 44, rw - 36)
      }
      break
    }

    case 'stat-flip': {
      const activeIdx = Math.floor(t * 4) % 4
      const cardW = W * 0.8
      const cardX = (W - cardW) / 2
      for (let i = 0; i < 3; i++) {
        const y = 186 + i * 130
        const isActive = activeIdx === i
        roundRect(ctx, cardX, y, cardW, 106, 20)
        ctx.fillStyle = isActive ? blue : cardBg
        ctx.fill()
        ctx.strokeStyle = isActive ? gold : border
        ctx.lineWidth = isActive ? 4 : 2
        ctx.stroke()
        ctx.fillStyle = isActive ? '#FCD34D' : blue
        ctx.font = '800 14px ui-monospace, monospace'
        ctx.textAlign = 'left'
        ctx.fillText(`RULE 0${i + 1}`, cardX + 26, y + 38, 120)
        ctx.fillStyle = isActive ? '#FFFFFF' : textMain
        ctx.font = '800 26px system-ui, sans-serif'
        ctx.fillText(nodes[i], cardX + 26, y + 76, cardW - 52)
      }
      const pillActive = activeIdx === 3
      roundRect(ctx, cardX, 594, cardW, 70, 35)
      ctx.fillStyle = pillActive ? gold : dark ? '#162E50' : '#EFF6FF'
      ctx.fill()
      ctx.strokeStyle = gold
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.fillStyle = pillActive ? '#0B192C' : dark ? '#FCD34D' : blue
      ctx.font = '800 20px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(nodes[3], W / 2, 636, cardW - 44)
      break
    }
  }

  // Editable Footer Line
  ctx.fillStyle = textSub
  ctx.font = '600 16px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(footerText.trim(), W / 2, H - 46, W - 56)

  // Permanent Sleek Brand Watermark (always present on exported GIFs)
  ctx.fillStyle = dark ? 'rgba(148,163,184,0.72)' : 'rgba(71,85,105,0.72)'
  ctx.font = '700 12px ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.fillText('marveldevelops.com/tools/motion-studio', W / 2, H - 18, W - 40)

  ctx.restore()

  // Opening Hook FX overlay (first ~15-22% of each 4s loop)
  if (hookEffect === 'flash' && t < 0.18) {
    const p = t / 0.18
    const sweepX = -W * 0.4 + p * (W * 1.8)
    ctx.save()
    ctx.globalAlpha = (1 - p * 0.45) * 0.42
    ctx.fillStyle = '#FCD34D'
    ctx.beginPath()
    ctx.moveTo(sweepX, 0)
    ctx.lineTo(sweepX + 120, 0)
    ctx.lineTo(sweepX - 80, H)
    ctx.lineTo(sweepX - 200, H)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.moveTo(sweepX + 40, 0)
    ctx.lineTo(sweepX + 82, 0)
    ctx.lineTo(sweepX - 118, H)
    ctx.lineTo(sweepX - 160, H)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  } else if (hookEffect === 'glitch' && t < 0.14) {
    const p = t / 0.14
    const alpha = (1 - p) * 0.6
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.fillStyle = '#38BDF8'
    ctx.fillRect(0, H * (0.18 + Math.sin(t * 170) * 0.06), W, 8)
    ctx.fillRect(W * 0.15, H * (0.62 + Math.cos(t * 190) * 0.05), W * 0.7, 6)
    ctx.fillStyle = '#F59E0B'
    ctx.fillRect(0, H * (0.4 + Math.cos(t * 210) * 0.07), W * 0.85, 10)
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    for (let sy = 0; sy < H; sy += 24) {
      ctx.fillRect(0, sy, W, 2)
    }
    ctx.restore()
  } else if (hookEffect === 'shutter' && t < 0.15) {
    const p = t / 0.15
    const barH = (H / 2) * (1 - p * p)
    ctx.save()
    ctx.fillStyle = '#0B192C'
    ctx.fillRect(0, 0, W, barH)
    ctx.fillRect(0, H - barH, W, barH)
    ctx.fillStyle = '#F59E0B'
    ctx.fillRect(0, barH - 4, W, 4)
    ctx.fillRect(0, H - barH, W, 4)
    ctx.restore()
  } else if (hookEffect === 'shockwave' && t < 0.22) {
    const p = t / 0.22
    const r = 30 + p * Math.max(W, H) * 0.72
    ctx.save()
    ctx.globalAlpha = 1 - p
    ctx.strokeStyle = '#3B82F6'
    ctx.lineWidth = Math.max(2, 14 * (1 - p))
    ctx.beginPath()
    ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = '#F59E0B'
    ctx.lineWidth = Math.max(1.5, 7 * (1 - p))
    ctx.beginPath()
    ctx.arc(W / 2, H / 2, r * 0.78, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
  }
}
