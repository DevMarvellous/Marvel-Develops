/**
 * Crisp Vector Brand Icon Badges drawn directly onto HTML5 Canvas.
 * Zero external image fetches, zero CORS issues, razor-sharp in < 5 MB GIF89a exports.
 */

export interface BrandIconSpec {
  id: string
  bg: string
  fg: string
  accent?: string
  glyph: string
  shape?: 'spark' | 'grid' | 'bolt' | 'triangle' | 'play' | 'camera' | 'orbit' | 'banana' | 'waves' | 'bookmark' | 'chat' | 'nodes' | 'compass' | 'text'
}

const BRAND_RULES: { match: RegExp; spec: BrandIconSpec }[] = [
  { match: /\bantigravity\b/i, spec: { id: 'antigravity', bg: '#1D4ED8', fg: '#FFFFFF', accent: '#FCD34D', glyph: 'AG', shape: 'orbit' } },
  { match: /\bnano\s*banana\b/i, spec: { id: 'nanobanana', bg: '#F59E0B', fg: '#0B192C', accent: '#FEF08A', glyph: 'NB', shape: 'banana' } },
  { match: /\bgoogle\s*flow\b|\bflow\b/i, spec: { id: 'flow', bg: '#2563EB', fg: '#FFFFFF', accent: '#93C5FD', glyph: 'FL', shape: 'waves' } },
  { match: /\bnotebook\s*lm\b/i, spec: { id: 'notebooklm', bg: '#0F172A', fg: '#60A5FA', accent: '#FFFFFF', glyph: 'NL', shape: 'waves' } },
  { match: /\bgemini\b/i, spec: { id: 'gemini', bg: '#1D4ED8', fg: '#FFFFFF', accent: '#93C5FD', glyph: '✦', shape: 'spark' } },
  { match: /\bchatgpt\b|\bopenai\b/i, spec: { id: 'chatgpt', bg: '#10A37F', fg: '#FFFFFF', glyph: 'AI', shape: 'orbit' } },
  { match: /\bclaude\b|\banthropic\b/i, spec: { id: 'claude', bg: '#D97757', fg: '#FFFFFF', glyph: 'C', shape: 'spark' } },
  { match: /\bperplexity\b/i, spec: { id: 'perplexity', bg: '#0D9488', fg: '#FFFFFF', glyph: 'P', shape: 'compass' } },
  { match: /\bgroq\b/i, spec: { id: 'groq', bg: '#EA580C', fg: '#FFFFFF', glyph: '⚡', shape: 'bolt' } },
  { match: /\bgoogle\s*sheets\b|\bsheets\b/i, spec: { id: 'sheets', bg: '#0F9D58', fg: '#FFFFFF', glyph: 'GS', shape: 'grid' } },
  { match: /\bgoogle\b/i, spec: { id: 'google', bg: '#FFFFFF', fg: '#1D4ED8', accent: '#EA4335', glyph: 'G', shape: 'text' } },
  { match: /\bbing\b|\bindexnow\b/i, spec: { id: 'bing', bg: '#0284C7', fg: '#FFFFFF', glyph: 'b', shape: 'text' } },
  { match: /\bwhatsapp\b/i, spec: { id: 'whatsapp', bg: '#16A34A', fg: '#FFFFFF', glyph: 'WA', shape: 'chat' } },
  { match: /\binstagram\b|\breels\b/i, spec: { id: 'instagram', bg: '#DB2777', fg: '#FFFFFF', accent: '#FCD34D', glyph: 'IG', shape: 'camera' } },
  { match: /\blinkedin\b/i, spec: { id: 'linkedin', bg: '#0A66C2', fg: '#FFFFFF', glyph: 'in', shape: 'text' } },
  { match: /\bsubstack\b/i, spec: { id: 'substack', bg: '#FF6719', fg: '#FFFFFF', glyph: 'S', shape: 'bookmark' } },
  { match: /\byoutube\b|\bshorts\b/i, spec: { id: 'youtube', bg: '#DC2626', fg: '#FFFFFF', glyph: 'YT', shape: 'play' } },
  { match: /\btiktok\b/i, spec: { id: 'tiktok', bg: '#09090B', fg: '#2DD4BF', accent: '#F43F5E', glyph: 'TT', shape: 'play' } },
  { match: /\b(x|twitter)\b/i, spec: { id: 'x', bg: '#09090B', fg: '#FFFFFF', glyph: '𝕏', shape: 'text' } },
  { match: /\bvercel\b/i, spec: { id: 'vercel', bg: '#09090B', fg: '#FFFFFF', glyph: '▲', shape: 'triangle' } },
  { match: /\bgithub\b/i, spec: { id: 'github', bg: '#18181B', fg: '#FFFFFF', glyph: 'GH', shape: 'text' } },
  { match: /\bvs\s*code\b|\bcode\b/i, spec: { id: 'vscode', bg: '#007ACC', fg: '#FFFFFF', glyph: '</>', shape: 'text' } },
  { match: /\bn8n\b|\bmake\b|\bworkflow\b/i, spec: { id: 'n8n', bg: '#EA4B71', fg: '#FFFFFF', glyph: 'n8n', shape: 'nodes' } },
  { match: /\bgmail\b|\bemail\b|\bresend\b|\bbrevo\b/i, spec: { id: 'email', bg: '#EF4444', fg: '#FFFFFF', glyph: '@', shape: 'text' } },
  { match: /\bcanva\b/i, spec: { id: 'canva', bg: '#06B6D4', fg: '#FFFFFF', glyph: 'Cv', shape: 'text' } },
  { match: /\bcapcut\b|\bkling\b|\bveo\b|\bffmpeg\b/i, spec: { id: 'video', bg: '#7C3AED', fg: '#FFFFFF', glyph: '▶', shape: 'play' } },
  { match: /\bcloudflare\b|\bseo\b|\bwebsite\b|\bsite\b/i, spec: { id: 'web', bg: '#F97316', fg: '#FFFFFF', glyph: 'W', shape: 'compass' } },
]

