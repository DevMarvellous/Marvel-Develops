'use client'

export interface MonthlyStat {
  label: string
  impressions: number
}

export interface LinkedInWrappedData {
  dateRangeLabel: string
  inferredHandle: string
  totalImpressions: number
  membersReached: number
  totalEngagements: number
  newFollowers: number
  totalFollowers: number
  engagementRate: number
  topPostImpressions: number
  topPostDate: string
  bestDayLabel: string
  bestDayImpressions: number
  bestMonthLabel: string
  activeDays: number
  monthlySeries: MonthlyStat[]
  sourceSummary: string
}

export const DEMO_WRAPPED_DATA: LinkedInWrappedData = {
  dateRangeLabel: 'Jan 1 – Dec 27, 2026',
  inferredHandle: '',
  totalImpressions: 248650,
  membersReached: 112400,
  totalEngagements: 6420,
  newFollowers: 1840,
  totalFollowers: 4053,
  engagementRate: 2.58,
  topPostImpressions: 34200,
  topPostDate: 'Nov 14, 2026',
  bestDayLabel: 'Nov 14, 2026',
  bestDayImpressions: 18450,
  bestMonthLabel: 'November',
  activeDays: 142,
  monthlySeries: [
    { label: 'Jul', impressions: 28400 },
    { label: 'Aug', impressions: 35100 },
    { label: 'Sep', impressions: 41200 },
    { label: 'Oct', impressions: 46800 },
    { label: 'Nov', impressions: 54900 },
    { label: 'Dec', impressions: 42250 },
  ],
  sourceSummary: 'Demo data loaded — upload your LinkedIn .xlsx or .csv export to load your real numbers.',
}

// ---------- Minimal Zero-Dependency ZIP Reader (uses browser DecompressionStream) ----------

async function unzipXlsxEntries(buffer: ArrayBuffer): Promise<Map<string, string>> {
  const bytes = new Uint8Array(buffer)
  const view = new DataView(buffer)
  const files = new Map<string, string>()

  // Locate End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1
  const minOffset = Math.max(0, bytes.length - 65557)
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i
      break
    }
  }
  if (eocdOffset === -1) {
    throw new Error('This file does not look like a valid .xlsx workbook.')
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true)
  const centralDirOffset = view.getUint32(eocdOffset + 16, true)
  const decoder = new TextDecoder('utf-8')

  let cursor = centralDirOffset
  for (let i = 0; i < totalEntries; i++) {
    if (view.getUint32(cursor, true) !== 0x02014b50) break

    const compressionMethod = view.getUint16(cursor + 10, true)
    const compressedSize = view.getUint32(cursor + 20, true)
    const fileNameLen = view.getUint16(cursor + 28, true)
    const extraLen = view.getUint16(cursor + 30, true)
    const commentLen = view.getUint16(cursor + 32, true)
    const localHeaderOffset = view.getUint32(cursor + 42, true)

    const fileName = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + fileNameLen))
    cursor += 46 + fileNameLen + extraLen + commentLen

    // Only decode XML/rels files we actually need
    if (!fileName.endsWith('.xml') && !fileName.endsWith('.rels')) continue

    const localNameLen = view.getUint16(localHeaderOffset + 26, true)
    const localExtraLen = view.getUint16(localHeaderOffset + 28, true)
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen
    const slice = bytes.subarray(dataStart, dataStart + compressedSize)

    if (compressionMethod === 0) {
      files.set(fileName, decoder.decode(slice))
    } else if (compressionMethod === 8) {
      if (typeof DecompressionStream === 'undefined') {
        throw new Error('Your browser does not support native .xlsx decompression. Try Chrome/Edge or upload a .csv export.')
      }
      const ds = new DecompressionStream('deflate-raw')
      const writer = ds.writable.getWriter()
      writer.write(slice)
      writer.close()
      const decompressed = await new Response(ds.readable).arrayBuffer()
      files.set(fileName, decoder.decode(decompressed))
    }
  }

  return files
}

function colRefToIndex(ref: string): number {
  const letters = ref.replace(/[0-9]/g, '').toUpperCase()
  let col = 0
  for (let i = 0; i < letters.length; i++) {
    col = col * 26 + (letters.charCodeAt(i) - 64)
  }
  return Math.max(0, col - 1)
}

function parseSharedStrings(xml: string | undefined): string[] {
  if (!xml) return []
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  const items = Array.from(doc.getElementsByTagName('si'))
  return items.map((si) => {
    const tNodes = Array.from(si.getElementsByTagName('t'))
    return tNodes.map((n) => n.textContent ?? '').join('')
  })
}

