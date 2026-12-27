import { NextResponse } from 'next/server'
import { getClientIp, isRateLimited } from '@/lib/server/rate-limit'

export interface GraderCheck {
  id: string
  label: string
  status: 'pass' | 'warn' | 'fail'
  points: number
  maxPoints: number
  detail: string
  fix: string
}

function isBlockedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().trim()
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost') ||
    host === '::1' ||
    host === '[::1]'
  ) {
    return true
  }

  // Block raw private/loopback IPv4 ranges
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4) {
    const a = Number(ipv4[1])
    const b = Number(ipv4[2])
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 192 && b === 168) ||
      (a === 172 && b >= 16 && b <= 31) ||
      a >= 224
    ) {
      return true
    }
  }

  // Block IPv6 literal ULA / link-local
  if (host.startsWith('[') && (host.startsWith('[fc') || host.startsWith('[fd') || host.startsWith('[fe80'))) {
    return true
  }

  return false
}

async function fetchTextSafe(url: string, timeoutMs: number, maxBytes = 400_000): Promise<{ ok: boolean; status: number; text: string; ms: number }> {
  const start = Date.now()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'MarvelDevelops-SiteGrader/1.0 (+https://marveldevelops.com/tools/website-grader)',
        Accept: 'text/html,text/plain,application/xml;q=0.9,*/*;q=0.8',
      },
    })
    const ms = Date.now() - start
    if (!res.ok) {
      return { ok: false, status: res.status, text: '', ms }
    }
    const reader = res.body?.getReader()
    if (!reader) {
      const txt = (await res.text()).slice(0, maxBytes)
      return { ok: true, status: res.status, text: txt, ms }
    }
    const chunks: Uint8Array[] = []
    let received = 0
    while (received < maxBytes) {
      const { done, value } = await reader.read()
      if (done || !value) break
      chunks.push(value)
      received += value.byteLength
    }
    try {
      reader.cancel()
    } catch {
      // ignore
    }
    const merged = new Uint8Array(received)
    let offset = 0
    for (const c of chunks) {
      merged.set(c, offset)
      offset += c.byteLength
    }
    const text = new TextDecoder('utf-8', { fatal: false }).decode(merged)
    return { ok: true, status: res.status, text, ms }
  } catch {
    return { ok: false, status: 0, text: '', ms: Date.now() - start }
  } finally {
    clearTimeout(timer)
  }
}