export function detectBrandIcon(label: string): BrandIconSpec | null {
  for (const rule of BRAND_RULES) {
    if (rule.match.test(label)) return rule.spec
  }
  return null
}

function drawRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + size, y, x + size, y + size, r)
  ctx.arcTo(x + size, y + size, x, y + size, r)
  ctx.arcTo(x, y + size, x, y, r)
  ctx.arcTo(x, y, x + size, y, r)
  ctx.closePath()
}

/**
 * Draws a crisp centered brand icon badge at (cx, cy) with side length `size`.
 */
export function drawBrandIcon(
  ctx: CanvasRenderingContext2D,
  label: string,
  cx: number,
  cy: number,
  size = 36,
  fallbackText?: string
) {
  const spec = detectBrandIcon(label)
  const half = size / 2
  const x = cx - half
  const y = cy - half

  ctx.save()
  drawRoundedBox(ctx, x, y, size, Math.round(size * 0.28))
  ctx.fillStyle = spec ? spec.bg : '#1E3A8A'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  if (!spec) {
    ctx.fillStyle = '#FFFFFF'
    ctx.font = `800 ${Math.round(size * 0.4)}px system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(fallbackText || label.slice(0, 2).toUpperCase(), cx, cy + 1, size - 6)
    ctx.restore()
    return
  }

  ctx.fillStyle = spec.fg
  ctx.strokeStyle = spec.fg
  ctx.lineWidth = Math.max(2, size * 0.07)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const s = size * 0.28

  switch (spec.shape) {
    case 'spark': {
      // 4-point AI star (Gemini / Claude)
      ctx.beginPath()
      ctx.moveTo(cx, cy - s * 1.15)
      ctx.quadraticCurveTo(cx, cy, cx + s * 1.15, cy)
      ctx.quadraticCurveTo(cx, cy, cx, cy + s * 1.15)
      ctx.quadraticCurveTo(cx, cy, cx - s * 1.15, cy)
      ctx.quadraticCurveTo(cx, cy, cx, cy - s * 1.15)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'grid': {
      // Google Sheets table grid
      const g = s * 0.9
      ctx.strokeRect(cx - g, cy - g, g * 2, g * 2)
      ctx.beginPath()
      ctx.moveTo(cx - g, cy - g * 0.25)
      ctx.lineTo(cx + g, cy - g * 0.25)
      ctx.moveTo(cx - g * 0.15, cy - g * 0.25)
      ctx.lineTo(cx - g * 0.15, cy + g)
      ctx.stroke()
      break
    }
    case 'bolt': {
      // Groq lightning bolt
      ctx.beginPath()
      ctx.moveTo(cx + s * 0.2, cy - s * 1.1)
      ctx.lineTo(cx - s * 0.7, cy + s * 0.1)
      ctx.lineTo(cx + s * 0.05, cy + s * 0.1)
      ctx.lineTo(cx - s * 0.2, cy + s * 1.1)
      ctx.lineTo(cx + s * 0.75, cy - s * 0.15)
      ctx.lineTo(cx - s * 0.05, cy - s * 0.15)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'triangle': {
      ctx.beginPath()
      ctx.moveTo(cx, cy - s)
      ctx.lineTo(cx + s * 1.05, cy + s * 0.85)
      ctx.lineTo(cx - s * 1.05, cy + s * 0.85)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'play': {
      ctx.beginPath()
      ctx.moveTo(cx - s * 0.55, cy - s * 0.85)
      ctx.lineTo(cx + s * 0.9, cy)
      ctx.lineTo(cx - s * 0.55, cy + s * 0.85)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'camera': {
      const g = s * 0.95
      drawRoundedBox(ctx, cx - g, cy - g, g * 2, g * 0.45)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(cx, cy, s * 0.42, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(cx + g * 0.55, cy - g * 0.55, s * 0.14, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'orbit': {
      // Antigravity / ChatGPT orbital ring + core
      ctx.beginPath()
      ctx.ellipse(cx, cy, s * 1.1, s * 0.52, -0.5, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(cx, cy, s * 1.1, s * 0.52, 0.9, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = spec.accent || spec.fg
      ctx.beginPath()
      ctx.arc(cx, cy, s * 0.28, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'banana': {
      // Crisp crescent banana icon for Nano Banana
      ctx.beginPath()
      ctx.arc(cx + s * 0.15, cy - s * 0.15, s * 0.95, 0.45, Math.PI * 0.95)
      ctx.lineWidth = Math.max(3, size * 0.14)
      ctx.stroke()
      break
    }
    case 'waves': {
      // Flow / NotebookLM smooth bars
      const bars = [0.55, 1.0, 0.72, 0.9]
      const bw = s * 0.32
      bars.forEach((h, i) => {
        const bx = cx - s * 0.95 + i * (s * 0.62)
        const bh = s * 1.7 * h
        ctx.fillRect(bx, cy - bh / 2, bw, bh)
      })
      break
    }
    case 'bookmark': {
      // Substack bookmark bars
      ctx.fillRect(cx - s * 0.8, cy - s * 0.95, s * 1.6, s * 0.28)
      ctx.fillRect(cx - s * 0.8, cy - s * 0.45, s * 1.6, s * 0.28)
      ctx.beginPath()
      ctx.moveTo(cx - s * 0.8, cy + s * 0.05)
      ctx.lineTo(cx + s * 0.8, cy + s * 0.05)
      ctx.lineTo(cx + s * 0.8, cy + s * 1.05)
      ctx.lineTo(cx, cy + s * 0.55)
      ctx.lineTo(cx - s * 0.8, cy + s * 1.05)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'chat': {
      // WhatsApp bubble
      ctx.beginPath()
      ctx.arc(cx, cy - s * 0.08, s * 0.88, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx - s * 0.65, cy + s * 0.55)
      ctx.lineTo(cx - s * 0.95, cy + s * 0.98)
      ctx.lineTo(cx - s * 0.2, cy + s * 0.78)
      ctx.fill()
      break
    }
    case 'nodes': {
      // n8n connected nodes
      ctx.beginPath()
      ctx.moveTo(cx - s * 0.75, cy)
      ctx.lineTo(cx + s * 0.75, cy - s * 0.55)
      ctx.moveTo(cx - s * 0.75, cy)
      ctx.lineTo(cx + s * 0.75, cy + s * 0.55)
      ctx.stroke()
      ;[
        [cx - s * 0.75, cy],
        [cx + s * 0.75, cy - s * 0.55],
        [cx + s * 0.75, cy + s * 0.55],
      ].forEach(([nx, ny]) => {
        ctx.beginPath()
        ctx.arc(nx, ny, s * 0.28, 0, Math.PI * 2)
        ctx.fill()
      })
      break
    }
    case 'compass': {
      // Perplexity / Web compass diamond
      ctx.beginPath()
      ctx.arc(cx, cy, s * 0.95, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx, cy - s * 0.7)
      ctx.lineTo(cx + s * 0.35, cy)
      ctx.lineTo(cx, cy + s * 0.7)
      ctx.lineTo(cx - s * 0.35, cy)
      ctx.closePath()
      ctx.fill()
      break
    }
    default: {
      ctx.font = `900 ${Math.round(size * (spec.glyph.length > 2 ? 0.34 : 0.48))}px system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(spec.glyph, cx, cy + 1, size - 6)
      break
    }
  }

  ctx.restore()
}