function parseWorksheetRows(xml: string, sharedStrings: string[]): string[][] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  const rowNodes = Array.from(doc.getElementsByTagName('row'))
  const rows: string[][] = []

  for (const rowNode of rowNodes) {
    const cells = Array.from(rowNode.getElementsByTagName('c'))
    const rowValues: string[] = []
    for (const cell of cells) {
      const ref = cell.getAttribute('r') || ''
      const idx = ref ? colRefToIndex(ref) : rowValues.length
      const type = cell.getAttribute('t') || ''
      let val = ''

      if (type === 's') {
        const vText = cell.getElementsByTagName('v')[0]?.textContent ?? ''
        const ssIdx = parseInt(vText, 10)
        val = Number.isFinite(ssIdx) ? (sharedStrings[ssIdx] ?? '') : ''
      } else if (type === 'inlineStr') {
        const tNodes = Array.from(cell.getElementsByTagName('t'))
        val = tNodes.map((n) => n.textContent ?? '').join('')
      } else {
        val = cell.getElementsByTagName('v')[0]?.textContent ?? ''
      }

      rowValues[idx] = val.trim()
    }
    if (rowValues.some((v) => v && v.length > 0)) {
      rows.push(rowValues)
    }
  }
  return rows
}

function parseNumber(val: string | undefined): number {
  if (!val) return 0
  const cleaned = val.replace(/[,%\s]/g, '')
  const num = Number(cleaned)
  return Number.isFinite(num) ? num : 0
}

function parseExcelOrStringDate(raw: string | undefined): Date | null {
  if (!raw) return null
  const trimmed = raw.trim()
  if (!trimmed) return null

  // Excel serial date (roughly 40000..55000 for years 2009..2050)
  if (/^\d{5}(\.\d+)?$/.test(trimmed)) {
    const serial = Number(trimmed)
    if (serial > 35000 && serial < 60000) {
      const utcMs = Math.round((serial - 25569) * 86400 * 1000)
      const d = new Date(utcMs)
      if (!Number.isNaN(d.getTime())) return d
    }
  }

  // MM/DD/YYYY or YYYY-MM-DD or Month Day, Year
  const parsed = new Date(trimmed)
  if (!Number.isNaN(parsed.getTime()) && parsed.getFullYear() >= 2015 && parsed.getFullYear() <= 2035) {
    return parsed
  }

  const slashMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/)
  if (slashMatch) {
    const m = parseInt(slashMatch[1], 10)
    const d = parseInt(slashMatch[2], 10)
    let y = parseInt(slashMatch[3], 10)
    if (y < 100) y += 2000
    const candidate = new Date(y, m - 1, d)
    if (!Number.isNaN(candidate.getTime())) return candidate
  }

  return null
}

function formatShortDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatDateRange(start: Date, end: Date): string {
  if (start.getFullYear() === end.getFullYear()) {
    const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    const endStr = end.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    return `${startStr} – ${endStr}`
  }
  return `${formatShortDate(start)} – ${formatShortDate(end)}`
}

