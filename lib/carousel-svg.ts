// ============================================================================
// 1080x1350 (4:5 PORTRAIT) ART-DIRECTED CAROUSEL STUDIO
//
// Varied editorial typography, asymmetrical alignments, and balanced vertical
// rhythms across every slide — zero text < 22px, zero personal name/handle
// duplication, and clean minimal `marveldevelops.com` footer signature.
//
// Slide Compositions:
//   A. Bottom-Weighted Luxury Cover -> Full-bleed math art top, hero type lower
//   B. Centered Minimal Close       -> Geometric emblem + centered headline + tag
//   C. Centered Hero Metric         -> 132px metric-led focal statement
//   D. 3 Alternating Text Systems   -> Asymmetric 2-col / Right-aligned / Centered
//   E. Alternating Diagram Layouts  -> Flipped Visual-Top (odd) vs Headline-Top (even)
//
// 5 Generative Mathematical Styles:
//   'editorial' | 'swiss' | 'blueprint' | 'kinetic' | 'prism'
// ============================================================================

import type { CarouselSlide } from './content-bank'

export type CarouselTemplate =
  | 'editorial'
  | 'swiss'
  | 'blueprint'
  | 'kinetic'
  | 'prism'

export type VisualTone = 'accent' | 'muted' | 'danger' | 'success'

export type SlideVisual =
  | {
      type: 'bars'
      title?: string
      items: { label: string; value: number; display: string; tone?: VisualTone }[]
    }
  | {
      type: 'flow'
      title?: string
      steps: { label: string; sub?: string; active?: boolean }[]
    }
  | {
      type: 'browser'
      url: string
      mode: 'leaky' | 'focused'
      caption?: string
    }
  | {
      type: 'split'
      left: { tag: string; title: string; points: string[]; tone?: 'danger' | 'muted' }
      right: { tag: string; title: string; points: string[]; tone?: 'success' | 'accent' }
    }
  | {
      type: 'scorecard'
      title?: string
      metrics: { label: string; score: number; display: string }[]
    }
  | {
      type: 'radar'
      centerLabel: string
      nodes: string[]
    }
  | {
      type: 'curve'
      title?: string
      xStart: string
      xEnd: string
      seriesA: { label: string; points: number[]; tone?: 'danger' | 'muted' }
      seriesB: { label: string; points: number[]; tone?: 'success' | 'accent' }
    }
  | {
      type: 'cover-hero'
      variant: 'orbital' | 'funnel' | 'nodes' | 'bars' | 'grid-prism'
      badge?: string
    }

export interface RenderCarouselOptions {
  footerDomain?: string
}

interface ThemeColors {
  bgStart: string
  bgEnd: string
  textPrimary: string
  textMuted: string
  cardBg: string
  cardBgInner: string
  cardBorder: string
  divider: string
  gridStroke: string
  accentMain: string
  accentSoft: string
  accentLightText: string
  highlightColor: string
  accentBgAlpha: string
  pillTextColor: string
  danger: string
  dangerSoft: string
  success: string
  successSoft: string
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min
  return Math.max(min, Math.min(max, n))
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean)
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

interface HighlightToken {
  word: string
  hl: boolean
}

function wrapHighlightedHeadline(
  headline: string,
  highlight: string | undefined,
  maxCharsPerLine: number
): HighlightToken[][] {
  const clean = headline.trim()
  const tokens: HighlightToken[] = []

  let matchStart = -1
  let matchEnd = -1
  if (highlight && highlight.trim()) {
    const idx = clean.toLowerCase().indexOf(highlight.trim().toLowerCase())
    if (idx !== -1) {
      matchStart = idx
      matchEnd = idx + highlight.trim().length
    }
  }

  const wordRegex = /\S+/g
  let match: RegExpExecArray | null
  while ((match = wordRegex.exec(clean)) !== null) {
    const start = match.index
    const end = start + match[0].length
    const overlaps = matchStart !== -1 && end > matchStart && start < matchEnd
    tokens.push({ word: match[0], hl: overlaps })
  }

  const lines: HighlightToken[][] = []
  let currentLine: HighlightToken[] = []
  let currentLen = 0

  for (const tok of tokens) {
    const addLen = currentLine.length === 0 ? tok.word.length : tok.word.length + 1
    if (currentLen + addLen > maxCharsPerLine && currentLine.length > 0) {
      lines.push(currentLine)
      currentLine = [tok]
      currentLen = tok.word.length
    } else {
      currentLine.push(tok)
      currentLen += addLen
    }
  }
  if (currentLine.length > 0) lines.push(currentLine)
  return lines
}

function renderHeadlineSvg(
  headline: string,
  highlight: string | undefined,
  options: {
    x: number
    topY: number
    fontSize: number
    maxChars: number
    fontWeight: number
    theme: ThemeColors
    align?: 'left' | 'center' | 'right'
    lineScale?: number
  }
): { svg: string; bottomY: number; bottomEdge: number; lineCount: number } {
  const lineHeight = Math.round(options.fontSize * (options.lineScale ?? 1.12))
  const tokenLines = wrapHighlightedHeadline(headline, highlight, options.maxChars)
  const firstBaseline = options.topY + Math.round(options.fontSize * 0.85)
  const anchorAttr =
    options.align === 'center'
      ? ' text-anchor="middle"'
      : options.align === 'right'
      ? ' text-anchor="end"'
      : ''

  const svg = tokenLines
    .map((lineTokens, li) => {
      const y = firstBaseline + li * lineHeight
      const runs: { text: string; hl: boolean }[] = []
      lineTokens.forEach((tok, ti) => {
        const prefix = ti === 0 ? '' : ' '
        const last = runs[runs.length - 1]
        if (last && last.hl === tok.hl) {
          last.text += prefix + tok.word
        } else {
          if (last && prefix) last.text += ' '
          runs.push({ text: tok.word, hl: tok.hl })
        }
      })

      const tspans = runs
        .map(
          (r) =>
            `<tspan fill="${r.hl ? options.theme.highlightColor : options.theme.textPrimary}">${escapeXml(r.text)}</tspan>`
        )
        .join('')

      return `<text x="${options.x}" y="${y}"${anchorAttr} xml:space="preserve" font-family="'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${options.fontSize}" font-weight="${options.fontWeight}" letter-spacing="-1.6">${tspans}</text>`
    })
    .join('\n')

  const lastBaseline = firstBaseline + (tokenLines.length - 1) * lineHeight
  return {
    svg,
    bottomY: lastBaseline,
    bottomEdge: lastBaseline + Math.round(options.fontSize * 0.2),
    lineCount: tokenLines.length,
  }
}

const ACCENT_PALETTES: Record<
  CarouselTemplate,
  Record<
    'blue' | 'gold' | 'emerald',
    { main: string; soft: string; lightText: string; darkHighlight: string; lightHighlight: string; bgAlpha: string }
  >
