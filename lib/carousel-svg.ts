// ============================================================================
// 1080x1350 (4:5 PORTRAIT) FULL-BLEED GRAPHIC CAROUSEL STUDIO
//
// Built around bold poster typography (70-100px headlines), 5 dramatically
// distinct template color worlds, 12 high-visibility mathematical vector
// graphic patterns & edge-bleeding elements, varied alignments, and a
// substantial "Follow for more" closing card with zero dead whitespace.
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

export type CarouselVisualEdition = 'classic' | 'editorial-v2'

export interface RenderCarouselOptions {
  footerDomain?: string
  visualEdition?: CarouselVisualEdition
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
  patternStroke: string
  patternSecondary: string
  accentMain: string
  accentSoft: string
  accentLightText: string
  highlightColor: string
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

function wrapHighlightedText(
  text: string,
  highlight: string | undefined,
  maxCharsPerLine: number
): HighlightToken[][] {
  const clean = text.trim()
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

function renderRichTextLines(
  text: string,
  highlight: string | undefined,
  options: {
    x: number
    topY: number
    fontSize: number
    maxChars: number
    fontWeight: number
    baseColor: string
    highlightColor: string
    align?: 'left' | 'center' | 'right'
    lineScale?: number
    fontFamily?: string
    letterSpacing?: string
  }
): { svg: string; bottomY: number; bottomEdge: number; lineCount: number } {
  const lineHeight = Math.round(options.fontSize * (options.lineScale ?? 1.12))
  const tokenLines = wrapHighlightedText(text, highlight, options.maxChars)
  const firstBaseline = options.topY + Math.round(options.fontSize * 0.85)
  const anchorAttr =
    options.align === 'center'
      ? ' text-anchor="middle"'
      : options.align === 'right'
      ? ' text-anchor="end"'
      : ''
  const ff =
    options.fontFamily ||
    "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif"
  const ls = options.letterSpacing ?? '-1.8'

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
            `<tspan fill="${r.hl ? options.highlightColor : options.baseColor}">${escapeXml(r.text)}</tspan>`
        )
        .join('')

      return `<text x="${options.x}" y="${y}"${anchorAttr} xml:space="preserve" font-family="${ff}" font-size="${options.fontSize}" font-weight="${options.fontWeight}" letter-spacing="${ls}">${tspans}</text>`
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

// ============================================================================
// Editorial V2 Organic Hand-Drawn Helpers (Zero Math Patterns, Canva-Grade)
// ============================================================================

function estimateTextWidth(text: string, fontSize: number, letterSpacing = 0): number {
  let width = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    let factor = 0.56
    if (ch === ' ') factor = 0.27
    else if ('ilI1|!.,:;\'"`'.includes(ch)) factor = 0.29
    else if ('fjrt()-/'.includes(ch)) factor = 0.38
    else if ('MWmw@%'.includes(ch)) factor = 0.84
    else if ('ABCDEFGHKNOPQRSTUVXYZ'.includes(ch)) factor = 0.68
    else if ('023456789$#&?'.includes(ch)) factor = 0.60
    width += fontSize * factor
  }
  if (text.length > 1) {
    width += (text.length - 1) * letterSpacing
  }
  return Math.max(0, width)
}

function renderHandDrawnCircle(
  x1: number,
  x2: number,
  baselineY: number,
  fontSize: number,
  color: string
): string {
  const padX = Math.max(20, Math.round(fontSize * 0.28))
  const left = round1(Math.max(44, x1 - padX))
  const right = round1(Math.min(1036, x2 + padX))
  const cx = round1((left + right) / 2)
  const rx = round1((right - left) / 2)
  const cy = round1(baselineY - fontSize * 0.31)
  const ry = round1(fontSize * 0.60)

  // Organic imperfect Apple-Pencil / Sharpie loop with slight overshoot tail
  const topLeftX = round1(cx - rx * 0.72)
  const topLeftY = round1(cy - ry * 0.86)
  const d1 = [
    `M ${round1(cx + rx * 0.22)} ${round1(cy - ry * 0.96)}`,
    `C ${round1(cx - rx * 0.52)} ${round1(cy - ry * 1.08)}, ${round1(cx - rx * 1.07)} ${round1(cy - ry * 0.52)}, ${round1(cx - rx * 1.02)} ${round1(cy + ry * 0.08)}`,
    `C ${round1(cx - rx * 0.97)} ${round1(cy + ry * 0.78)}, ${round1(cx - rx * 0.28)} ${round1(cy + ry * 1.06)}, ${round1(cx + rx * 0.36)} ${round1(cy + ry * 0.95)}`,
    `C ${round1(cx + rx * 0.98)} ${round1(cy + ry * 0.82)}, ${round1(cx + rx * 1.09)} ${round1(cy + ry * 0.14)}, ${round1(cx + rx * 0.94)} ${round1(cy - ry * 0.44)}`,
    `C ${round1(cx + rx * 0.78)} ${round1(cy - ry * 0.95)}, ${round1(cx + rx * 0.08)} ${round1(cy - ry * 1.06)}, ${topLeftX} ${topLeftY}`,
  ].join(' ')

  // Subtle soft echo pass for authentic hand-inked weight
  const d2 = [
    `M ${round1(cx - rx * 0.86)} ${round1(cy + ry * 0.44)}`,
    `C ${round1(cx - rx * 0.22)} ${round1(cy + ry * 1.04)}, ${round1(cx + rx * 0.74)} ${round1(cy + ry * 0.88)}, ${round1(cx + rx * 0.98)} ${round1(cy + ry * 0.16)}`,
  ].join(' ')

  return `
    <g transform="rotate(-1.4 ${cx} ${cy})">
      <path d="${d1}" fill="none" stroke="${color}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.92"/>
      <path d="${d2}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.45"/>
    </g>
  `
}

function renderHandDrawnUnderline(
  x1: number,
  x2: number,
  baselineY: number,
  fontSize: number,
  color: string
): string {
  const left = round1(Math.max(54, x1 - 4))
  const right = round1(Math.min(1026, x2 + 6))
  const w = Math.max(24, right - left)
  const y = round1(baselineY + Math.max(10, fontSize * 0.15))

  const d1 = `M ${left} ${round1(y + 3)} Q ${round1(left + w * 0.35)} ${round1(y - 5)}, ${round1(left + w * 0.72)} ${round1(y + 1)} T ${right} ${round1(y - 3)}`
  const d2 = `M ${round1(left + w * 0.12)} ${round1(y + 11)} Q ${round1(left + w * 0.52)} ${round1(y + 5)}, ${round1(right - w * 0.06)} ${round1(y + 9)}`

  return `
    <g>
      <path d="${d1}" fill="none" stroke="${color}" stroke-width="6.5" stroke-linecap="round" stroke-opacity="0.92"/>
      <path d="${d2}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.48"/>
    </g>
  `
}

function renderHandDrawnSparkle(
  cx: number,
  cy: number,
  size: number,
  color: string,
  opacity = 0.75
): string {
  const s = size
  return `
    <g stroke="${color}" stroke-opacity="${opacity}" stroke-width="3.8" stroke-linecap="round">
      <path d="M ${cx} ${round1(cy - s)} Q ${round1(cx + 2)} ${cy}, ${round1(cx - 1)} ${round1(cy + s)}"/>
      <path d="M ${round1(cx - s * 0.9)} ${round1(cy + 1)} Q ${cx} ${round1(cy - 2)}, ${round1(cx + s * 0.9)} ${round1(cy - 1)}"/>
      <path d="M ${round1(cx - s * 0.55)} ${round1(cy - s * 0.55)} L ${round1(cx + s * 0.52)} ${round1(cy + s * 0.52)}" stroke-width="2.6" stroke-opacity="${round1(opacity * 0.7)}"/>
    </g>
  `
}

function renderHighlighterSweep(
  x1: number,
  x2: number,
  baselineY: number,
  fontSize: number,
  color: string,
  isDark: boolean
): string {
  const padX = Math.max(12, Math.round(fontSize * 0.16))
  const left = round1(Math.max(46, x1 - padX))
  const right = round1(Math.min(1034, x2 + padX))
  const w = Math.max(30, right - left)
  const h = round1(fontSize * 0.94)
  const y = round1(baselineY - fontSize * 0.78)
  const cx = round1((left + right) / 2)
  const cy = round1(y + h / 2)
  return `
    <g transform="rotate(-1.1 ${cx} ${cy})">
      <rect x="${left}" y="${y}" width="${w}" height="${h}" rx="12" fill="${color}" fill-opacity="${isDark ? '0.20' : '0.18'}"/>
    </g>
  `
}

function renderEditorialBrackets(
  x1: number,
  x2: number,
  baselineY: number,
  fontSize: number,
  color: string
): string {
  const padX = Math.max(14, Math.round(fontSize * 0.2))
  const left = round1(Math.max(46, x1 - padX))
  const right = round1(Math.min(1034, x2 + padX))
  const top = round1(baselineY - fontSize * 0.80)
  const bottom = round1(baselineY + fontSize * 0.20)
  const arm = 16
  return `
    <g stroke="${color}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.88">
      <path d="M ${round1(left + arm)} ${top} L ${left} ${top} L ${left} ${round1(top + arm)}"/>
      <path d="M ${left} ${round1(bottom - arm)} L ${left} ${bottom} L ${round1(left + arm)} ${bottom}"/>
      <path d="M ${round1(right - arm)} ${top} L ${right} ${top} L ${right} ${round1(top + arm)}"/>
      <path d="M ${right} ${round1(bottom - arm)} L ${right} ${bottom} L ${round1(right - arm)} ${bottom}"/>
    </g>
  `
}

function renderEditorialRichTextLines(
  text: string,
  highlight: string | undefined,
  options: {
    x: number
    topY: number
    fontSize: number
    maxChars: number
    fontWeight: number
    baseColor: string
    highlightColor: string
    markerColor: string
    isDark?: boolean
    align?: 'left' | 'center'
    markerStyle?: 'auto' | 'circle' | 'underline' | 'highlighter' | 'brackets' | 'none'
    lineScale?: number
    fontFamily?: string
    letterSpacing?: number
  }
): { svg: string; bottomY: number; bottomEdge: number; lineCount: number } {
  const lineHeight = Math.round(options.fontSize * (options.lineScale ?? 1.15))
  const tokenLines = wrapHighlightedText(text, highlight, options.maxChars)
  const firstBaseline = options.topY + Math.round(options.fontSize * 0.85)
  const ff =
    options.fontFamily ||
    "'Plus Jakarta Sans', 'Outfit', 'Segoe UI', system-ui, -apple-system, sans-serif"
  const lsNum = options.letterSpacing ?? -1.6
  const isCentered = options.align === 'center'
  const anchorAttr = isCentered ? ' text-anchor="middle"' : ''

  // Count how many lines contain highlighted tokens to choose marker cleanly
  const hlLinesCount = tokenLines.filter((line) => line.some((t) => t.hl)).length
  const totalHlChars = tokenLines
    .flat()
    .filter((t) => t.hl)
    .map((t) => t.word)
    .join(' ').length

  const requestedStyle = options.markerStyle ?? 'auto'
  const useCircle =
    requestedStyle === 'circle' ||
    (requestedStyle === 'auto' && hlLinesCount === 1 && totalHlChars > 0 && totalHlChars <= 16)
  const useHighlighter = requestedStyle === 'highlighter'
  const useBrackets = requestedStyle === 'brackets' && hlLinesCount === 1
  const circleSingleWord =
    !useCircle &&
    !useHighlighter &&
    !useBrackets &&
    requestedStyle === 'auto' &&
    hlLinesCount >= 2 &&
    tokenLines[0]?.some((t) => t.hl) &&
    tokenLines[0]
      .filter((t) => t.hl)
      .map((t) => t.word)
      .join(' ').length <= 10

  const underDecorations: string[] = []
  const overDecorations: string[] = []

  const textLinesSvg = tokenLines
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

      // Measure horizontal spans for highlight decorations (supports both left & center alignment!)
      if (requestedStyle !== 'none') {
        const fullLineText = runs.map((r) => r.text).join('')
        const fullLineW = estimateTextWidth(fullLineText, options.fontSize, lsNum)
        let cursorX = isCentered ? options.x - fullLineW / 2 : options.x
        for (const r of runs) {
          const trimmed = r.text.trim()
          const leadingSpaces = r.text.length - r.text.trimStart().length
          const leadW = leadingSpaces > 0 ? estimateTextWidth(' '.repeat(leadingSpaces), options.fontSize, lsNum) : 0
          const runW = estimateTextWidth(r.text, options.fontSize, lsNum)
          const trimmedW = estimateTextWidth(trimmed, options.fontSize, lsNum)
          if (r.hl && trimmed.length > 0) {
            const hx1 = cursorX + leadW
            const hx2 = hx1 + trimmedW
            if (useHighlighter) {
              underDecorations.push(
                renderHighlighterSweep(hx1, hx2, y, options.fontSize, options.markerColor, options.isDark !== false)
              )
            } else if (useBrackets) {
              overDecorations.push(renderEditorialBrackets(hx1, hx2, y, options.fontSize, options.markerColor))
            } else if (useCircle || (circleSingleWord && li === 0 && trimmed.length <= 10)) {
              overDecorations.push(renderHandDrawnCircle(hx1, hx2, y, options.fontSize, options.markerColor))
            } else {
              underDecorations.push(renderHandDrawnUnderline(hx1, hx2, y, options.fontSize, options.markerColor))
            }
          }
          cursorX += runW
        }
      }

      const tspans = runs
        .map(
          (r) =>
            `<tspan fill="${r.hl ? options.highlightColor : options.baseColor}">${escapeXml(r.text)}</tspan>`
        )
        .join('')

      return `<text x="${options.x}" y="${y}"${anchorAttr} xml:space="preserve" font-family="${ff}" font-size="${options.fontSize}" font-weight="${options.fontWeight}" letter-spacing="${lsNum}">${tspans}</text>`
    })
    .join('\n')

  const lastBaseline = firstBaseline + (tokenLines.length - 1) * lineHeight
  return {
    svg: `${underDecorations.join('\n')}\n${textLinesSvg}\n${overDecorations.join('\n')}`,
    bottomY: lastBaseline,
    bottomEdge: lastBaseline + Math.round(options.fontSize * 0.24),
    lineCount: tokenLines.length,
  }
}

