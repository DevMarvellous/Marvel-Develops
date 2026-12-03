// ============================================================================
// 1080x1350 (4:5 PORTRAIT) EDITORIAL CAROUSEL SVG STUDIO
//
// Strict top-down mathematical flow engine with:
//   - 5 distinct editorial design templates:
//       'editorial'  -> Architectural grid + polar orbital geometry
//       'swiss'      -> High-contrast obsidian/white + dot-matrix + bold rule
//       'blueprint'  -> Technical slate + CAD corner brackets + coordinate ticks
//       'kinetic'    -> Harmonic cubic-Bezier multi-strand wave ribbons
//       'prism'      -> Isometric geometric wireframe + layered facet shards
//   - 8 modular SVG visual/diagram blocks ('bars', 'flow', 'browser', 'split',
//     'scorecard', 'radar', 'curve', 'cover-hero')
//   - Inline headline keyword highlighting via <tspan>
//   - Embedded founder portrait (<clipPath>) & universal cross-platform footer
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
  avatarDataUri?: string | null
  footerSubtitle?: string
}

interface ThemeColors {
  bgStart: string
  bgEnd: string
  textPrimary: string
  textMuted: string
  cardBg: string
  cardBgInner: string
  cardBorder: string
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
// Generative Mathematical Backgrounds
// ----------------------------------------------------------------------------

function buildHarmonicRibbonSvg(color: string, isDark: boolean): string {
  const strands = 9
  const paths: string[] = []
  for (let s = 0; s < strands; s++) {
    const offsetY = (s - strands / 2) * 14
    const phase = s * 0.22
    const amp = 75 + s * 6
    const pts: string[] = []
    const steps = 12
    for (let i = 0; i <= steps; i++) {
      const x = round1((i / steps) * 1160 - 40)
      const y = round1(
        260 +
          i * 38 +
          Math.sin((i / steps) * Math.PI * 2.1 + phase) * amp +
          offsetY
      )
      pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
    }
    const opacity = round1((isDark ? 0.14 : 0.09) - Math.abs(s - 4) * 0.012)
    paths.push(
      `<path d="${pts.join(' ')}" fill="none" stroke="${color}" stroke-opacity="${Math.max(0.03, opacity)}" stroke-width="${s === 4 ? 2.4 : 1.3}"/>`
    )
  }
  return `<g>${paths.join('')}</g>`
}

function buildOrbitalGeometrySvg(color: string, isDark: boolean): string {
  const cx = 920
  const cy = 220
  const radii = [120, 190, 260, 340]
  const rings = radii
    .map((r, idx) => {
      const dash = idx % 2 === 1 ? 'stroke-dasharray="8 10"' : ''
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-opacity="${isDark ? 0.14 : 0.09}" stroke-width="1.4" ${dash}/>`
    })
    .join('')

  const dots = [0.65, 1.45, 2.35, 3.1].map((angle, i) => {
    const r = radii[i % radii.length]
    const x = round1(cx + r * Math.cos(angle))
    const y = round1(cy + r * Math.sin(angle))
    return `<circle cx="${x}" cy="${y}" r="5" fill="${color}" fill-opacity="${isDark ? 0.45 : 0.3}"/>`
  })

  return `<g>${rings}${dots.join('')}</g>`
}

function buildPrismFacetsSvg(color: string, isDark: boolean): string {
  const op = isDark ? 0.08 : 0.055
  return `
    <g>
      <polygon points="820,40 1080,140 940,360" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-opacity="${op * 2}" stroke-width="1.4"/>
      <polygon points="940,360 1080,140 1080,460" fill="${color}" fill-opacity="${op * 0.7}" stroke="${color}" stroke-opacity="${op * 1.6}" stroke-width="1.2"/>
      <polygon points="730,190 940,360 800,440" fill="${color}" fill-opacity="${op * 0.5}" stroke="${color}" stroke-opacity="${op * 1.4}" stroke-width="1.2"/>
    </g>
  `
}

function buildBlueprintBracketsSvg(color: string, isDark: boolean): string {
  const strokeOp = isDark ? 0.42 : 0.35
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
      <rect x="36" y="36" width="1008" height="1278" rx="26" fill="none" stroke="${color}" stroke-opacity="0.22" stroke-width="1.8"/>
      <path d="M 36 88 L 36 36 L 88 36" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 992 36 L 1044 36 L 1044 88" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 36 1262 L 36 1314 L 88 1314" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      <path d="M 992 1314 L 1044 1314 L 1044 1262" fill="none" stroke="${color}" stroke-opacity="${strokeOp}" stroke-width="3"/>
      ${tickMarks.join('')}
    </g>
  `
}

// ----------------------------------------------------------------------------
// 8 Modular Visual Diagram Renderers (Strictly Bounded Inside [72..1008, vY..vY+vH])
// ----------------------------------------------------------------------------

function toneColor(tone: VisualTone | undefined, theme: ThemeColors, isDark: boolean): string {
  if (tone === 'danger') return theme.danger
  if (tone === 'success') return theme.success
  if (tone === 'muted') return isDark ? '#64748B' : '#94A3B8'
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
  const radius = template === 'blueprint' ? 16 : 24

  // 1. Horizontal Comparison Bars
  if (visual.type === 'bars') {
    const items = visual.items.slice(0, 4)
    const maxVal = Math.max(1, ...items.map((i) => Math.max(0.01, i.value)))
    const headerOffset = visual.title ? 54 : 24
    const innerTop = vY + headerOffset
    const availH = Math.max(120, vH - headerOffset - 22)
    const rowH = availH / Math.max(1, items.length)
    const barTrackX = x + 36
    const barTrackW = w - 72

    const titleMarkup = visual.title
      ? `<text x="${x + 36}" y="${vY + 38}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const gridLines = [0.25, 0.5, 0.75, 1]
      .map((frac) => {
        const gx = round1(barTrackX + barTrackW * frac)
        return `<line x1="${gx}" y1="${innerTop}" x2="${gx}" y2="${vY + vH - 20}" stroke="${theme.gridStroke}" stroke-width="1.2" stroke-dasharray="4 6"/>`
      })
      .join('')

    const rows = items
      .map((item, idx) => {
        const ry = round1(innerTop + idx * rowH)
        const fill = toneColor(item.tone, theme, isDark)
        const ratio = clamp(item.value / maxVal, 0.06, 1)
        const barW = round1(barTrackW * ratio)
        const barY = ry + Math.round(rowH * 0.48)
        const barH = clamp(Math.round(rowH * 0.34), 18, 28)

        return `
          <text x="${barTrackX}" y="${ry + 24}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700">${escapeXml(item.label)}</text>
          <text x="${barTrackX + barTrackW}" y="${ry + 24}" text-anchor="end" fill="${fill}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="23" font-weight="900">${escapeXml(item.display)}</text>
          <rect x="${barTrackX}" y="${barY}" width="${barTrackW}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${isDark ? 'rgba(255,255,255,0.08)' : '#E2E8F0'}"/>
          <rect x="${barTrackX}" y="${barY}" width="${barW}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${fill}"/>
        `
      })
      .join('')

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      ${gridLines}
      ${titleMarkup}
      ${rows}
    `
  }

  // 2. Workflow Node Flow Graph
  if (visual.type === 'flow') {
    const steps = visual.steps.slice(0, 4)
    const count = Math.max(2, steps.length)
    const titleMarkup = visual.title
      ? `<text x="${x + 32}" y="${vY + 36}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const innerPad = 30
    const gap = 28
    const nodeW = round1((w - innerPad * 2 - gap * (count - 1)) / count)
    const nodeH = Math.min(168, vH - (visual.title ? 74 : 44))
    const nodeY = round1(vY + (visual.title ? 54 : Math.round((vH - nodeH) / 2)))

    const connectors: string[] = []
    const cards: string[] = []

    steps.forEach((step, idx) => {
      const nx = round1(x + innerPad + idx * (nodeW + gap))
      const cy = round1(nodeY + nodeH / 2)
      const active = Boolean(step.active)
      const stroke = active ? theme.accentMain : theme.cardBorder
      const fill = active
        ? isDark
          ? 'rgba(37,99,235,0.20)'
          : 'rgba(37,99,235,0.08)'
        : theme.cardBgInner

      if (idx < count - 1) {
        const startX = nx + nodeW
        const endX = nx + nodeW + gap
        const midX = round1((startX + endX) / 2)
        connectors.push(`
          <path d="M ${startX} ${cy} C ${midX} ${cy}, ${midX} ${cy}, ${endX - 6} ${cy}" fill="none" stroke="${theme.accentSoft}" stroke-width="2.5"/>
          <polyline points="${endX - 11},${cy - 6} ${endX - 3},${cy} ${endX - 11},${cy + 6}" fill="none" stroke="${theme.accentSoft}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        `)
      }

      const labelLines = wrapText(step.label, count === 4 ? 14 : 18).slice(0, 2)
      const subLines = step.sub ? wrapText(step.sub, count === 4 ? 16 : 20).slice(0, 2) : []
      const labelStartY = nodeY + (subLines.length > 0 ? 72 : 84)

      const labelSvg = labelLines
        .map(
          (l, li) =>
            `<text x="${round1(nx + nodeW / 2)}" y="${labelStartY + li * 25}" text-anchor="middle" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="20" font-weight="800">${escapeXml(l)}</text>`
        )
        .join('')

      const subSvg = subLines
        .map(
          (l, li) =>
            `<text x="${round1(nx + nodeW / 2)}" y="${labelStartY + labelLines.length * 25 + 12 + li * 21}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="500">${escapeXml(l)}</text>`
        )
        .join('')

      cards.push(`
        <rect x="${nx}" y="${nodeY}" width="${nodeW}" height="${nodeH}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2.5 : 1.8}"/>
        <circle cx="${round1(nx + nodeW / 2)}" cy="${nodeY + 28}" r="14" fill="${active ? theme.accentMain : theme.cardBorder}" fill-opacity="${active ? 0.35 : 0.5}"/>
        <circle cx="${round1(nx + nodeW / 2)}" cy="${nodeY + 28}" r="6" fill="${active ? theme.accentSoft : theme.textMuted}"/>
        ${labelSvg}
        ${subSvg}
      `)
    })

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      ${titleMarkup}
      ${connectors.join('')}
      ${cards.join('')}
    `
  }

  // 3. Browser Conversion Wireframe ('leaky' vs 'focused')
  if (visual.type === 'browser') {
    const innerY = vY + 18
    const innerH = vH - (visual.caption ? 60 : 36)
    const frameX = x + 28
    const frameW = w - 56

    const modeContent =
      visual.mode === 'leaky'
        ? (() => {
            const links = ['Home', 'About', 'Blog', 'Pricing', 'Careers']
            const linkPills = links
              .map((lbl, idx) => {
                const lx = frameX + 220 + idx * 124
                return `
                  <rect x="${lx}" y="${innerY + 68}" width="106" height="32" rx="8" fill="${isDark ? 'rgba(239,68,68,0.18)' : 'rgba(239,68,68,0.12)'}" stroke="${theme.danger}" stroke-opacity="0.7" stroke-width="1.5"/>
                  <text x="${lx + 53}" y="${innerY + 89}" text-anchor="middle" fill="${theme.dangerSoft}" font-family="ui-monospace, monospace" font-size="14" font-weight="700">${lbl} ↗</text>
                `
              })
              .join('')

            return `
              <rect x="${frameX + 24}" y="${innerY + 68}" width="118" height="32" rx="8" fill="${theme.cardBorder}"/>
              ${linkPills}
              <rect x="${frameX + 36}" y="${innerY + 124}" width="460" height="24" rx="6" fill="${theme.cardBorder}"/>
              <rect x="${frameX + 36}" y="${innerY + 160}" width="360" height="18" rx="6" fill="${theme.cardBorder}" fill-opacity="0.6"/>
              <rect x="${frameX + 36}" y="${innerY + 198}" width="150" height="40" rx="10" fill="${theme.cardBorder}"/>
              <rect x="${frameX + 200}" y="${innerY + 198}" width="150" height="40" rx="10" fill="${theme.cardBorder}"/>
              <rect x="${frameX + 540}" y="${innerY + 124}" width="300" height="114" rx="14" fill="${isDark ? 'rgba(239,68,68,0.14)' : 'rgba(239,68,68,0.08)'}" stroke="${theme.danger}" stroke-opacity="0.65" stroke-width="1.8"/>
              <text x="${frameX + 690}" y="${innerY + 174}" text-anchor="middle" fill="${theme.dangerSoft}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="24" font-weight="900">5+ EXIT LEAKS</text>
              <text x="${frameX + 690}" y="${innerY + 206}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="17" font-weight="500">Cold visitors drift away</text>
            `
          })()
        : `
            <rect x="${frameX + 320}" y="${innerY + 68}" width="240" height="26" rx="13" fill="${theme.accentMain}" fill-opacity="0.22"/>
            <text x="${frameX + 440}" y="${innerY + 86}" text-anchor="middle" fill="${theme.accentLightText}" font-family="ui-monospace, monospace" font-size="14" font-weight="700">ZERO NAVBAR DISTRACTIONS</text>
            <rect x="${frameX + 160}" y="${innerY + 112}" width="560" height="28" rx="8" fill="${theme.textPrimary}" fill-opacity="0.18"/>
            <rect x="${frameX + 230}" y="${innerY + 150}" width="420" height="16" rx="6" fill="${theme.textMuted}" fill-opacity="0.25"/>
            <rect x="${frameX + 280}" y="${innerY + 186}" width="320" height="54" rx="27" fill="${theme.success}"/>
            <text x="${frameX + 440}" y="${innerY + 221}" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="22" font-weight="900">1 CLEAR ACTION →</text>
          `

    const captionMarkup = visual.caption
      ? `<text x="${x + w / 2}" y="${vY + vH - 18}" text-anchor="middle" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18" font-weight="700">${escapeXml(visual.caption)}</text>`
      : ''

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      <rect x="${frameX}" y="${innerY}" width="${frameW}" height="${innerH}" rx="18" fill="${theme.cardBgInner}" stroke="${theme.cardBorder}" stroke-width="2"/>
      <rect x="${frameX}" y="${innerY}" width="${frameW}" height="46" rx="18" fill="${isDark ? 'rgba(255,255,255,0.05)' : '#E2E8F0'}"/>
      <circle cx="${frameX + 28}" cy="${innerY + 23}" r="6" fill="#EF4444"/>
      <circle cx="${frameX + 48}" cy="${innerY + 23}" r="6" fill="#F59E0B"/>
      <circle cx="${frameX + 68}" cy="${innerY + 23}" r="6" fill="#10B981"/>
      <rect x="${frameX + 180}" y="${innerY + 10}" width="520" height="26" rx="13" fill="${isDark ? 'rgba(15,23,42,0.75)' : '#FFFFFF'}"/>
      <text x="${frameX + 440}" y="${innerY + 28}" text-anchor="middle" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="15" font-weight="600">${escapeXml(visual.url)}</text>
      ${modeContent}
      ${captionMarkup}
    `
  }

  // 4. Side-by-Side Split Comparison
  if (visual.type === 'split') {
    const colW = 454
    const leftX = x
    const rightX = x + colW + 28

    const renderCol = (
      colX: number,
      data: { tag: string; title: string; points: string[]; tone?: VisualTone },
      isGood: boolean
    ) => {
      const tone = data.tone === 'danger' ? theme.danger : data.tone === 'success' ? theme.success : data.tone === 'accent' ? theme.accentMain : theme.textMuted
      const pillBg = data.tone === 'danger' ? '0.16' : '0.18'
      const titleLines = wrapText(data.title, 22).slice(0, 2)
      let cy = vY + 74

      const titleSvg = titleLines
        .map((line, i) => {
          const ty = cy + i * 31
          return `<text x="${colX + 28}" y="${ty}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="24" font-weight="800">${escapeXml(line)}</text>`
        })
        .join('')

      cy += titleLines.length * 31 + 16
      const pointsSvg = data.points
        .slice(0, 3)
        .map((pt) => {
          const pLines = wrapText(pt, 26).slice(0, 2)
          const rowStart = cy
          cy += pLines.length * 26 + 14
          const mark = isGood ? '✓' : '×'
          const markColor = isGood ? theme.success : theme.danger
          const textLines = pLines
            .map(
              (pl, li) =>
                `<text x="${colX + 58}" y="${rowStart + li * 25}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="20" font-weight="500">${escapeXml(pl)}</text>`
            )
            .join('')
          return `
            <text x="${colX + 30}" y="${rowStart}" fill="${markColor}" font-family="ui-monospace, monospace" font-size="22" font-weight="900">${mark}</text>
            ${textLines}
          `
        })
        .join('')

      return `
        <rect x="${colX}" y="${vY}" width="${colW}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${isGood ? tone : theme.cardBorder}" stroke-opacity="${isGood ? 0.65 : 1}" stroke-width="${isGood ? 2.4 : 2}"/>
        <rect x="${colX + 28}" y="${vY + 22}" width="190" height="32" rx="16" fill="${tone}" fill-opacity="${pillBg}"/>
        <text x="${colX + 123}" y="${vY + 43}" text-anchor="middle" fill="${isGood ? (isDark ? theme.successSoft : '#047857') : (isDark ? theme.dangerSoft : '#B91C1C')}" font-family="ui-monospace, monospace" font-size="15" font-weight="800" letter-spacing="1.2">${escapeXml(data.tag.toUpperCase())}</text>
        ${titleSvg}
        ${pointsSvg}
      `
    }

    return `${renderCol(leftX, visual.left, false)}${renderCol(rightX, visual.right, true)}`
  }

  // 5. Mathematical Radial Scorecard Arcs
  if (visual.type === 'scorecard') {
    const metrics = visual.metrics.slice(0, 3)
    const titleMarkup = visual.title
      ? `<text x="${x + 36}" y="${vY + 38}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18" font-weight="700" letter-spacing="1.6">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const colW = w / Math.max(1, metrics.length)
    const r = 52
    const circ = round1(2 * Math.PI * r)
    const cy = vY + (visual.title ? Math.round(vH * 0.50) : Math.round(vH * 0.43))

    const gauges = metrics
      .map((m, idx) => {
        const cx = round1(x + colW * idx + colW / 2)
        const pct = clamp(m.score, 0, 100)
        const dashOffset = round1(circ * (1 - pct / 100))
        const labelLines = wrapText(m.label, 18).slice(0, 2)
        const labelSvg = labelLines
          .map(
            (l, li) =>
              `<text x="${cx}" y="${cy + r + 34 + li * 24}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="19" font-weight="600">${escapeXml(l)}</text>`
          )
          .join('')

        return `
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${isDark ? 'rgba(255,255,255,0.10)' : '#E2E8F0'}" stroke-width="12"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${idx === 1 ? theme.accentMain : idx === 2 ? theme.success : theme.accentSoft}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" transform="rotate(-90 ${cx} ${cy})"/>
          <text x="${cx}" y="${cy + 9}" text-anchor="middle" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="25" font-weight="900">${escapeXml(m.display)}</text>
          ${labelSvg}
        `
      })
      .join('')

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      ${titleMarkup}
      ${gauges}
    `
  }

  // 6. Polar Entity Radar Hub
  if (visual.type === 'radar') {
    const nodes = visual.nodes.slice(0, 6)
    const cx = x + w / 2
    const cy = round1(vY + vH / 2)
    const rx = 315
    const ry = clamp(vH * 0.36, 78, 125)

    const rings = [0.48, 0.78, 1.05]
      .map(
        (scale) =>
          `<ellipse cx="${cx}" cy="${cy}" rx="${round1(rx * scale)}" ry="${round1(ry * scale)}" fill="none" stroke="${theme.cardBorder}" stroke-width="1.4" stroke-dasharray="6 7"/>`
      )
      .join('')

    const spokes = nodes
      .map((node, i) => {
        const theta = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, nodes.length)
        const nx = round1(cx + rx * Math.cos(theta))
        const ny = round1(cy + ry * Math.sin(theta))
        const pillW = Math.min(200, Math.max(124, node.length * 11 + 36))
        const pillH = 38

        return `
          <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${theme.accentSoft}" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="${round1(nx - pillW / 2)}" y="${round1(ny - pillH / 2)}" width="${pillW}" height="${pillH}" rx="19" fill="${theme.cardBgInner}" stroke="${theme.accentMain}" stroke-opacity="0.7" stroke-width="1.8"/>
          <text x="${nx}" y="${round1(ny + 6)}" text-anchor="middle" fill="${theme.textPrimary}" font-family="ui-monospace, monospace" font-size="16" font-weight="700">${escapeXml(node)}</text>
        `
      })
      .join('')

    const hubW = Math.min(240, Math.max(170, visual.centerLabel.length * 13 + 48))

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      ${rings}
      ${spokes}
      <rect x="${round1(cx - hubW / 2)}" y="${round1(cy - 28)}" width="${hubW}" height="56" rx="28" fill="${theme.accentMain}"/>
      <text x="${cx}" y="${round1(cy + 8)}" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="20" font-weight="900">${escapeXml(visual.centerLabel)}</text>
    `
  }

  // 7. Smooth Cubic-Bezier Comparison Curve
  if (visual.type === 'curve') {
    const plotX = x + 44
    const plotW = w - 88
    const plotY = vY + (visual.title ? 68 : 54)
    const plotH = Math.max(100, vH - (visual.title ? 120 : 106))

    const allVals = [...visual.seriesA.points, ...visual.seriesB.points, 1]
    const maxP = Math.max(...allVals)

    const buildBezier = (pts: number[]): { d: string; area: string; lastX: number; lastY: number } => {
      const safe = pts.length >= 2 ? pts : [0, 1]
      const coords = safe.map((v, i) => ({
        px: round1(plotX + (i / (safe.length - 1)) * plotW),
        py: round1(plotY + plotH - clamp(v / maxP, 0.04, 1) * plotH),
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

    const colA = visual.seriesA.tone === 'danger' ? theme.danger : theme.textMuted
    const colB = visual.seriesB.tone === 'success' ? theme.success : theme.accentMain
    const curveA = buildBezier(visual.seriesA.points)
    const curveB = buildBezier(visual.seriesB.points)

    const titleMarkup = visual.title
      ? `<text x="${plotX}" y="${vY + 38}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18" font-weight="700" letter-spacing="1.4">${escapeXml(visual.title.toUpperCase())}</text>`
      : ''

    const hGrid = [0, 0.33, 0.66, 1]
      .map((f) => {
        const gy = round1(plotY + f * plotH)
        return `<line x1="${plotX}" y1="${gy}" x2="${plotX + plotW}" y2="${gy}" stroke="${theme.gridStroke}" stroke-width="1.4" stroke-dasharray="4 6"/>`
      })
      .join('')

    return `
      <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      ${titleMarkup}
      <circle cx="${plotX + plotW - 290}" cy="${vY + 31}" r="6" fill="${colA}"/>
      <text x="${plotX + plotW - 276}" y="${vY + 37}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="600">${escapeXml(visual.seriesA.label)}</text>
      <circle cx="${plotX + plotW - 130}" cy="${vY + 31}" r="6" fill="${colB}"/>
      <text x="${plotX + plotW - 116}" y="${vY + 37}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="700">${escapeXml(visual.seriesB.label)}</text>
      ${hGrid}
      <path d="${curveB.area}" fill="${colB}" fill-opacity="0.14"/>
      <path d="${curveA.d}" fill="none" stroke="${colA}" stroke-width="4" stroke-linecap="round"/>
      <path d="${curveB.d}" fill="none" stroke="${colB}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="${curveA.lastX}" cy="${curveA.lastY}" r="7" fill="${colA}"/>
      <circle cx="${curveB.lastX}" cy="${curveB.lastY}" r="8" fill="${colB}" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="${plotX}" y="${vY + vH - 16}" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="16" font-weight="600">${escapeXml(visual.xStart)}</text>
      <text x="${plotX + plotW}" y="${vY + vH - 16}" text-anchor="end" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="16" font-weight="600">${escapeXml(visual.xEnd)}</text>
    `
  }

  // 8. Dedicated Cover Hero Artwork
  const badgeMarkup = visual.badge
    ? `<rect x="${x + 28}" y="${vY + 22}" width="${Math.min(340, visual.badge.length * 13 + 44)}" height="36" rx="18" fill="${theme.accentMain}" fill-opacity="0.20" stroke="${theme.accentMain}" stroke-opacity="0.55" stroke-width="1.5"/>
       <text x="${x + 48}" y="${vY + 46}" fill="${theme.accentLightText}" font-family="ui-monospace, monospace" font-size="16" font-weight="700" letter-spacing="1.4">${escapeXml(visual.badge.toUpperCase())}</text>`
    : ''

  const midX = x + w / 2
  const midY = round1(vY + vH / 2 + 10)
  let artSvg = ''

  if (visual.variant === 'funnel') {
    const tiers = [620, 440, 270, 150]
    artSvg = tiers
      .map((tw, i) => {
        const ty = vY + 78 + i * Math.round((vH - 110) / 4)
        const th = clamp(Math.round((vH - 125) / 4), 24, 38)
        return `
          <rect x="${round1(midX - tw / 2)}" y="${ty}" width="${tw}" height="${th}" rx="${Math.round(th / 2)}" fill="${i === 3 ? theme.success : theme.accentMain}" fill-opacity="${0.22 + i * 0.20}" stroke="${i === 3 ? theme.success : theme.accentSoft}" stroke-opacity="0.6" stroke-width="1.5"/>
        `
      })
      .join('')
  } else if (visual.variant === 'orbital') {
    const rings = [65, 110, 155]
      .filter((r) => r < vH * 0.44)
      .map(
        (r, i) =>
          `<circle cx="${midX}" cy="${midY}" r="${r}" fill="none" stroke="${theme.accentSoft}" stroke-opacity="${0.45 - i * 0.1}" stroke-width="2" ${i === 1 ? 'stroke-dasharray="7 8"' : ''}/>`
      )
      .join('')
    artSvg = `
      ${rings}
      <circle cx="${midX}" cy="${midY}" r="22" fill="${theme.accentMain}"/>
      <circle cx="${midX + 105}" cy="${midY - 36}" r="10" fill="${theme.success}"/>
      <circle cx="${midX - 115}" cy="${midY + 42}" r="9" fill="${theme.accentSoft}"/>
      <circle cx="${midX + 55}" cy="${midY + 84}" r="8" fill="#FBBF24"/>
    `
  } else if (visual.variant === 'bars') {
    const vals = [0.34, 0.52, 0.45, 0.72, 0.94]
    const bw = 64
    const bgap = 36
    const startBx = round1(midX - (vals.length * bw + (vals.length - 1) * bgap) / 2)
    const maxBh = Math.max(90, vH - 110)
    const baseY = vY + vH - 34
    artSvg = vals
      .map((v, i) => {
        const bh = round1(maxBh * v)
        const bx = startBx + i * (bw + bgap)
        const by = baseY - bh
        return `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="${i === vals.length - 1 ? theme.success : theme.accentMain}" fill-opacity="${0.3 + i * 0.16}"/>`
      })
      .join('')
  } else if (visual.variant === 'grid-prism') {
    const px = midX
    const py = midY
    artSvg = `
      <polygon points="${px},${py - 92} ${px + 110},${py - 28} ${px},${py + 36} ${px - 110},${py - 28}" fill="${theme.accentMain}" fill-opacity="0.22" stroke="${theme.accentSoft}" stroke-width="2"/>
      <polygon points="${px - 110},${py - 28} ${px},${py + 36} ${px},${py + 104} ${px - 110},${py + 40}" fill="${theme.accentMain}" fill-opacity="0.14" stroke="${theme.cardBorder}" stroke-width="1.8"/>
      <polygon points="${px},${py + 36} ${px + 110},${py - 28} ${px + 110},${py + 40} ${px},${py + 104}" fill="${theme.success}" fill-opacity="0.18" stroke="${theme.successSoft}" stroke-width="1.8"/>
    `
  } else {
    // 'nodes'
    const coords = [
      { x: midX - 240, y: midY + 12 },
      { x: midX - 80, y: midY - 46 },
      { x: midX + 90, y: midY + 34 },
      { x: midX + 250, y: midY - 18 },
    ]
    const lines = coords
      .slice(0, -1)
      .map((p, i) => {
        const n = coords[i + 1]
        return `<path d="M ${p.x} ${p.y} C ${round1((p.x + n.x) / 2)} ${p.y}, ${round1((p.x + n.x) / 2)} ${n.y}, ${n.x} ${n.y}" fill="none" stroke="${theme.accentSoft}" stroke-width="3" stroke-opacity="0.75"/>`
      })
      .join('')
    const nodes = coords
      .map(
        (p, i) =>
          `<circle cx="${p.x}" cy="${p.y}" r="${i === 1 || i === 3 ? 22 : 16}" fill="${theme.cardBgInner}" stroke="${i === 3 ? theme.success : theme.accentMain}" stroke-width="3.5"/>
           <circle cx="${p.x}" cy="${p.y}" r="7" fill="${i === 3 ? theme.success : theme.accentSoft}"/>`
      )
      .join('')
    artSvg = `${lines}${nodes}`
  }

  return `
    <rect x="${x}" y="${vY}" width="${w}" height="${vH}" rx="${radius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
    ${badgeMarkup}
    ${artSvg}
  `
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
      ? 'rgba(10,15,30,0.65)'
      : '#F8FAFC'
  const cardBorder =
    template === 'swiss'
      ? isDark
        ? '#27272A'
        : '#E4E4E7'
      : isDark
      ? 'rgba(255,255,255,0.14)'
      : '#CBD5E1'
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

  // Strict top-down flow layout (`topY` tracks visual top edge of next element).
  // Header ends cleanly at y = 132. Footer divider is at y = 1208. Ceiling = 1184.
  const FLOOR_CEILING = 1184
  const isCoverOrCta = slide.kind === 'cover' || slide.kind === 'cta'
  let topY = isCoverOrCta ? 196 : 176

  // 1. Eyebrow Pill
  let eyebrowMarkup = ''
  if (slide.eyebrow) {
    const eyebrowText = slide.eyebrow.toUpperCase()
    const pillHeight = 44
    const pillWidth = Math.min(936, Math.max(220, Math.ceil(eyebrowText.length * 16) + 58))

    eyebrowMarkup = `
      <rect x="72" y="${topY}" width="${pillWidth}" height="${pillHeight}" rx="${template === 'blueprint' || template === 'swiss' ? 10 : 22}" fill="${theme.accentMain}" fill-opacity="${theme.accentBgAlpha}" stroke="${theme.accentMain}" stroke-opacity="0.5" stroke-width="1.5"/>
      <text x="100" y="${topY + 29}" fill="${theme.pillTextColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="19" font-weight="700" letter-spacing="2">${escapeXml(eyebrowText)}</text>
    `
    topY += pillHeight + 36
  }

  // 2. Headline with Inline Highlighting
  const headlineSize = isCoverOrCta
    ? slide.headline.length > 52
      ? 52
      : 60
    : slide.headline.length > 44
    ? 44
    : 50
  const headlineLineHeight = Math.round(headlineSize * 1.18)
  const headlineMaxChars = isCoverOrCta
    ? headlineSize >= 60
      ? 23
      : 27
    : headlineSize >= 50
    ? 27
    : 31

  const headlineTokenLines = wrapHighlightedHeadline(
    slide.headline,
    slide.highlight,
    headlineMaxChars
  )
  const headlineTopEdge = topY
  const firstHeadlineBaseline = topY + Math.round(headlineSize * 0.85)

  const headlineMarkup = headlineTokenLines
    .map((lineTokens, li) => {
      const y = firstHeadlineBaseline + li * headlineLineHeight
      // Group consecutive tokens sharing the same `hl` boolean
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
            `<tspan fill="${r.hl ? theme.highlightColor : theme.textPrimary}">${escapeXml(r.text)}</tspan>`
        )
        .join('')

      return `<text x="72" y="${y}" xml:space="preserve" font-family="'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${headlineSize}" font-weight="${template === 'swiss' ? 900 : 800}" letter-spacing="-1.1">${tspans}</text>`
    })
    .join('\n')

  const lastHeadlineBaseline =
    firstHeadlineBaseline + (headlineTokenLines.length - 1) * headlineLineHeight
  const headlineBottomEdge = lastHeadlineBaseline + Math.round(headlineSize * 0.2)

  // Swiss left architectural accent rule alongside headline
  const swissBarMarkup =
    template === 'swiss'
      ? `<rect x="46" y="${headlineTopEdge + 4}" width="10" height="${Math.max(48, headlineBottomEdge - headlineTopEdge - 4)}" rx="5" fill="${theme.accentMain}"/>`
      : ''

  topY = lastHeadlineBaseline + 32

  // 3. Body Copy
  let bodyMarkup = ''
  if (slide.body) {
    const bodySize = slide.visual ? 27 : 29
    const bodyLineHeight = slide.visual ? 39 : 42
    const bodyLines = wrapText(slide.body, 44)
    const firstBodyBaseline = topY + 24

    bodyMarkup = bodyLines
      .map((line, i) => {
        const y = firstBodyBaseline + i * bodyLineHeight
        return `<text x="72" y="${y}" fill="${theme.textMuted}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${bodySize}" font-weight="400">${escapeXml(line)}</text>`
      })
      .join('\n')

    const lastBodyBaseline = firstBodyBaseline + (bodyLines.length - 1) * bodyLineHeight
    topY = lastBodyBaseline + 30
  }

  // Pre-calculate exact vertical height needed below visual block for bullets & stat
  const bulletCount = slide.bullets ? slide.bullets.length : 0
  const hasStat = Boolean(slide.stat)
  const useCompactBullets = bulletCount >= 4 || Boolean(slide.visual) || (bulletCount >= 3 && hasStat)
  const bulletFontSize = useCompactBullets ? 23 : 26
  const bulletLineHeight = bulletFontSize + 9
  const bulletGap = useCompactBullets ? 14 : 18

  const measuredBullets = (slide.bullets || []).map((b) => {
    const bLines = wrapText(b, 42)
    const boxHeight = Math.max(useCompactBullets ? 70 : 82, bLines.length * bulletLineHeight + (useCompactBullets ? 26 : 34))
    return { bLines, boxHeight }
  })

  const totalBulletsHeight =
    measuredBullets.reduce((sum, m) => sum + m.boxHeight + bulletGap, 0)

  const statBoxHeight = hasStat ? (slide.visual || bulletCount >= 3 ? 138 : 158) : 0
  const statGap = hasStat ? 18 : 0
  const reservedBelowVisual = totalBulletsHeight + statBoxHeight + statGap

  // 4. Embedded SVG Visual Block (proportionally clamped above bullets/stat/footer)
  let visualMarkup = ''
  if (slide.visual) {
    const maxPreferredH = slide.visual.type === 'cover-hero' ? 370 : 320
    const availableH = FLOOR_CEILING - topY - reservedBelowVisual - (bulletCount > 0 ? 18 : 0)
    const vH = clamp(Math.min(maxPreferredH, availableH), 190, maxPreferredH)

    visualMarkup = renderVisualBlock(slide.visual, topY, vH, theme, isDark, template)
    topY += vH + 22
  }

  // 5. Bullet Cards
  let bulletsMarkup = ''
  if (measuredBullets.length > 0) {
    bulletsMarkup = measuredBullets
      .map((item, idx) => {
        const boxY = topY
        topY += item.boxHeight + bulletGap

        const textBlockTop =
          boxY +
          Math.round(
            (item.boxHeight - item.bLines.length * bulletLineHeight) / 2 +
              bulletFontSize * 0.82
          )
        const textSpans = item.bLines
          .map(
            (l, li) =>
              `<text x="150" y="${textBlockTop + li * bulletLineHeight}" fill="${theme.textPrimary}" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="${bulletFontSize}" font-weight="500">${escapeXml(l)}</text>`
          )
          .join('\n')

        const badgeLabel = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
        const cardRadius = template === 'blueprint' ? 14 : 20
        return `
          <rect x="72" y="${boxY}" width="936" height="${item.boxHeight}" rx="${cardRadius}" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
          <circle cx="114" cy="${Math.round(boxY + item.boxHeight / 2)}" r="21" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.24' : '0.16'}"/>
          <text x="114" y="${Math.round(boxY + item.boxHeight / 2 + 7)}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, monospace" font-size="18" font-weight="800">${badgeLabel}</text>
          ${textSpans}
        `
      })
      .join('\n')
  }

  // 6. Stat / CTA Box (strictly clamped above y = 1184)
  let statMarkup = ''
  if (slide.stat) {
    const statY = Math.min(
      FLOOR_CEILING - statBoxHeight,
      Math.max(topY + 6, slide.kind === 'cta' ? 890 : topY + 6)
    )
    const valLen = slide.stat.value.length
    const statValueSize = valLen > 24 ? 34 : valLen > 16 ? 42 : 48
    const statValueColor = isDark
      ? theme.accentSoft
      : template === 'swiss' && accentKey === 'gold'
      ? '#B45309'
      : template === 'blueprint' && accentKey === 'blue'
      ? '#0369A1'
      : theme.accentMain
    const labelLines = wrapText(slide.stat.label, 46)
    const labelTop = statBoxHeight <= 140 ? statY + 102 : statY + 114
    const labelMarkup = labelLines
      .slice(0, 2)
      .map(
        (line, idx) =>
          `<text x="112" y="${labelTop + idx * 28}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="23" font-weight="500">${escapeXml(line)}</text>`
      )
      .join('\n')

    statMarkup = `
      <rect x="72" y="${statY}" width="936" height="${statBoxHeight}" rx="${template === 'blueprint' ? 18 : 26}" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.18' : '0.10'}" stroke="${theme.accentMain}" stroke-opacity="0.55" stroke-width="2.5"/>
      <text x="112" y="${statY + 62}" fill="${statValueColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="${statValueSize}" font-weight="900" letter-spacing="-0.8">${escapeXml(slide.stat.value)}</text>
      ${labelMarkup}
    `
  }

  // Background Pattern Composition per Template
  let bgDecorMarkup = ''
  if (template === 'editorial') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#grid)"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildOrbitalGeometrySvg(theme.accentSoft, isDark)}
    `
  } else if (template === 'swiss') {
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#dotMatrix)"/>
      <path d="M 996 154 L 1020 154 M 1008 142 L 1008 166" stroke="${theme.accentMain}" stroke-opacity="0.5" stroke-width="2"/>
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
      ${buildHarmonicRibbonSvg(theme.accentSoft, isDark)}
    `
  } else {
    // 'prism'
    bgDecorMarkup = `
      <rect width="1080" height="1350" fill="url(#prismIso)"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${buildPrismFacetsSvg(theme.accentMain, isDark)}
    `
  }

  // Cross-Platform Footer Signature (zero platform-specific @handle)
  const avatarMarkup = options?.avatarDataUri
    ? `
      <image x="72" y="1240" width="48" height="48" href="${escapeXml(options.avatarDataUri)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)"/>
      <circle cx="96" cy="1264" r="24" fill="none" stroke="${theme.accentMain}" stroke-width="2.2"/>
    `
    : `
      <circle cx="96" cy="1264" r="24" fill="${theme.accentMain}"/>
      <text x="96" y="1273" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="24" font-weight="900">M</text>
    `

  const footerSubtitle =
    options?.footerSubtitle || 'Software & Automation · marveldevelops.com'

  const swipeHintText = index < safeTotal - 1 ? 'SWIPE →' : 'SAVE & SHARE ↗'
  const swipePillW = index < safeTotal - 1 ? 148 : 226
  const swipeHintColor = isDark
    ? theme.accentSoft
    : template === 'swiss' && accentKey === 'gold'
    ? '#92400E'
    : template === 'blueprint' && accentKey === 'blue'
    ? '#0369A1'
    : theme.accentMain

  const swipeMarkup = `
    <rect x="${1008 - swipePillW}" y="1243" width="${swipePillW}" height="42" rx="21" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.18' : '0.12'}" stroke="${theme.accentMain}" stroke-opacity="0.45" stroke-width="1.5"/>
    <text x="${1008 - swipePillW / 2}" y="1271" text-anchor="middle" fill="${swipeHintColor}" font-family="ui-monospace, monospace" font-size="19" font-weight="800" letter-spacing="1.1">${swipeHintText}</text>
  `

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="100%" stop-color="${theme.bgEnd}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${theme.accentMain}" stop-opacity="${isDark ? '0.30' : '0.12'}"/>
      <stop offset="100%" stop-color="${theme.accentMain}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${theme.gridStroke}" stroke-width="1.2"/>
    </pattern>
    <pattern id="dotMatrix" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="16" cy="16" r="1.4" fill="${theme.textMuted}" fill-opacity="${isDark ? '0.14' : '0.18'}"/>
    </pattern>
    <pattern id="prismIso" width="70" height="121" patternUnits="userSpaceOnUse">
      <path d="M 35 0 L 70 20 L 70 60 L 35 80 L 0 60 L 0 20 Z M 35 80 L 35 121" fill="none" stroke="${theme.gridStroke}" stroke-width="1.1"/>
    </pattern>
    <clipPath id="avatarClip">
      <circle cx="96" cy="1264" r="24"/>
    </clipPath>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)"/>
  ${bgDecorMarkup}

  <!-- Top Progress Track & Slide Counter -->
  <rect x="72" y="64" width="936" height="8" rx="4" fill="${isDark ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}"/>
  <rect x="72" y="64" width="${progressWidth}" height="8" rx="4" fill="${theme.accentMain}"/>
  <text x="72" y="114" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700" letter-spacing="2">MARVEL DEVELOPS</text>
  <text x="1008" y="114" text-anchor="end" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="20" font-weight="700">${topRightLabel}</text>

  <!-- Main Content (Strict Top-Down Flow) -->
  ${eyebrowMarkup}
  ${swissBarMarkup}
  ${headlineMarkup}
  ${bodyMarkup}
  ${visualMarkup}
  ${bulletsMarkup}
  ${statMarkup}

  <!-- Cross-Platform Footer Signature -->
  <line x1="72" y1="1208" x2="1008" y2="1208" stroke="${theme.cardBorder}" stroke-width="2"/>
  ${avatarMarkup}
  <text x="136" y="1259" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="23" font-weight="800">Marvellous Adepoju</text>
  <text x="136" y="1287" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="18">${escapeXml(footerSubtitle)}</text>
  ${swipeMarkup}
</svg>`
}