> = {
  editorial: {
    blue: {
      main: '#2563EB',
      soft: '#60A5FA',
      lightText: '#93C5FD',
      darkHighlight: '#60A5FA',
      lightHighlight: '#1D4ED8',
      bgAlpha: '0.18',
    },
    gold: {
      main: '#F59E0B',
      soft: '#FBBF24',
      lightText: '#FCD34D',
      darkHighlight: '#FBBF24',
      lightHighlight: '#B45309',
      bgAlpha: '0.16',
    },
    emerald: {
      main: '#10B981',
      soft: '#34D399',
      lightText: '#6EE7B7',
      darkHighlight: '#34D399',
      lightHighlight: '#047857',
      bgAlpha: '0.16',
    },
  },
  swiss: {
    blue: {
      main: '#2563EB',
      soft: '#3B82F6',
      lightText: '#93C5FD',
      darkHighlight: '#60A5FA',
      lightHighlight: '#1D4ED8',
      bgAlpha: '0.24',
    },
    gold: {
      main: '#FACC15',
      soft: '#FDE047',
      lightText: '#FEF08A',
      darkHighlight: '#FDE047',
      lightHighlight: '#B45309',
      bgAlpha: '0.20',
    },
    emerald: {
      main: '#10B981',
      soft: '#34D399',
      lightText: '#6EE7B7',
      darkHighlight: '#34D399',
      lightHighlight: '#047857',
      bgAlpha: '0.20',
    },
  },
  blueprint: {
    blue: {
      main: '#38BDF8',
      soft: '#7DD3FC',
      lightText: '#BAE6FD',
      darkHighlight: '#7DD3FC',
      lightHighlight: '#0369A1',
      bgAlpha: '0.16',
    },
    gold: {
      main: '#F59E0B',
      soft: '#FBBF24',
      lightText: '#FDE68A',
      darkHighlight: '#FBBF24',
      lightHighlight: '#B45309',
      bgAlpha: '0.16',
    },
    emerald: {
      main: '#10B981',
      soft: '#34D399',
      lightText: '#6EE7B7',
      darkHighlight: '#34D399',
      lightHighlight: '#047857',
      bgAlpha: '0.16',
    },
  },
  kinetic: {
    blue: {
      main: '#4F46E5',
      soft: '#818CF8',
      lightText: '#C7D2FE',
      darkHighlight: '#818CF8',
      lightHighlight: '#4338CA',
      bgAlpha: '0.20',
    },
    gold: {
      main: '#F59E0B',
      soft: '#FBBF24',
      lightText: '#FDE68A',
      darkHighlight: '#FBBF24',
      lightHighlight: '#B45309',
      bgAlpha: '0.18',
    },
    emerald: {
      main: '#06B6D4',
      soft: '#22D3EE',
      lightText: '#A5F3FC',
      darkHighlight: '#22D3EE',
      lightHighlight: '#0E7490',
      bgAlpha: '0.18',
    },
  },
  prism: {
    blue: {
      main: '#3B82F6',
      soft: '#60A5FA',
      lightText: '#BFDBFE',
      darkHighlight: '#60A5FA',
      lightHighlight: '#1D4ED8',
      bgAlpha: '0.18',
    },
    gold: {
      main: '#F59E0B',
      soft: '#FBBF24',
      lightText: '#FDE68A',
      darkHighlight: '#FBBF24',
      lightHighlight: '#B45309',
      bgAlpha: '0.18',
    },
    emerald: {
      main: '#10B981',
      soft: '#34D399',
      lightText: '#A7F3D0',
      darkHighlight: '#34D399',
      lightHighlight: '#047857',
      bgAlpha: '0.18',
    },
  },
}

// ----------------------------------------------------------------------------
// Generative Mathematical Backgrounds (Upper-Anchored on Covers)
// ----------------------------------------------------------------------------

function buildHarmonicRibbonSvg(color: string, isDark: boolean, isCover: boolean): string {
  const strands = isCover ? 12 : 8
  const paths: string[] = []
  const baseStart = isCover ? 220 : 280
  for (let s = 0; s < strands; s++) {
    const offsetY = (s - strands / 2) * 15
    const phase = s * 0.24
    const amp = isCover ? 105 + s * 6 : 82 + s * 6
    const pts: string[] = []
    const steps = 12
    for (let i = 0; i <= steps; i++) {
      const x = round1((i / steps) * 1180 - 50)
      const y = round1(
        baseStart +
          i * (isCover ? 16 : 34) +
          Math.sin((i / steps) * Math.PI * 2.1 + phase) * amp +
          offsetY
      )
      pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
    }
    const opacity = round1((isDark ? 0.18 : 0.11) - Math.abs(s - 5) * 0.012)
    paths.push(
      `<path d="${pts.join(' ')}" fill="none" stroke="${color}" stroke-opacity="${Math.max(0.04, opacity)}" stroke-width="${s === 5 ? 2.8 : 1.5}"/>`
    )
  }
  return `<g>${paths.join('')}</g>`
}

