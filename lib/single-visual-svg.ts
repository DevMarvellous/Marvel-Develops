// ============================================================================
// SINGLE VISUALS & SUBSTACK INLINE DIAGRAMS SVG ENGINE
//
// Renders crisp, Canva-Pro / Editorial V2 single-frame visuals in two formats:
//   - substack-inline : 1200x675 (16:9 widescreen, Dark-Mode safe framing)
//   - linkedin-single : 1080x1350 (4:5 portrait, high-save reference graphic)
//
// 5 Layouts: napkin-flow | matrix-split | cheatsheet | quadrant-2x2 | quote-card
// 5 Themes : navy | obsidian | emerald | warm-paper | crimson
// Zero math grids, organic hand-drawn connectors, >= 22px typography everywhere.
// ============================================================================

export type SingleVisualFormat = 'substack-inline' | 'linkedin-single'
export type SingleVisualTheme =
  | 'navy'
  | 'obsidian'
  | 'emerald'
  | 'warm-paper'
  | 'crimson'
export type SingleVisualLayout =
  | 'napkin-flow'
  | 'matrix-split'
  | 'cheatsheet'
  | 'quadrant-2x2'
  | 'quote-card'

export type SingleVisualData =
  | {
      layout: 'napkin-flow'
      steps: { step: string; title: string; detail: string }[]
      bottomTakeaway?: string
    }
  | {
      layout: 'matrix-split'
      leftTitle: string
      leftPoints: string[]
      rightTitle: string
      rightPoints: string[]
      bottomTakeaway?: string
    }
  | {
      layout: 'cheatsheet'
      items: { tag: string; title: string; detail: string }[]
      bottomTakeaway?: string
    }
  | {
      layout: 'quadrant-2x2'
      cells: { label: string; title: string; detail: string; highlight?: boolean }[]
      bottomTakeaway?: string
    }
  | {
      layout: 'quote-card'
      quote: string
      subtext: string
      authorLine?: string
    }

export interface SingleVisualItem {
  id: string
  format: SingleVisualFormat
  defaultTheme: SingleVisualTheme
  pillar: string
  title: string
  eyebrow: string
  headline: string
  highlight?: string
  subtitle?: string
  linkedArticleTitle?: string
  data: SingleVisualData
  caption: string
  postingNote: string
}

interface ThemePalette {
  isDark: boolean
  bgStart: string
  bgEnd: string
  glowColor: string
  glowOpacity: number
  frameBorder: string
  frameStrokeWidth: number
  textPrimary: string
  textMuted: string
  cardBg: string
  cardHighlightBg: string
  cardBorder: string
  cardHighlightBorder: string
  divider: string
  accent: string
  accentTextOnFill: string
  highlightText: string
  secondaryAccent: string
  danger: string
  dangerSoft: string
  success: string
  successSoft: string
  takeawayBg: string
  takeawayBorder: string
}

const FONT_DISPLAY =
  "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif"
const FONT_BODY =
  "'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif"
const FONT_MONO =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

const MIN_FONT_SIZE = 22

const THEMES: Record<SingleVisualTheme, ThemePalette> = {
  navy: {
    isDark: true,
    bgStart: '#070D20',
    bgEnd: '#0F1B3D',
    glowColor: '#4F46E5',
    glowOpacity: 0.22,
    frameBorder: 'rgba(255,255,255,0.16)',
    frameStrokeWidth: 1.8,
    textPrimary: '#F8FAFC',
    textMuted: '#CBD5E1',
    cardBg: 'rgba(255,255,255,0.06)',
    cardHighlightBg: 'rgba(250,204,21,0.10)',
    cardBorder: 'rgba(255,255,255,0.16)',
    cardHighlightBorder: 'rgba(250,204,21,0.58)',
    divider: 'rgba(255,255,255,0.12)',
    accent: '#FACC15',
    accentTextOnFill: '#070D20',
    highlightText: '#FACC15',
    secondaryAccent: '#818CF8',
    danger: '#FB7185',
    dangerSoft: 'rgba(251,113,133,0.14)',
    success: '#34D399',
    successSoft: 'rgba(52,211,153,0.14)',
    takeawayBg: 'rgba(250,204,21,0.11)',
    takeawayBorder: 'rgba(250,204,21,0.42)',
  },
  obsidian: {
    isDark: true,
    bgStart: '#09090B',
    bgEnd: '#14141B',
    glowColor: '#F2A900',
    glowOpacity: 0.14,
    frameBorder: 'rgba(255,255,255,0.15)',
    frameStrokeWidth: 1.8,
    textPrimary: '#FAFAFA',
    textMuted: '#A1A1AA',
    cardBg: 'rgba(255,255,255,0.05)',
    cardHighlightBg: 'rgba(242,169,0,0.10)',
    cardBorder: 'rgba(255,255,255,0.14)',
    cardHighlightBorder: 'rgba(242,169,0,0.60)',
    divider: 'rgba(255,255,255,0.11)',
    accent: '#F2A900',
    accentTextOnFill: '#09090B',
    highlightText: '#F2A900',
    secondaryAccent: '#60A5FA',
    danger: '#F87171',
    dangerSoft: 'rgba(248,113,113,0.14)',
    success: '#34D399',
    successSoft: 'rgba(52,211,153,0.14)',
    takeawayBg: 'rgba(242,169,0,0.10)',
    takeawayBorder: 'rgba(242,169,0,0.42)',
  },
  emerald: {
    isDark: true,
    bgStart: '#051D17',
    bgEnd: '#0C3428',
    glowColor: '#10B981',
    glowOpacity: 0.22,
    frameBorder: 'rgba(52,211,153,0.28)',
    frameStrokeWidth: 1.8,
    textPrimary: '#F0FDF9',
    textMuted: '#A7F3D0',
    cardBg: 'rgba(52,211,153,0.08)',
    cardHighlightBg: 'rgba(251,191,36,0.11)',
    cardBorder: 'rgba(52,211,153,0.26)',
    cardHighlightBorder: 'rgba(251,191,36,0.60)',
    divider: 'rgba(52,211,153,0.18)',
    accent: '#34D399',
    accentTextOnFill: '#051D17',
    highlightText: '#FBBF24',
    secondaryAccent: '#FBBF24',
    danger: '#FDA4AF',
    dangerSoft: 'rgba(253,164,175,0.14)',
    success: '#34D399',
    successSoft: 'rgba(52,211,153,0.18)',
    takeawayBg: 'rgba(52,211,153,0.14)',
    takeawayBorder: 'rgba(52,211,153,0.45)',
  },
  'warm-paper': {
    isDark: false,
    bgStart: '#F8F6F1',
    bgEnd: '#EFEBE1',
    glowColor: '#D97706',
    glowOpacity: 0.08,
    frameBorder: '#CFC7B6',
    frameStrokeWidth: 2.5,
    textPrimary: '#111827',
    textMuted: '#4B5563',
    cardBg: '#FCFBF8',
    cardHighlightBg: '#FFFBEB',
    cardBorder: '#DDD6C7',
    cardHighlightBorder: '#B45309',
    divider: '#DDD6C7',
    accent: '#3730A3',
    accentTextOnFill: '#FFFFFF',
    highlightText: '#B45309',
    secondaryAccent: '#B45309',
    danger: '#BE123C',
    dangerSoft: 'rgba(190,18,60,0.09)',
    success: '#047857',
    successSoft: 'rgba(4,120,87,0.10)',
    takeawayBg: '#F3EFE4',
    takeawayBorder: '#C7BDA9',
  },
  crimson: {
    isDark: true,
    bgStart: '#220712',
    bgEnd: '#380C1D',
    glowColor: '#F43F5E',
    glowOpacity: 0.22,
    frameBorder: 'rgba(251,113,133,0.28)',
    frameStrokeWidth: 1.8,
    textPrimary: '#FFF5F7',
    textMuted: '#FECDD3',
    cardBg: 'rgba(251,113,133,0.09)',
    cardHighlightBg: 'rgba(251,191,36,0.11)',
    cardBorder: 'rgba(251,113,133,0.28)',
    cardHighlightBorder: 'rgba(251,191,36,0.62)',
    divider: 'rgba(251,113,133,0.20)',
    accent: '#FBBF24',
    accentTextOnFill: '#220712',
    highlightText: '#FBBF24',
    secondaryAccent: '#FB7185',
    danger: '#FDA4AF',
    dangerSoft: 'rgba(251,113,133,0.18)',
    success: '#6EE7B7',
    successSoft: 'rgba(110,231,183,0.15)',
    takeawayBg: 'rgba(251,191,36,0.12)',
    takeawayBorder: 'rgba(251,191,36,0.45)',
  },
}