function renderEditorialV2Backdrop(
  theme: ThemeColors,
  isDark: boolean,
  isCover: boolean,
  isCta: boolean,
  slideIdx: number,
  deckStyle = 0
): string {
  // 4 clean non-math editorial magazine backdrops rotated cleanly per carousel deck
  const frameStroke = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.09)'
  const softFill = isDark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.04)'
  const style = ((deckStyle % 4) + 4) % 4

  const coverArrow = isCover
    ? `
      <path d="M 800 1206 Q 882 1190, 954 1212" fill="none" stroke="${theme.highlightColor}" stroke-width="3.8" stroke-linecap="round" stroke-opacity="0.68"/>
      <path d="M 938 1196 L 958 1212 L 936 1222" fill="none" stroke="${theme.highlightColor}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.68"/>
    `
    : ''

  if (style === 1) {
    // Organic sweeping editorial ribbon wave + subtle top accent rule
    return `
      <g>
        <path d="M -40 1160 Q 320 1070, 660 1190 T 1140 1110 L 1140 1380 L -40 1380 Z" fill="${softFill}"/>
        <rect x="34" y="34" width="1012" height="1282" rx="32" fill="none" stroke="${frameStroke}" stroke-width="1.6"/>
        ${isCover || isCta ? renderHandDrawnSparkle(968, 174, 22, theme.highlightColor, 0.68) : ''}
        ${coverArrow}
      </g>
    `
  }

  if (style === 2) {
    // Luxury magazine left spine stripe + ultra-soft oversized editorial quote watermark
    return `
      <g>
        <rect x="0" y="120" width="12" height="240" rx="6" fill="${theme.highlightColor}" fill-opacity="0.72"/>
        <text x="992" y="1220" text-anchor="end" fill="${theme.highlightColor}" fill-opacity="${isDark ? '0.07' : '0.08'}" font-family="Georgia, serif" font-size="420" font-weight="900">“</text>
        <rect x="34" y="34" width="1012" height="1282" rx="32" fill="none" stroke="${frameStroke}" stroke-width="1.4"/>
        ${coverArrow}
      </g>
    `
  }

  if (style === 3) {
    // Editorial corner crop brackets + subtle ambient circle
    return `
      <g>
        <circle cx="960" cy="1168" r="168" fill="${softFill}"/>
        <g stroke="${theme.highlightColor}" stroke-opacity="0.38" stroke-width="3" stroke-linecap="round">
          <path d="M 38 92 L 38 38 L 92 38"/>
          <path d="M 988 38 L 1042 38 L 1042 92"/>
          <path d="M 38 1258 L 38 1312 L 92 1312"/>
          <path d="M 988 1312 L 1042 1312 L 1042 1258"/>
        </g>
        ${coverArrow}
      </g>
    `
  }

  // Style 0: Crisp hairline rounded editorial frame + subtle sparkle & corner dot
  return `
    <g>
      <rect x="34" y="34" width="1012" height="1282" rx="32" fill="none" stroke="${frameStroke}" stroke-width="1.6"/>
      <circle cx="964" cy="1176" r="144" fill="${softFill}"/>
      ${isCover || isCta ? renderHandDrawnSparkle(968, 178, 22, theme.highlightColor, 0.7) : slideIdx % 2 === 1 ? `<circle cx="988" cy="176" r="6" fill="${theme.highlightColor}" fill-opacity="0.55"/>` : ''}
      ${coverArrow}
    </g>
  `
}

// ============================================================================
// 5 Distinct Template Color Worlds (Dramatically Differentiated Palettes)
// ============================================================================

interface TemplateWorld {
  darkBg: [string, string]
  lightBg: [string, string]
  darkCard: string
  lightCard: string
  darkBorder: string
  lightBorder: string
  accents: Record<
    'blue' | 'gold' | 'emerald',
    { main: string; soft: string; lightText: string; darkHighlight: string; lightHighlight: string; pattern: string }
  >
}

const TEMPLATE_WORLDS: Record<CarouselTemplate, TemplateWorld> = {
  // 1. Signature — Core Marvel Develops (Deep Navy & Crisp Off-White + Royal Indigo & Gold)
  editorial: {
    darkBg: ['#070D20', '#0F1B3D'],
    lightBg: ['#F7F8FC', '#FFFFFF'],
    darkCard: 'rgba(255,255,255,0.06)',
    lightCard: '#FFFFFF',
    darkBorder: 'rgba(255,255,255,0.16)',
    lightBorder: '#DCE1EE',
    accents: {
      blue: { main: '#4F46E5', soft: '#818CF8', lightText: '#C7D2FE', darkHighlight: '#FACC15', lightHighlight: '#3730A3', pattern: '#4F46E5' },
      gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FDE68A', darkHighlight: '#FACC15', lightHighlight: '#B45309', pattern: '#4F46E5' },
      emerald: { main: '#4F46E5', soft: '#818CF8', lightText: '#C7D2FE', darkHighlight: '#FACC15', lightHighlight: '#3730A3', pattern: '#4F46E5' },
    },
  },
  // 2. Obsidian — Executive Charcoal & Cobalt + Warm Amber Highlight
  swiss: {
    darkBg: ['#0B0F1A', '#131A2B'],
    lightBg: ['#FFFFFF', '#F4F6FA'],
    darkCard: 'rgba(255,255,255,0.05)',
    lightCard: '#FFFFFF',
    darkBorder: 'rgba(255,255,255,0.15)',
    lightBorder: '#DDE3EE',
    accents: {
      blue: { main: '#2563EB', soft: '#60A5FA', lightText: '#BFDBFE', darkHighlight: '#60A5FA', lightHighlight: '#1D4ED8', pattern: '#2563EB' },
      gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FDE68A', darkHighlight: '#FACC15', lightHighlight: '#B45309', pattern: '#2563EB' },
      emerald: { main: '#2563EB', soft: '#60A5FA', lightText: '#BFDBFE', darkHighlight: '#60A5FA', lightHighlight: '#1D4ED8', pattern: '#2563EB' },
    },
  },
  // 3. Emerald Forest — Deep Rich Emerald Green + Mint & Warm Gold (100% consistent inside deck)
  blueprint: {
    darkBg: ['#061F18', '#0C3529'],
    lightBg: ['#EFFAF5', '#F7FDFB'],
    darkCard: 'rgba(52, 211, 153, 0.08)',
    lightCard: '#FFFFFF',
    darkBorder: 'rgba(52, 211, 153, 0.26)',
    lightBorder: '#A7F3D0',
    accents: {
      blue: { main: '#10B981', soft: '#34D399', lightText: '#A7F3D0', darkHighlight: '#34D399', lightHighlight: '#047857', pattern: '#10B981' },
      gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FDE68A', darkHighlight: '#FACC15', lightHighlight: '#B45309', pattern: '#10B981' },
      emerald: { main: '#10B981', soft: '#34D399', lightText: '#A7F3D0', darkHighlight: '#34D399', lightHighlight: '#047857', pattern: '#10B981' },
    },
  },
  // 4. Studio Light — Warm Editorial Cream Paper + Deep Ink & Royal Indigo/Amber (100% consistent inside deck)
  kinetic: {
    darkBg: ['#0F172A', '#1E293B'],
    lightBg: ['#FAF8F4', '#F3EFE6'],
    darkCard: 'rgba(255,255,255,0.07)',
    lightCard: '#FFFFFF',
    darkBorder: 'rgba(255,255,255,0.16)',
    lightBorder: '#E5DFD3',
    accents: {
      blue: { main: '#4338CA', soft: '#818CF8', lightText: '#C7D2FE', darkHighlight: '#FACC15', lightHighlight: '#3730A3', pattern: '#4338CA' },
      gold: { main: '#D97706', soft: '#FBBF24', lightText: '#FDE68A', darkHighlight: '#FACC15', lightHighlight: '#B45309', pattern: '#4338CA' },
      emerald: { main: '#4338CA', soft: '#818CF8', lightText: '#C7D2FE', darkHighlight: '#FACC15', lightHighlight: '#3730A3', pattern: '#4338CA' },
    },
  },
  // 5. Crimson Velvet — Rich Deep Burgundy/Red + Warm Coral & Champagne Gold (100% consistent inside deck)
  prism: {
    darkBg: ['#240712', '#3B0D1E'],
    lightBg: ['#FFF5F7', '#FFFFFF'],
    darkCard: 'rgba(251, 113, 133, 0.09)',
    lightCard: '#FFFFFF',
    darkBorder: 'rgba(251, 113, 133, 0.28)',
    lightBorder: '#FECDD3',
    accents: {
      blue: { main: '#F43F5E', soft: '#FB7185', lightText: '#FFE4E6', darkHighlight: '#FBBF24', lightHighlight: '#BE123C', pattern: '#F43F5E' },
      gold: { main: '#F59E0B', soft: '#FBBF24', lightText: '#FDE68A', darkHighlight: '#FBBF24', lightHighlight: '#B45309', pattern: '#F43F5E' },
      emerald: { main: '#F43F5E', soft: '#FB7185', lightText: '#FFE4E6', darkHighlight: '#FBBF24', lightHighlight: '#BE123C', pattern: '#F43F5E' },
    },
  },
}