function buildOrbitalGeometrySvg(color: string, isDark: boolean, isCover: boolean): string {
  const cx = isCover ? 860 : 940
  const cy = isCover ? 260 : 210
  const radii = isCover ? [140, 230, 330, 440] : [115, 185, 265, 340]
  const rings = radii
    .map((r, idx) => {
      const dash = idx % 2 === 1 ? 'stroke-dasharray="9 11"' : ''
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-opacity="${isDark ? 0.18 : 0.11}" stroke-width="1.8" ${dash}/>`
    })
    .join('')

  const dots = [0.65, 1.45, 2.35, 3.1].map((angle, i) => {
    const r = radii[i % radii.length]
    const x = round1(cx + r * Math.cos(angle))
    const y = round1(cy + r * Math.sin(angle))
    return `<circle cx="${x}" cy="${y}" r="7" fill="${color}" fill-opacity="${isDark ? 0.55 : 0.35}"/>`
  })

  return `<g>${rings}${dots.join('')}</g>`
}

function buildPrismFacetsSvg(color: string, isDark: boolean, isCover: boolean): string {
  const op = isDark ? (isCover ? 0.14 : 0.08) : 0.065
  const scale = isCover ? 1.2 : 1
  return `
    <g>
      <polygon points="${round1(760 - (scale - 1) * 140)},60 1100,140 940,${round1(390 * scale)}" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-opacity="${op * 2}" stroke-width="1.6"/>
      <polygon points="940,${round1(390 * scale)} 1100,140 1100,${round1(500 * scale)}" fill="${color}" fill-opacity="${op * 0.7}" stroke="${color}" stroke-opacity="${op * 1.6}" stroke-width="1.4"/>
      <polygon points="650,210 940,${round1(390 * scale)} 770,${round1(490 * scale)}" fill="${color}" fill-opacity="${op * 0.5}" stroke="${color}" stroke-opacity="${op * 1.4}" stroke-width="1.3"/>
    </g>
  `
}

function buildBlueprintBracketsSvg(color: string, isDark: boolean): string {
  const strokeOp = isDark ? 0.45 : 0.35
  const tickMarks: string[] = []
  for (let x = 84; x <= 996; x += 76) {
    tickMarks.push(
      `<line x1="${x}" y1="36" x2="${x}" y2="48" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="1.5"/>`
    )
    tickMarks.push(
      `<line x1="${x}" y1="1302" x2="${x}" y2="1314" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="1.5"/>`
    )
  }
  return `
    <g>
      <rect x="36" y="36" width="1008" height="1278" rx="26" fill="none" stroke="${color}" stroke-opacity="0.24" stroke-width="1.8"/>
      <path d="M 36 88 L 36 36 L 88 36" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 992 36 L 1044 36 L 1044 88" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 36 1262 L 36 1314 L 88 1314" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 992 1314 L 1044 1314 L 1044 1262" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      ${tickMarks.join('')}
    </g>
  `
}

// ----------------------------------------------------------------------------
// Eyebrow Tag Helper (Left / Center / Right / Custom X)
// ----------------------------------------------------------------------------

function renderEyebrow(
  eyebrow: string,
  topY: number,
  theme: ThemeColors,
  align: 'left' | 'center' | 'right' = 'left',
  customX?: number
): { svg: string; nextY: number } {
  const txt = eyebrow.toUpperCase()
  if (align === 'center') {
    const svg = `
      <rect x="492" y="${topY}" width="96" height="5" rx="2.5" fill="${theme.accentMain}"/>
      <text x="540" y="${topY + 40}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" font-weight="800" letter-spacing="2.4">${escapeXml(txt)}</text>
    `
    return { svg, nextY: topY + 68 }
  }

  if (align === 'right') {
    const svg = `
      <rect x="972" y="${topY + 11}" width="36" height="5" rx="2.5" fill="${theme.accentMain}"/>
      <text x="956" y="${topY + 23}" text-anchor="end" fill="${theme.pillTextColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" font-weight="800" letter-spacing="2.2">${escapeXml(txt)}</text>
    `
    return { svg, nextY: topY + 54 }
  }

  const baseX = customX ?? 72
  const svg = `
    <rect x="${baseX}" y="${topY + 11}" width="36" height="5" rx="2.5" fill="${theme.accentMain}"/>
    <text x="${baseX + 52}" y="${topY + 23}" fill="${theme.pillTextColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" font-weight="800" letter-spacing="2.2">${escapeXml(txt)}</text>
  `
  return { svg, nextY: topY + 54 }
}

// ----------------------------------------------------------------------------
// High-Legibility Modular Visual Diagram Renderers (ALL text >= 22px!)
// ----------------------------------------------------------------------------

function toneColor(tone: VisualTone | undefined, theme: ThemeColors, isDark: boolean): string {
  if (tone === 'danger') return theme.danger
  if (tone === 'success') return theme.success
  if (tone === 'muted') return isDark ? '#94A3B8' : '#64748B'
  return theme.accentMain
}

function renderVisualBlock(
  visual: SlideVisual,
  vY: number,
  vH: number,
  theme: ThemeColors,
  isDark: boolean,
  template: CarouselTemplate
): string {
  const x = 72
  const w = 936
  const radius = template === 'blueprint' ? 16 : 26

  // 1. Open High-Contrast Bar Chart
  if (visual.type === 'bars') {
    const items = visual.items.slice(0, 4)
    const maxVal = Math.max(1, ...items.map((i) => Math.max(0.01, i.value)))
    const headerOffset = visual.title ? 46 : 8
    const innerTop = vY + headerOffset
    const availH = Math.max(240, vH - headerOffset - 10)
    const rowH = availH / Math.max(1, items.length)

    const titleMarkup = visual.title
      ? `<text x="${x}" y="${vY + 26}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const rows = items
      .map((item, idx) => {
        const ry = round1(innerTop + idx * rowH)
        const fill = toneColor(item.tone, theme, isDark)
        const ratio = clamp(item.value / maxVal, 0.08, 1)
        const barW = round1(w * ratio)
        const barY = ry + Math.round(rowH * 0.44)
        const barH = clamp(Math.round(rowH * 0.36), 28, 42)
        const divider =
          idx < items.length - 1
            ? `<line x1="${x}" y1="${round1(ry + rowH - 12)}" x2="${x + w}" y2="${round1(ry + rowH - 12)}" stroke="${theme.divider}" stroke-width="1.5"/>`
            : ''

        return `
          <text x="${x}" y="${ry + 32}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="28" font-weight="800">${escapeXml(item.label)}</text>
          <text x="${x + w}" y="${ry + 32}" text-anchor="end" fill="${fill}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="32" font-weight="900">${escapeXml(item.display)}</text>
          <rect x="${x}" y="${barY}" width="${w}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${isDark ? 'rgba(255,255,255,0.09)' : '#E2E8F0'}"/>
          <rect x="${x}" y="${barY}" width="${barW}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${fill}"/>
          ${divider}
        `
      })
      .join('')

    return `
      ${titleMarkup}
      ${rows}
    `
  }

  // 2. Spacious 2x2 Workflow Node Grid
  if (visual.type === 'flow') {
    const steps = visual.steps.slice(0, 4)
    const titleMarkup = visual.title
      ? `<text x="${x}" y="${vY + 26}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const gridTop = vY + (visual.title ? 46 : 8)
    const gridH = Math.max(300, vH - (visual.title ? 46 : 8))
    const colGap = 40
    const rowGap = 36
    const cardW = round1((w - colGap) / 2)
    const cardH = round1((gridH - rowGap) / 2)

    const cards = steps
      .map((step, idx) => {
        const col = idx % 2
        const row = Math.floor(idx / 2)
        const cx = round1(x + col * (cardW + colGap))
        const cy = round1(gridTop + row * (cardH + rowGap))
        const active = Boolean(step.active)
        const stroke = active ? theme.accentMain : theme.cardBorder
        const fill = active
          ? isDark
            ? 'rgba(37,99,235,0.22)'
            : 'rgba(37,99,235,0.08)'
          : theme.cardBg

        const labelLines = wrapText(step.label, 18).slice(0, 2)
        const subLines = step.sub ? wrapText(step.sub, 22).slice(0, 2) : []
        const titleTop = cy + 92

        const labelSvg = labelLines
          .map(
            (l, li) =>
              `<text x="${cx + 28}" y="${titleTop + li * 36}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="31" font-weight="900">${escapeXml(l)}</text>`
          )
          .join('')

        const subSvg = subLines
          .map(
            (l, li) =>
              `<text x="${cx + 28}" y="${titleTop + labelLines.length * 36 + 10 + li * 28}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="500">${escapeXml(l)}</text>`
          )
          .join('')

        return `
          <rect x="${cx}" y="${cy}" width="${cardW}" height="${cardH}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2.8 : 2}"/>
          <rect x="${cx + 28}" y="${cy + 24}" width="112" height="36" rx="18" fill="${theme.accentMain}" fill-opacity="${active ? '0.28' : '0.16'}"/>
          <text x="${cx + 84}" y="${cy + 49}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, monospace" font-size="22" font-weight="800">0${idx + 1}</text>
          ${labelSvg}
          ${subSvg}
        `
      })
      .join('')

    const row1Y = round1(gridTop + cardH / 2)
    const row2Y = round1(gridTop + cardH + rowGap + cardH / 2)
    const arrowX1 = round1(x + cardW)
    const arrowX2 = round1(x + cardW + colGap)
    const midY1 = round1(gridTop + cardH)
    const midY2 = round1(gridTop + cardH + rowGap)
    const midCol1X = round1(x + cardW / 2)
    const midCol2X = round1(x + cardW + colGap + cardW / 2)

    const connectors = `
      <line x1="${arrowX1 + 4}" y1="${row1Y}" x2="${arrowX2 - 6}" y2="${row1Y}" stroke="${theme.accentSoft}" stroke-width="3"/>
      <polyline points="${arrowX2 - 14},${row1Y - 8} ${arrowX2 - 4},${row1Y} ${arrowX2 - 14},${row1Y + 8}" fill="none" stroke="${theme.accentSoft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${
        steps.length >= 3
          ? `<line x1="${midCol2X}" y1="${midY1 + 4}" x2="${midCol1X}" y2="${midY2 - 6}" stroke="${theme.accentSoft}" stroke-width="2.5" stroke-dasharray="6 6"/>`
          : ''
      }
      ${
        steps.length >= 4
          ? `<line x1="${arrowX1 + 4}" y1="${row2Y}" x2="${arrowX2 - 6}" y2="${row2Y}" stroke="${theme.accentSoft}" stroke-width="3"/>
             <polyline points="${arrowX2 - 14},${row2Y - 8} ${arrowX2 - 4},${row2Y} ${arrowX2 - 14},${row2Y + 8}" fill="none" stroke="${theme.accentSoft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
          : ''
      }
    `

    return `
      ${titleMarkup}
      ${connectors}
      ${cards}
    `
  }

  // 3. Large Browser Conversion Wireframe
  if (visual.type === 'browser') {
    const innerH = vH - (visual.caption ? 50 : 0)
    const innerY = vY

    const modeContent =
      visual.mode === 'leaky'
        ? (() => {
            const links = ['About ↗', 'Blog ↗', 'Pricing ↗']
            const pills = links
              .map((lbl, idx) => {
                const lx = x + 36 + idx * 296
                return `
                  <rect x="${lx}" y="${innerY + 84}" width="268" height="52" rx="14" fill="${isDark ? 'rgba(239,68,68,0.18)' : 'rgba(239,68,68,0.10)'}" stroke="${theme.danger}" stroke-opacity="0.7" stroke-width="2"/>
                  <text x="${lx + 134}" y="${innerY + 118}" text-anchor="middle" fill="${theme.dangerSoft}" font-family="ui-monospace, monospace" font-size="24" font-weight="800">${lbl}</text>
                `
              })
              .join('')

            return `
              ${pills}
              <rect x="${x + 36}" y="${innerY + 166}" width="540" height="28" rx="8" fill="${theme.cardBorder}"/>
              <rect x="${x + 36}" y="${innerY + 208}" width="400" height="20" rx="8" fill="${theme.cardBorder}" fill-opacity="0.6"/>
              <rect x="${x + 36}" y="${innerY + 254}" width="864" height="102" rx="18" fill="${isDark ? 'rgba(239,68,68,0.14)' : 'rgba(239,68,68,0.08)'}" stroke="${theme.danger}" stroke-opacity="0.7" stroke-width="2"/>
              <text x="${x + 468}" y="${innerY + 301}" text-anchor="middle" fill="${theme.dangerSoft}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="31" font-weight="900">COMPETING LINKS = LEAKING CLICKS</text>
              <text x="${x + 468}" y="${innerY + 337}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="500">Paid visitors open tabs and never convert</text>
            `
          })()
        : `
            <rect x="${x + 218}" y="${innerY + 90}" width="500" height="44" rx="22" fill="${theme.accentMain}" fill-opacity="0.22"/>
            <text x="${x + 468}" y="${innerY + 120}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, monospace" font-size="22" font-weight="800">ZERO NAVBAR DISTRACTIONS</text>
            <rect x="${x + 150}" y="${innerY + 162}" width="636" height="30" rx="10" fill="${theme.textPrimary}" fill-opacity="0.20"/>
            <rect x="${x + 230}" y="${innerY + 208}" width="476" height="20" rx="8" fill="${theme.textMuted}" fill-opacity="0.26"/>
            <rect x="${x + 208}" y="${innerY + 264}" width="520" height="76" rx="38" fill="${theme.success}"/>
            <text x="${x + 468}" y="${innerY + 313}" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="32" font-weight="900">1 CLEAR ACTION →</text>
          `

    const captionMarkup = visual.caption
      ? `<text x="${x + w / 2}" y="${vY + vH - 8}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">${escapeXml(visual.caption)}</text>`
      : ''

    return `
      <rect x="${x}" y="${innerY}" width="${w}" height="${innerH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2.2"/>
      <rect x="${x}" y="${innerY}" width="${w}" height="62" rx="${radius}" fill="${isDark ? 'rgba(255,255,255,0.06)' : '#E2E8F0'}"/>
      <circle cx="${x + 36}" cy="${innerY + 31}" r="8" fill="#EF4444"/>
      <circle cx="${x + 62}" cy="${innerY + 31}" r="8" fill="#F59E0B"/>
      <circle cx="${x + 88}" cy="${innerY + 31}" r="8" fill="#10B981"/>
      <rect x="${x + 180}" y="${innerY + 13}" width="576" height="36" rx="18" fill="${isDark ? 'rgba(10,15,30,0.8)' : '#FFFFFF'}"/>
      <text x="${x + 468}" y="${innerY + 38}" text-anchor="middle" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700">${escapeXml(visual.url)}</text>
      ${modeContent}
      ${captionMarkup}
    `
  }

  // 4. Side-by-Side Split Comparison
  if (visual.type === 'split') {
    const colW = 452
    const leftX = x
    const rightX = x + colW + 32

    const renderCol = (
      colX: number,
      data: { tag: string; title: string; points: string[]; tone?: VisualTone },
      isGood: boolean
    ) => {
      const tone =
        data.tone === 'danger'
          ? theme.danger
          : data.tone === 'success'
          ? theme.success
          : data.tone === 'accent'
          ? theme.accentMain
          : theme.textMuted
      const titleLines = wrapText(data.title, 18).slice(0, 2)
      let cy = vY + 104

      const titleSvg = titleLines
        .map((line, i) => {
          const ty = cy + i * 40
          return `<text x="${colX + 30}" y="${ty}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="33" font-weight="900">${escapeXml(line)}</text>`
        })
        .join('')

      cy += titleLines.length * 40 + 26
      const pointsSvg = data.points
        .slice(0, 3)
        .map((pt) => {
          const pLines = wrapText(pt, 21).slice(0, 2)
          const rowStart = cy
          cy += pLines.length * 34 + 22
          const mark = isGood ? '✓' : '×'
          const markColor = isGood ? theme.success : theme.danger
          const textLines = pLines
            .map(
              (pl, li) =>
                `<text x="${colX + 66}" y="${rowStart + li * 32}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="500">${escapeXml(pl)}</text>`
            )
            .join('')
          return `
            <text x="${colX + 30}" y="${rowStart}" fill="${markColor}" font-family="ui-monospace, monospace" font-size="28" font-weight="900">${mark}</text>
            ${textLines}
          `
        })
        .join('')

      return `
        <rect x="${colX}" y="${vY}" width="${colW}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${isGood ? tone : theme.cardBorder}" stroke-opacity="${isGood ? 0.7 : 1}" stroke-width="${isGood ? 2.6 : 2}"/>
        <rect x="${colX + 30}" y="${vY + 28}" width="218" height="40" rx="20" fill="${tone}" fill-opacity="0.18"/>
        <text x="${colX + 139}" y="${vY + 55}" text-anchor="middle" fill="${isGood ? (isDark ? theme.successSoft : '#047857') : isDark ? theme.dangerSoft : '#B91C1C'}" font-family="ui-monospace, monospace" font-size="22" font-weight="800">${escapeXml(data.tag.toUpperCase())}</text>
        ${titleSvg}
        ${pointsSvg}
      `
    }

    return `${renderCol(leftX, visual.left, false)}${renderCol(rightX, visual.right, true)}`
  }

  // 5. Large Circular Scorecard Gauges
  if (visual.type === 'scorecard') {
    const metrics = visual.metrics.slice(0, 3)
    const titleMarkup = visual.title
      ? `<text x="${x}" y="${vY + 26}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const colW = w / Math.max(1, metrics.length)
    const r = 72
    const circ = round1(2 * Math.PI * r)
    const cy = vY + (visual.title ? Math.round(vH * 0.46) : Math.round(vH * 0.42))

    const gauges = metrics
      .map((m, idx) => {
        const cx = round1(x + colW * idx + colW / 2)
        const pct = clamp(m.score, 0, 100)
        const dashOffset = round1(circ * (1 - pct / 100))
        const labelLines = wrapText(m.label, 14).slice(0, 2)
        const labelSvg = labelLines
          .map(
            (l, li) =>
              `<text x="${cx}" y="${cy + r + 42 + li * 30}" text-anchor="middle" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="700">${escapeXml(l)}</text>`
          )
          .join('')

        return `
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${isDark ? 'rgba(255,255,255,0.10)' : '#E2E8F0'}" stroke-width="15"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${idx === 1 ? theme.accentMain : idx === 2 ? theme.success : theme.accentSoft}" stroke-width="15" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" transform="rotate(-90 ${cx} ${cy})"/>
          <text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="32" font-weight="900">${escapeXml(m.display)}</text>
          ${labelSvg}
        `
      })
      .join('')

    return `
      ${titleMarkup}
      ${gauges}
    `
  }

  // 6. Open Polar Entity Radar Hub
  if (visual.type === 'radar') {
    const nodes = visual.nodes.slice(0, 6)
    const cx = x + w / 2
    const cy = round1(vY + vH / 2)
    const rx = 315
    const ry = clamp(vH * 0.35, 110, 165)

    const rings = [0.46, 0.78, 1.04]
      .map(
        (scale) =>
          `<ellipse cx="${cx}" cy="${cy}" rx="${round1(rx * scale)}" ry="${round1(ry * scale)}" fill="none" stroke="${theme.divider}" stroke-width="1.8" stroke-dasharray="7 8"/>`
      )
      .join('')

    const spokes = nodes
      .map((node, i) => {
        const theta = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, nodes.length)
        const nx = round1(cx + rx * Math.cos(theta))
        const ny = round1(cy + ry * Math.sin(theta))
        const pillW = Math.min(230, Math.max(150, node.length * 14 + 44))
        const pillH = 52

        return `
          <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${theme.accentSoft}" stroke-opacity="0.6" stroke-width="2.5"/>
          <rect x="${round1(nx - pillW / 2)}" y="${round1(ny - pillH / 2)}" width="${pillW}" height="${pillH}" rx="26" fill="${theme.cardBgInner}" stroke="${theme.accentMain}" stroke-opacity="0.75" stroke-width="2"/>
          <text x="${nx}" y="${round1(ny + 8)}" text-anchor="middle" fill="${theme.textPrimary}" font-family="ui-monospace, monospace" font-size="22" font-weight="800">${escapeXml(node)}</text>
        `
      })
      .join('')

    const hubW = Math.min(280, Math.max(210, visual.centerLabel.length * 16 + 56))

    return `
      ${rings}
      ${spokes}
      <rect x="${round1(cx - hubW / 2)}" y="${round1(cy - 34)}" width="${hubW}" height="68" rx="34" fill="${theme.accentMain}"/>
      <text x="${cx}" y="${round1(cy + 10)}" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="26" font-weight="900">${escapeXml(visual.centerLabel)}</text>
    `
  }

  // 7. Bold Cubic-Bezier Growth / Cost Curve
  if (visual.type === 'curve') {
    const plotX = x + 10
    const plotW = w - 20
    const plotY = vY + 74
    const plotH = Math.max(180, vH - 122)

    const allVals = [...visual.seriesA.points, ...visual.seriesB.points, 1]
    const maxP = Math.max(...allVals)

    const buildBezier = (pts: number[]): { d: string; area: string; lastX: number; lastY: number } => {
      const safe = pts.length >= 2 ? pts : [0, 1]
      const coords = safe.map((v, i) => ({
        px: round1(plotX + (i / (safe.length - 1)) * plotW),
        py: round1(plotY + plotH - clamp(v / maxP, 0.05, 1) * plotH),
      }))
      let d = `M ${coords[0].px} ${coords[0].py}`
      for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i]
        const p1 = coords[i + 1]
        const mx = round1((p0.px + p1.px) / 2)
        d += ` C ${mx} ${p0.py}, ${mx} ${p1.py}, ${p1.px} ${p1.py}`
      }
      const last = coords[coords.length - 1]
      const area = `${d} L ${last.px} ${plotY + plotH} L ${coords[0].px} ${plotY + plotH} Z`
      return { d, area, lastX: last.px, lastY: last.py }
    }

    const colA = visual.seriesA.tone === 'danger' ? theme.danger : isDark ? '#94A3B8' : '#64748B'
    const colB = visual.seriesB.tone === 'success' ? theme.success : theme.accentMain
    const curveA = buildBezier(visual.seriesA.points)
    const curveB = buildBezier(visual.seriesB.points)

    const titleMarkup = visual.title
      ? `<text x="${plotX}" y="${vY + 24}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="1.4">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const hGrid = [0, 0.33, 0.66, 1]
      .map((f) => {
        const gy = round1(plotY + f * plotH)
        return `<line x1="${plotX}" y1="${gy}" x2="${plotX + plotW}" y2="${gy}" stroke="${theme.divider}" stroke-width="1.5" stroke-dasharray="5 7"/>`
      })
      .join('')

    return `
      ${titleMarkup}
      <circle cx="${plotX + 12}" cy="${vY + 52}" r="8" fill="${colA}"/>
      <text x="${plotX + 28}" y="${vY + 60}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700">${escapeXml(visual.seriesA.label)}</text>
      <circle cx="${plotX + 260}" cy="${vY + 52}" r="8" fill="${colB}"/>
      <text x="${plotX + 276}" y="${vY + 60}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="800">${escapeXml(visual.seriesB.label)}</text>
      ${hGrid}
      <path d="${curveB.area}" fill="${colB}" fill-opacity="0.14"/>
      <path d="${curveA.d}" fill="none" stroke="${colA}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="${curveB.d}" fill="none" stroke="${colB}" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="${curveA.lastX}" cy="${curveA.lastY}" r="9" fill="${colA}"/>
      <circle cx="${curveB.lastX}" cy="${curveB.lastY}" r="11" fill="${colB}" stroke="#FFFFFF" stroke-width="3"/>
      <text x="${plotX}" y="${vY + vH - 8}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700">${escapeXml(visual.xStart)}</text>
      <text x="${plotX + plotW}" y="${vY + vH - 8}" text-anchor="end" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700">${escapeXml(visual.xEnd)}</text>
    `
  }

  return ''
}