export function getSingleVisualDimensions(format: SingleVisualFormat): {
  width: number
  height: number
} {
  if (format === 'substack-inline') {
    return { width: 1200, height: 675 }
  }
  return { width: 1080, height: 1350 }
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

function safeFontSize(n: number): number {
  return Math.max(MIN_FONT_SIZE, Math.round(n))
}

function estimateTextWidth(
  text: string,
  fontSize: number,
  letterSpacing = 0,
  isBold = false
): number {
  let width = 0
  const boldMul = isBold ? 1.04 : 1.0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    let factor = 0.56
    if (ch === ' ') factor = 0.28
    else if ('ilI1|!.,:;\'"`'.includes(ch)) factor = 0.30
    else if ('fjrt()-/'.includes(ch)) factor = 0.39
    else if ('MWmw@%'.includes(ch)) factor = 0.85
    else if ('ABCDEFGHKNOPQRSTUVXYZ'.includes(ch)) factor = 0.69
    else if ('023456789$#&?'.includes(ch)) factor = 0.61
    width += fontSize * factor * boldMul
  }
  if (text.length > 1) {
    width += (text.length - 1) * letterSpacing
  }
  return Math.max(0, width)
}

function wrapToWidth(
  text: string,
  maxWidth: number,
  fontSize: number,
  options?: { maxLines?: number; letterSpacing?: number; isBold?: boolean }
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []

  const letterSpacing = options?.letterSpacing ?? 0
  const isBold = options?.isBold ?? false
  const maxLines = options?.maxLines ?? 12

  const lines: string[] = []
  let current = ''

  for (let i = 0; i < words.length; i++) {
    const word = words[i]
    const next = current ? `${current} ${word}` : word
    if (
      estimateTextWidth(next, fontSize, letterSpacing, isBold) > maxWidth &&
      current
    ) {
      lines.push(current)
      current = word
      if (lines.length >= maxLines) {
        // Append ellipsis to last allowed line cleanly
        let last = lines[maxLines - 1]
        while (
          last.length > 4 &&
          estimateTextWidth(`${last}...`, fontSize, letterSpacing, isBold) > maxWidth
        ) {
          const parts = last.split(' ')
          if (parts.length > 1) {
            parts.pop()
            last = parts.join(' ')
          } else {
            last = last.slice(0, -1)
          }
        }
        lines[maxLines - 1] = `${last.replace(/[.,;:\-]+$/, '')}...`
        return lines
      }
    } else {
      current = next
    }
  }

  if (current) {
    if (lines.length < maxLines) {
      lines.push(current)
    } else {
      let last = lines[maxLines - 1]
      while (
        last.length > 4 &&
        estimateTextWidth(`${last}...`, fontSize, letterSpacing, isBold) > maxWidth
      ) {
        const parts = last.split(' ')
        if (parts.length > 1) {
          parts.pop()
          last = parts.join(' ')
        } else {
          last = last.slice(0, -1)
        }
      }
      lines[maxLines - 1] = `${last.replace(/[.,;:\-]+$/, '')}...`
    }
  }

  return lines
}

function fitTextBlock(
  text: string,
  maxWidth: number,
  startFontSize: number,
  maxLines: number,
  options?: { minFontSize?: number; letterSpacing?: number; isBold?: boolean }
): { fontSize: number; lines: string[] } {
  const floor = Math.max(MIN_FONT_SIZE, options?.minFontSize ?? MIN_FONT_SIZE)
  const ls = options?.letterSpacing ?? 0
  const isBold = options?.isBold ?? false

  for (let fs = safeFontSize(startFontSize); fs >= floor; fs -= 2) {
    const lines = wrapToWidth(text, maxWidth, fs, {
      maxLines: maxLines + 4,
      letterSpacing: ls,
      isBold,
    })
    if (lines.length <= maxLines) {
      return { fontSize: fs, lines }
    }
  }

  return {
    fontSize: floor,
    lines: wrapToWidth(text, maxWidth, floor, {
      maxLines,
      letterSpacing: ls,
      isBold,
    }),
  }
}

interface HighlightToken {
  word: string
  hl: boolean
}

function tokenizeHighlight(text: string, highlight?: string): HighlightToken[] {
  const clean = text.trim()
  let matchStart = -1
  let matchEnd = -1
  if (highlight && highlight.trim()) {
    const idx = clean.toLowerCase().indexOf(highlight.trim().toLowerCase())
    if (idx !== -1) {
      matchStart = idx
      matchEnd = idx + highlight.trim().length
    }
  }

  const tokens: HighlightToken[] = []
  const wordRegex = /\S+/g
  let match: RegExpExecArray | null
  while ((match = wordRegex.exec(clean)) !== null) {
    const start = match.index
    const end = start + match[0].length
    const overlaps = matchStart !== -1 && end > matchStart && start < matchEnd
    tokens.push({ word: match[0], hl: overlaps })
  }
  return tokens
}

