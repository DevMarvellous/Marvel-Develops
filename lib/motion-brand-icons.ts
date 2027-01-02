/**
 * Real Official Brand SVG Logo Loader & Canvas Renderer.
 * Loads authentic vector logos from /brand-logos/*.svg (zero fake shapes or CORS issues),
 * caches them in memory, and renders them onto crisp rounded white badges so every icon
 * pops cleanly on both Dark Navy and Light themes inside GIF89a exports.
 */

interface BrandLogoRule {
  id: string
  match: RegExp
  src: string
  circular?: boolean
}

export const BRAND_LOGO_RULES: BrandLogoRule[] = [
  { id: 'human', match: /\b(human|you|creator|founder|user|marvel|me)\b/i, src: '/marvel-ai-pixel.jpg', circular: true },
  { id: 'antigravity', match: /\bantigravity\b/i, src: '/brand-logos/antigravity.svg' },
  { id: 'nanobanana', match: /\bnano\s*banana\b/i, src: '/brand-logos/nanobanana.svg' },
  { id: 'notebooklm', match: /\bnotebook\s*lm\b/i, src: '/brand-logos/notebooklm.svg' },
  { id: 'flow', match: /\bgoogle\s*flow\b|\bflow\b/i, src: '/brand-logos/flow.svg' },
  { id: 'gemini', match: /\bgemini\b/i, src: '/brand-logos/gemini.svg' },
  { id: 'chatgpt', match: /\bchatgpt\b|\bopenai\b|\bgpt\b/i, src: '/brand-logos/chatgpt.svg' },
  { id: 'claude', match: /\bclaude\b/i, src: '/brand-logos/claude.svg' },
  { id: 'anthropic', match: /\banthropic\b/i, src: '/brand-logos/anthropic.svg' },
  { id: 'perplexity', match: /\bperplexity\b/i, src: '/brand-logos/perplexity.svg' },
  { id: 'groq', match: /\bgroq\b/i, src: '/brand-logos/groq.svg' },
  { id: 'sheets', match: /\bgoogle\s*sheets\b|\bsheets\b/i, src: '/brand-logos/sheets.svg' },
  { id: 'drive', match: /\bgoogle\s*drive\b|\bdrive\b/i, src: '/brand-logos/drive.svg' },
  { id: 'gmail', match: /\bgmail\b|\bemail\b/i, src: '/brand-logos/gmail.svg' },
  { id: 'google', match: /\bgoogle\b/i, src: '/brand-logos/google.svg' },
  { id: 'bing', match: /\bbing\b|\bindexnow\b/i, src: '/brand-logos/bing.svg' },
  { id: 'linkedin', match: /\blinkedin\b/i, src: '/brand-logos/linkedin.svg' },
  { id: 'whatsapp', match: /\bwhatsapp\b/i, src: '/brand-logos/whatsapp.svg' },
  { id: 'instagram', match: /\binstagram\b|\breels\b/i, src: '/brand-logos/instagram.svg' },
  { id: 'substack', match: /\bsubstack\b/i, src: '/brand-logos/substack.svg' },
  { id: 'youtube', match: /\byoutube\b|\bshorts\b/i, src: '/brand-logos/youtube.svg' },
  { id: 'tiktok', match: /\btiktok\b/i, src: '/brand-logos/tiktok.svg' },
  { id: 'meta', match: /\bmeta\b|\bfacebook\b/i, src: '/brand-logos/meta.svg' },
  { id: 'x', match: /\b(x|twitter)\b/i, src: '/brand-logos/x.svg' },
  { id: 'vscode', match: /\bvs\s*code\b|\bvscode\b/i, src: '/brand-logos/vscode.svg' },
  { id: 'nextjs', match: /\bnext\.?js\b/i, src: '/brand-logos/nextjs.svg' },
  { id: 'vercel', match: /\bvercel\b/i, src: '/brand-logos/vercel.svg' },
  { id: 'github', match: /\bgithub\b/i, src: '/brand-logos/github.svg' },
  { id: 'n8n', match: /\bn8n\b/i, src: '/brand-logos/n8n.svg' },
  { id: 'make', match: /\bmake(\.com)?\b/i, src: '/brand-logos/make.svg' },
  { id: 'zapier', match: /\bzapier\b/i, src: '/brand-logos/zapier.svg' },
  { id: 'resend', match: /\bresend\b/i, src: '/brand-logos/resend.svg' },
  { id: 'brevo', match: /\bbrevo\b/i, src: '/brand-logos/brevo.svg' },
  { id: 'canva', match: /\bcanva\b/i, src: '/brand-logos/canva.svg' },
  { id: 'cloudflare', match: /\bcloudflare\b/i, src: '/brand-logos/cloudflare.svg' },
  { id: 'figma', match: /\bfigma\b/i, src: '/brand-logos/figma.svg' },
  { id: 'notion', match: /\bnotion\b/i, src: '/brand-logos/notion.svg' },
  { id: 'supabase', match: /\bsupabase\b/i, src: '/brand-logos/supabase.svg' },
  { id: 'slack', match: /\bslack\b/i, src: '/brand-logos/slack.svg' },
  { id: 'stripe', match: /\bstripe\b/i, src: '/brand-logos/stripe.svg' },
  { id: 'python', match: /\bpython\b/i, src: '/brand-logos/python.svg' },
  { id: 'discord', match: /\bdiscord\b/i, src: '/brand-logos/discord.svg' },
  { id: 'ffmpeg', match: /\bffmpeg\b/i, src: '/brand-logos/ffmpeg.svg' },
]