function buildDataFromSheets(sheets: Map<string, string[][]>, fileName: string): LinkedInWrappedData {
  let discoveryDateRange = ''
  let inferredHandle = ''
  let totalImpressions = 0
  let membersReached = 0
  let totalEngagements = 0
  let newFollowers = 0
  let totalFollowers = 0
  let topPostImpressions = 0
  let topPostDate = ''
  let bestDayImpressions = 0
  let bestDayLabel = ''
  let activeDays = 0

  const allDates: Date[] = []
  const monthBuckets = new Map<string, { label: string; sortKey: string; impressions: number }>()

  const trackDate = (d: Date | null) => {
    if (d) allDates.push(d)
  }

  const addMonthImpressions = (d: Date, imp: number) => {
    const sortKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-US', { month: 'short' })
    const prev = monthBuckets.get(sortKey)
    if (prev) {
      prev.impressions += imp
    } else {
      monthBuckets.set(sortKey, { label, sortKey, impressions: imp })
    }
  }

  for (const [rawName, rows] of sheets.entries()) {
    const name = rawName.toUpperCase()

    // 1. DISCOVERY sheet (Overall performance, date range, impressions, members reached)
    if (name.includes('DISCOVERY') || name.includes('OVERVIEW')) {
      for (const row of rows) {
        const k = (row[0] || '').toLowerCase()
        const v = row[1] || ''
        if (k.includes('overall performance') && v) {
          discoveryDateRange = v.replace(/\s*-\s*/g, ' – ').trim()
        } else if (k.includes('date') && v && !discoveryDateRange) {
          discoveryDateRange = v.replace(/\s*-\s*/g, ' – ').trim()
        } else if (k.includes('impression')) {
          const n = parseNumber(v)
          if (n > totalImpressions) totalImpressions = n
        } else if (k.includes('members reached') || k.includes('unique')) {
          const n = parseNumber(v)
          if (n > membersReached) membersReached = n
        }
      }
    }

    // 2. ENGAGEMENT sheet (Date | Impressions | Engagements)
    if (name.includes('ENGAGEMENT') || name === 'CSV') {
      let dateCol = 0
      let impCol = -1
      let engCol = -1

      const headerIdx = rows.findIndex((r) =>
        r.some((cell) => /impression|engagement|date/i.test(cell || ''))
      )
      if (headerIdx >= 0) {
        const header = rows[headerIdx]
        header.forEach((cell, idx) => {
          const c = (cell || '').toLowerCase()
          if (c.includes('date')) dateCol = idx
          else if (c.includes('impression')) impCol = idx
          else if (c.includes('engagement')) engCol = idx
        })

        let dailyImpSum = 0
        let dailyEngSum = 0

        for (let r = headerIdx + 1; r < rows.length; r++) {
          const row = rows[r]
          const d = parseExcelOrStringDate(row[dateCol])
          const imp = impCol >= 0 ? parseNumber(row[impCol]) : 0
          const eng = engCol >= 0 ? parseNumber(row[engCol]) : 0

          if (d) trackDate(d)
          if (imp > 0) {
            dailyImpSum += imp
            activeDays += 1
            if (d) addMonthImpressions(d, imp)
            if (imp > bestDayImpressions) {
              bestDayImpressions = imp
              bestDayLabel = d ? formatShortDate(d) : (row[dateCol] || '')
            }
          }
          if (eng > 0) dailyEngSum += eng
        }

        if (dailyImpSum > totalImpressions) totalImpressions = dailyImpSum
        if (dailyEngSum > totalEngagements) totalEngagements = dailyEngSum
      }
    }

    // 3. TOP POSTS / MOST RECENT POSTS sheet
    if (name.includes('TOP POST') || name.includes('POSTS')) {
      for (const row of rows) {
        for (let i = 0; i < row.length; i++) {
          const cellStr = row[i] || ''
          if (!inferredHandle && cellStr.includes('linkedin.com/posts/')) {
            const m = cellStr.match(/linkedin\.com\/posts\/([a-zA-Z0-9-]+)_/i)
            if (m && m[1]) inferredHandle = m[1]
          }
          const val = parseNumber(cellStr)
          const prevCell = (row[i - 1] || '').toLowerCase()
          const isLikelyUrl = cellStr.startsWith('http')
          if (!isLikelyUrl && val > topPostImpressions && val < 50_000_000) {
            // Avoid accidentally capturing a 5-digit Excel serial date in date column
            const maybeDate = parseExcelOrStringDate(cellStr)
            if (!maybeDate || prevCell.includes('http')) {
              topPostImpressions = val
              const rowDate = row.map((c) => parseExcelOrStringDate(c)).find(Boolean)
              if (rowDate) {
                trackDate(rowDate)
                topPostDate = formatShortDate(rowDate)
              }
            }
          }
        }
      }
    }

    // 4. FOLLOWERS sheet
    if (name.includes('FOLLOWER')) {
      // First grab "Total followers on MM/DD/YYYY | 4053" if present
      for (const row of rows) {
        const labelCell = (row[0] || '').toLowerCase()
        if (labelCell.includes('total follower')) {
          const totalVal = parseNumber(row[1])
          if (totalVal > totalFollowers) totalFollowers = totalVal
        }
      }

      // Find the daily table header row specifically matching "New followers" (skipping Row 1 "Total followers")
      let followerCol = -1
      let dateCol = 0
      const headerIdx = rows.findIndex((r) =>
        r.some((cell) => /new\s+follower/i.test(cell || ''))
      )
      if (headerIdx >= 0) {
        rows[headerIdx].forEach((cell, idx) => {
          const c = (cell || '').toLowerCase()
          if (c.includes('date')) dateCol = idx
          if (/new\s+follower/i.test(c)) followerCol = idx
        })

        let sumFollowers = 0
        for (let r = headerIdx + 1; r < rows.length; r++) {
          const row = rows[r]
          const d = parseExcelOrStringDate(row[dateCol])
          if (d) trackDate(d)
          if (followerCol >= 0) {
            sumFollowers += parseNumber(row[followerCol])
          }
        }
        if (sumFollowers > 0) newFollowers = sumFollowers
      }
    }
  }

  // Derive exact date range directly from the export (never assume 365 days!)
  let dateRangeLabel = discoveryDateRange
  if (!dateRangeLabel && allDates.length > 0) {
    allDates.sort((a, b) => a.getTime() - b.getTime())
    dateRangeLabel = formatDateRange(allDates[0], allDates[allDates.length - 1])
  }
  if (!dateRangeLabel) {
    dateRangeLabel = 'Custom LinkedIn Period'
  }

  // Monthly series sorted chronologically (keep last 8 months max for clean bar chart)
  const sortedMonths = Array.from(monthBuckets.values()).sort((a, b) =>
    a.sortKey.localeCompare(b.sortKey)
  )
  let bestMonthLabel = ''
  let maxMonthImp = 0
  for (const m of sortedMonths) {
    if (m.impressions > maxMonthImp) {
      maxMonthImp = m.impressions
      const [yr, mo] = m.sortKey.split('-')
      const dt = new Date(Number(yr), Number(mo) - 1, 1)
      bestMonthLabel = dt.toLocaleDateString('en-US', { month: 'long' })
    }
  }

  const engagementRate =
    totalImpressions > 0
      ? Number(((totalEngagements / totalImpressions) * 100).toFixed(2))
      : 0

  return {
    dateRangeLabel,
    inferredHandle,
    totalImpressions: Math.round(totalImpressions),
    membersReached: Math.round(membersReached),
    totalEngagements: Math.round(totalEngagements),
    newFollowers: Math.round(newFollowers),
    totalFollowers: Math.round(totalFollowers),
    engagementRate,
    topPostImpressions: Math.round(topPostImpressions),
    topPostDate,
    bestDayLabel,
    bestDayImpressions: Math.round(bestDayImpressions),
    bestMonthLabel: bestMonthLabel || 'Peak Month',
    activeDays,
    monthlySeries: sortedMonths.slice(-8).map(({ label, impressions }) => ({
      label,
      impressions: Math.round(impressions),
    })),
    sourceSummary: `Parsed "${fileName}" locally in your browser (${sheets.size} sheet${
      sheets.size === 1 ? '' : 's'
    } detected). You can fine-tune any field below.`,
  }
}