function renderRichHeadline(
  text: string,
  highlight: string | undefined,
  options: {
    x: number
    topY: number
    maxWidth: number
    startFontSize: number
    minFontSize: number
    maxLines: number
    baseColor: string
    highlightColor: string
    align?: 'left' | 'center'
    letterSpacing?: number
  }
): {
  svg: string
  bottomY: number
  fontSize: number
  lineCount: number
  hlSpan?: { x1: number; x2: number; baselineY: number }
} {
  const ls = options.letterSpacing ?? -1.2
  const tokens = tokenizeHighlight(text, highlight)
  const floor = Math.max(MIN_FONT_SIZE, options.minFontSize)

  let chosenSize = floor
  let chosenLines: HighlightToken[][] = []

  for (let fs = safeFontSize(options.startFontSize); fs >= floor; fs -= 2) {
    const lines: HighlightToken[][] = []
    let cur: HighlightToken[] = []
    let curStr = ''
    for (const tok of tokens) {
      const nextStr = curStr ? `${curStr} ${tok.word}` : tok.word
      if (estimateTextWidth(nextStr, fs, ls, true) > options.maxWidth && cur.length > 0) {
        lines.push(cur)
        cur = [tok]
        curStr = tok.word
      } else {
        cur.push(tok)
        curStr = nextStr
      }
    }
    if (cur.length > 0) lines.push(cur)
    chosenSize = fs
    chosenLines = lines
    if (lines.length <= options.maxLines) break
  }

  // Cap to maxLines if still over at floor size
  if (chosenLines.length > options.maxLines) {
    chosenLines = chosenLines.slice(0, options.maxLines)
    const lastLine = chosenLines[chosenLines.length - 1]
    if (lastLine.length > 0) {
      const lastTok = lastLine[lastLine.length - 1]
      lastLine[lastLine.length - 1] = {
        word: `${lastTok.word.replace(/[.,;:\-]+$/, '')}...`,
        hl: lastTok.hl,
      }
    }
  }

  const lineHeight = Math.round(chosenSize * 1.15)
  const firstBaseline = options.topY + Math.round(chosenSize * 0.86)
  const anchorAttr = options.align === 'center' ? ' text-anchor="middle"' : ''

  let hlSpan: { x1: number; x2: number; baselineY: number } | undefined

  const svg = chosenLines
    .map((lineTokens, li) => {
      const y = firstBaseline + li * lineHeight
      const fullLineStr = lineTokens.map((t) => t.word).join(' ')
      const fullLineW = estimateTextWidth(fullLineStr, chosenSize, ls, true)
      const lineStartX =
        options.align === 'center' ? options.x - fullLineW / 2 : options.x

      // Track highlight span on first highlighted line for organic underline
      if (!hlSpan && lineTokens.some((t) => t.hl)) {
        let prefixStr = ''
        let hlStr = ''
        let started = false
        for (const t of lineTokens) {
          if (t.hl) {
            started = true
            hlStr = hlStr ? `${hlStr} ${t.word}` : t.word
          } else if (!started) {
            prefixStr = prefixStr ? `${prefixStr} ${t.word}` : t.word
          }
        }
        const preW = prefixStr
          ? estimateTextWidth(`${prefixStr} `, chosenSize, ls, true)
          : 0
        const hlW = estimateTextWidth(hlStr, chosenSize, ls, true)
        hlSpan = {
          x1: round1(lineStartX + preW),
          x2: round1(lineStartX + preW + hlW),
          baselineY: y,
        }
      }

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

      return `<text x="${options.x}" y="${y}"${anchorAttr} xml:space="preserve" font-family="${FONT_DISPLAY}" font-size="${chosenSize}" font-weight="800" letter-spacing="${ls}">${tspans}</text>`
    })
    .join('\n')

  const lastBaseline = firstBaseline + Math.max(0, chosenLines.length - 1) * lineHeight
  return {
    svg,
    bottomY: lastBaseline + Math.round(chosenSize * 0.24),
    fontSize: chosenSize,
    lineCount: chosenLines.length,
    hlSpan,
  }
}

function renderLinesSvg(
  lines: string[],
  options: {
    x: number
    topY: number
    fontSize: number
    color: string
    fontFamily?: string
    fontWeight?: number
    lineScale?: number
    align?: 'left' | 'center' | 'right'
    letterSpacing?: number
  }
): { svg: string; bottomY: number } {
  if (lines.length === 0) return { svg: '', bottomY: options.topY }
  const fs = safeFontSize(options.fontSize)
  const lh = Math.round(fs * (options.lineScale ?? 1.32))
  const firstBaseline = options.topY + Math.round(fs * 0.85)
  const ff = options.fontFamily ?? FONT_BODY
  const fw = options.fontWeight ?? 500
  const lsAttr =
    options.letterSpacing !== undefined
      ? ` letter-spacing="${options.letterSpacing}"`
      : ''
  const anchorAttr =
    options.align === 'center'
      ? ' text-anchor="middle"'
      : options.align === 'right'
      ? ' text-anchor="end"'
      : ''

  const svg = lines
    .map(
      (line, idx) =>
        `<text x="${options.x}" y="${firstBaseline + idx * lh}"${anchorAttr}${lsAttr} fill="${options.color}" font-family="${ff}" font-size="${fs}" font-weight="${fw}">${escapeXml(line)}</text>`
    )
    .join('\n')

  const lastBaseline = firstBaseline + (lines.length - 1) * lh
  return {
    svg,
    bottomY: lastBaseline + Math.round(fs * 0.26),
  }
}

// ============================================================================
// Organic Hand-Drawn SVG Connectors & Editorial Flourishes
// ============================================================================

function renderOrganicUnderline(
  x1: number,
  x2: number,
  baselineY: number,
  fontSize: number,
  color: string,
  maxRight: number
): string {
  const left = round1(Math.max(44, x1 - 2))
  const right = round1(Math.min(maxRight, x2 + 4))
  const w = Math.max(28, right - left)
  const y = round1(baselineY + Math.max(8, fontSize * 0.14))

  const d1 = `M ${left} ${round1(y + 2)} Q ${round1(left + w * 0.36)} ${round1(y - 4)}, ${round1(left + w * 0.72)} ${round1(y + 1)} T ${right} ${round1(y - 2)}`
  const d2 = `M ${round1(left + w * 0.14)} ${round1(y + 8)} Q ${round1(left + w * 0.55)} ${round1(y + 4)}, ${round1(right - w * 0.08)} ${round1(y + 7)}`

  return `
    <g>
      <path d="${d1}" fill="none" stroke="${color}" stroke-width="4.8" stroke-linecap="round" stroke-opacity="0.88"/>
      <path d="${d2}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.42"/>
    </g>
  `
}

function renderOrganicHorizontalArrow(
  x1: number,
  x2: number,
  cy: number,
  color: string,
  curveLift = -14
): string {
  const mx = round1((x1 + x2) / 2)
  const tipX = round1(x2 - 3)
  const startX = round1(x1 + 3)
  return `
    <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M ${startX} ${round1(cy + 2)} Q ${mx} ${round1(cy + curveLift)}, ${tipX} ${round1(cy)}" stroke-width="3.6" stroke-opacity="0.9"/>
      <path d="M ${round1(tipX - 11)} ${round1(cy - 8)} L ${tipX} ${round1(cy)} L ${round1(tipX - 10)} ${round1(cy + 9)}" stroke-width="3.6" stroke-opacity="0.9"/>
    </g>
  `
}

function renderOrganicVerticalArrow(
  cx: number,
  y1: number,
  y2: number,
  color: string,
  sway = 14
): string {
  const my = round1((y1 + y2) / 2)
  const startY = round1(y1 + 4)
  const tipY = round1(y2 - 5)
  return `
    <g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M ${round1(cx)} ${startY} Q ${round1(cx + sway)} ${my}, ${round1(cx)} ${tipY}" stroke-width="3.8" stroke-opacity="0.9"/>
      <path d="M ${round1(cx - 10)} ${round1(tipY - 10)} L ${round1(cx)} ${tipY} L ${round1(cx + 10)} ${round1(tipY - 10)}" stroke-width="3.8" stroke-opacity="0.9"/>
    </g>
  `
}

