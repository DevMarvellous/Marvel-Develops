/**
 * Zero-Dependency Pure-TypeScript GIF89a Encoder (Infinite Loop, Brand-Sharp 256-Color Palette)
 * Runs 100% client-side on mobile & desktop browsers — zero FFmpeg, zero server cost.
 */

const EXTRA_COLORS: [number, number, number][] = [
  [11, 25, 44],   // #0B192C Navy Deep
  [15, 35, 62],   // #0F233E Navy Card
  [22, 46, 80],   // #162E50 Navy Border
  [29, 78, 216],  // #1D4ED8 Royal Blue
  [59, 130, 246], // #3B82F6 Bright Blue
  [96, 165, 250], // #60A5FA Soft Blue
  [147, 197, 253],// #93C5FD Ice Blue
  [239, 246, 255],// #EFF6FF Blue Tint
  [245, 158, 11], // #F59E0B Brand Gold
  [252, 211, 77], // #FCD34D Soft Gold
  [16, 185, 129], // #10B981 Emerald
  [52, 211, 153], // #34D399 Light Emerald
  [239, 68, 68],  // #EF4444 Soft Red
  [248, 250, 252],// #F8FAFC Off-White
  [241, 245, 249],// #F1F5F9 Slate 100
  [226, 232, 240],// #E2E8F0 Slate 200
  [203, 213, 225],// #CBD5E1 Slate 300
  [148, 163, 184],// #94A3B8 Slate 400
  [100, 116, 139],// #64748B Slate 500
  [71, 85, 105],  // #475569 Slate 600
  [51, 65, 85],   // #334155 Slate 700
  [30, 41, 59],   // #1E293B Slate 800
  [15, 23, 42],   // #0F172A Slate 900
  [246, 243, 236],// #F6F3EC Paper Cream
  [20, 20, 19],   // #141413 Charcoal
]

let cachedPalette: [number, number, number][] | null = null
let cachedLut: Uint8Array | null = null

function getPalette(): [number, number, number][] {
  if (cachedPalette) return cachedPalette
  const pal: [number, number, number][] = []
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        pal.push([Math.round(r * 51), Math.round(g * 51), Math.round(b * 51)])
      }
    }
  }
  for (const c of EXTRA_COLORS) pal.push(c)
  while (pal.length < 256) {
    const v = Math.round(((pal.length - 241) / 15) * 255)
    pal.push([v, v, v])
  }
  cachedPalette = pal
  return pal
}

function getLut(): Uint8Array {
  if (cachedLut) return cachedLut
  const pal = getPalette()
  const lut = new Uint8Array(32768)
  for (let r5 = 0; r5 < 32; r5++) {
    const r = (r5 << 3) | (r5 >> 2)
    for (let g5 = 0; g5 < 32; g5++) {
      const g = (g5 << 3) | (g5 >> 2)
      for (let b5 = 0; b5 < 32; b5++) {
        const b = (b5 << 3) | (b5 >> 2)
        let bestIdx = 0
        let bestDist = 1e9
        for (let i = 0; i < 256; i++) {
          const dr = r - pal[i][0]
          const dg = g - pal[i][1]
          const db = b - pal[i][2]
          const d = dr * dr * 2 + dg * dg * 4 + db * db
          if (d < bestDist) {
            bestDist = d
            bestIdx = i
            if (d === 0) break
          }
        }
        lut[(r5 << 10) | (g5 << 5) | b5] = bestIdx
      }
    }
  }
  cachedLut = lut
  return lut
}

function rgbaToIndices(rgba: Uint8ClampedArray | Uint8Array): Uint8Array {
  const lut = getLut()
  const len = rgba.length >> 2
  const out = new Uint8Array(len)
  for (let i = 0, p = 0; i < len; i++, p += 4) {
    out[i] = lut[((rgba[p] >> 3) << 10) | ((rgba[p + 1] >> 3) << 5) | (rgba[p + 2] >> 3)]
  }
  return out
}

function lzwEncode(indices: Uint8Array, minCodeSize: number): number[] {
  const clearCode = 1 << minCodeSize
  const eoiCode = clearCode + 1
  let codeSize = minCodeSize + 1
  let nextCode = eoiCode + 1

  const out: number[] = []
  let bitBuf = 0
  let bitCount = 0

  const writeCode = (code: number) => {
    bitBuf |= code << bitCount
    bitCount += codeSize
    while (bitCount >= 8) {
      out.push(bitBuf & 0xff)
      bitBuf >>= 8
      bitCount -= 8
    }
  }

  const dict = new Int32Array(4096 * 256)
  dict.fill(-1)

  writeCode(clearCode)
  let prefix = indices[0]

  for (let i = 1; i < indices.length; i++) {
    const k = indices[i]
    const key = (prefix << 8) | k
    const found = dict[key]
    if (found !== -1) {
      prefix = found
    } else {
      writeCode(prefix)
      if (nextCode < 4096) {
        dict[key] = nextCode++
        if (nextCode > (1 << codeSize) && codeSize < 12) {
          codeSize++
        }
      } else {
        writeCode(clearCode)
        dict.fill(-1)
        codeSize = minCodeSize + 1
        nextCode = eoiCode + 1
      }
      prefix = k
    }
  }

  writeCode(prefix)
  writeCode(eoiCode)
  if (bitCount > 0) out.push(bitBuf & 0xff)
  return out
}

export class MarvelGifEncoder {
  private width: number
  private height: number
  private chunks: Uint8Array[] = []

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
    this.writeHeader()
  }

  private pushBytes(arr: number[]) {
    this.chunks.push(new Uint8Array(arr))
  }

  private writeHeader() {
    const pal = getPalette()
    const w = this.width
    const h = this.height
    this.pushBytes([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]) // GIF89a
    this.pushBytes([w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0xf7, 0x00, 0x00])

    const gct = new Uint8Array(768)
    for (let i = 0; i < 256; i++) {
      gct[i * 3] = pal[i][0]
      gct[i * 3 + 1] = pal[i][1]
      gct[i * 3 + 2] = pal[i][2]
    }
    this.chunks.push(gct)

    // NETSCAPE2.0 Infinite Loop
    this.pushBytes([
      0x21, 0xff, 0x0b,
      0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
      0x03, 0x01, 0x00, 0x00, 0x00,
    ])
  }

  addFrame(rgba: Uint8ClampedArray | Uint8Array, delayMs = 80) {
    const delayCs = Math.max(2, Math.round(delayMs / 10))
    const w = this.width
    const h = this.height
    this.pushBytes([0x21, 0xf9, 0x04, 0x00, delayCs & 0xff, (delayCs >> 8) & 0xff, 0x00, 0x00])
    this.pushBytes([0x2c, 0x00, 0x00, 0x00, 0x00, w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0x00])

    const indices = rgbaToIndices(rgba)
    const encoded = lzwEncode(indices, 8)
    const subBlocks: number[] = [8]
    for (let i = 0; i < encoded.length; i += 255) {
      const slice = encoded.slice(i, i + 255)
      subBlocks.push(slice.length, ...slice)
    }
    subBlocks.push(0x00)
    this.pushBytes(subBlocks)
  }

  finish(): Uint8Array {
    this.pushBytes([0x3b])
    const total = this.chunks.reduce((acc, c) => acc + c.length, 0)
    const out = new Uint8Array(total)
    let offset = 0
    for (const c of this.chunks) {
      out.set(c, offset)
      offset += c.length
    }
    return out
  }
}