function parseCsvText(text: string): string[][] {
  const rows: string[][] = []
  const lines = text.split(/\r?\n/)
  for (const line of lines) {
    if (!line.trim()) continue
    const cells: string[] = []
    let current = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = !inQuotes
        }
      } else if (ch === ',' && !inQuotes) {
        cells.push(current.trim())
        current = ''
      } else {
        current += ch
      }
    }
    cells.push(current.trim())
    rows.push(cells)
  }
  return rows
}

export async function parseLinkedInExportFile(file: File): Promise<LinkedInWrappedData> {
  const lower = file.name.toLowerCase()

  if (lower.endsWith('.csv') || file.type === 'text/csv') {
    const text = await file.text()
    const rows = parseCsvText(text)
    const sheets = new Map<string, string[][]>([['CSV', rows]])
    return buildDataFromSheets(sheets, file.name)
  }

  if (lower.endsWith('.xlsx')) {
    const buffer = await file.arrayBuffer()
    const entries = await unzipXlsxEntries(buffer)
    const sharedStrings = parseSharedStrings(entries.get('xl/sharedStrings.xml'))

    // Map rId -> target path from workbook.xml.rels
    const relMap = new Map<string, string>()
    const relsXml = entries.get('xl/_rels/workbook.xml.rels')
    if (relsXml) {
      const relDoc = new DOMParser().parseFromString(relsXml, 'application/xml')
      for (const rel of Array.from(relDoc.getElementsByTagName('Relationship'))) {
        const id = rel.getAttribute('Id')
        const target = rel.getAttribute('Target')
        if (id && target) {
          const clean = target.startsWith('/') ? target.slice(1) : `xl/${target.replace(/^xl\//, '')}`
          relMap.set(id, clean)
        }
      }
    }

    const sheets = new Map<string, string[][]>()
    const workbookXml = entries.get('xl/workbook.xml')
    if (workbookXml) {
      const wbDoc = new DOMParser().parseFromString(workbookXml, 'application/xml')
      const sheetNodes = Array.from(wbDoc.getElementsByTagName('sheet'))
      sheetNodes.forEach((node, idx) => {
        const sheetName = node.getAttribute('name') || `Sheet${idx + 1}`
        const rId =
          node.getAttribute('r:id') ||
          node.getAttributeNS(
            'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
            'id'
          ) ||
          ''
        const targetPath = (rId && relMap.get(rId)) || `xl/worksheets/sheet${idx + 1}.xml`
        const sheetXml = entries.get(targetPath)
        if (sheetXml) {
          sheets.set(sheetName, parseWorksheetRows(sheetXml, sharedStrings))
        }
      })
    }

    if (sheets.size === 0) {
      // Fallback: read any worksheet XML directly
      for (const [path, xml] of entries.entries()) {
        if (path.startsWith('xl/worksheets/sheet') && path.endsWith('.xml')) {
          sheets.set(path, parseWorksheetRows(xml, sharedStrings))
        }
      }
    }

    if (sheets.size === 0) {
      throw new Error('No readable analytics sheets were found in that .xlsx file.')
    }

    return buildDataFromSheets(sheets, file.name)
  }

  throw new Error('Please upload a LinkedIn analytics .xlsx or .csv file.')
}