function renderOrganicSparkle(cx: number, cy: number, size: number, color: string): string {
  const s = size
  return `
    <g stroke="${color}" stroke-opacity="0.72" stroke-width="3" stroke-linecap="round">
      <path d="M ${cx} ${round1(cy - s)} Q ${round1(cx + 1.5)} ${cy}, ${round1(cx - 1)} ${round1(cy + s)}"/>
      <path d="M ${round1(cx - s * 0.9)} ${round1(cy + 1)} Q ${cx} ${round1(cy - 1.5)}, ${round1(cx + s * 0.9)} ${round1(cy - 1)}"/>
    </g>
  `
}

function renderPill(
  text: string,
  x: number,
  y: number,
  options: {
    fill: string
    textColor: string
    borderColor?: string
    fontSize?: number
    padX?: number
    height?: number
    fontFamily?: string
  }
): { svg: string; width: number } {
  const fs = safeFontSize(options.fontSize ?? 22)
  const padX = options.padX ?? 18
  const h = options.height ?? fs + 18
  const textW = estimateTextWidth(text, fs, 0.8, true)
  const w = Math.round(textW + padX * 2)
  const borderAttr = options.borderColor
    ? ` stroke="${options.borderColor}" stroke-width="1.5"`
    : ''
  const baselineY = Math.round(y + h / 2 + fs * 0.34)

  const svg = `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.round(h / 2)}" fill="${options.fill}"${borderAttr}/>
      <text x="${Math.round(x + w / 2)}" y="${baselineY}" text-anchor="middle" fill="${options.textColor}" font-family="${options.fontFamily ?? FONT_MONO}" font-size="${fs}" font-weight="700" letter-spacing="0.8">${escapeXml(text)}</text>
    </g>
  `
  return { svg, width: w }
}

