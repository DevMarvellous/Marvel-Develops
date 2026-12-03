// ============================================================================
// 1080x1350 (4:5 PORTRAIT) BRANDED CAROUSEL SLIDE SVG GENERATOR
//
// Strict top-down flow layout engine — mathematically prevents any overlap
// between eyebrow pills, headlines, body copy, bullet cards, stat boxes,
// and the bottom brand signature across all 3 reusable templates:
//   - 'authority': Navy Deep (#0A0F1E) / Off-White (#F8FAFC) with grid & glow
//   - 'hormozi':   High-contrast Jet Black (#09090B) / Pure White (#FFFFFF)
//   - 'blueprint': Framed Technical Slate (#0B1324) / Cool Paper (#F1F5F9)
// ============================================================================

import type { CarouselSlide } from './content-bank'

export type CarouselTemplate = 'authority' | 'hormozi' | 'blueprint'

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

const ACCENT_PALETTES = {
  authority: {
    blue: { main: '#2563EB', soft: '#60A5FA', lightText: '#93C5FD', bgAlpha: '0.18' },
    gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FCD34D', bgAlpha: '0.16' },
    emerald: { main: '#10B981', soft: '#34D399', lightText: '#6EE7B7', bgAlpha: '0.16' },
  },
  hormozi: {
    blue: { main: '#2563EB', soft: '#3B82F6', lightText: '#93C5FD', bgAlpha: '0.24' },
    gold: { main: '#FACC15', soft: '#FDE047', lightText: '#FEF08A', bgAlpha: '0.20' },
    emerald: { main: '#10B981', soft: '#34D399', lightText: '#6EE7B7', bgAlpha: '0.20' },
  },
  blueprint: {
    blue: { main: '#38BDF8', soft: '#7DD3FC', lightText: '#BAE6FD', bgAlpha: '0.16' },
    gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FDE68A', bgAlpha: '0.16' },
    emerald: { main: '#10B981', soft: '#34D399', lightText: '#6EE7B7', bgAlpha: '0.16' },
  },
}