// ============================================================================
// 30 High-Visibility Mathematical Graphic Patterns & Edge-Bleeding Elements
// ============================================================================

function renderGraphicBackdrop(
  patternIdx: number,
  slideNum: number,
  theme: ThemeColors,
  isDark: boolean,
  isCover: boolean
): string {
  const stroke = theme.patternStroke
  const sec = theme.patternSecondary
  const strokeOp = isDark ? 0.42 : 0.28
  const gridOp = isDark ? 0.22 : 0.14
  const fillOp = isDark ? 0.1 : 0.07

  const p = ((patternIdx % 30) + 30) % 30

  // 0. Giant Hollow Slide Numeral bleeding off right edge + localized corner grids
  if (p === 0) {
    const cornerGrid = (gx: number, gy: number, cols: number, rows: number) => {
      const cells: string[] = []
      const size = 64
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const fade = round1(Math.max(0.06, gridOp - c * 0.03))
          cells.push(
            `<rect x="${gx + c * size}" y="${gy + r * size}" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-opacity="${fade}" stroke-width="1.5"/>`
          )
        }
      }
      return cells.join('')
    }

    return `
      <g>
        ${cornerGrid(0, 0, 5, 3)}
        ${cornerGrid(0, 1080, 6, 4)}
        <text x="1088" y="${isCover ? 1120 : 1070}" text-anchor="end" fill="${stroke}" fill-opacity="0.03" stroke="${stroke}" stroke-opacity="${isDark ? 0.52 : 0.34}" stroke-width="3.5" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="1080" font-weight="900" letter-spacing="-40">${slideNum}</text>
      </g>
    `
  }

  // 1. Bauhaus Oversized Overlapping Arcs & Geometric Target Blocks
  if (p === 1) {
    return `
      <g>
        <circle cx="1060" cy="140" r="390" fill="${stroke}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="2.5"/>
        <circle cx="1060" cy="140" r="240" fill="none" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2.5" stroke-dasharray="14 14"/>
        <circle cx="880" cy="1200" r="310" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.85}" stroke-width="3"/>
        <rect x="-40" y="960" width="180" height="180" rx="24" transform="rotate(18 50 1050)" fill="${sec}" fill-opacity="${fillOp}" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2"/>
      </g>
    `
  }

  // 2. Warped Polar Topographic Contours
  if (p === 2) {
    const cx = 920
    const cy = 1040
    const loops = [160, 240, 320, 410, 510, 620, 740].map((R, li) => {
      const pts: string[] = []
      const segs = 36
      for (let i = 0; i <= segs; i++) {
        const theta = (i / segs) * Math.PI * 2
        const mod = 1 + 0.14 * Math.cos(3 * theta + li * 0.4) + 0.08 * Math.sin(5 * theta - li * 0.3)
        const x = round1(cx + R * mod * Math.cos(theta))
        const y = round1(cy + R * mod * Math.sin(theta))
        pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
      }
      return `<path d="${pts.join(' ')} Z" fill="none" stroke="${stroke}" stroke-opacity="${round1(strokeOp - li * 0.035)}" stroke-width="2.2"/>`
    })
    return `<g>${loops.join('')}</g>`
  }

  // 3. Modulated Mathematical Halftone Wave
  if (p === 3) {
    const dots: string[] = []
    for (let x = 60; x <= 1050; x += 56) {
      for (let y = 140; y <= 1220; y += 56) {
        const diag = Math.abs(x * 0.7 - y * 0.55 + 180)
        if (diag < 380) {
          const wave = 0.5 + 0.5 * Math.sin(x * 0.011 + y * 0.008)
          const r = round1(2.2 + wave * 9.5)
          const op = round1((1 - diag / 420) * (isDark ? 0.34 : 0.22))
          dots.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${stroke}" fill-opacity="${op}"/>`)
        }
      }
    }
    return `<g>${dots.join('')}</g>`
  }

  // 4. Giant Forward Chevron Stream (Pulls eye toward Swipe ->)
  if (p === 4) {
    const chevrons = [0, 1, 2, 3].map((i) => {
      const ox = 720 + i * 110
      const op = round1(strokeOp * (0.55 + i * 0.15))
      return `<polyline points="${ox},180 ${ox + 220},675 ${ox},1170" fill="none" stroke="${i === 2 ? sec : stroke}" stroke-opacity="${op}" stroke-width="${i === 2 ? 4 : 2.5}" stroke-linejoin="round"/>`
    })
    return `<g>${chevrons.join('')}</g>`
  }

  // 5. Floating 3D Isometric Cube Wireframe Cluster
  if (p === 5) {
    const drawCube = (cx: number, cy: number, s: number, fillTop: string) => `
      <polygon points="${cx},${cy - s} ${cx + s * 0.87},${cy - s * 0.5} ${cx},${cy} ${cx - s * 0.87},${cy - s * 0.5}" fill="${fillTop}" fill-opacity="${fillOp * 1.4}" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="2"/>
      <polygon points="${cx - s * 0.87},${cy - s * 0.5} ${cx},${cy} ${cx},${cy + s} ${cx - s * 0.87},${cy + s * 0.5}" fill="${stroke}" fill-opacity="${fillOp * 0.6}" stroke="${stroke}" stroke-opacity="${strokeOp * 0.8}" stroke-width="1.8"/>
      <polygon points="${cx},${cy} ${cx + s * 0.87},${cy - s * 0.5} ${cx + s * 0.87},${cy + s * 0.5} ${cx},${cy + s}" fill="${sec}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-opacity="${strokeOp * 0.8}" stroke-width="1.8"/>
    `
    return `
      <g>
        ${drawCube(940, 260, 130, stroke)}
        ${drawCube(820, 460, 90, sec)}
        ${drawCube(980, 1020, 145, sec)}
        ${drawCube(110, 1080, 75, stroke)}
      </g>
    `
  }

  // 6. High-Visibility Harmonic Sine Wave Ribbons
  if (p === 6) {
    const strands = 12
    const paths: string[] = []
    for (let s = 0; s < strands; s++) {
      const offsetY = (s - strands / 2) * 18
      const phase = s * 0.25
      const amp = 110 + s * 7
      const pts: string[] = []
      for (let i = 0; i <= 14; i++) {
        const x = round1((i / 14) * 1180 - 50)
        const y = round1(640 + Math.sin((i / 14) * Math.PI * 2.2 + phase) * amp + offsetY + i * 16)
        pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
      }
      const op = round1((isDark ? 0.34 : 0.22) - Math.abs(s - 5) * 0.02)
      paths.push(`<path d="${pts.join(' ')}" fill="none" stroke="${s % 4 === 0 ? sec : stroke}" stroke-opacity="${Math.max(0.08, op)}" stroke-width="${s === 5 ? 3.2 : 1.8}"/>`)
    }
    return `<g>${paths.join('')}</g>`
  }

  // 7. 3D Vanishing-Point Architectural Perspective Grid
  if (p === 7) {
    const vx = 540
    const vy = 420
    const rays = [-420, -240, -80, 80, 240, 420, 620, 860, 1140, 1440].map((tx) => {
      return `<line x1="${vx}" y1="${vy}" x2="${tx}" y2="1350" stroke="${stroke}" stroke-opacity="${strokeOp * 0.6}" stroke-width="1.6"/>`
    })
    const horizontals = [0.18, 0.28, 0.42, 0.58, 0.76, 0.94].map((t) => {
      const y = round1(vy + t * t * (1350 - vy))
      return `<line x1="0" y1="${y}" x2="1080" y2="${y}" stroke="${stroke}" stroke-opacity="${strokeOp * 0.65}" stroke-width="1.6"/>`
    })
    return `
      <g>
        <line x1="0" y1="${vy}" x2="1080" y2="${vy}" stroke="${sec}" stroke-opacity="${strokeOp * 0.7}" stroke-width="2" stroke-dasharray="10 10"/>
        ${rays.join('')}
        ${horizontals.join('')}
      </g>
    `
  }

  // 8. Geometric 45-Degree Circuit Traces & Nodes
  if (p === 8) {
    const traces = [
      'M 1080 180 L 900 180 L 820 260 L 640 260',
      'M 1080 230 L 930 230 L 850 310 L 720 310',
      'M 0 1050 L 180 1050 L 260 970 L 420 970',
      'M 1080 960 L 890 960 L 810 1040 L 660 1040',
    ]
    const nodes = [
      [640, 260],
      [720, 310],
      [420, 970],
      [660, 1040],
    ]
    return `
      <g>
        ${traces.map((d, i) => `<path d="${d}" fill="none" stroke="${i % 2 === 0 ? stroke : sec}" stroke-opacity="${strokeOp}" stroke-width="2.6"/>`).join('')}
        ${nodes.map(([nx, ny], i) => `<circle cx="${nx}" cy="${ny}" r="10" fill="none" stroke="${i % 2 === 0 ? stroke : sec}" stroke-opacity="${strokeOp + 0.15}" stroke-width="2.5"/><circle cx="${nx}" cy="${ny}" r="4" fill="${i % 2 === 0 ? stroke : sec}"/>`).join('')}
      </g>
    `
  }

  // 9. Polar Compass / Radar Ring Ticks on Right Edge
  if (p === 9) {
    const cx = 1010
    const cy = 675
    const ticks: string[] = []
    for (let deg = 90; deg <= 270; deg += 10) {
      const rad = (deg * Math.PI) / 180
      const r1 = 380
      const r2 = deg % 30 === 0 ? 440 : 410
      ticks.push(
        `<line x1="${round1(cx + r1 * Math.cos(rad))}" y1="${round1(cy + r1 * Math.sin(rad))}" x2="${round1(cx + r2 * Math.cos(rad))}" y2="${round1(cy + r2 * Math.sin(rad))}" stroke="${deg % 30 === 0 ? sec : stroke}" stroke-opacity="${strokeOp}" stroke-width="${deg % 30 === 0 ? 3 : 1.8}"/>`
      )
    }
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="380" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.75}" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="270" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.55}" stroke-width="2" stroke-dasharray="10 12"/>
        <circle cx="${cx}" cy="${cy}" r="520" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.4}" stroke-width="1.8"/>
        ${ticks.join('')}
      </g>
    `
  }

  // 10. Diagonal Architectural Speed Bars
  if (p === 10) {
    const bars = [0, 1, 2, 3, 4].map((i) => {
      const x1 = 760 + i * 74
      return `<line x1="${x1}" y1="-40" x2="${x1 - 360}" y2="480" stroke="${i === 2 ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.7)}" stroke-width="${i === 2 ? 18 : 8}" stroke-linecap="round"/>`
    })
    const bottomBars = [0, 1, 2].map((i) => {
      const x1 = 920 + i * 74
      return `<line x1="${x1}" y1="900" x2="${x1 - 240}" y2="1380" stroke="${stroke}" stroke-opacity="${round1(strokeOp * 0.65)}" stroke-width="12" stroke-linecap="round"/>`
    })
    return `<g>${bars.join('')}${bottomBars.join('')}</g>`
  }

  // 11. Geometric Sunburst Rays + Layered Focal Arc
  if (p === 11) {
    const cx = 960
    const cy = 1140
    const rays: string[] = []
    for (let i = 0; i < 18; i++) {
      const angle = Math.PI + (i / 17) * (Math.PI * 0.75)
      const x2 = round1(cx + 980 * Math.cos(angle))
      const y2 = round1(cy + 980 * Math.sin(angle))
      rays.push(`<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${i % 3 === 0 ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.55)}" stroke-width="${i % 3 === 0 ? 2.5 : 1.5}"/>`)
    }
    return `
      <g>
        ${rays.join('')}
        <circle cx="${cx}" cy="${cy}" r="220" fill="${stroke}" fill-opacity="${fillOp}" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2.5"/>
      </g>
    `
  }

  // 12. Lissajous Harmonic Knot
  if (p === 12) {
    const buildKnot = (shift: number, col: string, op: number, sw: number) => {
      const pts: string[] = []
      const steps = 90
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2
        const x = round1(910 + 210 * Math.sin(3 * t + shift))
        const y = round1(675 + 390 * Math.sin(4 * t))
        pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
      }
      return `<path d="${pts.join(' ')} Z" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${sw}"/>`
    }
    return `<g>${buildKnot(0.5, stroke, strokeOp, 2.4)}${buildKnot(0.85, sec, strokeOp * 0.7, 1.6)}</g>`
  }

  // 13. Fibonacci Golden Spiral & Architectural Squares
  if (p === 13) {
    const arcs = [
      { r: 80, cx: 920, cy: 620 },
      { r: 130, cx: 920, cy: 620 },
      { r: 210, cx: 940, cy: 600 },
      { r: 340, cx: 960, cy: 580 },
      { r: 550, cx: 1000, cy: 540 },
    ]
    const squares = [140, 226, 366].map((sz, i) =>
      `<rect x="${round1(1080 - sz)}" y="${round1(540 - sz / 2 + i * 24)}" width="${sz}" height="${sz}" fill="none" stroke="${i === 1 ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.6)}" stroke-width="1.8"/>`
    )
    const rings = arcs.map((a, i) =>
      `<circle cx="${a.cx}" cy="${a.cy}" r="${a.r}" fill="none" stroke="${i % 2 === 0 ? stroke : sec}" stroke-opacity="${round1(strokeOp * 0.75)}" stroke-width="${i === 3 ? 2.6 : 1.7}" stroke-dasharray="${i === 2 ? '10 10' : 'none'}"/>`
    )
    return `<g>${squares.join('')}${rings.join('')}</g>`
  }

  // 14. Optical Moiré Interference Rings
  if (p === 14) {
    const ringsA: string[] = []
    const ringsB: string[] = []
    for (let r = 120; r <= 540; r += 44) {
      ringsA.push(`<circle cx="940" cy="520" r="${r}" fill="none" stroke="${stroke}" stroke-opacity="${round1(strokeOp * 0.65)}" stroke-width="1.7"/>`)
      ringsB.push(`<circle cx="885" cy="565" r="${r}" fill="none" stroke="${sec}" stroke-opacity="${round1(strokeOp * 0.45)}" stroke-width="1.5"/>`)
    }
    return `<g>${ringsA.join('')}${ringsB.join('')}</g>`
  }

  // 15. Hexagonal Honeycomb Mesh
  if (p === 15) {
    const hexes: string[] = []
    const r = 54
    const dx = r * 1.5
    const dy = r * Math.sqrt(3)
    for (let col = 0; col < 5; col++) {
      for (let row = 0; row < 12; row++) {
        const cx = round1(740 + col * dx)
        const cy = round1(140 + row * dy + (col % 2 === 1 ? dy / 2 : 0))
        const pts: string[] = []
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3
          pts.push(`${round1(cx + (r - 3) * Math.cos(ang))},${round1(cy + (r - 3) * Math.sin(ang))}`)
        }
        const active = (col + row) % 5 === 0
        hexes.push(
          `<polygon points="${pts.join(' ')}" fill="${active ? sec : stroke}" fill-opacity="${active ? fillOp : 0.015}" stroke="${active ? sec : stroke}" stroke-opacity="${round1(strokeOp * (0.32 + col * 0.12))}" stroke-width="1.6"/>`
        )
      }
    }
    return `<g>${hexes.join('')}</g>`
  }

  // 16. Swiss Brutalist Architectural Corner Blocks
  if (p === 16) {
    return `
      <g>
        <rect x="820" y="96" width="210" height="96" rx="10" fill="${stroke}" fill-opacity="${fillOp * 1.3}" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="2.2"/>
        <rect x="910" y="212" width="170" height="170" rx="14" fill="none" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="3"/>
        <rect x="770" y="1060" width="250" height="68" rx="10" fill="${sec}" fill-opacity="${fillOp}" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2"/>
        <rect x="40" y="1030" width="90" height="90" rx="10" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.7}" stroke-width="2"/>
      </g>
    `
  }

  // 17. Parametric Wave Wireframe Mesh
  if (p === 17) {
    const horizontals: string[] = []
    for (let row = 0; row < 10; row++) {
      const baseY = 210 + row * 98
      const pts: string[] = []
      for (let c = 0; c <= 10; c++) {
        const x = round1(540 + c * 58)
        const y = round1(baseY + Math.sin(c * 0.55 + row * 0.45) * 36)
        pts.push(c === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
      }
      horizontals.push(`<path d="${pts.join(' ')}" fill="none" stroke="${row % 3 === 0 ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.65)}" stroke-width="1.8"/>`)
    }
    const verticals: string[] = []
    for (let c = 0; c <= 10; c += 2) {
      const pts: string[] = []
      for (let row = 0; row < 10; row++) {
        const baseY = 210 + row * 98
        const x = round1(540 + c * 58)
        const y = round1(baseY + Math.sin(c * 0.55 + row * 0.45) * 36)
        pts.push(row === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
      }
      verticals.push(`<path d="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-opacity="${round1(strokeOp * 0.45)}" stroke-width="1.5"/>`)
    }
    return `<g>${horizontals.join('')}${verticals.join('')}</g>`
  }

  // 18. Compass Star Constellation & Orbital Nodes
  if (p === 18) {
    const cx = 920
    const cy = 675
    const drawPoly = (r: number, sides: number, rotDeg: number, col: string) => {
      const pts: string[] = []
      for (let i = 0; i < sides; i++) {
        const a = ((rotDeg + (360 / sides) * i) * Math.PI) / 180
        pts.push(`${round1(cx + r * Math.cos(a))},${round1(cy + r * Math.sin(a))}`)
      }
      return `<polygon points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-opacity="${strokeOp}" stroke-width="2.2"/>`
    }
    const nodes = [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180
      return `<circle cx="${round1(cx + 310 * Math.cos(a))}" cy="${round1(cy + 310 * Math.sin(a))}" r="7" fill="${deg % 90 === 0 ? sec : stroke}" fill-opacity="0.75"/>`
    })
    return `<g><circle cx="${cx}" cy="${cy}" r="310" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.4}" stroke-width="1.5"/>${drawPoly(310, 4, 0, stroke)}${drawPoly(310, 4, 45, sec)}${drawPoly(185, 8, 22.5, stroke)}${nodes.join('')}</g>`
  }

  // 19. Stepped Signal Equalizer Columns
  if (p === 19) {
    const heights = [120, 210, 165, 290, 380, 240, 460, 340, 560]
    const bars = heights.map((h, i) => {
      const bx = 590 + i * 54
      const by = 1230 - h
      const active = i === 4 || i === 6 || i === 8
      return `<rect x="${bx}" y="${by}" width="32" height="${h}" rx="8" fill="${active ? sec : stroke}" fill-opacity="${active ? fillOp * 1.8 : fillOp}" stroke="${active ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.75)}" stroke-width="1.8"/>`
    })
    return `<g>${bars.join('')}</g>`
  }

  // 20. Architectural Cross-Hatch Corner Bands
  if (p === 20) {
    const lines: string[] = []
    for (let i = 0; i < 16; i++) {
      const off = i * 26
      lines.push(`<line x1="${740 + off}" y1="0" x2="1080" y2="${340 - off}" stroke="${i % 4 === 0 ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.65)}" stroke-width="2"/>`)
      lines.push(`<line x1="0" y1="${1010 + off}" x2="${340 - off}" y2="1350" stroke="${stroke}" stroke-opacity="${round1(strokeOp * 0.55)}" stroke-width="2"/>`)
    }
    return `<g>${lines.join('')}</g>`
  }

  // 21. Concentric Rotated Diamond Tunnel
  if (p === 21) {
    const cx = 920
    const cy = 675
    const layers = Array.from({ length: 8 }, (_, i) => {
      const sz = 140 + i * 68
      const rot = 45 + i * 9
      const half = sz / 2
      return `<rect x="${cx - half}" y="${cy - half}" width="${sz}" height="${sz}" rx="12" transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="${i % 3 === 0 ? sec : stroke}" stroke-opacity="${round1(strokeOp - i * 0.03)}" stroke-width="2.1"/>`
    })
    return `<g>${layers.join('')}</g>`
  }

  // 22. Hypotrochoid Spirograph Rosette
  if (p === 22) {
    const R = 240
    const r = 60
    const d = 140
    const pts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2
      const x = round1(910 + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t))
      const y = round1(675 + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t))
      pts.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)
    }
    return `<g><path d="${pts.join(' ')} Z" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="2.2"/><circle cx="910" cy="675" r="95" fill="none" stroke="${sec}" stroke-opacity="${strokeOp * 0.7}" stroke-width="2" stroke-dasharray="8 8"/></g>`
  }

  // 23. Oversized Editorial Brackets & Registration Crosshairs
  if (p === 23) {
    return `
      <g>
        <path d="M 920 130 L 1036 130 L 1036 320" fill="none" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="4"/>
        <path d="M 920 1220 L 1036 1220 L 1036 1030" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="4"/>
        <path d="M 160 1220 L 44 1220 L 44 1030" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.75}" stroke-width="3"/>
        <path d="M 960 660 L 1010 660 M 985 635 L 985 685" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2.6"/>
        <circle cx="985" cy="660" r="18" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp}" stroke-width="2"/>
      </g>
    `
  }

  // 24. Vector Flow-Field Particle Stream
  if (p === 24) {
    const dashes: string[] = []
    for (let x = 660; x <= 1040; x += 62) {
      for (let y = 180; y <= 1180; y += 78) {
        const theta = Math.sin(x * 0.0045) + Math.cos(y * 0.0045)
        const len = 32
        const x2 = round1(x + len * Math.cos(theta))
        const y2 = round1(y + len * Math.sin(theta))
        const highlight = (x + y) % 5 === 0
        dashes.push(
          `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${highlight ? sec : stroke}" stroke-opacity="${round1(strokeOp * 0.75)}" stroke-width="${highlight ? 3.2 : 2}" stroke-linecap="round"/>`
        )
      }
    }
    return `<g>${dashes.join('')}</g>`
  }

  // 25. Split Diagonal Geometric Wedge & Contours
  if (p === 25) {
    return `
      <g>
        <polygon points="820,0 1080,0 1080,1350 640,1350" fill="${stroke}" fill-opacity="${fillOp * 0.75}" stroke="${stroke}" stroke-opacity="${strokeOp * 0.7}" stroke-width="2"/>
        <polygon points="910,0 1080,0 1080,1350 760,1350" fill="${sec}" fill-opacity="${fillOp * 0.65}" stroke="${sec}" stroke-opacity="${strokeOp * 0.65}" stroke-width="2"/>
        <line x1="700" y1="0" x2="520" y2="1350" stroke="${stroke}" stroke-opacity="${strokeOp * 0.45}" stroke-width="2" stroke-dasharray="12 12"/>
      </g>
    `
  }

  // 26. Layered Sweeping Ribbon Arcs
  if (p === 26) {
    const paths = [0, 1, 2, 3, 4].map((i) => {
      const ox = 860 + i * 38
      const cx1 = 560 + i * 44
      return `<path d="M ${ox} -40 C ${cx1} 420, ${cx1 + 140} 920, ${ox + 80} 1390" fill="none" stroke="${i === 2 ? sec : stroke}" stroke-opacity="${round1(strokeOp * (0.45 + i * 0.1))}" stroke-width="${i === 2 ? 4 : 2.4}"/>`
    })
    return `<g>${paths.join('')}</g>`
  }

  // 27. Low-Poly Isometric Triangle Tessellation
  if (p === 27) {
    const tris: string[] = []
    const w = 110
    const h = 95
    for (let row = 1; row < 12; row++) {
      for (let col = 0; col < 3; col++) {
        const bx = 760 + col * w + (row % 2 === 1 ? w / 2 : 0)
        const by = row * h
        const accentTri = (row + col) % 4 === 0
        tris.push(
          `<polygon points="${bx},${by} ${bx + w},${by} ${bx + w / 2},${by + h}" fill="${accentTri ? sec : stroke}" fill-opacity="${accentTri ? fillOp * 1.4 : fillOp * 0.5}" stroke="${stroke}" stroke-opacity="${round1(strokeOp * 0.55)}" stroke-width="1.6"/>`
        )
      }
    }
    return `<g>${tris.join('')}</g>`
  }

  // 28. Data Matrix Telemetry Tile Wall
  if (p === 28) {
    const tiles: string[] = []
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 5; c++) {
        const tx = 790 + c * 52
        const ty = 210 + r * 86
        const lit = (r * 3 + c * 5) % 7 === 0
        const dim = (r + c) % 3 === 0
        if (lit || dim) {
          tiles.push(
            `<rect x="${tx}" y="${ty}" width="34" height="34" rx="7" fill="${lit ? sec : stroke}" fill-opacity="${lit ? fillOp * 2.2 : fillOp * 0.8}" stroke="${lit ? sec : stroke}" stroke-opacity="${round1(strokeOp * (lit ? 1 : 0.45))}" stroke-width="1.6"/>`
          )
        }
      }
    }
    return `<g>${tiles.join('')}</g>`
  }

  // 29. Orbital Eclipse Halo & Horizon Arc
  return `
    <g>
      <circle cx="980" cy="1120" r="480" fill="${stroke}" fill-opacity="${fillOp * 0.9}" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="3.5"/>
      <circle cx="980" cy="1120" r="560" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.6}" stroke-width="2" stroke-dasharray="14 14"/>
      <circle cx="980" cy="1120" r="650" fill="none" stroke="${stroke}" stroke-opacity="${strokeOp * 0.35}" stroke-width="1.5"/>
      <circle cx="620" cy="790" r="22" fill="${sec}" fill-opacity="${fillOp * 2.5}" stroke="${sec}" stroke-opacity="${strokeOp}" stroke-width="2.5"/>
    </g>
  `
}

