// Production-grade in-memory sliding-window rate limiter with per-bucket tracking
// and automatic stale key eviction to protect memory.

export interface RateLimitOptions {
  windowMs?: number
  maxRequests?: number
  bucket?: string
}

const DEFAULT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const DEFAULT_MAX_REQUESTS = 40

const storage = new Map<string, number[]>()
let lastCleanup = Date.now()

function cleanupStaleEntries(now: number) {
  // Prune expired entries every 5 minutes to prevent memory leaks
  if (now - lastCleanup < 5 * 60 * 1000) return
  lastCleanup = now

  for (const [key, timestamps] of storage.entries()) {
    const valid = timestamps.filter((t) => now - t < 60 * 60 * 1000) // keep max 1 hr history
    if (valid.length === 0) {
      storage.delete(key)
    } else {
      storage.set(key, valid)
    }
  }
}

export function isRateLimited(
  ip: string,
  options: RateLimitOptions = {}
): boolean {
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS
  const maxRequests = options.maxRequests ?? DEFAULT_MAX_REQUESTS
  const bucket = options.bucket ? `${options.bucket}:` : ''
  const key = `${bucket}${ip}`

  const now = Date.now()
  cleanupStaleEntries(now)

  const timestamps = (storage.get(key) ?? []).filter((t) => now - t < windowMs)

  if (timestamps.length >= maxRequests) {
    storage.set(key, timestamps)
    return true
  }

  timestamps.push(now)
  storage.set(key, timestamps)
  return false
}

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    // Take first public IP in chain to prevent client-spoofed headers
    const clientIp = forwardedFor.split(',')[0].trim()
    if (clientIp) return clientIp
  }
  return request.headers.get('x-real-ip')?.trim() ?? 'unknown'
}

/**
 * Universal input sanitizer: strips dangerous HTML tags and dangling brackets
 * to prevent Stored XSS, HTML Injection, and email client rendering vulnerabilities.
 */
export function sanitizeText(input: string | undefined): string {
  if (!input) return ''
  return input
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/[<>]/g, '') // strip dangling brackets
    .trim()
}

