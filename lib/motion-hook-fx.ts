/**
 * Modular Opening Hook FX for Marvel Develops Motion Studio.
 * Deterministic, zero-dependency HTML5 Canvas pre-frame transforms and
 * post-frame editorial overlays timed for the first ~14–22% of a loop.
 */

export type HookEffect =
  | 'flash'
  | 'glitch'
  | 'shutter'
  | 'shockwave'
  | 'zoom-burst'
  | 'matrix-rain'
  | 'prism-wipe'
  | 'neon-pulse'
  | 'type-snap'
  | 'iris-open'
  | 'none'

export interface HookEffectOption {
  value: HookEffect
  label: string
}

export const HOOK_EFFECT_OPTIONS: HookEffectOption[] = [
  { value: 'flash', label: 'Flash Sweep' },
  { value: 'glitch', label: 'RGB Glitch' },
  { value: 'shutter', label: 'Cinema Shutter' },
  { value: 'shockwave', label: 'Shockwave' },
  { value: 'zoom-burst', label: 'Zoom Burst' },
  { value: 'matrix-rain', label: 'Matrix Rain' },
  { value: 'prism-wipe', label: 'Prism Wipe' },
  { value: 'neon-pulse', label: 'Neon Frame' },
  { value: 'type-snap', label: 'Type Snap' },
  { value: 'iris-open', label: 'Iris Open' },
  { value: 'none', label: 'None' },
]

const MATRIX_GLYPHS = ['0', '1', '{', '}', '/', '>', '+', '=', '0', '1'] as const

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function easeOutCubic(p: number): number {
  const k = 1 - clamp01(p)
  return 1 - k * k * k
}

function easeOutExpo(p: number): number {
  const c = clamp01(p)
  return c === 1 ? 1 : 1 - Math.pow(2, -10 * c)
}

function easeInOutCubic(p: number): number {
  const c = clamp01(p)
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}

/** Deterministic pseudo-random value in [0, 1) for flicker-free loop exports. */
function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function applyCenteredScale(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  scale: number
): void {
  ctx.translate(W / 2, H / 2)
  ctx.scale(scale, scale)
  ctx.translate(-W / 2, -H / 2)
}

/**
 * Applies subtle pre-draw canvas transforms (zoom-settle, horizontal glitch
 * jitter, glide, or snap) during the opening ~14–18% of `t` in `[0, 1)`.
 *
 * Caller must wrap the frame draw in `ctx.save()` / `ctx.restore()`.
 */
export function applyPreFrameHook(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  hookEffect: HookEffect
): void {
  if (hookEffect === 'none' || t < 0 || t >= 1) return

  switch (hookEffect) {
    case 'flash': {
      const dur = 0.18
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.032)
      break
    }
    case 'glitch': {
      const dur = 0.15
      if (t >= dur) return
      const p = t / dur
      const decay = 1 - p
      const shiftX = Math.sin(t * 260) * 7.5 * decay
      const snapStep = Math.floor(t * 140)
      const jitterY = hash01(snapStep + 3) > 0.72 ? (hash01(snapStep + 11) - 0.5) * 4 * decay : 0
      ctx.translate(shiftX, jitterY)
      break
    }
    case 'shutter': {
      const dur = 0.16
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.028)
      break
    }
    case 'shockwave': {
      const dur = 0.18
      if (t >= dur) return
      const p = t / dur
      const punch = Math.sin(p * Math.PI) * 0.024 * (1 - p)
      applyCenteredScale(ctx, W, H, 1 + punch)
      break
    }
    case 'zoom-burst': {
      const dur = 0.16
      if (t >= dur) return
      const e = easeOutExpo(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.065)
      break
    }
    case 'matrix-rain': {
      const dur = 0.14
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.018)
      break
    }
    case 'prism-wipe': {
      const dur = 0.16
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      ctx.translate((1 - e) * 14, (1 - e) * -8)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.022)
      break
    }
    case 'neon-pulse': {
      const dur = 0.16
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.02)
      break
    }
    case 'type-snap': {
      const dur = 0.14
      if (t >= dur) return
      const e = easeOutExpo(t / dur)
      ctx.translate(0, (1 - e) * 12)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.022)
      break
    }
    case 'iris-open': {
      const dur = 0.18
      if (t >= dur) return
      const e = easeOutCubic(t / dur)
      applyCenteredScale(ctx, W, H, 1 + (1 - e) * 0.05)
      break
    }
  }
}

