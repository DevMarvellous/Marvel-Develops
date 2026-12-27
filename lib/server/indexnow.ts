import { publishedProjects } from '@/lib/portfolio'
import { getAllPosts } from '@/lib/blog'
import { MARVEL_FREE_GIFTS } from '@/lib/free-gifts-data'

export const SITE_HOST = 'marveldevelops.com'
export const SITE_ORIGIN = `https://${SITE_HOST}`
export const DEFAULT_INDEXNOW_KEY = 'aa4d1693aeb1428e92adb404d1b9113f'

export function getIndexNowKey(): string {
  return (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim()
}

export function getIndexNowKeyLocation(): string {
  const key = getIndexNowKey()
  return `${SITE_ORIGIN}/${key}.txt`
}

/**
 * Collects all high-value live public URLs on marveldevelops.com
 * for batch submission to Bing / IndexNow.
 */
export function getAllIndexableUrls(): string[] {
  const staticUrls = [
    `${SITE_ORIGIN}`,
    `${SITE_ORIGIN}/work`,
    `${SITE_ORIGIN}/about`,
    `${SITE_ORIGIN}/blog`,
    `${SITE_ORIGIN}/tools`,
    `${SITE_ORIGIN}/free`,
    `${SITE_ORIGIN}/wrapped`,
    `${SITE_ORIGIN}/tools/invoice-generator`,
    `${SITE_ORIGIN}/tools/website-grader`,
    `${SITE_ORIGIN}/tools/linkedin-optimizer`,
    `${SITE_ORIGIN}/academy`,
    `${SITE_ORIGIN}/plan`,
    `${SITE_ORIGIN}/special`,
    `${SITE_ORIGIN}/checklist`,
    `${SITE_ORIGIN}/events`,
  ]

  const giftUrls = MARVEL_FREE_GIFTS.map((g) => `${SITE_ORIGIN}/free/${g.slug}`)
  const projectUrls = publishedProjects.map((p) => `${SITE_ORIGIN}/work/${p.slug}`)
  const blogUrls = getAllPosts().map((p) => `${SITE_ORIGIN}/blog/${p.slug}`)

  return Array.from(new Set([...staticUrls, ...giftUrls, ...projectUrls, ...blogUrls]))
}

export interface IndexNowResult {
  ok: boolean
  status: number
  submittedCount: number
  keyLocation: string
  urls: string[]
  message: string
}

/**
 * Submits URLs to the official IndexNow API (Microsoft Bing, Yandex, Naver, Seznam).
 * HTTP 200 or 202 indicates the batch was accepted.
 */
export async function submitUrlsToIndexNow(customUrls?: string[]): Promise<IndexNowResult> {
  const key = getIndexNowKey()
  const keyLocation = getIndexNowKeyLocation()
  const urlList = customUrls && customUrls.length > 0 ? customUrls : getAllIndexableUrls()

  const payload = {
    host: SITE_HOST,
    key,
    keyLocation,
    urlList,
  }

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    })

    const accepted = response.status === 200 || response.status === 202
    let detail = ''
    if (!accepted) {
      detail = await response.text().catch(() => '')
    }

    return {
      ok: accepted,
      status: response.status,
      submittedCount: urlList.length,
      keyLocation,
      urls: urlList,
      message: accepted
        ? `Submitted ${urlList.length} URLs to Bing & IndexNow (HTTP ${response.status}).`
        : `IndexNow returned HTTP ${response.status}${detail ? `: ${detail.slice(0, 140)}` : ''}`,
    }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Network error'
    return {
      ok: false,
      status: 0,
      submittedCount: 0,
      keyLocation,
      urls: urlList,
      message: `Failed to reach IndexNow API: ${errorMessage}`,
    }
  }
}