// ----------------------------------------------------------------------------
// Main SVG Renderer
// ----------------------------------------------------------------------------

export function renderCarouselSlideSvg(
  slide: CarouselSlide,
  index: number,
  total: number,
  template: CarouselTemplate = 'editorial',
  options?: RenderCarouselOptions
): string {
  const isDark = slide.theme !== 'light'
  const accentKey = slide.accent || 'blue'
  const pal = ACCENT_PALETTES[template][accentKey]

  const bgStart =
    template === 'swiss'
      ? isDark
        ? '#09090B'
        : '#FFFFFF'
      : template === 'blueprint'
      ? isDark
        ? '#0B1324'
        : '#F1F5F9'
      : template === 'kinetic'
      ? isDark
        ? '#070B1A'
        : '#FAFAF9'
      : template === 'prism'
      ? isDark
        ? '#0E1117'
        : '#F9FAFB'
      : isDark
      ? '#0A0F1E'
      : '#F8FAFC'

  const bgEnd =
    template === 'swiss'
      ? isDark
        ? '#09090B'
        : '#FFFFFF'
      : template === 'blueprint'
      ? isDark
        ? '#0F1B33'
        : '#FFFFFF'
      : template === 'kinetic'
      ? isDark
        ? '#0E142D'
        : '#FFFFFF'
      : template === 'prism'
      ? isDark
        ? '#141B29'
        : '#FFFFFF'
      : isDark
      ? '#111C38'
      : '#FFFFFF'

  const textPrimary = isDark ? '#FFFFFF' : '#09090B'
  const textMuted = isDark ? '#CBD5E1' : '#475569'
  const cardBg =
    template === 'swiss'
      ? isDark
        ? '#18181B'
        : '#F4F4F5'
      : isDark
      ? 'rgba(255,255,255,0.06)'
      : '#FFFFFF'
  const cardBgInner =
    template === 'swiss'
      ? isDark
        ? '#111114'
        : '#FFFFFF'
      : isDark
      ? 'rgba(10,15,30,0.82)'
      : '#F8FAFC'
  const cardBorder =
    template === 'swiss'
      ? isDark
        ? '#27272A'
        : '#E4E4E7'
      : isDark
      ? 'rgba(255,255,255,0.16)'
      : '#CBD5E1'
  const divider = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'
  const gridStroke = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.05)'

  const pillTextColor = isDark
    ? pal.lightText
    : template === 'swiss' && accentKey === 'gold'
    ? '#92400E'
    : template === 'blueprint' && accentKey === 'blue'
    ? '#0369A1'
    : pal.main

  const theme: ThemeColors = {
    bgStart,
    bgEnd,
    textPrimary,
    textMuted,
    cardBg,
    cardBgInner,
    cardBorder,
    divider,
    gridStroke,
    accentMain: pal.main,
    accentSoft: pal.soft,
    accentLightText: pal.lightText,
    highlightColor: isDark ? pal.darkHighlight : pal.lightHighlight,
    accentBgAlpha: isDark ? pal.bgAlpha : '0.14',
    pillTextColor,
    danger: '#EF4444',
    dangerSoft: isDark ? '#FCA5A5' : '#DC2626',
    success: '#10B981',
    successSoft: isDark ? '#6EE7B7' : '#059669',
  }

  const safeTotal = Math.max(1, total)
  const progressWidth = Math.round(((index + 1) / safeTotal) * 936)
  const slideCounter = `${String(index + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`
  const topRightLabel =
    template === 'blueprint' ? `BLUEPRINT · ${slideCounter}` : slideCounter

  const FLOOR_CEILING = 1188
  const isCover = slide.kind === 'cover'
  const isCta = slide.kind === 'cta'
  let mainContentMarkup = ''

  // ==========================================================================
  // COMPOSITION A — BOTTOM-WEIGHTED LUXURY COVER
  // Full-bleed math geometry occupies open top half; bold type anchors bottom.
  // ==========================================================================
  if (isCover) {
    const coverSize = slide.headline.length > 56 ? 70 : slide.headline.length > 42 ? 78 : 88
    const coverWrap = coverSize >= 88 ? 16 : coverSize >= 78 ? 18 : 21
    const coverLineH = Math.round(coverSize * 1.1)
    const tokenLines = wrapHighlightedHeadline(slide.headline, slide.highlight, coverWrap)
    const bLines = slide.body ? wrapText(slide.body, 32).slice(0, 3) : []

    const eyebrowH = slide.eyebrow ? 78 : 0
    const headlineH = tokenLines.length * coverLineH
    const bodyH = bLines.length > 0 ? 38 + bLines.length * 46 : 0
    const totalBlockH = eyebrowH + headlineH + bodyH

    // Anchor bottom of cover block around y = 1110 so open top breathes dramatically!
    let topY = clamp(1110 - totalBlockH, 220, 620)

    const topAccentEmblem = `
      <rect x="72" y="196" width="54" height="54" rx="14" fill="${theme.accentMain}" fill-opacity="0.18" stroke="${theme.accentMain}" stroke-opacity="0.55" stroke-width="2"/>
      <polygon points="99,211 111,223 99,235 87,223" fill="${theme.accentMain}"/>
    `

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 24
    }

    const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
      x: 72,
      topY,
      fontSize: coverSize,
      maxChars: coverWrap,
      fontWeight: 900,
      theme,
      lineScale: 1.1,
    })

    const swissRule =
      template === 'swiss'
        ? `<rect x="44" y="${topY + 4}" width="11" height="${Math.max(60, hRes.bottomEdge - topY - 4)}" rx="5.5" fill="${theme.accentMain}"/>`
        : ''

    topY = hRes.bottomY + 46
    const bodySvg = bLines
      .map(
        (l, li) =>
          `<text x="72" y="${topY + 24 + li * 46}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="35" font-weight="400">${escapeXml(l)}</text>`
      )
      .join('\n')

    mainContentMarkup = `
      ${topAccentEmblem}
      ${eyebrowSvg}
      ${swissRule}
      ${hRes.svg}
      ${bodySvg}
    `
  }

  // ==========================================================================
  // COMPOSITION B — CENTERED MINIMAL CLOSE (Zero Face/Name Clutter)
  // ==========================================================================
  else if (isCta) {
    const emblemSvg = `
      <rect x="498" y="254" width="84" height="84" rx="22" fill="${theme.accentMain}" fill-opacity="0.16" stroke="${theme.accentMain}" stroke-opacity="0.55" stroke-width="2.5"/>
      <polygon points="540,276 560,296 540,316 520,296" fill="${theme.accentMain}"/>
    `

    let topY = 390
    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'center')
      eyebrowSvg = res.svg
      topY = res.nextY + 28
    }

    const ctaSize = slide.headline.length > 48 ? 56 : 64
    const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
      x: 540,
      topY,
      fontSize: ctaSize,
      maxChars: ctaSize >= 64 ? 21 : 25,
      fontWeight: 900,
      theme,
      align: 'center',
    })

    topY = hRes.bottomY + 42
    let bodySvg = ''
    if (slide.body) {
      const bLines = wrapText(slide.body, 34).slice(0, 3)
      const firstB = topY + 26
      bodySvg = bLines
        .map(
          (l, li) =>
            `<text x="540" y="${firstB + li * 46}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="33" font-weight="400">${escapeXml(l)}</text>`
        )
        .join('\n')
    }

    let bottomActionSvg = ''
    if (slide.stat) {
      bottomActionSvg = `
        <rect x="110" y="956" width="860" height="162" rx="28" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.20' : '0.11'}" stroke="${theme.accentMain}" stroke-opacity="0.6" stroke-width="2.5"/>
        <text x="540" y="1024" text-anchor="middle" fill="${theme.pillTextColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="40" font-weight="900">${escapeXml(slide.stat.value)}</text>
        <text x="540" y="1078" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="600">${escapeXml(slide.stat.label)}</text>
      `
    } else {
      const actionLabel = slide.actionTag || 'SAVE THIS POST · SHARE WITH A FOUNDER'
      bottomActionSvg = `
        <rect x="110" y="990" width="860" height="92" rx="46" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.18' : '0.11'}" stroke="${theme.accentMain}" stroke-opacity="0.55" stroke-width="2.2"/>
        <text x="540" y="1045" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, monospace" font-size="24" font-weight="800" letter-spacing="1.2">${escapeXml(actionLabel.toUpperCase())}</text>
      `
    }

    mainContentMarkup = `
      ${emblemSvg}
      ${eyebrowSvg}
      ${hRes.svg}
      ${bodySvg}
      ${bottomActionSvg}
    `
  }

  // ==========================================================================
  // COMPOSITION C — VERTICALLY CENTERED HERO METRIC POSTER
  // ==========================================================================
  else if (slide.stat && !slide.visual && (!slide.bullets || slide.bullets.length === 0)) {
    const val = slide.stat.value
    const valSize = val.length <= 9 ? 136 : val.length <= 15 ? 96 : 72
    const capLines = wrapText(slide.stat.label, 38).slice(0, 2)
    const hLines = wrapHighlightedHeadline(slide.headline, slide.highlight, 24)
    const bLines = slide.body ? wrapText(slide.body, 34).slice(0, 3) : []

    const totalH =
      (slide.eyebrow ? 88 : 0) +
      Math.round(valSize * 1.0) +
      82 +
      capLines.length * 40 +
      88 +
      hLines.length * Math.round(54 * 1.12) +
      (bLines.length > 0 ? 40 + bLines.length * 46 : 0)

    let topY = clamp(Math.round((FLOOR_CEILING + 160 - totalH) / 2), 184, 340)

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 32
    }

    const valBaseline = topY + Math.round(valSize * 0.85)
    const valSvg = `<text x="72" y="${valBaseline}" fill="${theme.highlightColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="${valSize}" font-weight="900" letter-spacing="-2.5">${escapeXml(val)}</text>`

    topY = valBaseline + 34
    const barSvg = `<rect x="72" y="${topY}" width="110" height="8" rx="4" fill="${theme.accentMain}"/>`
    topY += 46

    const capSvg = capLines
      .map(
        (l, li) =>
          `<text x="72" y="${topY + li * 40}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="30" font-weight="700">${escapeXml(l)}</text>`
      )
      .join('\n')
    topY += capLines.length * 40 + 40

    const divSvg = `<line x1="72" y1="${topY}" x2="1008" y2="${topY}" stroke="${theme.divider}" stroke-width="2"/>`
    topY += 48

    const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
      x: 72,
      topY,
      fontSize: 54,
      maxChars: 24,
      fontWeight: 900,
      theme,
    })

    topY = hRes.bottomY + 38
    const bodySvg = bLines
      .map(
        (l, li) =>
          `<text x="72" y="${topY + 26 + li * 46}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="33" font-weight="400">${escapeXml(l)}</text>`
      )
      .join('\n')

    mainContentMarkup = `
      ${eyebrowSvg}
      ${valSvg}
      ${barSvg}
      ${capSvg}
      ${divSvg}
      ${hRes.svg}
      ${bodySvg}
    `
  }

  // ==========================================================================
  // COMPOSITION E — ALTERNATING VISUAL DIAGRAM LAYOUTS
  //   index % 2 === 1 (Odd slides): Diagram FIRST at top, Headline + punch BELOW
  //   index % 2 === 0 (Even slides): Headline at top, Diagram expansive BELOW
  // ==========================================================================
  else if (slide.visual && slide.visual.type !== 'cover-hero') {
    const visualFirst = index % 2 === 1
    let topY = 182
    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 22
    }

    if (visualFirst) {
      // Reserve bottom band cleanly for headline + 1-2 line punchline
      const hSize = slide.headline.length > 42 ? 50 : 56
      const hLines = wrapHighlightedHeadline(slide.headline, slide.highlight, hSize >= 56 ? 23 : 26)
      const bLines = slide.body ? wrapText(slide.body, 36).slice(0, 2) : []
      const hBlockH = hLines.length * Math.round(hSize * 1.12)
      const bBlockH = bLines.length > 0 ? 28 + bLines.length * 42 : 0
      const bottomBandH = hBlockH + bBlockH + 46

      const vY = topY + 6
      const vH = clamp(FLOOR_CEILING - vY - bottomBandH - 26, 260, 520)
      const visualSvg = renderVisualBlock(slide.visual, vY, vH, theme, isDark, template)

      const copyTop = vY + vH + 34
      const divSvg = `<line x1="72" y1="${copyTop}" x2="1008" y2="${copyTop}" stroke="${theme.divider}" stroke-width="2"/>`

      const hStart = copyTop + 34
      const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
        x: 72,
        topY: hStart,
        fontSize: hSize,
        maxChars: hSize >= 56 ? 23 : 26,
        fontWeight: 900,
        theme,
      })

      const bodyY = hRes.bottomY + 34
      const bodySvg = bLines
        .map(
          (l, li) =>
            `<text x="72" y="${bodyY + 24 + li * 42}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="31" font-weight="400">${escapeXml(l)}</text>`
        )
        .join('\n')

      mainContentMarkup = `
        ${eyebrowSvg}
        ${visualSvg}
        ${divSvg}
        ${hRes.svg}
        ${bodySvg}
      `
    } else {
      // Standard Headline-Top + Large Diagram Below
      const hSize = slide.headline.length > 42 ? 52 : 58
      const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
        x: 72,
        topY,
        fontSize: hSize,
        maxChars: hSize >= 58 ? 22 : 25,
        fontWeight: 900,
        theme,
      })

      const swissRule =
        template === 'swiss'
          ? `<rect x="44" y="${topY + 4}" width="10" height="${Math.max(48, hRes.bottomEdge - topY - 4)}" rx="5" fill="${theme.accentMain}"/>`
          : ''

      topY = hRes.bottomY + 32

      let bodySvg = ''
      if (slide.body) {
        const bLines = wrapText(slide.body, 36).slice(0, 2)
        const firstB = topY + 24
        bodySvg = bLines
          .map(
            (l, li) =>
              `<text x="72" y="${firstB + li * 42}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="31" font-weight="400">${escapeXml(l)}</text>`
          )
          .join('\n')
        topY = firstB + (bLines.length - 1) * 42 + 34
      }

      const vH = clamp(FLOOR_CEILING - topY - 12, 260, 560)
      const visualSvg = renderVisualBlock(slide.visual, topY, vH, theme, isDark, template)

      mainContentMarkup = `
        ${eyebrowSvg}
        ${swissRule}
        ${hRes.svg}
        ${bodySvg}
        ${visualSvg}
      `
    }
  }

  // ==========================================================================
  // COMPOSITION D — 3 ALTERNATING MAGAZINE TEXT LAYOUTS BY INDEX
  //   index % 3 === 1 -> Asymmetric 2-Column Editorial (giant left numeral rail)
  //   index % 3 === 2 -> Right-Aligned Bold Statement + Right Accent Rule
  //   index % 3 === 0 -> Vertically Centered Open Typographic Stack
  // ==========================================================================
  else {
    const layoutVariant = index % 3
    const bullets = slide.bullets || []
    const stepNum =
      slide.kind === 'checklist'
        ? '✓'
        : slide.eyebrow?.match(/\b0?(\d)\b/)?.[0]?.padStart(2, '0') ||
          String(index + 1).padStart(2, '0')

    if (layoutVariant === 1) {
      // ASYMMETRIC TWO-COLUMN MAGAZINE LAYOUT (Left numeric rail, right editorial col)
      const rightX = 296
      const hSize = slide.headline.length > 36 ? 46 : 52
      const hLines = wrapHighlightedHeadline(slide.headline, slide.highlight, hSize >= 52 ? 19 : 21)
      const bLines = slide.body ? wrapText(slide.body, 28).slice(0, 3) : []
      const bulSize = bullets.length >= 4 ? 26 : 29
      const bulLineH = bulSize + 9
      const bulWrap = bulSize >= 29 ? 28 : 31
      const measuredBullets = bullets.map((b) => {
        const lines = wrapText(b, bulWrap)
        return { lines, rowH: lines.length * bulLineH + 22 }
      })

      const totalRightH =
        (slide.eyebrow ? 74 : 0) +
        hLines.length * Math.round(hSize * 1.12) +
        (bLines.length > 0 ? 32 + bLines.length * 40 : 28) +
        measuredBullets.reduce((s, m) => s + m.rowH, 0)

      let topY = clamp(Math.round((FLOOR_CEILING + 170 - totalRightH) / 2), 184, 340)
      const railTop = topY

      const leftRailSvg = `
        <text x="164" y="${railTop + 148}" text-anchor="middle" fill="${theme.accentMain}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="146" font-weight="900" letter-spacing="-4">${escapeXml(stepNum)}</text>
        <text x="164" y="${railTop + 190}" text-anchor="middle" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="2">KEY POINT</text>
        <line x1="264" y1="${railTop}" x2="264" y2="${Math.min(FLOOR_CEILING - 20, railTop + Math.max(360, totalRightH))}" stroke="${theme.divider}" stroke-width="2"/>
      `

      let eyebrowSvg = ''
      if (slide.eyebrow) {
        const res = renderEyebrow(slide.eyebrow, topY, theme, 'left', rightX)
        eyebrowSvg = res.svg
        topY = res.nextY + 20
      }

      const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
        x: rightX,
        topY,
        fontSize: hSize,
        maxChars: hSize >= 52 ? 19 : 21,
        fontWeight: 900,
        theme,
      })

      topY = hRes.bottomY + 32
      let bodySvg = ''
      if (bLines.length > 0) {
        const firstB = topY + 22
        bodySvg = bLines
          .map(
            (l, li) =>
              `<text x="${rightX}" y="${firstB + li * 40}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="400">${escapeXml(l)}</text>`
          )
          .join('\n')
        topY = firstB + (bLines.length - 1) * 40 + 36
      }

      const bulletsSvg = measuredBullets
        .map((item, idx) => {
          const rowY = topY
          topY += item.rowH
          const badge = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
          const linesSvg = item.lines
            .map(
              (l, li) =>
                `<text x="${rightX + 54}" y="${rowY + bulSize + li * bulLineH}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="${bulSize}" font-weight="600">${escapeXml(l)}</text>`
            )
            .join('\n')
          const div =
            idx < measuredBullets.length - 1
              ? `<line x1="${rightX}" y1="${topY - 10}" x2="1008" y2="${topY - 10}" stroke="${theme.divider}" stroke-width="1.5"/>`
              : ''
          return `
            <text x="${rightX}" y="${rowY + bulSize}" fill="${theme.accentMain}" font-family="ui-monospace, monospace" font-size="${bulSize}" font-weight="900">${badge}</text>
            ${linesSvg}
            ${div}
          `
        })
        .join('\n')

      mainContentMarkup = `
        ${leftRailSvg}
        ${eyebrowSvg}
        ${hRes.svg}
        ${bodySvg}
        ${bulletsSvg}
      `
    } else if (layoutVariant === 2) {
      // RIGHT-ALIGNED BOLD HEADLINE + RIGHT VERTICAL ACCENT RULE
      const hSize = slide.headline.length > 42 ? 52 : 60
      const hLines = wrapHighlightedHeadline(slide.headline, slide.highlight, hSize >= 60 ? 22 : 25)
      const bLines = slide.body ? wrapText(slide.body, 34).slice(0, 3) : []
      const bulSize = bullets.length >= 4 ? 28 : 31
      const bulLineH = bulSize + 10
      const bulWrap = bulSize >= 31 ? 33 : 36
      const measuredBullets = bullets.map((b) => {
        const lines = wrapText(b, bulWrap)
        return { lines, rowH: lines.length * bulLineH + 24 }
      })

      const totalH =
        (slide.eyebrow ? 78 : 0) +
        hLines.length * Math.round(hSize * 1.12) +
        (bLines.length > 0 ? 36 + bLines.length * 44 : 28) +
        measuredBullets.reduce((s, m) => s + m.rowH, 0) +
        24

      let topY = clamp(Math.round((FLOOR_CEILING + 165 - totalH) / 2), 184, 340)

      let eyebrowSvg = ''
      if (slide.eyebrow) {
        const res = renderEyebrow(slide.eyebrow, topY, theme, 'right')
        eyebrowSvg = res.svg
        topY = res.nextY + 24
      }

      const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
        x: 1008,
        topY,
        fontSize: hSize,
        maxChars: hSize >= 60 ? 22 : 25,
        fontWeight: 900,
        theme,
        align: 'right',
      })

      const rightAccentBar = `<rect x="1022" y="${topY + 4}" width="10" height="${Math.max(54, hRes.bottomEdge - topY - 4)}" rx="5" fill="${theme.accentMain}"/>`
      topY = hRes.bottomY + 36

      let bodySvg = ''
      if (bLines.length > 0) {
        const firstB = topY + 24
        bodySvg = bLines
          .map(
            (l, li) =>
              `<text x="1008" y="${firstB + li * 44}" text-anchor="end" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="33" font-weight="400">${escapeXml(l)}</text>`
          )
          .join('\n')
        topY = firstB + (bLines.length - 1) * 44 + 40
      }

      let dividerBeforeBullets = ''
      if (measuredBullets.length > 0) {
        dividerBeforeBullets = `<line x1="72" y1="${topY - 12}" x2="1008" y2="${topY - 12}" stroke="${theme.divider}" stroke-width="2"/>`
        topY += 14
      }

      const bulletsSvg = measuredBullets
        .map((item, idx) => {
          const rowY = topY
          topY += item.rowH
          const badge = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
          const linesSvg = item.lines
            .map(
              (l, li) =>
                `<text x="148" y="${rowY + bulSize + li * bulLineH}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="${bulSize}" font-weight="600">${escapeXml(l)}</text>`
            )
            .join('\n')
          const div =
            idx < measuredBullets.length - 1
              ? `<line x1="72" y1="${topY - 10}" x2="1008" y2="${topY - 10}" stroke="${theme.divider}" stroke-width="1.5"/>`
              : ''
          return `
            <text x="72" y="${rowY + bulSize}" fill="${theme.accentMain}" font-family="ui-monospace, monospace" font-size="${bulSize}" font-weight="900">${badge}</text>
            ${linesSvg}
            ${div}
          `
        })
        .join('\n')

      mainContentMarkup = `
        ${eyebrowSvg}
        ${rightAccentBar}
        ${hRes.svg}
        ${bodySvg}
        ${dividerBeforeBullets}
        ${bulletsSvg}
      `
    } else {
      // VERTICALLY CENTERED OPEN EDITORIAL STACK
      const hSize = slide.headline.length > 42 ? 52 : 60
      const hLines = wrapHighlightedHeadline(slide.headline, slide.highlight, hSize >= 60 ? 22 : 25)
      const bLines = slide.body ? wrapText(slide.body, 34).slice(0, 3) : []
      const bulSize = bullets.length >= 4 ? 28 : 32
      const bulLineH = bulSize + 10
      const bulWrap = bulSize >= 32 ? 32 : 36
      const measuredBullets = bullets.map((b) => {
        const lines = wrapText(b, bulWrap)
        return { lines, rowH: lines.length * bulLineH + 26 }
      })

      const totalH =
        (slide.eyebrow ? 78 : 0) +
        hLines.length * Math.round(hSize * 1.12) +
        (bLines.length > 0 ? 36 + bLines.length * 46 : 30) +
        measuredBullets.reduce((s, m) => s + m.rowH, 0)

      let topY = clamp(Math.round((FLOOR_CEILING + 165 - totalH) / 2), 184, 360)

      const watermarkSvg = `<text x="1008" y="${topY + 150}" text-anchor="end" fill="${theme.textPrimary}" fill-opacity="0.05" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="220" font-weight="900">${escapeXml(stepNum)}</text>`

      let eyebrowSvg = ''
      if (slide.eyebrow) {
        const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
        eyebrowSvg = res.svg
        topY = res.nextY + 24
      }

      const hRes = renderHeadlineSvg(slide.headline, slide.highlight, {
        x: 72,
        topY,
        fontSize: hSize,
        maxChars: hSize >= 60 ? 22 : 25,
        fontWeight: 900,
        theme,
      })

      const swissRule =
        template === 'swiss'
          ? `<rect x="44" y="${topY + 4}" width="10" height="${Math.max(48, hRes.bottomEdge - topY - 4)}" rx="5" fill="${theme.accentMain}"/>`
          : ''

      topY = hRes.bottomY + 34

      let bodySvg = ''
      if (bLines.length > 0) {
        const firstB = topY + 24
        bodySvg = bLines
          .map(
            (l, li) =>
              `<text x="72" y="${firstB + li * 46}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="400">${escapeXml(l)}</text>`
          )
          .join('\n')
        topY = firstB + (bLines.length - 1) * 46 + 38
      }

      const bulletsSvg = measuredBullets
        .map((item, idx) => {
          const rowY = topY
          topY += item.rowH
          const badge = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
          const linesSvg = item.lines
            .map(
              (l, li) =>
                `<text x="148" y="${rowY + bulSize + li * bulLineH}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="${bulSize}" font-weight="600">${escapeXml(l)}</text>`
            )
            .join('\n')
          const div =
            idx < measuredBullets.length - 1
              ? `<line x1="72" y1="${topY - 10}" x2="1008" y2="${topY - 10}" stroke="${theme.divider}" stroke-width="1.5"/>`
              : ''
          return `
            <text x="72" y="${rowY + bulSize}" fill="${theme.accentMain}" font-family="ui-monospace, monospace" font-size="${bulSize}" font-weight="900">${badge}</text>
            ${linesSvg}
            ${div}
          `
        })
        .join('\n')

      mainContentMarkup = `
        ${watermarkSvg}
        ${eyebrowSvg}
        ${swissRule}
        ${hRes.svg}
        ${bodySvg}
        ${bulletsSvg}
      `
    }
  }

  // --------------------------------------------------------------------------
  // Generative Template Background Composition
  // --------------------------------------------------------------------------
  let bgDecorMarkup = ''
  if (template === 'editorial') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#grid)"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildOrbitalGeometrySvg(theme.accentSoft, isDark, isCover)}
    `
  } else if (template === 'swiss') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#dotMatrix)"/>
      <path d="M 996 154 L 1020 154 M 1008 142 L 1008 166" stroke="${theme.accentMain}" stroke-opacity="0.5" stroke-width="2.2"/>
    `
  } else if (template === 'blueprint') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#grid)"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildBlueprintBracketsSvg(theme.accentSoft, isDark)}
    `
  } else if (template === 'kinetic') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildHarmonicRibbonSvg(theme.accentSoft, isDark, isCover)}
    `
  } else {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#prismIso)"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildPrismFacetsSvg(theme.accentMain, isDark, isCover)}
    `
  }

  // Clean Minimalist Domain-Only Footer Signature
  const footerDomain = options?.footerDomain || 'marveldevelops.com'
  const swipeHintText = index < safeTotal - 1 ? 'SWIPE →' : 'SAVE & SHARE ↗'
  const swipePillW = index < safeTotal - 1 ? 168 : 262
  const swipeHintColor = isDark
    ? theme.accentSoft
    : template === 'swiss' && accentKey === 'gold'
    ? '#92400E'
    : template === 'blueprint' && accentKey === 'blue'
    ? '#0369A1'
    : theme.accentMain

  const swipeMarkup = `
    <rect x="${1008 - swipePillW}" y="1240" width="${swipePillW}" height="48" rx="24" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.18' : '0.12'}" stroke="${theme.accentMain}" stroke-opacity="0.5" stroke-width="1.8"/>
    <text x="${1008 - swipePillW / 2}" y="1272" text-anchor="middle" fill="${swipeHintColor}" font-family="ui-monospace, monospace" font-size="22" font-weight="800" letter-spacing="1.1">${swipeHintText}</text>
  `

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="100%" stop-color="${theme.bgEnd}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${theme.accentMain}" stop-opacity="${isDark ? '0.32' : '0.12'}"/>
      <stop offset="100%" stop-color="${theme.accentMain}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${theme.gridStroke}" stroke-width="1.2"/>
    </pattern>
    <pattern id="dotMatrix" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="16" cy="16" r="1.5" fill="${theme.textMuted}" fill-opacity="${isDark ? '0.14' : '0.18'}"/>
    </pattern>
    <pattern id="prismIso" width="70" height="121" patternUnits="userSpaceOnUse">
      <path d="M 35 0 L 70 20 L 70 60 L 35 80 L 0 60 L 0 20 Z M 35 80 L 35 121" fill="none" stroke="${theme.gridStroke}" stroke-width="1.1"/>
    </pattern>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)"/>
  ${bgDecorMarkup}

  <!-- Top Progress Track & Slide Counter -->
  <rect x="72" y="64" width="936" height="8" rx="4" fill="${isDark ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}"/>
  <rect x="72" y="64" width="${progressWidth}" height="8" rx="4" fill="${theme.accentMain}"/>
  <text x="72" y="116" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="2">MARVEL DEVELOPS</text>
  <text x="1008" y="116" text-anchor="end" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700">${topRightLabel}</text>

  <!-- Art-Directed Slide Composition -->
  ${mainContentMarkup}

  <!-- Minimal Domain-Only Footer Signature -->
  <line x1="72" y1="1208" x2="1008" y2="1208" stroke="${theme.divider}" stroke-width="2"/>
  <rect x="72" y="1256" width="14" height="14" rx="4" fill="${theme.accentMain}"/>
  <text x="100" y="1272" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="24" font-weight="700" letter-spacing="0.5">${escapeXml(footerDomain)}</text>
  ${swipeMarkup}
</svg>`
}