export const SUPPORTED_LOGO_HINT =
  'You / Human / Marvel (Pixel Face), Google, Gemini, Antigravity, Flow, Nano Banana, NotebookLM, ChatGPT, Claude, Perplexity, Groq, Bing, Sheets, Drive, Gmail, LinkedIn, X, Instagram, Substack, WhatsApp, YouTube, TikTok, Vercel, GitHub, VS Code, Next.js, n8n, Make, Zapier, Resend, Brevo, Canva, Cloudflare, Figma, Notion, Supabase, Slack, Stripe, Python, Discord, FFmpeg'

const imageCache = new Map<string, HTMLImageElement>()
let preloadPromise: Promise<void> | null = null

export function findBrandLogo(label: string): BrandLogoRule | null {
  for (const rule of BRAND_LOGO_RULES) {
    if (rule.match.test(label)) return rule
  }
  return null
}

/**
 * Preloads all 42 official brand SVGs once in the browser so Canvas previews and
 * GIF89a exports always render authentic, razor-sharp vector logos with zero flicker.
 */
export function preloadBrandLogos(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()
  if (preloadPromise) return preloadPromise

  preloadPromise = Promise.all(
    BRAND_LOGO_RULES.map(
      (rule) =>
        new Promise<void>((resolve) => {
          if (imageCache.has(rule.id)) {
            resolve()
            return
          }
          const img = new window.Image()
          img.decoding = 'async'
          img.onload = () => {
            imageCache.set(rule.id, img)
            resolve()
          }
          img.onerror = () => resolve()
          img.src = rule.src
        })
    )
  ).then(() => undefined)

  return preloadPromise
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
 * Draws a crisp centered official brand SVG logo inside a rounded white badge at (cx, cy).
 * Falls back cleanly to monochrome initials only when a label isn't a recognized brand.
 */
export function drawBrandIcon(
  ctx: CanvasRenderingContext2D,
  label: string,
  cx: number,
  cy: number,
  size = 40,
  fallbackText?: string
) {
  const rule = findBrandLogo(label)
  const half = size / 2
  const x = cx - half
  const y = cy - half
  const radius = Math.round(size * 0.26)

  ctx.save()

  if (rule) {
    const img = imageCache.get(rule.id)

    if (rule.circular) {
      ctx.beginPath()
      ctx.arc(cx, cy, half, 0, Math.PI * 2)
      ctx.fillStyle = '#0B192C'
      ctx.fill()
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(cx, cy, half - 1.5, 0, Math.PI * 2)
        ctx.clip()
        const natW = img.naturalWidth || 1
        const natH = img.naturalHeight || 1
        const scale = Math.max(size / natW, size / natH)
        const dw = natW * scale
        const dh = natH * scale
        ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh)
        ctx.restore()
      }
      ctx.beginPath()
      ctx.arc(cx, cy, half - 1, 0, Math.PI * 2)
      ctx.strokeStyle = '#F59E0B'
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.restore()
      return
    }

    // High-contrast white pill badge so dark and multi-color logos pop on dark & light themes
    drawRoundedBox(ctx, x, y, size, radius)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    if (img && img.complete && img.naturalWidth > 0) {
      const pad = Math.round(size * 0.17)
      const box = size - pad * 2
      const natW = img.naturalWidth || 1
      const natH = img.naturalHeight || 1
      const scale = Math.min(box / natW, box / natH)
      const dw = natW * scale
      const dh = natH * scale
      ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh)
      ctx.restore()
      return
    }
  }

  // Fallback monochrome badge for generic labels (e.g., "Plan", "Verify", "01")
  drawRoundedBox(ctx, x, y, size, radius)
  ctx.fillStyle = '#1E3A8A'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.fillStyle = '#FFFFFF'
  ctx.font = `800 ${Math.round(size * 0.38)}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(fallbackText || label.slice(0, 2).toUpperCase(), cx, cy + 1, size - 8)

  ctx.restore()
}

/**
 * Convenience helper to render Marvellous's circular pixelated AI face avatar.
 */
export function drawHumanAvatar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size = 44
) {
  drawBrandIcon(ctx, 'Human', cx, cy, size)
}
