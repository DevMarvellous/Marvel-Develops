# Zero-Dependency HTML5 Canvas → GIF89a LinkedIn Motion Engine

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Live interactive studio: **https://marveldevelops.com/tools/motion-studio**  
> How to generate crisp, coded moving infographics and workflow diagrams under 5 MB in the browser — **zero FFmpeg, zero Ezgif, zero npm packages.**

---

## 1. Exact LinkedIn Feed GIF Constraints (Why Most GIFs Break)

LinkedIn transcodes GIF uploads internally into silent looping containers, so violating any of these limits causes LinkedIn to freeze frame 1 or show a video play bar:

| Constraint | Safe Production Target |
|---|---|
| **File size** | Strictly **< 5 MB** (coded 2D diagrams compress cleanly to **0.1 – 1.8 MB**) |
| **Frame count** | **≤ 300 frames** (recommended: `48 frames` = 4s at 12 fps) |
| **Frame rate** | **10 – 15 fps** (smooth for UI/diagram motion without bloating LZW output) |
| **Dimensions** | `800×800` (1:1 Square) or `800×1000` (4:5 Portrait) |
| **Upload button** | **MUST use LinkedIn's Photo / Image icon** — never the Video icon |

*Why live-action video → GIF looks awful:* noisy camera grain destroys LZW compression and pushes a 4s clip past 12 MB. Flat solid colors, clean rounded cards, crisp vector strokes, and moving dots produce razor-sharp GIFs under 1 MB.

---

## 2. GIF89a Binary Layout (Encoded Directly in Browser JS)

A valid infinite-loop GIF89a file consists of 5 byte sections written into a `Uint8Array`:

```text
[1] Header (6 bytes)
    "GIF89a" -> [0x47, 0x49, 0x46, 0x38, 0x39, 0x61]

[2] Logical Screen Descriptor (7 bytes)
    width (uint16 LE), height (uint16 LE),
    packed byte 0xF7 (Global Color Table flag = 1, 256 colors),
    bgIndex = 0x00, pixelAspect = 0x00

[3] Global Color Table (768 bytes = 256 RGB triplets)
    216-color RGB cube (6×6×6) + 40 exact brand/neutral hex slots
    Precompute a 32,768-entry 5-bit RGB lookup table (LUT) so pixel quantization runs in O(1)

[4] NETSCAPE2.0 Application Extension (19 bytes — forces infinite loop)
    [0x21, 0xFF, 0x0B,
     0x4E, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2E, 0x30,
     0x03, 0x01, 0x00, 0x00, 0x00]

[5] Per-Frame Block (repeated N times) + Trailer (0x3B)
    - Graphic Control Extension (8 bytes): 0x21 0xF9 0x04 0x00 <delayCs LE> 0x00 0x00
      (delayCs = Math.max(2, Math.round(delayMs / 10)) — GIF uses centiseconds!)
    - Image Descriptor (10 bytes): 0x2C, left=0, top=0, w LE, h LE, packed=0x00
    - LZW Image Data: minCodeSize = 8, 12-bit dictionary (4096 max) with clear-code reset,
      chunked into <= 255-byte sub-blocks, terminated by 0x00
    - End of file trailer: [0x3B]
```

---

## 3. Fast 5-Bit RGB Quantization LUT (Core Performance Trick)

Running nearest-neighbor search against 256 colors for every pixel of a `800×800×48` frame (`30.7M` pixels) stalls the browser. Precomputing a `5-5-5` RGB lookup table (`32×32×32 = 32,768` entries) makes quantization instant:

```ts
function rgbaToIndices(rgba: Uint8ClampedArray, lut: Uint8Array): Uint8Array {
  const len = rgba.length >> 2
  const out = new Uint8Array(len)
  for (let i = 0, p = 0; i < len; i++, p += 4) {
    out[i] = lut[((rgba[p] >> 3) << 10) | ((rgba[p + 1] >> 3) << 5) | (rgba[p + 2] >> 3)]
  }
  return out
}
```

Use perceptual channel weights (`2·Δr² + 4·Δg² + 1·Δb²`) when populating the LUT so neutral greys and brand navy/blue hues stay clean without banding.

---

## 4. Seamless Loop Animation Math (`t ∈ [0, 1)`)

Drive every motion off a single normalized phase variable `t = frameIndex / totalFrames` so frame `totalFrames` wraps back to frame `0` with zero jump:

```ts
// Smooth traveling pulse along a vertical pipeline connector
const pulseY = startY + boxH / 2 + t * (3 * gap)

// Smooth eased progress bar (cosine ease-in-out)
const ease = 0.5 - 0.5 * Math.cos(Math.min(1, t * 1.6) * Math.PI)
const barWidth = Math.max(24, trackWidth * targetRatio * ease)

// Periodic radial hub glow / pulse
const hubRadius = 72 + Math.sin(t * Math.PI * 4) * 4

// Staggered signal dot orbiting 4 connected nodes
const phase = (t + nodeIndex * 0.25) % 1
const dotX = centerX + (nodeX - centerX) * phase
const dotY = centerY + (nodeY - centerY) * phase
```

### Production Rules Before Exporting
- Always pass `maxWidth` to `ctx.fillText(text, x, y, maxWidth)` so user-edited strings never overflow card edges.
- Export with `getContext('2d', { willReadFrequently: true })` so Chrome avoids GPU-to-CPU readback stalls during `getImageData()`.
- Yield to the event loop every ~8 frames (`await new Promise(r => setTimeout(r, 0))`) so mobile UI stays responsive while encoding.
- Validate exported output size in bytes against `5 * 1024 * 1024` before displaying **"LinkedIn Photo Ready"**.

---

## 5. Try the Live Implementation

Open **https://marveldevelops.com/tools/motion-studio** on phone or laptop to test 3 coded templates + a built-in short MP4/WebM → GIF converter, or inspect the engine right inside the tool.