function renderTakeawayBar(
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const fit = fitTextBlock(text, width - 56, isPortrait ? 25 : 23, isPortrait ? 2 : 1, {
    minFontSize: MIN_FONT_SIZE,
    isBold: true,
  })
  const lh = Math.round(fit.fontSize * 1.25)
  const blockH = fit.lines.length * lh
  const startTop = Math.round(y + (height - blockH) / 2 - 2)
  const rendered = renderLinesSvg(fit.lines, {
    x: Math.round(x + width / 2),
    topY: startTop,
    fontSize: fit.fontSize,
    color: palette.textPrimary,
    fontFamily: FONT_DISPLAY,
    fontWeight: 700,
    lineScale: 1.25,
    align: 'center',
  })

  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="18" fill="${palette.takeawayBg}" stroke="${palette.takeawayBorder}" stroke-width="1.8"/>
      ${rendered.svg}
    </g>
  `
}

// ============================================================================
// 5 Layout Renderers (Responsive to 1200x675 and 1080x1350)
// ============================================================================

function renderNapkinFlow(
  data: Extract<SingleVisualData, { layout: 'napkin-flow' }>,
  bounds: { x: number; y: number; width: number; height: number },
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const steps = data.steps.slice(0, 4)
  if (steps.length === 0) return ''

  const parts: string[] = []

  if (!isPortrait) {
    // Horizontal 3-step (or 4-step) connected cards across 1200x675
    const n = steps.length
    const gap = n <= 3 ? 54 : 38
    const cardW = Math.floor((bounds.width - gap * (n - 1)) / n)
    const cardH = bounds.height

    steps.forEach((step, idx) => {
      const cx = bounds.x + idx * (cardW + gap)
      const isLast = idx === n - 1
      const padX = n <= 3 ? 26 : 20
      const innerW = cardW - padX * 2

      const badgeFill = isLast ? palette.accent : palette.isDark ? 'rgba(255,255,255,0.10)' : '#EAE4D6'
      const badgeText = isLast ? palette.accentTextOnFill : palette.highlightText

      const pill = renderPill(step.step.toUpperCase(), cx + padX, bounds.y + 22, {
        fill: badgeFill,
        textColor: badgeText,
        fontSize: 22,
        padX: 16,
        height: 38,
      })

      const titleFit = fitTextBlock(step.title, innerW, n <= 3 ? 28 : 25, 2, {
        minFontSize: MIN_FONT_SIZE,
        isBold: true,
      })
      const titleSvg = renderLinesSvg(titleFit.lines, {
        x: cx + padX,
        topY: bounds.y + 76,
        fontSize: titleFit.fontSize,
        color: palette.textPrimary,
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        lineScale: 1.18,
      })

      const divY = Math.min(bounds.y + cardH - 120, titleSvg.bottomY + 14)
      const detailTopY = divY + 16
      const availDetailH = Math.max(60, bounds.y + cardH - 22 - detailTopY)
      const maxDetailLines = Math.max(2, Math.floor(availDetailH / 30))

      const detailFit = fitTextBlock(step.detail, innerW, n <= 3 ? 24 : 22, maxDetailLines, {
        minFontSize: MIN_FONT_SIZE,
      })
      const detailSvg = renderLinesSvg(detailFit.lines, {
        x: cx + padX,
        topY: detailTopY,
        fontSize: detailFit.fontSize,
        color: palette.textMuted,
        fontFamily: FONT_BODY,
        fontWeight: 500,
        lineScale: 1.28,
      })

      parts.push(`
        <g>
          <rect x="${cx}" y="${bounds.y}" width="${cardW}" height="${cardH}" rx="22" fill="${isLast ? palette.cardHighlightBg : palette.cardBg}" stroke="${isLast ? palette.cardHighlightBorder : palette.cardBorder}" stroke-width="${isLast ? 2.2 : 1.6}"/>
          ${pill.svg}
          ${titleSvg.svg}
          <line x1="${cx + padX}" y1="${divY}" x2="${cx + cardW - padX}" y2="${divY}" stroke="${palette.divider}" stroke-width="1.5"/>
          ${detailSvg.svg}
        </g>
      `)

      if (idx < n - 1) {
        parts.push(
          renderOrganicHorizontalArrow(
            cx + cardW + 4,
            cx + cardW + gap - 4,
            Math.round(bounds.y + cardH * 0.48),
            palette.accent,
            idx % 2 === 0 ? -15 : 14
          )
        )
      }
    })

    return parts.join('\n')
  }

  // Portrait 1080x1350: vertical blueprint flow with organic curved downward arrows
  const n = steps.length
  const arrowGap = n <= 3 ? 52 : 40
  const cardH = Math.floor((bounds.height - arrowGap * (n - 1)) / n)

  steps.forEach((step, idx) => {
    const cy = bounds.y + idx * (cardH + arrowGap)
    const isLast = idx === n - 1
    const padX = 32
    const badgeW = 152
    const textX = bounds.x + padX + badgeW + 24
    const textW = bounds.width - padX * 2 - badgeW - 24

    const badgeFill = isLast
      ? palette.accent
      : palette.isDark
      ? 'rgba(255,255,255,0.09)'
      : '#EAE4D6'
    const badgeText = isLast ? palette.accentTextOnFill : palette.highlightText

    const badgeH = 54
    const badgeY = Math.round(cy + (cardH - badgeH) / 2)
    const stepFit = fitTextBlock(step.step.toUpperCase(), badgeW - 20, 22, 1, {
      minFontSize: MIN_FONT_SIZE,
      isBold: true,
    })

    const titleFit = fitTextBlock(step.title, textW, n <= 3 ? 32 : 29, 2, {
      minFontSize: MIN_FONT_SIZE,
      isBold: true,
    })
    const detailFit = fitTextBlock(step.detail, textW, n <= 3 ? 25 : 24, n <= 3 ? 3 : 2, {
      minFontSize: MIN_FONT_SIZE,
    })

    const titleH = titleFit.lines.length * Math.round(titleFit.fontSize * 1.18)
    const detailH = detailFit.lines.length * Math.round(detailFit.fontSize * 1.3)
    const totalTextH = titleH + 10 + detailH
    const textTopY = Math.round(cy + Math.max(18, (cardH - totalTextH) / 2))

    const titleSvg = renderLinesSvg(titleFit.lines, {
      x: textX,
      topY: textTopY,
      fontSize: titleFit.fontSize,
      color: palette.textPrimary,
      fontFamily: FONT_DISPLAY,
      fontWeight: 800,
      lineScale: 1.18,
    })
    const detailSvg = renderLinesSvg(detailFit.lines, {
      x: textX,
      topY: titleSvg.bottomY + 8,
      fontSize: detailFit.fontSize,
      color: palette.textMuted,
      fontFamily: FONT_BODY,
      fontWeight: 500,
      lineScale: 1.28,
    })

    parts.push(`
      <g>
        <rect x="${bounds.x}" y="${cy}" width="${bounds.width}" height="${cardH}" rx="24" fill="${isLast ? palette.cardHighlightBg : palette.cardBg}" stroke="${isLast ? palette.cardHighlightBorder : palette.cardBorder}" stroke-width="${isLast ? 2.4 : 1.6}"/>
        <rect x="${bounds.x + padX}" y="${badgeY}" width="${badgeW}" height="${badgeH}" rx="16" fill="${badgeFill}"/>
        <text x="${Math.round(bounds.x + padX + badgeW / 2)}" y="${Math.round(badgeY + badgeH / 2 + 8)}" text-anchor="middle" fill="${badgeText}" font-family="${FONT_MONO}" font-size="${stepFit.fontSize}" font-weight="800" letter-spacing="0.6">${escapeXml(stepFit.lines[0] || step.step)}</text>
        ${titleSvg.svg}
        ${detailSvg.svg}
      </g>
    `)

    if (idx < n - 1) {
      parts.push(
        renderOrganicVerticalArrow(
          Math.round(bounds.x + padX + badgeW / 2),
          cy + cardH + 2,
          cy + cardH + arrowGap - 2,
          palette.accent,
          idx % 2 === 0 ? 15 : -15
        )
      )
    }
  })

  return parts.join('\n')
}

function renderMatrixSplit(
  data: Extract<SingleVisualData, { layout: 'matrix-split' }>,
  bounds: { x: number; y: number; width: number; height: number },
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const gap = isPortrait ? 32 : 44
  const colW = Math.floor((bounds.width - gap) / 2)
  const leftX = bounds.x
  const rightX = bounds.x + colW + gap
  const padX = isPortrait ? 28 : 24

  const renderColumn = (
    colX: number,
    title: string,
    points: string[],
    tone: 'left' | 'right'
  ): string => {
    const isRight = tone === 'right'
    const iconColor = isRight ? palette.success : palette.danger
    const iconBg = isRight ? palette.successSoft : palette.dangerSoft
    const cardBg = isRight ? palette.cardHighlightBg : palette.cardBg
    const border = isRight ? palette.cardHighlightBorder : palette.cardBorder

    const innerW = colW - padX * 2
    const headerH = isPortrait ? 86 : 58
    const titleFit = fitTextBlock(title, innerW - 44, isPortrait ? 28 : 25, isPortrait ? 2 : 1, {
      minFontSize: MIN_FONT_SIZE,
      isBold: true,
    })
    const titleTop = isPortrait
      ? bounds.y + (titleFit.lines.length > 1 ? 18 : 26)
      : bounds.y + Math.round((headerH - titleFit.fontSize) / 2) - 2
    const titleSvg = renderLinesSvg(titleFit.lines, {
      x: colX + padX + 40,
      topY: titleTop,
      fontSize: titleFit.fontSize,
      color: palette.textPrimary,
      fontFamily: FONT_DISPLAY,
      fontWeight: 800,
      lineScale: 1.15,
    })

    const headerIconY = bounds.y + Math.round(headerH / 2)
    const headerBadge = isRight
      ? `<circle cx="${colX + padX + 14}" cy="${headerIconY}" r="14" fill="${iconBg}" stroke="${iconColor}" stroke-width="2"/><path d="M ${colX + padX + 8} ${headerIconY} L ${colX + padX + 12.5} ${headerIconY + 4.5} L ${colX + padX + 20.5} ${headerIconY - 4.5}" fill="none" stroke="${iconColor}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<circle cx="${colX + padX + 14}" cy="${headerIconY}" r="14" fill="${iconBg}" stroke="${iconColor}" stroke-width="2"/><path d="M ${colX + padX + 9} ${headerIconY - 5} L ${colX + padX + 19} ${headerIconY + 5} M ${colX + padX + 19} ${headerIconY - 5} L ${colX + padX + 9} ${headerIconY + 5}" fill="none" stroke="${iconColor}" stroke-width="2.6" stroke-linecap="round"/>`

    const divY = bounds.y + headerH
    const listTop = divY + (isPortrait ? 20 : 12)
    const listBottom = bounds.y + bounds.height - (isPortrait ? 20 : 12)
    const visiblePoints = points.slice(0, 4)
    const rowSlotH = Math.floor((listBottom - listTop) / Math.max(1, visiblePoints.length))
    const textW = innerW - 38

    const rowsSvg = visiblePoints
      .map((pt, idx) => {
        const slotTop = listTop + idx * rowSlotH
        const maxFitLines = Math.max(
          1,
          Math.min(isPortrait ? 3 : 2, Math.floor((rowSlotH - 4) / Math.round(MIN_FONT_SIZE * 1.22)))
        )
        const fit = fitTextBlock(pt, textW, isPortrait ? 25 : 22, maxFitLines, {
          minFontSize: MIN_FONT_SIZE,
        })
        const blockH = fit.lines.length * Math.round(fit.fontSize * 1.22)
        const textTop = Math.round(slotTop + Math.max(2, (rowSlotH - blockH) / 2))
        const dotY = Math.round(textTop + fit.fontSize * 0.55)
        const rendered = renderLinesSvg(fit.lines, {
          x: colX + padX + 34,
          topY: textTop,
          fontSize: fit.fontSize,
          color: isRight ? palette.textPrimary : palette.textMuted,
          fontFamily: FONT_BODY,
          fontWeight: isRight ? 600 : 500,
          lineScale: 1.22,
        })

        const marker = isRight
          ? `<circle cx="${colX + padX + 11}" cy="${dotY}" r="11" fill="${iconBg}"/><path d="M ${colX + padX + 6.5} ${dotY} L ${colX + padX + 10} ${dotY + 3.5} L ${colX + padX + 16} ${dotY - 3.5}" fill="none" stroke="${iconColor}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<circle cx="${colX + padX + 11}" cy="${dotY}" r="11" fill="${iconBg}"/><path d="M ${colX + padX + 7} ${dotY - 4} L ${colX + padX + 15} ${dotY + 4} M ${colX + padX + 15} ${dotY - 4} L ${colX + padX + 7} ${dotY + 4}" fill="none" stroke="${iconColor}" stroke-width="2.4" stroke-linecap="round"/>`

        const rowRule =
          idx < visiblePoints.length - 1
            ? `<line x1="${colX + padX}" y1="${slotTop + rowSlotH}" x2="${colX + colW - padX}" y2="${slotTop + rowSlotH}" stroke="${palette.divider}" stroke-width="1"/>`
            : ''

        return `<g>${marker}${rendered.svg}${rowRule}</g>`
      })
      .join('\n')

    return `
      <g>
        <rect x="${colX}" y="${bounds.y}" width="${colW}" height="${bounds.height}" rx="24" fill="${cardBg}" stroke="${border}" stroke-width="${isRight ? 2.2 : 1.6}"/>
        ${headerBadge}
        ${titleSvg.svg}
        <line x1="${colX + padX}" y1="${divY}" x2="${colX + colW - padX}" y2="${divY}" stroke="${palette.divider}" stroke-width="1.5"/>
        ${rowsSvg}
      </g>
    `
  }

  const arrow = renderOrganicHorizontalArrow(
    leftX + colW + 2,
    rightX - 2,
    Math.round(bounds.y + (isPortrait ? 43 : 29)),
    palette.accent,
    -12
  )

  return `
    ${renderColumn(leftX, data.leftTitle, data.leftPoints, 'left')}
    ${renderColumn(rightX, data.rightTitle, data.rightPoints, 'right')}
    ${arrow}
  `
}

