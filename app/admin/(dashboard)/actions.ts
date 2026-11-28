'use server'

import { revalidatePath } from 'next/cache'
import { getBlogScheduleConfig, saveBlogScheduleConfig } from '@/lib/blog-scheduler'
import { requireAdminAuth } from '@/lib/server/admin-auth'

export async function togglePublishAllAction(publishAll: boolean) {
  // Enforce server-side authentication check
  await requireAdminAuth()

  saveBlogScheduleConfig({
    publishAllAtOnce: publishAll,
  })
  revalidatePath('/blog')
  revalidatePath('/admin')
  return { success: true, publishAllAtOnce: publishAll }
}

export async function togglePostOverrideAction(slug: string, isLive: boolean) {
  // Enforce server-side authentication check
  await requireAdminAuth()

  const current = getBlogScheduleConfig()
  const overrides = { ...current.overrides, [slug]: isLive }

  saveBlogScheduleConfig({
    overrides,
  })
  revalidatePath('/blog')
  revalidatePath(`/blog/${slug}`)
  revalidatePath('/admin')
  return { success: true }
}

export async function resetPostOverrideAction(slug: string) {
  // Enforce server-side authentication check
  await requireAdminAuth()

  const current = getBlogScheduleConfig()
  const overrides = { ...current.overrides }
  delete overrides[slug]

  saveBlogScheduleConfig({
    overrides,
  })
  revalidatePath('/blog')
  revalidatePath(`/blog/${slug}`)
  revalidatePath('/admin')
  return { success: true }
}

export interface PublishNewsPayload {
  title: string
  headlineSummary: string
  paragraphs: string[]
  category:
    | 'Fintech & Banking'
    | 'Startups & Funding'
    | 'AI & Innovation'
    | 'Policy & Telecom'
    | 'Big Tech'
  coverImage?: string
  breaking?: boolean
  trending?: boolean
  tags?: string[]
  keyTakeaways?: string[]
  readTime?: string
}

export async function publishNewsStoryAction(data: PublishNewsPayload) {
  await requireAdminAuth()

  const { addCustomNewsStory } = await import('@/lib/server/news-store')
  const { defaultNewsAuthor } = await import('@/lib/news')

  const baseSlug = data.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

  const slug = `${baseSlug || 'breaking-news'}-${Date.now().toString().slice(-4)}`

  const article = {
    slug,
    title: data.title.trim(),
    headlineSummary: data.headlineSummary.trim(),
    paragraphs: data.paragraphs.filter((p) => p.trim().length > 0),
    category: data.category,
    publishedAt: new Date().toISOString(),
    readTime: data.readTime || '3 min read',
    author: defaultNewsAuthor,
    coverImage: data.coverImage || '/blog/cover-payment-gateways.jpg',
    breaking: Boolean(data.breaking),
    trending: Boolean(data.trending),
    tags: (data.tags && data.tags.length > 0 ? data.tags : ['African Tech', 'Breaking News']),
    keyTakeaways:
      data.keyTakeaways && data.keyTakeaways.length > 0
        ? data.keyTakeaways
        : [data.headlineSummary],
  }

  addCustomNewsStory(article)

  revalidatePath('/news')
  revalidatePath(`/news/${slug}`)
  revalidatePath('/admin')
  return { success: true, slug }
}

export async function deleteNewsStoryAction(slug: string) {
  await requireAdminAuth()

  const { removeCustomNewsStory } = await import('@/lib/server/news-store')
  removeCustomNewsStory(slug)

  revalidatePath('/news')
  revalidatePath(`/news/${slug}`)
  revalidatePath('/admin')
  return { success: true }
}