/**
 * Draws vivid, clean, editorial opening hook overlays during `t < 0.16..0.22`.
 * Always restores canvas state cleanly after drawing.
 */
export function applyPostFrameHook(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  hookEffect: HookEffect
): void {
  if (hookEffect === 'none' || t < 0 || t >= 1) return

  switch (hookEffect) {
    case 'flash': {
      const dur = 0.18
      if (t >= dur) return
      const p = t / dur
      const sweepP = easeOutCubic(p)
      const sweepX = -W * 0.35 + sweepP * (W * 1.85)
      const skew = H * 0.28

      ctx.save()
      // Brief clean white pop on frame entry
      if (p < 0.28) {
        ctx.fillStyle = `rgba(255,255,255,${(1 - p / 0.28) * 0.16})`
        ctx.fillRect(0, 0, W, H)
      }

      // Soft cobalt outer wash
      ctx.globalAlpha = (1 - p * 0.55) * 0.22
      ctx.fillStyle = '#38BDF8'
      ctx.beginPath()
      ctx.moveTo(sweepX - 38, 0)
      ctx.lineTo(sweepX + 168, 0)
      ctx.lineTo(sweepX + 168 - skew, H)
      ctx.lineTo(sweepX - 38 - skew, H)
      ctx.closePath()
      ctx.fill()

      // Warm gold beam
      ctx.globalAlpha = (1 - p * 0.45) * 0.44
      ctx.fillStyle = '#FCD34D'
      ctx.beginPath()
      ctx.moveTo(sweepX, 0)
      ctx.lineTo(sweepX + 122, 0)
      ctx.lineTo(sweepX + 122 - skew, H)
      ctx.lineTo(sweepX - skew, H)
      ctx.closePath()
      ctx.fill()

      // Crisp specular white core
      ctx.globalAlpha = (1 - p * 0.4) * 0.72
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.moveTo(sweepX + 42, 0)
      ctx.lineTo(sweepX + 82, 0)
      ctx.lineTo(sweepX + 82 - skew, H)
      ctx.lineTo(sweepX + 42 - skew, H)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
      break
    }

    case 'glitch': {
      const dur = 0.16
      if (t >= dur) return
      const p = t / dur
      const alpha = (1 - p) * 0.68
      const step = Math.floor(t * 160)

      ctx.save()
      // Subtle horizontal scanlines
      ctx.globalAlpha = (1 - p) * 0.14
      ctx.fillStyle = '#FFFFFF'
      for (let sy = 0; sy < H; sy += 18) {
        ctx.fillRect(0, sy, W, 1.5)
      }

      // Deterministic RGB offset slices
      const bars = [
        { y: H * (0.14 + Math.sin(t * 170) * 0.05), h: 9, x: -12, w: W * 0.78, color: '#38BDF8' },
        { y: H * (0.31 + Math.cos(t * 210) * 0.06), h: 12, x: W * 0.12, w: W * 0.88, color: '#F59E0B' },
        { y: H * (0.52 + Math.sin(t * 195) * 0.05), h: 6, x: 0, w: W * 0.66, color: '#3B82F6' },
        { y: H * (0.68 + Math.cos(t * 185) * 0.05), h: 10, x: W * 0.2, w: W * 0.72, color: '#38BDF8' },
        { y: H * (0.82 + Math.sin(t * 225) * 0.04), h: 5, x: W * 0.06, w: W * 0.54, color: '#F43F5E' },
      ]

      for (let i = 0; i < bars.length; i++) {
        const b = bars[i]
        const jx = (hash01(step * 7 + i * 13) - 0.5) * 32 * (1 - p)
        // Cyan/Red split ghost
        ctx.globalAlpha = alpha * 0.45
        ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#F43F5E'
        ctx.fillRect(b.x + jx - 8, b.y, b.w, b.h)
        // Primary crisp bar
        ctx.globalAlpha = alpha * 0.82
        ctx.fillStyle = b.color
        ctx.fillRect(b.x + jx, b.y, b.w, b.h)
      }

      // Single crisp white flash tear
      const tearY = H * (0.2 + hash01(step + 29) * 0.55)
      ctx.globalAlpha = (1 - p) * 0.5
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, tearY, W, 2.5)
      ctx.restore()
      break
    }

    case 'shutter': {
      const dur = 0.17
      if (t >= dur) return
      const p = t / dur
      const open = easeInOutCubic(p)
      const bladeH = (H / 2) * (1 - open)

      ctx.save()
      ctx.fillStyle = '#0B192C'
      ctx.fillRect(0, 0, W, bladeH)
      ctx.fillRect(0, H - bladeH, W, bladeH)

      // Subtle cobalt bevel line
      ctx.fillStyle = 'rgba(59,130,246,0.55)'
      ctx.fillRect(0, Math.max(0, bladeH - 8), W, 8)
      ctx.fillRect(0, H - bladeH, W, 8)

      // Crisp gold inner cinema trim
      ctx.fillStyle = '#F59E0B'
      ctx.fillRect(0, Math.max(0, bladeH - 3.5), W, 3.5)
      ctx.fillRect(0, H - bladeH, W, 3.5)

      // Initial center light seam glint
      if (p < 0.32) {
        const glint = 1 - p / 0.32
        ctx.globalAlpha = glint * 0.78
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(W * (0.5 - 0.45 * open), H / 2 - 1.5, W * 0.9 * open + 16, 3)
      }
      ctx.restore()
      break
    }

    case 'shockwave': {
      const dur = 0.22
      if (t >= dur) return
      const p = t / dur
      const ep = easeOutCubic(p)
      const cx = W / 2
      const cy = H / 2
      const maxR = Math.hypot(cx, cy) * 1.05
      const rOuter = 26 + ep * maxR

      ctx.save()
      // Soft radial core burst
      if (p < 0.55) {
        const glowA = (1 - p / 0.55) * 0.28
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rOuter * 0.52)
        grad.addColorStop(0, `rgba(255,255,255,${glowA})`)
        grad.addColorStop(0.45, `rgba(59,130,246,${glowA * 0.6})`)
        grad.addColorStop(1, 'rgba(59,130,246,0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, rOuter * 0.52, 0, Math.PI * 2)
        ctx.fill()
      }

      // Outer cobalt wave
      ctx.globalAlpha = (1 - p) * 0.92
      ctx.strokeStyle = '#3B82F6'
      ctx.lineWidth = Math.max(2, 16 * (1 - p))
      ctx.beginPath()
      ctx.arc(cx, cy, rOuter, 0, Math.PI * 2)
      ctx.stroke()

      // Sharp cyan leading edge
      ctx.globalAlpha = (1 - p) * 0.72
      ctx.strokeStyle = '#38BDF8'
      ctx.lineWidth = Math.max(1, 5 * (1 - p))
      ctx.beginPath()
      ctx.arc(cx, cy, rOuter * 0.93, 0, Math.PI * 2)
      ctx.stroke()

      // Trailing gold energy ring
      ctx.globalAlpha = (1 - p) * 0.88
      ctx.strokeStyle = '#F59E0B'
      ctx.lineWidth = Math.max(1.5, 8 * (1 - p))
      ctx.beginPath()
      ctx.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
      break
    }

    case 'zoom-burst': {
      const dur = 0.18
      if (t >= dur) return
      const p = t / dur
      const fade = 1 - easeOutCubic(p)
      const cx = W / 2
      const cy = H / 2
      const outerR = Math.hypot(cx, cy) * 1.12
      const rayCount = 28

      ctx.save()
      // Subtle edge framing ring
      ctx.globalAlpha = fade * 0.24
      const vig = ctx.createRadialGradient(cx, cy, Math.min(W, H) * 0.28, cx, cy, outerR)
      vig.addColorStop(0, 'rgba(11,25,44,0)')
      vig.addColorStop(1, 'rgba(29,78,216,0.6)')
      ctx.fillStyle = vig
      ctx.fillRect(0, 0, W, H)

      // Tapered radial speed lines leaving center readable
      for (let i = 0; i < rayCount; i++) {
        const angle = (i / rayCount) * Math.PI * 2 + hash01(i + 5) * 0.08
        const innerBase = Math.min(W, H) * (0.28 + hash01(i * 3 + 1) * 0.14)
        const rStart = innerBase + easeOutExpo(p) * 90
        const rEnd = outerR
        const spread = (0.008 + hash01(i * 5 + 2) * 0.015) * (0.6 + fade * 0.6)

        ctx.globalAlpha = fade * (0.35 + hash01(i * 11) * 0.52)
        ctx.fillStyle = i % 5 === 0 ? '#F59E0B' : i % 3 === 0 ? '#FFFFFF' : '#38BDF8'
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(angle) * rStart, cy + Math.sin(angle) * rStart)
        ctx.lineTo(
          cx + Math.cos(angle - spread) * rEnd,
          cy + Math.sin(angle - spread) * rEnd
        )
        ctx.lineTo(
          cx + Math.cos(angle + spread) * rEnd,
          cy + Math.sin(angle + spread) * rEnd
        )
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()
      break
    }

    case 'matrix-rain': {
      const dur = 0.2
      if (t >= dur) return
      const p = t / dur
      const globalFade = p < 0.18 ? p / 0.18 : 1 - (p - 0.18) / 0.82
      const colStep = Math.max(30, W / 24)
      const cols = Math.floor(W / colStep)
      const rowStep = 22
      const trailLen = 8

      ctx.save()
      ctx.font = '700 15px ui-monospace, SFMono-Regular, Menlo, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (let c = 0; c <= cols; c++) {
        const x = c * colStep + colStep * 0.5
        const speed = 0.85 + hash01(c * 9 + 4) * 0.85
        const startOffset = hash01(c * 17 + 2) * H * 0.38
        const headY = -40 + p * speed * (H + 260) + startOffset
        // Lighter intensity near exact center to keep card headline legible
        const centerDist = Math.abs(x - W / 2) / (W / 2)
        const colWeight = 0.42 + centerDist * 0.58

        for (let k = 0; k < trailLen; k++) {
          const y = headY - k * rowStep
          if (y < -20 || y > H + 20) continue
          const trailFade = 1 - k / trailLen
          const glyphIdx = Math.floor(hash01(c * 31 + k * 7 + Math.floor(t * 28)) * MATRIX_GLYPHS.length)
          const glyph = MATRIX_GLYPHS[glyphIdx]

          ctx.globalAlpha = globalFade * colWeight * trailFade * (k === 0 ? 0.92 : 0.48)
          if (k === 0) {
            ctx.fillStyle = c % 4 === 0 ? '#FDE68A' : '#A7F3D0'
          } else if (c % 3 === 0) {
            ctx.fillStyle = '#38BDF8'
          } else {
            ctx.fillStyle = '#10B981'
          }
          ctx.fillText(glyph, x, y, colStep - 4)
        }
      }
      ctx.restore()
      break
    }

    case 'prism-wipe': {
      const dur = 0.2
      if (t >= dur) return
      const p = t / dur
      const sweep = easeOutCubic(p)
      const tailFade = p > 0.65 ? 1 - (p - 0.65) / 0.35 : 1
      const skew = H * 0.36
      const leadX = -W * 0.5 + sweep * (W * 2.05)

      const bands = [
        { offset: -170, width: 72, color: '#0B192C', alpha: 0.45 },
        { offset: -102, width: 64, color: '#1D4ED8', alpha: 0.72 },
        { offset: -40, width: 22, color: '#38BDF8', alpha: 0.78 },
        { offset: -18, width: 14, color: '#FFFFFF', alpha: 0.86 },
        { offset: -2, width: 46, color: '#F59E0B', alpha: 0.66 },
        { offset: 48, width: 18, color: '#FCD34D', alpha: 0.46 },
      ]

      ctx.save()
      for (let i = 0; i < bands.length; i++) {
        const b = bands[i]
        const x0 = leadX + b.offset
        ctx.globalAlpha = b.alpha * tailFade
        ctx.fillStyle = b.color
        ctx.beginPath()
        ctx.moveTo(x0, 0)
        ctx.lineTo(x0 + b.width, 0)
        ctx.lineTo(x0 + b.width - skew, H)
        ctx.lineTo(x0 - skew, H)
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()
      break
    }

    case 'neon-pulse': {
      const dur = 0.2
      if (t >= dur) return
      const p = t / dur
      const snapIn = easeOutExpo(Math.min(1, p * 1.45))
      const fadeOut = p < 0.22 ? p / 0.22 : 1 - (p - 0.22) / 0.78
      const inset = 16 + (1 - snapIn) * 28
      const arm = Math.min(W, H) * (0.1 + 0.05 * Math.sin(p * Math.PI))
      const pulse = 0.72 + Math.sin(p * Math.PI * 3) * 0.28

      const left = inset
      const top = inset
      const right = W - inset
      const bottom = H - inset

      ctx.save()
      // Subtle perimeter frame trace
      ctx.globalAlpha = fadeOut * 0.42
      ctx.strokeStyle = '#3B82F6'
      ctx.lineWidth = 2
      ctx.strokeRect(left, top, right - left, bottom - top)

      // Glowing corner brackets
      ctx.globalAlpha = fadeOut * pulse
      ctx.strokeStyle = '#38BDF8'
      ctx.lineWidth = 4.5
      ctx.lineCap = 'square'
      ctx.shadowColor = '#3B82F6'
      ctx.shadowBlur = 14

      ctx.beginPath()
      // Top-left
      ctx.moveTo(left, top + arm)
      ctx.lineTo(left, top)
      ctx.lineTo(left + arm, top)
      // Top-right
      ctx.moveTo(right - arm, top)
      ctx.lineTo(right, top)
      ctx.lineTo(right, top + arm)
      // Bottom-right
      ctx.moveTo(right, bottom - arm)
      ctx.lineTo(right, bottom)
      ctx.lineTo(right - arm, bottom)
      // Bottom-left
      ctx.moveTo(left + arm, bottom)
      ctx.lineTo(left, bottom)
      ctx.lineTo(left, bottom - arm)
      ctx.stroke()

      // Gold corner precision ticks
      ctx.shadowBlur = 0
      ctx.fillStyle = '#F59E0B'
      ctx.globalAlpha = fadeOut * 0.95
      const dot = 6
      ctx.fillRect(left - dot / 2, top - dot / 2, dot, dot)
      ctx.fillRect(right - dot / 2, top - dot / 2, dot, dot)
      ctx.fillRect(right - dot / 2, bottom - dot / 2, dot, dot)
      ctx.fillRect(left - dot / 2, bottom - dot / 2, dot, dot)
      ctx.restore()
      break
    }

    case 'type-snap': {
      const dur = 0.17
      if (t >= dur) return
      const p = t / dur
      const expand = easeOutExpo(Math.min(1, p * 1.6))
      const fade = 1 - Math.pow(p, 1.55)
      const cx = W / 2
      const halfSpan = (W * 0.44) * expand

      ctx.save()
      // Crisp headline band highlight flash
      ctx.globalAlpha = fade * 0.24
      ctx.fillStyle = '#1D4ED8'
      ctx.fillRect(cx - halfSpan, 82, halfSpan * 2, 54)

      // Upper and lower editorial snap rules
      ctx.globalAlpha = fade * 0.92
      ctx.fillStyle = '#F59E0B'
      ctx.fillRect(cx - halfSpan, 78, halfSpan * 2, 3.5)
      ctx.fillStyle = '#38BDF8'
      ctx.fillRect(cx - halfSpan, 138, halfSpan * 2, 3.5)

      // Side kinetic cursor caps racing outward
      ctx.fillStyle = '#FFFFFF'
      ctx.globalAlpha = fade * 0.96
      ctx.fillRect(cx - halfSpan - 3, 74, 5, 70)
      ctx.fillRect(cx + halfSpan - 2, 74, 5, 70)

      // Subtle mid-frame divider snap
      const midSpan = (W * 0.32) * expand
      ctx.globalAlpha = fade * 0.45
      ctx.fillStyle = '#F59E0B'
      ctx.fillRect(cx - midSpan, H - 68, midSpan * 2, 2.5)
      ctx.restore()
      break
    }

    case 'iris-open': {
      const dur = 0.2
      if (t >= dur) return
      const p = t / dur
      const open = easeInOutCubic(p)
      const cx = W / 2
      const cy = H / 2
      const maxR = Math.hypot(cx, cy) * 1.08
      const r = 18 + open * maxR

      ctx.save()
      // Navy iris aperture mask with circular cutout
      ctx.fillStyle = '#0B192C'
      ctx.beginPath()
      ctx.rect(0, 0, W, H)
      ctx.arc(cx, cy, r, 0, Math.PI * 2, true)
      ctx.fill('evenodd')

      // Outer cobalt halo ring
      ctx.globalAlpha = (1 - p * 0.5) * 0.85
      ctx.strokeStyle = '#3B82F6'
      ctx.lineWidth = Math.max(2, 10 * (1 - p * 0.6))
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.stroke()

      // Crisp gold inner aperture blade ring
      ctx.strokeStyle = '#F59E0B'
      ctx.lineWidth = Math.max(1.5, 4.5 * (1 - p * 0.55))
      ctx.beginPath()
      ctx.arc(cx, cy, Math.max(12, r - 6), 0, Math.PI * 2)
      ctx.stroke()

      // Rotating precision lens tick marks
      const ticks = 8
      ctx.globalAlpha = (1 - p) * 0.8
      ctx.strokeStyle = '#FCD34D'
      ctx.lineWidth = 2.5
      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2 + open * 0.45
        const r0 = Math.max(10, r - 18)
        const r1 = r + 10
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
        ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
        ctx.stroke()
      }
      ctx.restore()
      break
    }
  }
}