function renderCheatsheet(
  data: Extract<SingleVisualData, { layout: 'cheatsheet' }>,
  bounds: { x: number; y: number; width: number; height: number },
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const items = data.items.slice(0, 5)
  if (items.length === 0) return ''

  if (!isPortrait) {
    // 1200x675: Clean 2-column card layout so 4-5 items breathe without clipping
    const cols = 2
    const rows = Math.ceil(items.length / cols)
    const gapX = 22
    const gapY = 16
    const cardW = Math.floor((bounds.width - gapX) / 2)
    const cardH = Math.floor((bounds.height - gapY * (rows - 1)) / rows)

    return items
      .map((item, idx) => {
        const col = idx % 2
        const row = Math.floor(idx / 2)
        const isLastAlone = items.length % 2 === 1 && idx === items.length - 1
        const w = isLastAlone ? bounds.width : cardW
        const cx = bounds.x + (isLastAlone ? 0 : col * (cardW + gapX))
        const cy = bounds.y + row * (cardH + gapY)
        const padX = 22
        const innerW = w - padX * 2

        const tagPill = renderPill(item.tag.toUpperCase(), cx + padX, cy + 16, {
          fill: palette.isDark ? 'rgba(255,255,255,0.10)' : '#EAE4D6',
          textColor: palette.highlightText,
          fontSize: 22,
          padX: 14,
          height: 36,
        })

        const titleX = cx + padX + tagPill.width + 14
        const titleW = Math.max(120, cx + w - padX - titleX)
        const titleFit = fitTextBlock(item.title, titleW, 24, 1, {
          minFontSize: MIN_FONT_SIZE,
          isBold: true,
        })
        const titleSvg = renderLinesSvg(titleFit.lines, {
          x: titleX,
          topY: cy + 20,
          fontSize: titleFit.fontSize,
          color: palette.textPrimary,
          fontFamily: FONT_DISPLAY,
          fontWeight: 800,
          lineScale: 1.15,
        })

        const availDetailH = Math.max(26, cy + cardH - 12 - (cy + 58))
        const detailMaxLines = Math.max(1, Math.min(rows >= 3 ? 2 : 3, Math.floor(availDetailH / 26)))
        const detailFit = fitTextBlock(item.detail, innerW, 22, detailMaxLines, {
          minFontSize: MIN_FONT_SIZE,
        })
        const detailSvg = renderLinesSvg(detailFit.lines, {
          x: cx + padX,
          topY: cy + 58,
          fontSize: detailFit.fontSize,
          color: palette.textMuted,
          fontFamily: FONT_BODY,
          fontWeight: 500,
          lineScale: 1.2,
        })

        return `
          <g>
            <rect x="${cx}" y="${cy}" width="${w}" height="${cardH}" rx="20" fill="${palette.cardBg}" stroke="${palette.cardBorder}" stroke-width="1.6"/>
            ${tagPill.svg}
            ${titleSvg.svg}
            ${detailSvg.svg}
          </g>
        `
      })
      .join('\n')
  }

  // Portrait 1080x1350: Full-width stacked reference cards
  const gapY = items.length >= 5 ? 18 : 22
  const rowH = Math.floor((bounds.height - gapY * (items.length - 1)) / items.length)

  return items
    .map((item, idx) => {
      const cy = bounds.y + idx * (rowH + gapY)
      const padX = 28
      const tagBoxW = 196
      const textX = bounds.x + padX + tagBoxW + 24
      const textW = bounds.width - padX * 2 - tagBoxW - 24

      const tagFit = fitTextBlock(item.tag.toUpperCase(), tagBoxW - 24, 22, 1, {
        minFontSize: MIN_FONT_SIZE,
        isBold: true,
      })
      const tagH = 52
      const tagY = Math.round(cy + (rowH - tagH) / 2)

      const titleFit = fitTextBlock(item.title, textW, items.length >= 5 ? 28 : 30, 1, {
        minFontSize: MIN_FONT_SIZE,
        isBold: true,
      })
      const detailFit = fitTextBlock(item.detail, textW, 24, 2, {
        minFontSize: MIN_FONT_SIZE,
      })

      const titleH = titleFit.lines.length * Math.round(titleFit.fontSize * 1.18)
      const detailH = detailFit.lines.length * Math.round(detailFit.fontSize * 1.28)
      const textTopY = Math.round(cy + Math.max(16, (rowH - (titleH + 8 + detailH)) / 2))

      const titleSvg = renderLinesSvg(titleFit.lines, {
        x: textX,
        topY: textTopY,
        fontSize: titleFit.fontSize,
        color: palette.textPrimary,
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        lineScale: 1.18,
      })
      const detailSvg = renderLinesSvg(detailFit.lines, {
        x: textX,
        topY: titleSvg.bottomY + 6,
        fontSize: detailFit.fontSize,
        color: palette.textMuted,
        fontFamily: FONT_BODY,
        fontWeight: 500,
        lineScale: 1.26,
      })

      const isFirst = idx === 0
      return `
        <g>
          <rect x="${bounds.x}" y="${cy}" width="${bounds.width}" height="${rowH}" rx="22" fill="${isFirst ? palette.cardHighlightBg : palette.cardBg}" stroke="${isFirst ? palette.cardHighlightBorder : palette.cardBorder}" stroke-width="${isFirst ? 2 : 1.6}"/>
          <rect x="${bounds.x + padX}" y="${tagY}" width="${tagBoxW}" height="${tagH}" rx="14" fill="${isFirst ? palette.accent : palette.isDark ? 'rgba(255,255,255,0.09)' : '#EAE4D6'}"/>
          <text x="${Math.round(bounds.x + padX + tagBoxW / 2)}" y="${Math.round(tagY + tagH / 2 + 8)}" text-anchor="middle" fill="${isFirst ? palette.accentTextOnFill : palette.highlightText}" font-family="${FONT_MONO}" font-size="${tagFit.fontSize}" font-weight="800" letter-spacing="0.5">${escapeXml(tagFit.lines[0] || item.tag)}</text>
          ${titleSvg.svg}
          ${detailSvg.svg}
        </g>
      `
    })
    .join('\n')
}

