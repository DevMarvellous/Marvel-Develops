 # Website Security, SEO & AI-Search Starter Pack (Any Language / Stack)
> Extracted directly from the live production codebase of **Marvel Develops** (`https://marveldevelops.com`) — works on **any** website (HTML, WordPress, PHP, Laravel, Django, React, Next.js, or Cloudflare Pages).

---

## 1. Enterprise HTTP Security Headers (Any Host or Framework)
Apply these response headers via Cloudflare Transform Rules, Nginx, Apache, Vercel, or Next.js (`next.config.mjs`) to block clickjacking, MIME sniffing, and downgrade attacks:

```js
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
      ],
    },
  ]
}
```

---

## 2. AI Crawler-Friendly `app/robots.ts`
Explicitly welcomes Google, Bing (which powers ChatGPT Search & Copilot), OpenAI, Perplexity, and Claude while protecting `/admin/` and `/api/`:

```ts
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/admin/', '/api/']

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: disallowed },
      { userAgent: 'Bingbot', allow: '/', disallow: disallowed },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: disallowed },
      { userAgent: 'GPTBot', allow: '/', disallow: disallowed },
      { userAgent: 'PerplexityBot', allow: '/', disallow: disallowed },
      { userAgent: 'ClaudeBot', allow: '/', disallow: disallowed },
    ],
    sitemap: 'https://yourdomain.com/sitemap.xml',
    host: 'https://yourdomain.com',
  }
}
```

---

## 3. Zero-Database Sliding-Window Rate Limiter & XSS Sanitizer (`lib/server/rate-limit.ts`)
Protect contact forms, lead magnets, login routes, and AI endpoints with zero Redis/database cost:

```ts
const storage = new Map<string, number[]>()

export function isRateLimited(ip: string, bucket = 'default', maxRequests = 15, windowMs = 10 * 60 * 1000): boolean {
  const key = `${bucket}:${ip}`
  const now = Date.now()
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
  const fwd = request.headers.get('x-forwarded-for')
  if (fwd) {
    const first = fwd.split(',')[0].trim()
    if (first) return first
  }
  return request.headers.get('x-real-ip')?.trim() ?? 'unknown'
}

export function sanitizeText(input: string | undefined): string {
  if (!input) return ''
  return input.replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim()
}
```

---

## 4. Quick Pre-Launch Security & SEO Checklist
- [ ] Add honeypot hidden field (`name="honeypot"`) on every public form.
- [ ] Verify `<meta name="description">` length stays strictly **110–155 characters**.
- [ ] Host your **Bing IndexNow** key text file at `/public/<your-key>.txt` and ping `https://api.indexnow.org/indexnow` after publishing new pages.
- [ ] Verify your live site free: https://marveldevelops.com/tools/website-grader