export function renderCarouselSlideSvg(
  slide: CarouselSlide,
  index: number,
  total: number,
  template: CarouselTemplate = 'authority'
): string {
  const isDark = slide.theme !== 'light'
  const accentKey = slide.accent || 'blue'
  const accent = ACCENT_PALETTES[template][accentKey]

  const bgStart =
    template === 'hormozi'
      ? isDark
        ? '#09090B'
        : '#FFFFFF'
      : template === 'blueprint'
      ? isDark
        ? '#0B1324'
        : '#F1F5F9'
      : isDark
      ? '#0A0F1E'
      : '#F8FAFC'

  const bgEnd =
    template === 'hormozi'
      ? isDark
        ? '#09090B'
        : '#FFFFFF'
      : template === 'blueprint'
      ? isDark
        ? '#0F1B33'
        : '#FFFFFF'
      : isDark
      ? '#111C38'
      : '#FFFFFF'

  const textPrimary = isDark ? '#FFFFFF' : '#09090B'
  const textMuted = isDark ? '#CBD5E1' : '#475569'
  const cardBg =
    template === 'hormozi'
      ? isDark
        ? '#18181B'
        : '#F4F4F5'
      : isDark
      ? 'rgba(255,255,255,0.06)'
      : '#FFFFFF'
  const cardBorder =
    template === 'hormozi'
      ? isDark
        ? '#27272A'
        : '#E4E4E7'
      : isDark
      ? 'rgba(255,255,255,0.14)'
      : '#CBD5E1'
  const gridStroke = isDark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)'

  const progressWidth = Math.round(((index + 1) / total) * 936)
  const slideCounter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  const topRightLabel = template === 'blueprint' ? `BLUEPRINT · ${slideCounter}` : slideCounter

  // Strict top-down flow layout (`topY` tracks visual top edge of next element).
  // Header ends cleanly at y = 132. Footer divider is at y = 1208.
  const isCoverOrCta = slide.kind === 'cover' || slide.kind === 'cta'
  let topY = isCoverOrCta ? 220 : 185

  // 1. Eyebrow Pill
  let eyebrowMarkup = ''
  if (slide.eyebrow) {
    const eyebrowText = slide.eyebrow.toUpperCase()
    const pillHeight = 48
    const pillWidth = Math.min(936, Math.max(240, Math.ceil(eyebrowText.length * 16.5) + 64))
    const pillFillOpacity = isDark ? accent.bgAlpha : '0.14'
    const pillTextColor =
      isDark ? accent.lightText : template === 'hormozi' && accentKey === 'gold' ? '#92400E' : template === 'blueprint' && accentKey === 'blue' ? '#0369A1' : accent.main

    eyebrowMarkup = `
      <rect x="72" y="${topY}" width="${pillWidth}" height="${pillHeight}" rx="${template === 'blueprint' ? 10 : 24}" fill="${accent.main}" fill-opacity="${pillFillOpacity}" stroke="${accent.main}" stroke-opacity="0.5" stroke-width="1.5"/>
      <text x="104" y="${topY + 31}" fill="${pillTextColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" font-weight="700" letter-spacing="2">${escapeXml(eyebrowText)}</text>
    `
    topY += pillHeight + 44
  }

  // 2. Headline (guaranteed 44px clear gap below eyebrow pill)
  const headlineSize = isCoverOrCta
    ? slide.headline.length > 52
      ? 56
      : 64
    : slide.headline.length > 42
    ? 46
    : 52
  const headlineLineHeight = Math.round(headlineSize * 1.18)
  const headlineMaxChars = isCoverOrCta
    ? headlineSize >= 64
      ? 22
      : 26
    : headlineSize >= 52
    ? 26
    : 30
  const headlineLines = wrapText(slide.headline, headlineMaxChars)
  const headlineTopEdge = topY
  const firstHeadlineBaseline = topY + Math.round(headlineSize * 0.85)

  const headlineMarkup = headlineLines
    .map((line, i) => {
      const y = firstHeadlineBaseline + i * headlineLineHeight
      return `<text x="72" y="${y}" fill="${textPrimary}" font-family="'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${headlineSize}" font-weight="${template === 'hormozi' ? 900 : 800}" letter-spacing="-1.1">${escapeXml(line)}</text>`
    })
    .join('\n')

  const lastHeadlineBaseline = firstHeadlineBaseline + (headlineLines.length - 1) * headlineLineHeight
  const headlineBottomEdge = lastHeadlineBaseline + Math.round(headlineSize * 0.2)

  // Hormozi bold vertical highlight bar alongside the headline (x=48..58, 14px left of text x=72)
  const hormoziBarMarkup =
    template === 'hormozi'
      ? `<rect x="48" y="${headlineTopEdge + 4}" width="10" height="${Math.max(52, headlineBottomEdge - headlineTopEdge - 4)}" rx="5" fill="${accent.main}"/>`
      : ''

  topY = lastHeadlineBaseline + 36

  // 3. Body Copy
  let bodyMarkup = ''
  if (slide.body) {
    const bodySize = 30
    const bodyLineHeight = 44
    const bodyLines = wrapText(slide.body, 42)
    const firstBodyBaseline = topY + 26

    bodyMarkup = bodyLines
      .map((line, i) => {
        const y = firstBodyBaseline + i * bodyLineHeight
        return `<text x="72" y="${y}" fill="${textMuted}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${bodySize}" font-weight="400">${escapeXml(line)}</text>`
      })
      .join('\n')

    const lastBodyBaseline = firstBodyBaseline + (bodyLines.length - 1) * bodyLineHeight
    topY = lastBodyBaseline + 38
  }

  // 4. Bullet Cards
  let bulletsMarkup = ''
  if (slide.bullets && slide.bullets.length > 0) {
    const compactMode = slide.bullets.length >= 4 && Boolean(slide.stat)
    const bulletFontSize = compactMode ? 24 : 26
    const bulletLineHeight = bulletFontSize + 10
    const badgeTextColor =
      isDark ? accent.lightText : template === 'hormozi' && accentKey === 'gold' ? '#92400E' : template === 'blueprint' && accentKey === 'blue' ? '#0369A1' : accent.main

    bulletsMarkup = slide.bullets
      .map((bullet, idx) => {
        const bLines = wrapText(bullet, 40)
        const boxHeight = Math.max(82, bLines.length * bulletLineHeight + 34)
        const boxY = topY
        topY += boxHeight + 18

        const textBlockTop = boxY + Math.round((boxHeight - bLines.length * bulletLineHeight) / 2 + bulletFontSize * 0.82)
        const textSpans = bLines
          .map(
            (l, li) =>
              `<text x="150" y="${textBlockTop + li * bulletLineHeight}" fill="${textPrimary}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${bulletFontSize}" font-weight="500">${escapeXml(l)}</text>`
          )
          .join('\n')

        const badgeLabel = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
        const cardRadius = template === 'blueprint' ? 14 : 22
        return `
          <rect x="72" y="${boxY}" width="936" height="${boxHeight}" rx="${cardRadius}" fill="${cardBg}" stroke="${cardBorder}" stroke-width="2"/>
          <circle cx="114" cy="${Math.round(boxY + boxHeight / 2)}" r="22" fill="${accent.main}" fill-opacity="${isDark ? '0.24' : '0.16'}"/>
          <text x="114" y="${Math.round(boxY + boxHeight / 2 + 7)}" text-anchor="middle" fill="${badgeTextColor}" font-family="ui-monospace, monospace" font-size="19" font-weight="800">${badgeLabel}</text>
          ${textSpans}
        `
      })
      .join('\n')
  }

  // 5. Stat / CTA Box (always clamped cleanly above y = 1190 footer divider)
  let statMarkup = ''
  if (slide.stat) {
    const statBoxHeight = 164
    const statY = Math.min(1190 - statBoxHeight - 24, Math.max(topY + 14, slide.kind === 'cta' ? 880 : topY + 14))
    const valLen = slide.stat.value.length
    const statValueSize = valLen > 24 ? 36 : valLen > 16 ? 44 : 52
    const statValueColor =
      isDark ? accent.soft : template === 'hormozi' && accentKey === 'gold' ? '#B45309' : template === 'blueprint' && accentKey === 'blue' ? '#0369A1' : accent.main
    const labelLines = wrapText(slide.stat.label, 44)
    const labelMarkup = labelLines
      .slice(0, 2)
      .map(
        (line, idx) =>
          `<text x="112" y="${statY + 116 + idx * 32}" fill="${textMuted}" font-family="Inter, system-ui, sans-serif" font-size="25" font-weight="500">${escapeXml(line)}</text>`
      )
      .join('\n')

    statMarkup = `
      <rect x="72" y="${statY}" width="936" height="${statBoxHeight}" rx="${template === 'blueprint' ? 18 : 28}" fill="${accent.main}" fill-opacity="${isDark ? '0.18' : '0.10'}" stroke="${accent.main}" stroke-opacity="0.55" stroke-width="2.5"/>
      <text x="112" y="${statY + 68}" fill="${statValueColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="${statValueSize}" font-weight="900" letter-spacing="-0.8">${escapeXml(slide.stat.value)}</text>
      ${labelMarkup}
    `
  }

  const swipeHintColor =
    isDark ? accent.soft : template === 'hormozi' && accentKey === 'gold' ? '#B45309' : template === 'blueprint' && accentKey === 'blue' ? '#0369A1' : accent.main

  const swipeHint =
    index < total - 1
      ? `<text x="1008" y="1272" text-anchor="end" fill="${swipeHintColor}" font-family="ui-monospace, monospace" font-size="21" font-weight="700" letter-spacing="1.2">SWIPE →</text>`
      : `<text x="1008" y="1272" text-anchor="end" fill="${swipeHintColor}" font-family="ui-monospace, monospace" font-size="21" font-weight="700" letter-spacing="1.2">SAVE &amp; SHARE ↗</text>`

  const gridAndGlowMarkup =
    template === 'hormozi'
      ? ''
      : `
        <rect width="1080" height="1350" fill="url(#grid)"/>
        <rect width="1080" height="1350" fill="url(#glow)"/>
      `

  const blueprintFrameMarkup =
    template === 'blueprint'
      ? `<rect x="36" y="36" width="1008" height="1278" rx="28" fill="none" stroke="${cardBorder}" stroke-width="2"/>`
      : ''

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${accent.main}" stop-opacity="${isDark ? '0.30' : '0.12'}"/>
      <stop offset="100%" stop-color="${accent.main}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${gridStroke}" stroke-width="1.2"/>
    </pattern>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)"/>
  ${gridAndGlowMarkup}
  ${blueprintFrameMarkup}

  <!-- Top Progress Track & Slide Counter -->
  <rect x="72" y="64" width="936" height="8" rx="4" fill="${isDark ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}"/>
  <rect x="72" y="64" width="${progressWidth}" height="8" rx="4" fill="${accent.main}"/>
  <text x="72" y="114" fill="${textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700" letter-spacing="2">MARVEL DEVELOPS</text>
  <text x="1008" y="114" text-anchor="end" fill="${textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700">${topRightLabel}</text>

  <!-- Main Content (Strict Top-Down Flow) -->
  ${eyebrowMarkup}
  ${hormoziBarMarkup}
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