function renderQuadrant2x2(
  data: Extract<SingleVisualData, { layout: 'quadrant-2x2' }>,
  bounds: { x: number; y: number; width: number; height: number },
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const cells = data.cells.slice(0, 4)
  const gapX = isPortrait ? 26 : 22
  const gapY = isPortrait ? 26 : 16
  const cellW = Math.floor((bounds.width - gapX) / 2)
  const cellH = Math.floor((bounds.height - gapY) / 2)

  return cells
    .map((cell, idx) => {
      const col = idx % 2
      const row = Math.floor(idx / 2)
      const cx = bounds.x + col * (cellW + gapX)
      const cy = bounds.y + row * (cellH + gapY)
      const padX = isPortrait ? 28 : 22
      const padTop = isPortrait ? 24 : 14
      const innerW = cellW - padX * 2
      const hi = Boolean(cell.highlight)

      const pillH = isPortrait ? 38 : 34
      const pill = renderPill(cell.label.toUpperCase(), cx + padX, cy + padTop, {
        fill: hi
          ? palette.accent
          : palette.isDark
          ? 'rgba(255,255,255,0.10)'
          : '#EAE4D6',
        textColor: hi ? palette.accentTextOnFill : palette.highlightText,
        fontSize: 22,
        padX: 14,
        height: pillH,
      })

      const titleTopY = cy + padTop + pillH + (isPortrait ? 14 : 8)
      const titleFit = fitTextBlock(cell.title, innerW, isPortrait ? 30 : 25, isPortrait ? 2 : 1, {
        minFontSize: MIN_FONT_SIZE,
        isBold: true,
      })
      const titleSvg = renderLinesSvg(titleFit.lines, {
        x: cx + padX,
        topY: titleTopY,
        fontSize: titleFit.fontSize,
        color: palette.textPrimary,
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        lineScale: 1.16,
      })

      const detailTopY = titleSvg.bottomY + (isPortrait ? 12 : 6)
      const detailFs = isPortrait ? 25 : 22
      const lineStep = Math.round(detailFs * 1.24)
      const availH = Math.max(lineStep, cy + cellH - 12 - detailTopY)
      const maxDetailLines = Math.max(1, Math.floor(availH / lineStep))
      const detailFit = fitTextBlock(cell.detail, innerW, detailFs, maxDetailLines, {
        minFontSize: MIN_FONT_SIZE,
      })
      const detailSvg = renderLinesSvg(detailFit.lines, {
        x: cx + padX,
        topY: detailTopY,
        fontSize: detailFit.fontSize,
        color: palette.textMuted,
        fontFamily: FONT_BODY,
        fontWeight: 500,
        lineScale: 1.22,
      })

      const sparkle = hi
        ? renderOrganicSparkle(cx + cellW - 26, cy + padTop + 16, 11, palette.accent)
        : ''

      return `
        <g>
          <rect x="${cx}" y="${cy}" width="${cellW}" height="${cellH}" rx="22" fill="${hi ? palette.cardHighlightBg : palette.cardBg}" stroke="${hi ? palette.cardHighlightBorder : palette.cardBorder}" stroke-width="${hi ? 2.4 : 1.6}"/>
          ${pill.svg}
          ${sparkle}
          ${titleSvg.svg}
          ${detailSvg.svg}
        </g>
      `
    })
    .join('\n')
}

function renderQuoteCard(
  data: Extract<SingleVisualData, { layout: 'quote-card' }>,
  bounds: { x: number; y: number; width: number; height: number },
  palette: ThemePalette,
  isPortrait: boolean
): string {
  const padX = isPortrait ? 64 : 68
  const innerW = bounds.width - padX * 2
  const centerX = Math.round(bounds.x + bounds.width / 2)

  const quoteFit = fitTextBlock(
    `"${data.quote.replace(/^["“]|["”]$/g, '')}"`,
    innerW,
    isPortrait ? 48 : 38,
    isPortrait ? 5 : 3,
    { minFontSize: 28, isBold: true, letterSpacing: -0.8 }
  )

  const subFit = fitTextBlock(
    data.subtext,
    innerW - 20,
    isPortrait ? 26 : 24,
    isPortrait ? 3 : 2,
    { minFontSize: MIN_FONT_SIZE }
  )

  const quoteH = quoteFit.lines.length * Math.round(quoteFit.fontSize * 1.22)
  const subH = subFit.lines.length * Math.round(subFit.fontSize * 1.32)
  const authorH = data.authorLine ? 46 : 0
  const totalH = quoteH + 34 + subH + authorH
  const startY = Math.round(bounds.y + Math.max(46, (bounds.height - totalH) / 2))

  const quoteSvg = renderLinesSvg(quoteFit.lines, {
    x: centerX,
    topY: startY,
    fontSize: quoteFit.fontSize,
    color: palette.textPrimary,
    fontFamily: FONT_DISPLAY,
    fontWeight: 800,
    lineScale: 1.22,
    align: 'center',
    letterSpacing: -0.8,
  })

  const ruleY = quoteSvg.bottomY + 18
  const subSvg = renderLinesSvg(subFit.lines, {
    x: centerX,
    topY: ruleY + 18,
    fontSize: subFit.fontSize,
    color: palette.textMuted,
    fontFamily: FONT_BODY,
    fontWeight: 500,
    lineScale: 1.32,
    align: 'center',
  })

  const authorSvg = data.authorLine
    ? `<text x="${centerX}" y="${subSvg.bottomY + 38}" text-anchor="middle" fill="${palette.highlightText}" font-family="${FONT_MONO}" font-size="22" font-weight="700" letter-spacing="0.8">${escapeXml(data.authorLine)}</text>`
    : ''

  return `
    <g>
      <rect x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}" rx="28" fill="${palette.cardBg}" stroke="${palette.cardHighlightBorder}" stroke-width="2"/>
      <text x="${bounds.x + 38}" y="${bounds.y + (isPortrait ? 120 : 96)}" fill="${palette.accent}" fill-opacity="0.24" font-family="Georgia, serif" font-size="${isPortrait ? 160 : 128}" font-weight="700">&#8220;</text>
      ${renderOrganicSparkle(bounds.x + bounds.width - 44, bounds.y + 44, 14, palette.accent)}
      ${quoteSvg.svg}
      <line x1="${centerX - 64}" y1="${ruleY}" x2="${centerX + 64}" y2="${ruleY}" stroke="${palette.accent}" stroke-width="3.5" stroke-linecap="round"/>
      ${subSvg.svg}
      ${authorSvg}
    </g>
  `
}

// ============================================================================
// Main Renderer Entry Point
// ============================================================================