// ----------------------------------------------------------------------------
// Eyebrow Helper
// ----------------------------------------------------------------------------

function renderEyebrow(
  eyebrow: string,
  topY: number,
  theme: ThemeColors,
  align: 'left' | 'center' | 'right' = 'left',
  customX?: number,
  isEditorialV2 = false
): { svg: string; nextY: number } {
  const txt = eyebrow.toUpperCase()
  const fontSize = isEditorialV2 ? 28 : 24
  if (align === 'center') {
    const svg = `
      <rect x="492" y="${topY}" width="96" height="5" rx="2.5" fill="${theme.highlightColor}"/>
      <text x="540" y="${topY + (isEditorialV2 ? 44 : 40)}" text-anchor="middle" fill="${theme.highlightColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${fontSize}" font-weight="800" letter-spacing="2.4">${escapeXml(txt)}</text>
    `
    return { svg, nextY: topY + (isEditorialV2 ? 72 : 66) }
  }

  if (align === 'right') {
    const svg = `
      <rect x="972" y="${topY + 11}" width="36" height="5" rx="2.5" fill="${theme.highlightColor}"/>
      <text x="956" y="${topY + 24}" text-anchor="end" fill="${theme.highlightColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${fontSize}" font-weight="800" letter-spacing="2.2">${escapeXml(txt)}</text>
    `
    return { svg, nextY: topY + (isEditorialV2 ? 56 : 52) }
  }

  const baseX = customX ?? 72
  const svg = `
    <rect x="${baseX}" y="${topY + 11}" width="36" height="5" rx="2.5" fill="${theme.highlightColor}"/>
    <text x="${baseX + 52}" y="${topY + 24}" fill="${theme.highlightColor}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${fontSize}" font-weight="800" letter-spacing="2.2">${escapeXml(txt)}</text>
  `
  return { svg, nextY: topY + (isEditorialV2 ? 56 : 52) }
}

