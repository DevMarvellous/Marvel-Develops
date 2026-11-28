import fs from 'fs'
import path from 'path'
import { newsArticles, NewsArticle } from '@/lib/news'

const CUSTOM_NEWS_FILE = path.join(process.cwd(), 'data', 'custom-news.json')

export function getCustomNews(): NewsArticle[] {
  try {
    if (fs.existsSync(CUSTOM_NEWS_FILE)) {
      const data = fs.readFileSync(CUSTOM_NEWS_FILE, 'utf-8')
      const parsed = JSON.parse(data)
      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch (err) {
    console.error('Error reading custom-news.json:', err)
  }
  return []
}

export function saveCustomNews(articles: NewsArticle[]): void {
  try {
    const dir = path.dirname(CUSTOM_NEWS_FILE)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(CUSTOM_NEWS_FILE, JSON.stringify(articles, null, 2), 'utf-8')
  } catch (err) {
    console.error('Error saving custom-news.json:', err)
  }
}

export function getAllNewsStories(): NewsArticle[] {
  const custom = getCustomNews()
  // Custom articles take precedence, then default curated articles
  const combined = [...custom, ...newsArticles]

  // Deduplicate by slug
  const seen = new Set<string>()
  const unique = combined.filter((article) => {
    if (seen.has(article.slug)) return false
    seen.add(article.slug)
    return true
  })

  return unique.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getNewsStoryBySlug(slug: string): NewsArticle | undefined {
  return getAllNewsStories().find((story) => story.slug === slug)
}

export function getBreakingNewsStories(): NewsArticle[] {
  return getAllNewsStories().filter((n) => n.breaking)
}

export function getTrendingNewsStories(): NewsArticle[] {
  return getAllNewsStories().filter((n) => n.trending)
}

export function getRelatedNewsStories(currentSlug: string, limit = 3): NewsArticle[] {
  const current = getNewsStoryBySlug(currentSlug)
  if (!current) return []
  return getAllNewsStories()
    .filter((n) => n.slug !== currentSlug)
    .sort((a, b) => (a.category === current.category ? -1 : 1))
    .slice(0, limit)
}

export function addCustomNewsStory(story: NewsArticle): void {
  const current = getCustomNews()
  // Replace if exists with same slug, otherwise prepend
  const filtered = current.filter((s) => s.slug !== story.slug)
  filtered.unshift(story)
  saveCustomNews(filtered)
}

export function removeCustomNewsStory(slug: string): void {
  const current = getCustomNews()
  const filtered = current.filter((s) => s.slug !== slug)
  saveCustomNews(filtered)
}

