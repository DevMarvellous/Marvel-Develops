// ============================================================================
// 1080x1350 (4:5 PORTRAIT) BRANDED CAROUSEL SLIDE SVG GENERATOR
//
// Renders crisp, agency-grade Marvel Develops slides directly from JSON data
// with automatic word wrapping, dark/light themes, stat cards, progress bar,
// and clean footer signature — exportable to 1080x1350 HD PNG or LinkedIn PDF
// right inside the browser on iPhone or Desktop (zero external packages).
// ============================================================================

import type { CarouselSlide } from './content-bank'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const words = text.trim().split(/\s+/)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length > maxCharsPerLine && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

const ACCENT_HEX = {
  blue: { main: '#2563EB', soft: '#3B82F6', lightText: '#93C5FD', bgAlpha: '0.18' },
  gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FCD34D', bgAlpha: '0.16' },
  emerald: { main: '#10B981', soft: '#34D399', lightText: '#6EE7B7', bgAlpha: '0.16' },
}

export function renderCarouselSlideSvg(
  slide: CarouselSlide,
  index: number,
  total: number
): string {
  const isDark = slide.theme !== 'light'
  const accent = ACCENT_HEX[slide.accent || 'blue']
  const bgStart = isDark ? '#0A0F1E' : '#F8FAFC'
  const bgEnd = isDark ? '#111C38' : '#FFFFFF'
  const textPrimary = isDark ? '#FFFFFF' : '#0A0F1E'
  const textMuted = isDark ? '#CBD5E1' : '#475569'
  const cardBg = isDark ? 'rgba(255,255,255,0.06)' : '#FFFFFF'
  const cardBorder = isDark ? 'rgba(255,255,255,0.14)' : '#E2E8F0'
  const gridStroke = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)'

  const progressWidth = Math.round(((index + 1) / total) * 936)
  const slideBadge = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  // Headline sizing & wrapping
  const isCoverOrCta = slide.kind === 'cover' || slide.kind === 'cta'
  const headlineSize = isCoverOrCta ? 72 : 58
  const headlineLineHeight = isCoverOrCta ? 84 : 70
  const headlineLines = wrapText(slide.headline, isCoverOrCta ? 20 : 24)

  let cursorY = isCoverOrCta ? 340 : 250

  const eyebrowMarkup = slide.eyebrow
    ? `
      <rect x="72" y="${cursorY - 82}" width="${Math.min(520, Math.max(220, slide.eyebrow.length * 14 + 52))}" height="46" rx="23" fill="${accent.main}" fill-opacity="${isDark ? accent.bgAlpha : '0.12'}" stroke="${accent.main}" stroke-opacity="0.45" stroke-width="1.5"/>
      <text x="98" y="${cursorY - 53}" fill="${isDark ? accent.lightText : accent.main}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" font-weight="700" letter-spacing="2">${escapeXml(slide.eyebrow.toUpperCase())}</text>
    `
    : ''

  const headlineMarkup = headlineLines
    .map((line, i) => {
      const y = cursorY + i * headlineLineHeight
      return `<text x="72" y="${y}" fill="${textPrimary}" font-family="'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${headlineSize}" font-weight="800" letter-spacing="-1.2">${escapeXml(line)}</text>`
    })
    .join('\n')

  cursorY += headlineLines.length * headlineLineHeight + 24

  // Body copy
  let bodyMarkup = ''
  if (slide.body) {
    const bodyLines = wrapText(slide.body, 40)
    bodyMarkup = bodyLines
      .map((line, i) => {
        const y = cursorY + i * 44
        return `<text x="72" y="${y}" fill="${textMuted}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="31" font-weight="400">${escapeXml(line)}</text>`
      })
      .join('\n')
    cursorY += bodyLines.length * 44 + 34
  }

  // Bullet cards
  let bulletsMarkup = ''
  if (slide.bullets && slide.bullets.length > 0) {
    bulletsMarkup = slide.bullets
      .map((bullet, idx) => {
        const bLines = wrapText(bullet, 38)
        const boxHeight = Math.max(92, bLines.length * 36 + 44)
        const boxY = cursorY
        cursorY += boxHeight + 20

        const textSpans = bLines
          .map(
            (l, li) =>
              `<text x="150" y="${boxY + 48 + li * 36}" fill="${textPrimary}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="27" font-weight="500">${escapeXml(l)}</text>`
          )
          .join('\n')

        const badgeLabel = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
        return `
          <rect x="72" y="${boxY}" width="936" height="${boxHeight}" rx="22" fill="${cardBg}" stroke="${cardBorder}" stroke-width="2"/>
          <circle cx="114" cy="${boxY + boxHeight / 2}" r="22" fill="${accent.main}" fill-opacity="${isDark ? '0.24' : '0.14'}"/>
          <text x="114" y="${boxY + boxHeight / 2 + 7}" text-anchor="middle" fill="${isDark ? accent.lightText : accent.main}" font-family="ui-monospace, monospace" font-size="19" font-weight="800">${badgeLabel}</text>
          ${textSpans}
        `
      })
      .join('\n')
  }

  // Highlight Stat / CTA Link Card
  let statMarkup = ''
  if (slide.stat) {
    const statY = Math.max(cursorY + 12, slide.kind === 'cta' ? 880 : cursorY + 8)
    const statValueLines = wrapText(slide.stat.value, 28)
    const statValueSize = slide.stat.value.length > 22 ? 40 : 54
    const statBoxHeight = 176
    statMarkup = `
      <rect x="72" y="${statY}" width="936" height="${statBoxHeight}" rx="28" fill="${accent.main}" fill-opacity="${isDark ? '0.18' : '0.10'}" stroke="${accent.main}" stroke-opacity="0.55" stroke-width="2.5"/>
      <text x="112" y="${statY + 76}" fill="${isDark ? accent.soft : accent.main}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="${statValueSize}" font-weight="900" letter-spacing="-0.8">${escapeXml(statValueLines[0])}</text>
      <text x="112" y="${statY + 128}" fill="${textMuted}" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="500">${escapeXml(slide.stat.label)}</text>
    `
  }

  const swipeHint =
    index < total - 1
      ? `<text x="1008" y="1272" text-anchor="end" fill="${isDark ? accent.soft : accent.main}" font-family="ui-monospace, monospace" font-size="21" font-weight="700" letter-spacing="1.2">SWIPE →</text>`
      : `<text x="1008" y="1272" text-anchor="end" fill="${isDark ? accent.soft : accent.main}" font-family="ui-monospace, monospace" font-size="21" font-weight="700" letter-spacing="1.2">SAVE &amp; SHARE ↗</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${accent.main}" stop-opacity="${isDark ? '0.32' : '0.12'}"/>
      <stop offset="100%" stop-color="${accent.main}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${gridStroke}" stroke-width="1.2"/>
    </pattern>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)"/>
  <rect width="1080" height="1350" fill="url(#grid)"/>
  <rect width="1080" height="1350" fill="url(#glow)"/>

  <!-- Top Progress Track & Slide Counter -->
  <rect x="72" y="64" width="936" height="8" rx="4" fill="${isDark ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}"/>
  <rect x="72" y="64" width="${progressWidth}" height="8" rx="4" fill="${accent.main}"/>
  <text x="72" y="114" fill="${textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700" letter-spacing="2">MARVEL DEVELOPS</text>
  <text x="1008" y="114" text-anchor="end" fill="${textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700">${slideBadge}</text>

  <!-- Main Content -->
  ${eyebrowMarkup}
  ${headlineMarkup}
  ${bodyMarkup}
  ${bulletsMarkup}
  ${statMarkup}

  <!-- Bottom Divider & Signature -->
  <line x1="72" y1="1208" x2="1008" y2="1208" stroke="${cardBorder}" stroke-width="2"/>
  <circle cx="96" cy="1264" r="24" fill="#2563EB"/>
  <text x="96" y="1273" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="24" font-weight="900">M</text>
  <text x="136" y="1259" fill="${textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="23" font-weight="800">Marvellous Adepoju</text>
  <text x="136" y="1287" fill="${textMuted}" font-family="ui-monospace, monospace" font-size="18">@marvel.develops · marveldevelops.com</text>
  ${swipeHint}
</svg>`
}