// ============================================================================
// Modular Visual Diagram Renderers (ALL text >= 22px!)
// ============================================================================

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
        const barH = clamp(Math.round(rowH * 0.36), 30, 44)
        const divider =
          idx < items.length - 1
            ? `<line x1="${x}" y1="${round1(ry + rowH - 12)}" x2="${x + w}" y2="${round1(ry + rowH - 12)}" stroke="${theme.divider}" stroke-width="1.5"/>`
            : ''

        return `
          <text x="${x}" y="${ry + 32}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="29" font-weight="800">${escapeXml(item.label)}</text>
          <text x="${x + w}" y="${ry + 32}" text-anchor="end" fill="${fill}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="33" font-weight="900">${escapeXml(item.display)}</text>
          <rect x="${x}" y="${barY}" width="${w}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${isDark ? 'rgba(255,255,255,0.09)' : '#E2E8F0'}"/>
          <rect x="${x}" y="${barY}" width="${barW}" height="${barH}" rx="${Math.round(barH / 2)}" fill="${fill}"/>
          ${divider}
        `
      })
      .join('')

    return `${titleMarkup}${rows}`
  }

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
            ? 'rgba(37,99,235,0.24)'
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
      ${steps.length >= 3 ? `<line x1="${midCol2X}" y1="${midY1 + 4}" x2="${midCol1X}" y2="${midY2 - 6}" stroke="${theme.accentSoft}" stroke-width="2.5" stroke-dasharray="6 6"/>` : ''}
      ${steps.length >= 4 ? `<line x1="${arrowX1 + 4}" y1="${row2Y}" x2="${arrowX2 - 6}" y2="${row2Y}" stroke="${theme.accentSoft}" stroke-width="3"/><polyline points="${arrowX2 - 14},${row2Y - 8} ${arrowX2 - 4},${row2Y} ${arrowX2 - 14},${row2Y + 8}" fill="none" stroke="${theme.accentSoft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    `

    return `${titleMarkup}${connectors}${cards}`
  }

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
        .map((line, i) => `<text x="${colX + 30}" y="${cy + i * 40}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="33" font-weight="900">${escapeXml(line)}</text>`)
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
            .map((pl, li) => `<text x="${colX + 66}" y="${rowStart + li * 32}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="500">${escapeXml(pl)}</text>`)
            .join('')
          return `<text x="${colX + 30}" y="${rowStart}" fill="${markColor}" font-family="ui-monospace, monospace" font-size="28" font-weight="900">${mark}</text>${textLines}`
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
          .map((l, li) => `<text x="${cx}" y="${cy + r + 42 + li * 30}" text-anchor="middle" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="700">${escapeXml(l)}</text>`)
          .join('')

        return `
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${isDark ? 'rgba(255,255,255,0.10)' : '#E2E8F0'}" stroke-width="15"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${idx === 1 ? theme.accentMain : idx === 2 ? theme.success : theme.accentSoft}" stroke-width="15" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" transform="rotate(-90 ${cx} ${cy})"/>
          <text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="32" font-weight="900">${escapeXml(m.display)}</text>
          ${labelSvg}
        `
      })
      .join('')

    return `${titleMarkup}${gauges}`
  }

  if (visual.type === 'radar') {
    const nodes = visual.nodes.slice(0, 6)
    const cx = x + w / 2
    const cy = round1(vY + vH / 2)
    const rx = 315
    const ry = clamp(vH * 0.35, 110, 165)

    const rings = [0.46, 0.78, 1.04]
      .map((scale) => `<ellipse cx="${cx}" cy="${cy}" rx="${round1(rx * scale)}" ry="${round1(ry * scale)}" fill="none" stroke="${theme.divider}" stroke-width="1.8" stroke-dasharray="7 8"/>`)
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

  if (visual.type === 'curve') {
    const plotX = x + 10
    const plotW = w - 20
    const plotY = vY + 74
    const plotH = Math.max(180, vH - 122)
    const allVals = [...visual.seriesA.points, ...visual.seriesB.points, 1]
    const maxP = Math.max(...allVals)

    const buildBezier = (pts: number[]) => {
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
      return { d, area: `${d} L ${last.px} ${plotY + plotH} L ${coords[0].px} ${plotY + plotH} Z`, lastX: last.px, lastY: last.py }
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

// ============================================================================
// Main Carousel SVG Renderer
// ============================================================================

export function renderCarouselSlideSvg(
  slide: CarouselSlide,
  index: number,
  total: number,
  template: CarouselTemplate = 'editorial',
  options?: RenderCarouselOptions
): string {
  const safeTotal = Math.max(1, total)
  const isCover = slide.kind === 'cover'
  const isCta = slide.kind === 'cta'
  // Editorial V2 is now the default across all 50 carousels (classic remains opt-in).
  const isEditorialV2 = options?.visualEdition !== 'classic'

  // In Editorial V2, lock surface polarity & accent across the ENTIRE deck so
  // consecutive slides never clash or flip color schemes mid-carousel.
  const isDark = isEditorialV2
    ? template !== 'kinetic'
    : template === 'kinetic'
    ? isCover || isCta
    : slide.theme !== 'light'

  // Keep slide colors 100% consistent inside a deck while preserving rich variety ACROSS decks
  // (Midnight Navy, Deep Emerald Green, Crimson Velvet Red, Obsidian Cobalt, Warm Cream Paper).
  const rawAccent = slide.accent || 'blue'
  const accentKey: 'blue' | 'gold' = isEditorialV2
    ? template === 'blueprint' || template === 'kinetic' || template === 'prism'
      ? 'blue'
      : 'gold'
    : rawAccent === 'emerald'
    ? 'blue'
    : rawAccent
  const world = TEMPLATE_WORLDS[template]
  const pal = world.accents[accentKey]

  const bgStart = isEditorialV2 && !isDark ? '#FAF8F4' : isDark ? world.darkBg[0] : world.lightBg[0]
  const bgEnd = isEditorialV2 && !isDark ? '#F3EFE6' : isDark ? world.darkBg[1] : world.lightBg[1]
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A'
  const textMuted = isDark ? '#CBD5E1' : '#334155'
  const cardBg = isEditorialV2 && !isDark ? '#FFFFFF' : isDark ? world.darkCard : world.lightCard
  const cardBgInner = isEditorialV2 && !isDark ? '#F8F6F0' : isDark ? 'rgba(8,12,24,0.85)' : '#F8FAFC'
  const cardBorder = isEditorialV2 && !isDark ? '#E5DFD3' : isDark ? world.darkBorder : world.lightBorder
  const divider = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'

  const pillTextColor = isDark
    ? pal.lightText
    : pal.lightHighlight

  // Deck-matched highlight & marker colors (Rich Red, Deep Green, Midnight Navy, Obsidian, Warm Paper)
  const v2HighlightColor = !isDark
    ? '#1D4ED8'
    : template === 'blueprint'
    ? '#34D399'
    : template === 'prism'
    ? '#FBBF24'
    : template === 'swiss'
    ? '#60A5FA'
    : '#FACC15'
  const v2MarkerColor = !isDark
    ? '#D97706'
    : template === 'blueprint'
    ? '#FACC15'
    : template === 'prism'
    ? '#FB7185'
    : template === 'swiss'
    ? '#FBBF24'
    : '#FACC15'

  const theme: ThemeColors = {
    bgStart,
    bgEnd,
    textPrimary,
    textMuted,
    cardBg,
    cardBgInner,
    cardBorder,
    divider,
    patternStroke: pal.pattern,
    patternSecondary: isDark ? pal.darkHighlight : pal.lightHighlight,
    accentMain: pal.main,
    accentSoft: pal.soft,
    accentLightText: pal.lightText,
    highlightColor: isEditorialV2
      ? v2HighlightColor
      : isDark
      ? pal.darkHighlight
      : pal.lightHighlight,
    pillTextColor,
    danger: '#EF4444',
    dangerSoft: isDark ? '#FCA5A5' : '#DC2626',
    success: '#10B981',
    successSoft: isDark ? '#6EE7B7' : '#059669',
  }

  const progressWidth = Math.round(((index + 1) / safeTotal) * 1080)
  const slideCounter = `${String(index + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`
  const topRightLabel =
    template === 'blueprint' ? `BLUEPRINT · ${slideCounter}` : slideCounter

  const FLOOR_CEILING = 1220

  // Deterministic deck style & selective highlight marker style (NOT every slide gets a circle/underline!)
  let titleHash = 0
  for (let i = 0; i < slide.headline.length; i++) {
    titleHash = (titleHash * 31 + slide.headline.charCodeAt(i)) >>> 0
  }
  const templateOffset =
    template === 'editorial'
      ? 0
      : template === 'blueprint'
      ? 7
      : template === 'swiss'
      ? 13
      : template === 'kinetic'
      ? 19
      : 23
  const deckStyle = (templateOffset + (safeTotal % 4)) % 4
  const patternIdx =
    isCover && (template === 'editorial' || template === 'blueprint') && titleHash % 2 === 0
      ? 0
      : isCta
      ? (11 + (titleHash % 10) + templateOffset) % 30
      : (titleHash + index * 7 + templateOffset) % 30

  // Selective marker variety: only Cover + 1–2 inner slides get a graphic highlight mark;
  // other slides stay ultra-clean with pure color contrast!
  const v2MarkerStyle: 'auto' | 'circle' | 'underline' | 'highlighter' | 'brackets' | 'none' =
    !isEditorialV2 || isCta
      ? 'none'
      : isCover
      ? (['auto', 'highlighter', 'underline', 'auto'] as const)[titleHash % 4]
      : index === 1
      ? (['auto', 'brackets', 'highlighter', 'underline'] as const)[(titleHash + 1) % 4]
      : index === 4
      ? (['highlighter', 'auto', 'brackets', 'underline'] as const)[(titleHash + 2) % 4]
      : 'none'

  const backdropMarkup = isEditorialV2
    ? renderEditorialV2Backdrop(theme, isDark, isCover, isCta, index, deckStyle)
    : renderGraphicBackdrop(patternIdx, index + 1, theme, isDark, isCover)

  let mainContentMarkup = ''

  // ==========================================================================
  // A. GIANT POSTER COVER (Varied Left/Center Alignments + Selective Highlight)
  // ==========================================================================
  if (isCover && isEditorialV2) {
    const centerCover = titleHash % 2 === 1
    const coverSize = slide.headline.length > 56 ? 78 : slide.headline.length > 42 ? 86 : 94
    const coverWrap = coverSize >= 94 ? 14 : coverSize >= 86 ? 16 : 18
    const coverLineH = Math.round(coverSize * 1.14)
    const tokenLines = wrapHighlightedText(slide.headline, slide.highlight, coverWrap)

    const bodyText = slide.body ? slide.body.trim() : ''
    const bLines = bodyText ? wrapText(bodyText, 32).slice(0, 4) : []

    const totalH =
      (slide.eyebrow ? 92 : 0) +
      tokenLines.length * coverLineH +
      64 +
      (bLines.length > 0 ? bLines.length * 56 + 44 : 0)

    let topY = clamp(Math.round((FLOOR_CEILING + 120 - totalH) / 2), 175, 340)

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, centerCover ? 'center' : 'left', 78, true)
      eyebrowSvg = res.svg
      topY = res.nextY + 26
    }

    const hRes = renderEditorialRichTextLines(slide.headline, slide.highlight, {
      x: centerCover ? 540 : 78,
      topY,
      fontSize: coverSize,
      maxChars: coverWrap,
      fontWeight: 900,
      baseColor: theme.textPrimary,
      highlightColor: theme.highlightColor,
      markerColor: v2MarkerColor,
      isDark,
      align: centerCover ? 'center' : 'left',
      markerStyle: v2MarkerStyle,
      lineScale: 1.14,
      letterSpacing: -2.2,
    })

    const subTop = hRes.bottomEdge + 46
    const bSvg = bLines
      .map(
        (l, li) =>
          `<text x="${centerCover ? 540 : 78}" y="${subTop + 34 + li * 56}"${centerCover ? ' text-anchor="middle"' : ''} fill="${theme.textMuted}" font-family="'Plus Jakarta Sans', Inter, system-ui, sans-serif" font-size="42" font-weight="500">${escapeXml(l)}</text>`
      )
      .join('\n')

    const swipePillY = Math.min(FLOOR_CEILING - 76, subTop + (bLines.length > 0 ? bLines.length * 56 + 44 : 24))
    const pillX = centerCover ? 396 : 78
    const swipePillSvg = `
      <rect x="${pillX}" y="${swipePillY}" width="288" height="64" rx="32" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2"/>
      <text x="${pillX + 144}" y="${swipePillY + 41}" text-anchor="middle" fill="${theme.highlightColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="26" font-weight="800" letter-spacing="1.2">SWIPE TO READ →</text>
    `

    mainContentMarkup = `
      ${eyebrowSvg}
      ${hRes.svg}
      ${bSvg}
      ${swipePillSvg}
    `
  } else if (isCover) {
    const coverSize = slide.headline.length > 56 ? 78 : slide.headline.length > 42 ? 86 : 96
    const coverWrap = coverSize >= 96 ? 14 : coverSize >= 86 ? 16 : 18
    const coverLineH = Math.round(coverSize * 1.06)
    const tokenLines = wrapHighlightedText(slide.headline, slide.highlight, coverWrap)

    const bodyText = slide.body ? `${slide.body.trim()} Swipe →` : 'Swipe →'
    const bLines = wrapHighlightedText(bodyText, 'Swipe →', 30).slice(0, 4)

    const totalH =
      tokenLines.length * coverLineH +
      58 + // accent bar + gap
      bLines.length * 52

    let topY = clamp(Math.round((FLOOR_CEILING + 130 - totalH) / 2), 180, 380)

    const hRes = renderRichTextLines(slide.headline, slide.highlight, {
      x: 72,
      topY,
      fontSize: coverSize,
      maxChars: coverWrap,
      fontWeight: 900,
      baseColor: theme.textPrimary,
      highlightColor: theme.highlightColor,
      lineScale: 1.06,
      letterSpacing: '-2.6',
    })

    const barY = hRes.bottomEdge + 26
    const barSvg = `<rect x="72" y="${barY}" width="440" height="7" rx="3.5" fill="${theme.highlightColor}"/>`

    const subTop = barY + 42
    const bRes = renderRichTextLines(bodyText, 'Swipe →', {
      x: 72,
      topY: subTop,
      fontSize: 40,
      maxChars: 30,
      fontWeight: 600,
      baseColor: theme.textMuted,
      highlightColor: theme.highlightColor,
      lineScale: 1.3,
      fontFamily: 'Inter, system-ui, sans-serif',
      letterSpacing: '-0.4',
    })

    mainContentMarkup = `
      ${hRes.svg}
      ${barSvg}
      ${bRes.svg}
    `
  }

  // ==========================================================================
  // B. CLEAN, BIG-TYPE "FOLLOW FOR MORE" CLOSING SLIDE (Zero Duplicate Save Spam)
  // ==========================================================================
  else if (isCta) {
    let topY = 178
    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left', 72, isEditorialV2)
      eyebrowSvg = res.svg
      topY = res.nextY + 22
    }

    const ctaSize = slide.headline.length > 48 ? 66 : 74
    const hRes = isEditorialV2
      ? renderEditorialRichTextLines(slide.headline, slide.highlight, {
          x: 72,
          topY,
          fontSize: ctaSize,
          maxChars: ctaSize >= 74 ? 19 : 22,
          fontWeight: 900,
          baseColor: theme.textPrimary,
          highlightColor: theme.highlightColor,
          markerColor: v2MarkerColor,
          isDark,
          markerStyle: 'none',
          lineScale: 1.12,
          letterSpacing: -1.8,
        })
      : renderRichTextLines(slide.headline, slide.highlight, {
          x: 72,
          topY,
          fontSize: ctaSize,
          maxChars: ctaSize >= 74 ? 19 : 22,
          fontWeight: 900,
          baseColor: theme.textPrimary,
          highlightColor: theme.highlightColor,
          lineScale: 1.08,
          letterSpacing: '-2.0',
        })

    topY = hRes.bottomEdge + 30
    let bodySvg = ''
    if (slide.body) {
      const bRes = renderRichTextLines(slide.body, undefined, {
        x: 72,
        topY,
        fontSize: isEditorialV2 ? 40 : 36,
        maxChars: isEditorialV2 ? 36 : 34,
        fontWeight: 500,
        baseColor: theme.textMuted,
        highlightColor: theme.highlightColor,
        lineScale: 1.32,
        fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
        letterSpacing: '-0.3',
      })
      bodySvg = bRes.svg
      topY = bRes.bottomEdge + 40
    }

    let followCardSvg = ''
    if (isEditorialV2) {
      // Single clean, large-type CTA card — zero tiny 22px pills & zero repeated Save messages
      const cardH = 310
      const cardY = clamp(Math.max(topY + 14, FLOOR_CEILING - cardH - 18), 640, 880)
      const padX = 44
      const innerW = 936 - padX * 2
      const btnY = cardY + 162

      const primaryBtnText = slide.stat
        ? slide.stat.value
        : slide.actionTag
        ? slide.actionTag
        : 'Save this post & share with a founder'
      const cleanBtnText =
        primaryBtnText.length > 36 ? `${primaryBtnText.slice(0, 34)}…` : primaryBtnText

      followCardSvg = `
        <rect x="72" y="${cardY}" width="936" height="${cardH}" rx="30" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2.2"/>
        <text x="${72 + padX}" y="${cardY + 64}" fill="${theme.highlightColor}" font-family="ui-monospace, monospace" font-size="26" font-weight="800" letter-spacing="2">FOLLOW MARVEL DEVELOPS FOR MORE</text>
        <text x="${72 + padX}" y="${cardY + 122}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="35" font-weight="800">Websites, portals &amp; AI systems in plain English.</text>
        <rect x="${72 + padX}" y="${btnY}" width="${innerW}" height="104" rx="22" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.24' : '0.12'}" stroke="${theme.accentMain}" stroke-opacity="0.6" stroke-width="2.2"/>
        <text x="540" y="${btnY + 65}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="35" font-weight="900">${escapeXml(cleanBtnText)}</text>
      `
    } else {
      const cardH = 386
      const cardY = clamp(Math.max(topY + 10, FLOOR_CEILING - cardH - 10), 600, 830)
      const padX = 40
      const innerW = 936 - padX * 2

      const pillars = ['Websites & Sales', 'AI & Automation', 'Custom Systems']
      const pillW = round1((innerW - 32) / 3)
      const pillsY = cardY + 148
      const pillsSvg = pillars
        .map((pName, pi) => {
          const px = round1(72 + padX + pi * (pillW + 16))
          return `
            <rect x="${px}" y="${pillsY}" width="${pillW}" height="58" rx="16" fill="${theme.cardBgInner}" stroke="${theme.cardBorder}" stroke-width="1.8"/>
            <text x="${round1(px + pillW / 2)}" y="${pillsY + 37}" text-anchor="middle" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700">${escapeXml(pName)}</text>
          `
        })
        .join('')

      let actionFooterSvg = ''
      const actionY = cardY + 148 + 58 + 38
      if (slide.stat) {
        actionFooterSvg = `
          <rect x="${72 + padX}" y="${actionY}" width="${innerW}" height="102" rx="22" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.24' : '0.12'}" stroke="${theme.accentMain}" stroke-opacity="0.6" stroke-width="2.2"/>
          <text x="540" y="${actionY + 48}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="34" font-weight="900">${escapeXml(slide.stat.value)}</text>
          <text x="540" y="${actionY + 84}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="23" font-weight="600">${escapeXml(slide.stat.label)}</text>
        `
      } else {
        const actionText = slide.actionTag || 'SAVE THIS GUIDE · SHARE WITH A FOUNDER'
        actionFooterSvg = `
          <rect x="${72 + padX}" y="${actionY}" width="${innerW}" height="96" rx="22" fill="${theme.accentMain}" fill-opacity="${isDark ? '0.22' : '0.12'}" stroke="${theme.accentMain}" stroke-opacity="0.6" stroke-width="2.2"/>
          <text x="540" y="${actionY + 42}" text-anchor="middle" fill="${theme.pillTextColor}" font-family="ui-monospace, monospace" font-size="24" font-weight="800" letter-spacing="1.1">${escapeXml(actionText.toUpperCase())}</text>
          <text x="540" y="${actionY + 76}" text-anchor="middle" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600">★ Save for later   ·   ↗ Share   ·   + Follow for more</text>
        `
      }

      followCardSvg = `
        <rect x="72" y="${cardY}" width="936" height="${cardH}" rx="28" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="2.2"/>
        <text x="${72 + padX}" y="${cardY + 54}" fill="${theme.highlightColor}" font-family="ui-monospace, monospace" font-size="22" font-weight="800" letter-spacing="2">FOLLOW MARVEL DEVELOPS FOR MORE</text>
        <text x="${72 + padX}" y="${cardY + 108}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="34" font-weight="900">Practical engineering &amp; systems breakdowns:</text>
        ${pillsSvg}
        ${actionFooterSvg}
      `
    }

    mainContentMarkup = `
      ${eyebrowSvg}
      ${hRes.svg}
      ${bodySvg}
      ${followCardSvg}
    `
  }

  // ==========================================================================
  // C. GIANT HERO METRIC POSTER (Centered)
  // ==========================================================================
  else if (slide.stat && !slide.visual && (!slide.bullets || slide.bullets.length === 0)) {
    const val = slide.stat.value
    const valSize = val.length <= 9 ? 148 : val.length <= 15 ? 104 : 76
    const capLines = wrapText(slide.stat.label, 34).slice(0, 2)
    const hLines = wrapHighlightedText(slide.headline, slide.highlight, 20)
    const bLines = slide.body ? wrapText(slide.body, 30).slice(0, 3) : []

    const totalH =
      (slide.eyebrow ? 80 : 0) +
      Math.round(valSize * 1.0) +
      82 +
      capLines.length * 44 +
      84 +
      hLines.length * Math.round(64 * 1.08) +
      (bLines.length > 0 ? 40 + bLines.length * 48 : 0)

    let topY = clamp(Math.round((FLOOR_CEILING + 140 - totalH) / 2), 160, 310)

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 28
    }

    const valBaseline = topY + Math.round(valSize * 0.85)
    const valSvg = `<text x="72" y="${valBaseline}" fill="${theme.highlightColor}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="${valSize}" font-weight="900" letter-spacing="-3">${escapeXml(val)}</text>`

    topY = valBaseline + 32
    const barSvg = `<rect x="72" y="${topY}" width="160" height="8" rx="4" fill="${theme.accentMain}"/>`
    topY += 46

    const capSvg = capLines
      .map((l, li) => `<text x="72" y="${topY + li * 44}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="34" font-weight="800">${escapeXml(l)}</text>`)
      .join('\n')
    topY += capLines.length * 44 + 40

    const divSvg = `<line x1="72" y1="${topY}" x2="1008" y2="${topY}" stroke="${theme.divider}" stroke-width="2"/>`
    topY += 46

    const hRes = isEditorialV2
      ? renderEditorialRichTextLines(slide.headline, slide.highlight, {
          x: 72,
          topY,
          fontSize: 66,
          maxChars: 20,
          fontWeight: 900,
          baseColor: theme.textPrimary,
          highlightColor: theme.highlightColor,
          markerColor: v2MarkerColor,
          isDark,
          markerStyle: v2MarkerStyle,
          lineScale: 1.12,
          letterSpacing: -1.8,
        })
      : renderRichTextLines(slide.headline, slide.highlight, {
          x: 72,
          topY,
          fontSize: 64,
          maxChars: 20,
          fontWeight: 900,
          baseColor: theme.textPrimary,
          highlightColor: theme.highlightColor,
          lineScale: 1.08,
          letterSpacing: '-2.0',
        })

    topY = hRes.bottomY + 38
    const bodySvg = bLines
      .map((l, li) => `<text x="72" y="${topY + 26 + li * 48}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="36" font-weight="500">${escapeXml(l)}</text>`)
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
  // D. ALTERNATING VISUAL DIAGRAM SLIDES (Visual-Top Odd / Headline-Top Even)
  // ==========================================================================
  else if (slide.visual && slide.visual.type !== 'cover-hero') {
    const visualFirst = isEditorialV2 ? false : index % 2 === 1
    let topY = 166
    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 20
    }

    if (visualFirst) {
      const hSize = slide.headline.length > 40 ? 54 : 62
      const hLines = wrapHighlightedText(slide.headline, slide.highlight, hSize >= 62 ? 20 : 23)
      const bLines = slide.body ? wrapText(slide.body, 33).slice(0, 2) : []
      const hBlockH = hLines.length * Math.round(hSize * 1.1)
      const bBlockH = bLines.length > 0 ? 28 + bLines.length * 46 : 0
      const bottomBandH = hBlockH + bBlockH + 44

      const vY = topY + 6
      const vH = clamp(FLOOR_CEILING - vY - bottomBandH - 26, 260, 540)
      const visualSvg = renderVisualBlock(slide.visual, vY, vH, theme, isDark, template)

      const copyTop = vY + vH + 34
      const divSvg = `<line x1="72" y1="${copyTop}" x2="1008" y2="${copyTop}" stroke="${theme.divider}" stroke-width="2"/>`

      const hRes = renderRichTextLines(slide.headline, slide.highlight, {
        x: 72,
        topY: copyTop + 34,
        fontSize: hSize,
        maxChars: hSize >= 62 ? 20 : 23,
        fontWeight: 900,
        baseColor: theme.textPrimary,
        highlightColor: theme.highlightColor,
        lineScale: 1.1,
      })

      const bodyY = hRes.bottomY + 34
      const bodySvg = bLines
        .map((l, li) => `<text x="72" y="${bodyY + 26 + li * 46}" fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="500">${escapeXml(l)}</text>`)
        .join('\n')

      mainContentMarkup = `${eyebrowSvg}${visualSvg}${divSvg}${hRes.svg}${bodySvg}`
    } else {
      const hSize = isEditorialV2
        ? slide.headline.length > 36
          ? 58
          : 66
        : slide.headline.length > 40
        ? 54
        : 62
      const hRes = isEditorialV2
        ? renderEditorialRichTextLines(slide.headline, slide.highlight, {
            x: 72,
            topY,
            fontSize: hSize,
            maxChars: hSize >= 66 ? 19 : 22,
            fontWeight: 900,
            baseColor: theme.textPrimary,
            highlightColor: theme.highlightColor,
            markerColor: v2MarkerColor,
            isDark,
            markerStyle: v2MarkerStyle,
            lineScale: 1.14,
            letterSpacing: -1.8,
          })
        : renderRichTextLines(slide.headline, slide.highlight, {
            x: 72,
            topY,
            fontSize: hSize,
            maxChars: hSize >= 62 ? 20 : 23,
            fontWeight: 900,
            baseColor: theme.textPrimary,
            highlightColor: theme.highlightColor,
            lineScale: 1.1,
          })

      topY = hRes.bottomEdge + (isEditorialV2 ? 26 : 16)
      let bodySvg = ''
      if (slide.body) {
        const bLines = wrapText(slide.body, isEditorialV2 ? 40 : 33).slice(0, isEditorialV2 ? 3 : 2)
        const firstB = topY + 26
        bodySvg = bLines
          .map((l, li) => `<text x="72" y="${firstB + li * 48}" fill="${theme.textMuted}" font-family="'Plus Jakarta Sans', Inter, system-ui, sans-serif" font-size="${isEditorialV2 ? 38 : 34}" font-weight="500">${escapeXml(l)}</text>`)
          .join('\n')
        topY = firstB + (bLines.length - 1) * 48 + 34
      }

      const vH = clamp(FLOOR_CEILING - topY - 12, 260, 560)
      const visualSvg = renderVisualBlock(slide.visual, topY, vH, theme, isDark, template)

      mainContentMarkup = `${eyebrowSvg}${hRes.svg}${bodySvg}${visualSvg}`
    }
  }

  // ==========================================================================
  // E. LARGE MOBILE-FIRST EDITORIAL TEXT SLIDES (Centered Statement OR Bullet Cards)
  // ==========================================================================
  else if (isEditorialV2) {
    const bullets = slide.bullets || []
    const isStatementSlide = bullets.length === 0
    const hSize = isStatementSlide
      ? slide.headline.length > 36
        ? 72
        : 82
      : slide.headline.length > 36
      ? 64
      : 74
    const hWrap = hSize >= 82 ? 15 : hSize >= 72 ? 17 : 20
    const hLines = wrapHighlightedText(slide.headline, slide.highlight, hWrap)
    const bLines = slide.body ? wrapText(slide.body, isStatementSlide ? 36 : 38).slice(0, 5) : []

    let bulSize = bullets.length >= 4 ? 33 : 36
    let bulLineH = bulSize + 12
    let bulWrap = bulSize >= 36 ? 36 : 40
    let cardPadY = bullets.length >= 4 ? 18 : 24
    let cardGap = bullets.length >= 4 ? 14 : 18

    const measureCards = (bSize: number, bLineH: number, bWrap: number, padY: number, gap: number) =>
      bullets.map((b) => {
        const lines = wrapText(b, bWrap)
        const cardH = lines.length * bLineH + padY * 2
        return { lines, cardH, rowStep: cardH + gap }
      })

    let measuredBullets = measureCards(bulSize, bulLineH, bulWrap, cardPadY, cardGap)
    const headerPlusBodyH =
      (slide.eyebrow ? 86 : 0) +
      hLines.length * Math.round(hSize * 1.14) +
      36 +
      (bLines.length > 0 ? bLines.length * 54 + 38 : 16)
    const bulletsTotalH = measuredBullets.reduce((s, m) => s + m.rowStep, 0)

    if (165 + headerPlusBodyH + bulletsTotalH > FLOOR_CEILING) {
      bulSize = 31
      bulLineH = 40
      bulWrap = 38
      cardPadY = 14
      cardGap = 12
      measuredBullets = measureCards(bulSize, bulLineH, bulWrap, cardPadY, cardGap)
    }

    const totalH =
      headerPlusBodyH + measuredBullets.reduce((s, m) => s + m.rowStep, 0)

    let topY = clamp(Math.round((FLOOR_CEILING + 130 - totalH) / 2), 160, 340)

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, isStatementSlide ? 'center' : 'left', 72, true)
      eyebrowSvg = res.svg
      topY = res.nextY + 24
    }

    const hRes = renderEditorialRichTextLines(slide.headline, slide.highlight, {
      x: isStatementSlide ? 540 : 72,
      topY,
      fontSize: hSize,
      maxChars: hWrap,
      fontWeight: 900,
      baseColor: theme.textPrimary,
      highlightColor: theme.highlightColor,
      markerColor: v2MarkerColor,
      isDark,
      align: isStatementSlide ? 'center' : 'left',
      markerStyle: v2MarkerStyle,
      lineScale: 1.14,
      letterSpacing: -2.0,
    })

    topY = hRes.bottomEdge + 38

    let bodySvg = ''
    if (bLines.length > 0) {
      const firstB = topY + 28
      bodySvg = bLines
        .map(
          (l, li) =>
            `<text x="${isStatementSlide ? 540 : 72}" y="${firstB + li * 54}"${isStatementSlide ? ' text-anchor="middle"' : ''} fill="${theme.textMuted}" font-family="'Plus Jakarta Sans', Inter, system-ui, sans-serif" font-size="${isStatementSlide ? 42 : 39}" font-weight="500">${escapeXml(l)}</text>`
        )
        .join('\n')
      topY = firstB + (bLines.length - 1) * 54 + 42
    }

    const bulletsSvg = measuredBullets
      .map((item, idx) => {
        const cardY = topY
        topY += item.rowStep
        const badge = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
        const badgeBoxY = Math.round(cardY + (item.cardH - 54) / 2)
        const textStartY = cardY + cardPadY + Math.round(bulSize * 0.88)
        const linesSvg = item.lines
          .map(
            (l, li) =>
              `<text x="178" y="${textStartY + li * bulLineH}" fill="${theme.textPrimary}" font-family="'Plus Jakarta Sans', Inter, system-ui, sans-serif" font-size="${bulSize}" font-weight="600">${escapeXml(l)}</text>`
          )
          .join('\n')
        return `
          <rect x="72" y="${cardY}" width="936" height="${item.cardH}" rx="22" fill="${theme.cardBg}" stroke="${theme.cardBorder}" stroke-width="1.8"/>
          <rect x="96" y="${badgeBoxY}" width="58" height="54" rx="14" fill="${theme.highlightColor}" fill-opacity="${isDark ? '0.18' : '0.12'}"/>
          <text x="125" y="${badgeBoxY + 38}" text-anchor="middle" fill="${theme.highlightColor}" font-family="ui-monospace, monospace" font-size="29" font-weight="900">${badge}</text>
          ${linesSvg}
        `
      })
      .join('\n')

    mainContentMarkup = `
      ${eyebrowSvg}
      ${hRes.svg}
      ${bodySvg}
      ${bulletsSvg}
    `
  } else {
    const bullets = slide.bullets || []
    const alignRight = index % 3 === 2
    const hSize = slide.headline.length > 38 ? 64 : 74
    const hWrap = hSize >= 74 ? 17 : 20
    const hLines = wrapHighlightedText(slide.headline, slide.highlight, hWrap)
    const bLines = slide.body ? wrapText(slide.body, 30).slice(0, 3) : []
    const bulSize = bullets.length >= 4 ? 31 : 35
    const bulLineH = bulSize + 11
    const bulWrap = bulSize >= 35 ? 29 : 33

    const measuredBullets = bullets.map((b) => {
      const lines = wrapText(b, bulWrap)
      return { lines, rowH: lines.length * bulLineH + 28 }
    })

    const totalH =
      (slide.eyebrow ? 78 : 0) +
      hLines.length * Math.round(hSize * 1.08) +
      (bLines.length > 0 ? 40 + bLines.length * 48 : 34) +
      measuredBullets.reduce((s, m) => s + m.rowH, 0) +
      30

    let topY = clamp(Math.round((FLOOR_CEILING + 135 - totalH) / 2), 165, 360)

    let eyebrowSvg = ''
    if (slide.eyebrow) {
      const res = renderEyebrow(slide.eyebrow, topY, theme, alignRight ? 'right' : 'left')
      eyebrowSvg = res.svg
      topY = res.nextY + 24
    }

    const hRes = renderRichTextLines(slide.headline, slide.highlight, {
      x: alignRight ? 1008 : 72,
      topY,
      fontSize: hSize,
      maxChars: hWrap,
      fontWeight: 900,
      baseColor: theme.textPrimary,
      highlightColor: theme.highlightColor,
      align: alignRight ? 'right' : 'left',
      lineScale: 1.08,
      letterSpacing: '-2.2',
    })

    const barWidth = 340
    const accentRule = `<rect x="${alignRight ? 1008 - barWidth : 72}" y="${hRes.bottomEdge + 22}" width="${barWidth}" height="6" rx="3" fill="${theme.highlightColor}"/>`

    topY = hRes.bottomEdge + 54

    let bodySvg = ''
    if (bLines.length > 0) {
      const firstB = topY + 24
      bodySvg = bLines
        .map(
          (l, li) =>
            `<text x="${alignRight ? 1008 : 72}" y="${firstB + li * 48}"${alignRight ? ' text-anchor="end"' : ''} fill="${theme.textMuted}" font-family="Inter, system-ui, sans-serif" font-size="37" font-weight="500">${escapeXml(l)}</text>`
        )
        .join('\n')
      topY = firstB + (bLines.length - 1) * 48 + 42
    }

    const bulletsSvg = measuredBullets
      .map((item, idx) => {
        const rowY = topY
        topY += item.rowH
        const badge = slide.kind === 'checklist' ? '✓' : `0${idx + 1}`
        const linesSvg = item.lines
          .map(
            (l, li) =>
              `<text x="150" y="${rowY + bulSize + li * bulLineH}" fill="${theme.textPrimary}" font-family="Inter, system-ui, sans-serif" font-size="${bulSize}" font-weight="600">${escapeXml(l)}</text>`
          )
          .join('\n')
        const div =
          idx < measuredBullets.length - 1
            ? `<line x1="72" y1="${topY - 12}" x2="1008" y2="${topY - 12}" stroke="${theme.divider}" stroke-width="1.6"/>`
            : ''
        return `
          <text x="72" y="${rowY + bulSize}" fill="${theme.highlightColor}" font-family="ui-monospace, monospace" font-size="${bulSize}" font-weight="900">${badge}</text>
          ${linesSvg}
          ${div}
        `
      })
      .join('\n')

    mainContentMarkup = `
      ${eyebrowSvg}
      ${hRes.svg}
      ${accentRule}
      ${bodySvg}
      ${bulletsSvg}
    `
  }

  // Minimal Domain-Only Footer Signature (No 01/06 clutter, no duplicate Save spam on final slide)
  const footerDomain = options?.footerDomain || 'marveldevelops.com'
  const showSwipeHint = isEditorialV2 ? index < safeTotal - 1 : true
  const swipeHintText = index < safeTotal - 1 ? 'SWIPE →' : 'SAVE & FOLLOW ↗'
  const swipeHintColor = theme.highlightColor
  const topRightHeaderSvg = isEditorialV2
    ? ''
    : `<text x="1008" y="76" text-anchor="end" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="22" font-weight="700">${topRightLabel}</text>`
  const footerRightSvg = showSwipeHint
    ? `<text x="1008" y="1288" text-anchor="end" fill="${swipeHintColor}" font-family="ui-monospace, monospace" font-size="${isEditorialV2 ? 26 : 24}" font-weight="800" letter-spacing="1.2">${escapeXml(swipeHintText)}</text>`
    : ''

  const glowColor = isEditorialV2 && isDark
    ? template === 'prism'
      ? '#E11D48'
      : template === 'blueprint'
      ? '#10B981'
      : '#4F46E5'
    : theme.accentMain

  const uid = `s${index}-${template}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" fill="none">
  <defs>
    <linearGradient id="bg-${uid}" x1="0" y1="0" x2="1080" y2="1350" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
    <radialGradient id="glow-${uid}" cx="85%" cy="18%" r="60%">
      <stop offset="0%" stop-color="${glowColor}" stop-opacity="${isEditorialV2 ? (isDark ? '0.18' : '0.06') : isDark ? '0.26' : '0.10'}"/>
      <stop offset="100%" stop-color="${glowColor}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg-${uid})"/>
  <rect width="1080" height="1350" fill="url(#glow-${uid})"/>
  <!-- Backdrop Pattern Layer -->
  ${backdropMarkup}

  <!-- Minimal Edge Progress Track & Top Header -->
  <rect x="0" y="0" width="1080" height="8" fill="${isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.08)'}"/>
  <rect x="0" y="0" width="${progressWidth}" height="8" fill="${theme.accentMain}"/>
  <text x="72" y="78" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="${isEditorialV2 ? 26 : 22}" font-weight="700" letter-spacing="2.2">MARVEL DEVELOPS</text>
  ${topRightHeaderSvg}

  <!-- Main Foreground Content -->
  ${mainContentMarkup}

  <!-- Minimal Domain-Only Footer Signature -->
  <rect x="72" y="1270" width="18" height="18" rx="5" fill="${theme.accentMain}"/>
  <text x="104" y="1288" fill="${theme.textMuted}" font-family="ui-monospace, monospace" font-size="${isEditorialV2 ? 26 : 24}" font-weight="700" letter-spacing="0.5">${escapeXml(footerDomain)}</text>
  ${footerRightSvg}
</svg>`
}