function decodeHtmlBasic(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    if (isRateLimited(ip, { bucket: 'website-grader', maxRequests: 15, windowMs: 10 * 60 * 1000 })) {
      return NextResponse.json(
        { error: 'Rate limit reached. Please wait a few minutes and try again.' },
        { status: 429 }
      )
    }

    const body = (await request.json().catch(() => ({}))) as { url?: unknown }
    const rawUrl = typeof body.url === 'string' ? body.url.trim() : ''
    if (!rawUrl || rawUrl.length > 300) {
      return NextResponse.json({ error: 'Please enter a valid website URL.' }, { status: 400 })
    }

    const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`
    let parsed: URL
    try {
      parsed = new URL(normalized)
    } catch {
      return NextResponse.json({ error: 'That does not look like a valid URL.' }, { status: 400 })
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return NextResponse.json({ error: 'Only http:// and https:// URLs are supported.' }, { status: 400 })
    }
    if (isBlockedHostname(parsed.hostname) || !parsed.hostname.includes('.')) {
      return NextResponse.json({ error: 'Please enter a public domain name (e.g. yourbusiness.com).' }, { status: 400 })
    }

    const origin = parsed.origin
    const [pageRes, robotsRes, llmsRes, sitemapRes] = await Promise.all([
      fetchTextSafe(parsed.toString(), 7000, 420_000),
      fetchTextSafe(`${origin}/robots.txt`, 4000, 30_000),
      fetchTextSafe(`${origin}/llms.txt`, 4000, 30_000),
      fetchTextSafe(`${origin}/sitemap.xml`, 4000, 30_000),
    ])

    if (!pageRes.ok || !pageRes.text) {
      return NextResponse.json(
        {
          error:
            'Could not fetch that website (it may be offline, behind a strict firewall, or mistyped). Double-check the domain and try again.',
        },
        { status: 422 }
      )
    }

    const html = pageRes.text
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
    const title = titleMatch ? decodeHtmlBasic(titleMatch[1]) : ''

    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)
    const description = descMatch ? decodeHtmlBasic(descMatch[1]) : ''

    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    const h1Text = h1Match ? decodeHtmlBasic(h1Match[1].replace(/<[^>]+>/g, ' ')) : ''

    const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html)
    const hasOgTitle = /<meta[^>]+property=["']og:title["']/i.test(html)
    const hasOgImage = /<meta[^>]+property=["']og:image["']/i.test(html)
    const hasSchema = /<script[^>]+type=["']application\/ld\+json["']/i.test(html)
    const isHttps = parsed.protocol === 'https:'

    const checks: GraderCheck[] = [
      {
        id: 'https',
        label: 'HTTPS Encryption',
        status: isHttps ? 'pass' : 'fail',
        points: isHttps ? 10 : 0,
        maxPoints: 10,
        detail: isHttps ? 'Site loads securely over HTTPS.' : 'Site was requested over plain HTTP.',
        fix: 'Force HTTPS redirects via Cloudflare or your hosting provider.',
      },
      {
        id: 'speed',
        label: 'Server Response Speed (TTFB)',
        status: pageRes.ms < 850 ? 'pass' : pageRes.ms < 1900 ? 'warn' : 'fail',
        points: pageRes.ms < 850 ? 10 : pageRes.ms < 1900 ? 6 : 2,
        maxPoints: 10,
        detail: `Initial HTML responded in ${pageRes.ms}ms.`,
        fix: 'Use static generation / CDN edge caching and cut heavy server plugins.',
      },
      {
        id: 'title',
        label: 'SEO Title Tag',
        status: title.length >= 25 && title.length <= 68 ? 'pass' : title.length > 0 ? 'warn' : 'fail',
        points: title.length >= 25 && title.length <= 68 ? 10 : title.length > 0 ? 5 : 0,
        maxPoints: 10,
        detail: title ? `Found (${title.length} chars): "${title.slice(0, 72)}"` : 'No <title> tag detected.',
        fix: 'Keep your page title clear and between 35–60 characters with your main service + brand.',
      },
      {
        id: 'description',
        label: 'Meta Description Length',
        status:
          description.length >= 70 && description.length <= 160
            ? 'pass'
            : description.length > 0
            ? 'warn'
            : 'fail',
        points:
          description.length >= 70 && description.length <= 160
            ? 10
            : description.length > 0
            ? 5
            : 0,
        maxPoints: 10,
        detail: description
          ? `Found (${description.length} chars). Optimal for Google & Bing is 70–160 chars.`
          : 'Missing <meta name="description"> tag.',
        fix: 'Write one crisp 120–150 character summary explaining who you help and what you offer.',
      },
      {
        id: 'h1',
        label: 'Primary H1 Headline',
        status: h1Text.length >= 8 ? 'pass' : 'fail',
        points: h1Text.length >= 8 ? 10 : 0,
        maxPoints: 10,
        detail: h1Text ? `H1 found: "${h1Text.slice(0, 80)}"` : 'No clear <h1> headline found in HTML.',
        fix: 'Add one clear H1 headline stating your main offer in plain English.',
      },
      {
        id: 'mobile',
        label: 'Mobile Viewport Config',
        status: hasViewport ? 'pass' : 'fail',
        points: hasViewport ? 10 : 0,
        maxPoints: 10,
        detail: hasViewport ? 'Mobile viewport meta tag configured.' : 'Missing mobile viewport tag.',
        fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to <head>.',
      },
      {
        id: 'og',
        label: 'WhatsApp & LinkedIn Share Card (OG)',
        status: hasOgTitle && hasOgImage ? 'pass' : hasOgTitle || hasOgImage ? 'warn' : 'fail',
        points: hasOgTitle && hasOgImage ? 10 : hasOgTitle || hasOgImage ? 5 : 0,
        maxPoints: 10,
        detail:
          hasOgTitle && hasOgImage
            ? 'Both og:title and og:image are present.'
            : 'Missing og:title or og:image — links look bare on WhatsApp & LinkedIn.',
        fix: 'Add a crisp 1200×630 PNG og:image and og:title so shared links build instant trust.',
      },
      {
        id: 'schema',
        label: 'Structured Data (Schema.org JSON-LD)',
        status: hasSchema ? 'pass' : 'fail',
        points: hasSchema ? 10 : 0,
        maxPoints: 10,
        detail: hasSchema
          ? 'JSON-LD structured data detected.'
          : 'No JSON-LD Schema.org script found in page HTML.',
        fix: 'Embed Organization / Person + Service + FAQPage JSON-LD so Google & AI understand your business.',
      },
      {
        id: 'robots-sitemap',
        label: 'robots.txt & sitemap.xml',
        status: robotsRes.ok && sitemapRes.ok ? 'pass' : robotsRes.ok || sitemapRes.ok ? 'warn' : 'fail',
        points: robotsRes.ok && sitemapRes.ok ? 10 : robotsRes.ok || sitemapRes.ok ? 5 : 0,
        maxPoints: 10,
        detail: `robots.txt: ${robotsRes.ok ? 'Found' : 'Missing'} · sitemap.xml: ${
          sitemapRes.ok ? 'Found' : 'Missing'
        }.`,
        fix: 'Publish both /robots.txt (welcoming Googlebot, Bingbot, OAI-SearchBot & PerplexityBot) and /sitemap.xml.',
      },
      {
        id: 'llms',
        label: 'AI Search Readiness (llms.txt)',
        status: llmsRes.ok && llmsRes.text.length > 40 ? 'pass' : 'fail',
        points: llmsRes.ok && llmsRes.text.length > 40 ? 10 : 0,
        maxPoints: 10,
        detail:
          llmsRes.ok && llmsRes.text.length > 40
            ? '/llms.txt is live and readable by AI assistants.'
            : 'No /llms.txt file found at your root domain.',
        fix: 'Add a plain-English /llms.txt file summarizing your services, URLs, and contact info for ChatGPT & Perplexity.',
      },
    ]

    const score = checks.reduce((sum, c) => sum + c.points, 0)
    const grade = score >= 85 ? 'Strong' : score >= 60 ? 'Needs Tuning' : 'Leaking Traffic'

    const cleanDomain = parsed.hostname.replace(/^www\./, '')
    const generatedLlmsTxt = `# ${title || cleanDomain}\n> Official AI Search Summary for ${origin}\n\n## Overview\n${
      description || `${cleanDomain} provides specialized products and services online.`
    }\n\n## Core Pages\n- Homepage: ${origin}/\n- Services / Offer: ${origin}/services\n- Contact: ${origin}/contact\n`

    const generatedSchemaJsonLd = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: title ? title.split(/[|\-–—]/)[0].trim() : cleanDomain,
        url: origin,
        description:
          description || `${cleanDomain} official website.`,
      },
      null,
      2
    )

    return NextResponse.json({
      url: parsed.toString(),
      domain: cleanDomain,
      score,
      grade,
      responseMs: pageRes.ms,
      summaryTitle: title || cleanDomain,
      summaryDescription: description || 'No meta description found.',
      checks,
      generatedLlmsTxt,
      generatedSchemaJsonLd,
    })
  } catch (err) {
    console.error('website-grader error:', err)
    return NextResponse.json({ error: 'Unexpected error while scanning website.' }, { status: 500 })
  }
}