export function renderSingleVisualSvg(
  item: SingleVisualItem,
  theme?: SingleVisualTheme
): string {
  const resolvedTheme: SingleVisualTheme = theme ?? item.defaultTheme ?? 'navy'
  const palette = THEMES[resolvedTheme] ?? THEMES.navy
  const { width, height } = getSingleVisualDimensions(item.format)
  const isPortrait = item.format === 'linkedin-single'

  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '') || 'visual'
  const bgGradId = `sv-bg-${safeId}-${resolvedTheme}`
  const glowGradId = `sv-glow-${safeId}-${resolvedTheme}`

  const padX = isPortrait ? 60 : 48
  const innerW = width - padX * 2
  const frameInset = isPortrait ? 22 : 16
  const frameRadius = isPortrait ? 28 : 22

  // 1. Top Eyebrow Row
  const topY = isPortrait ? 58 : 30
  const eyebrowText = item.eyebrow.toUpperCase()
  const eyebrowH = isPortrait ? 40 : 36
  const eyebrowPill = renderPill(eyebrowText, padX, topY, {
    fill: palette.isDark ? 'rgba(255,255,255,0.08)' : '#EAE4D6',
    textColor: palette.highlightText,
    borderColor: palette.cardBorder,
    fontSize: 22,
    padX: 16,
    height: eyebrowH,
  })

  const pillarLabel = item.pillar ? item.pillar.toUpperCase() : ''
  const pillarW = pillarLabel ? estimateTextWidth(pillarLabel, 22, 0.8, true) : 0
  const showPillar = pillarLabel && eyebrowPill.width + pillarW + 32 <= innerW
  const pillarSvg = showPillar
    ? `<text x="${width - padX}" y="${topY + Math.round(eyebrowH / 2) + 8}" text-anchor="end" fill="${palette.textMuted}" fill-opacity="0.82" font-family="${FONT_MONO}" font-size="22" font-weight="600" letter-spacing="0.8">${escapeXml(pillarLabel)}</text>`
    : ''

  // 2. Editorial Headline (with Highlight + Organic Underline)
  const headlineTopY = topY + eyebrowH + (isPortrait ? 22 : 12)
  const headlineRendered = renderRichHeadline(item.headline, item.highlight, {
    x: padX,
    topY: headlineTopY,
    maxWidth: innerW,
    startFontSize: isPortrait ? 62 : 46,
    minFontSize: isPortrait ? 52 : 42,
    maxLines: isPortrait ? 3 : 2,
    baseColor: palette.textPrimary,
    highlightColor: palette.highlightText,
    letterSpacing: isPortrait ? -1.6 : -1.2,
  })

  const underlineSvg = headlineRendered.hlSpan
    ? renderOrganicUnderline(
        headlineRendered.hlSpan.x1,
        headlineRendered.hlSpan.x2,
        headlineRendered.hlSpan.baselineY,
        headlineRendered.fontSize,
        palette.accent,
        width - padX
      )
    : ''

  // 3. Footer & Optional Takeaway Geometry (computed early so subtitle fits safely)
  const footerDividerY = height - (isPortrait ? 86 : 48)
  const footerTextY = height - (isPortrait ? 44 : 18)

  const bottomTakeaway =
    'bottomTakeaway' in item.data ? item.data.bottomTakeaway?.trim() : undefined
  const takeawayH = bottomTakeaway ? (isPortrait ? 84 : 48) : 0
  const takeawayGap = bottomTakeaway ? (isPortrait ? 22 : 12) : 0
  const takeawayY = footerDividerY - takeawayH - (isPortrait ? 22 : 10)
  const contentBottomY = bottomTakeaway
    ? takeawayY - takeawayGap
    : footerDividerY - (isPortrait ? 24 : 14)

  // 4. Optional Subtitle (rendered whenever vertical budget stays generous)
  let headerBottomY = headlineRendered.bottomY + (underlineSvg ? 8 : 0)
  let subtitleSvg = ''
  const minDesiredContentH = isPortrait ? 660 : 345
  if (
    item.subtitle &&
    item.subtitle.trim() &&
    contentBottomY - (headerBottomY + (isPortrait ? 90 : 48)) >= minDesiredContentH
  ) {
    const subFit = fitTextBlock(
      item.subtitle,
      innerW,
      isPortrait ? 26 : 22,
      isPortrait ? 2 : 1,
      { minFontSize: MIN_FONT_SIZE }
    )
    const subRendered = renderLinesSvg(subFit.lines, {
      x: padX,
      topY: headerBottomY + (isPortrait ? 12 : 6),
      fontSize: subFit.fontSize,
      color: palette.textMuted,
      fontFamily: FONT_BODY,
      fontWeight: 500,
      lineScale: 1.24,
    })
    subtitleSvg = subRendered.svg
    headerBottomY = subRendered.bottomY
  }

  const contentTopY = headerBottomY + (isPortrait ? 26 : 16)

  const contentBounds = {
    x: padX,
    y: contentTopY,
    width: innerW,
    height: Math.max(220, contentBottomY - contentTopY),
  }

  // 5. Render Chosen Layout
  let bodySvg = ''
  switch (item.data.layout) {
    case 'napkin-flow':
      bodySvg = renderNapkinFlow(item.data, contentBounds, palette, isPortrait)
      break
    case 'matrix-split':
      bodySvg = renderMatrixSplit(item.data, contentBounds, palette, isPortrait)
      break
    case 'cheatsheet':
      bodySvg = renderCheatsheet(item.data, contentBounds, palette, isPortrait)
      break
    case 'quadrant-2x2':
      bodySvg = renderQuadrant2x2(item.data, contentBounds, palette, isPortrait)
      break
    case 'quote-card':
      bodySvg = renderQuoteCard(item.data, contentBounds, palette, isPortrait)
      break
  }

  const takeawaySvg = bottomTakeaway
    ? renderTakeawayBar(
        bottomTakeaway,
        padX,
        takeawayY,
        innerW,
        takeawayH,
        palette,
        isPortrait
      )
    : ''

  // Subtle domain-only footer signature
  const footerSvg = `
    <g>
      <line x1="${padX}" y1="${footerDividerY}" x2="${width - padX}" y2="${footerDividerY}" stroke="${palette.divider}" stroke-width="1.4"/>
      <circle cx="${padX + 6}" cy="${footerTextY - 7}" r="5" fill="${palette.accent}"/>
      <text x="${padX + 22}" y="${footerTextY}" fill="${palette.textMuted}" fill-opacity="0.88" font-family="${FONT_MONO}" font-size="22" font-weight="600" letter-spacing="0.4">marveldevelops.com</text>
    </g>
  `

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(item.title)}">
  <defs>
    <linearGradient id="${bgGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bgStart}"/>
      <stop offset="100%" stop-color="${palette.bgEnd}"/>
    </linearGradient>
    <radialGradient id="${glowGradId}" cx="82%" cy="14%" r="62%">
      <stop offset="0%" stop-color="${palette.glowColor}" stop-opacity="${palette.glowOpacity}"/>
      <stop offset="100%" stop-color="${palette.glowColor}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#${bgGradId})"/>
  <rect width="${width}" height="${height}" fill="url(#${glowGradId})"/>

  <!-- Subtle Hairline Editorial Frame (Substack Dark-Mode Safe) -->
  <rect x="${frameInset}" y="${frameInset}" width="${width - frameInset * 2}" height="${height - frameInset * 2}" rx="${frameRadius}" fill="none" stroke="${palette.frameBorder}" stroke-width="${palette.frameStrokeWidth}"/>

  ${eyebrowPill.svg}
  ${pillarSvg}
  ${headlineRendered.svg}
  ${underlineSvg}
  ${subtitleSvg}
  ${bodySvg}
  ${takeawaySvg}
  ${footerSvg}
</svg>`
}
