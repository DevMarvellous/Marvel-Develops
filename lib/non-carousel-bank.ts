export * from '@/lib/non-carousel-types'
export { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
export { substackNotes } from '@/lib/substack-notes'
export { substackArticles } from '@/lib/substack-articles'
export {
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'

import type { NonCarouselItem, NonCarouselPlatform } from '@/lib/non-carousel-types'
import { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
import { substackNotes } from '@/lib/substack-notes'
import { substackArticles } from '@/lib/substack-articles'
import {
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'

export const substackPersonalPosts: NonCarouselItem[] = [
  ...substackArticles,
  ...substackNotes,
]

export const nonCarouselBank: NonCarouselItem[] = [
  ...xThreadsPosts,
  ...linkedinTextPosts,
  ...substackPersonalPosts,
  ...youtubeCommunityPosts,
  ...beehiivDigestPosts,
]

export function getNonCarouselByPlatform(platform: NonCarouselPlatform): NonCarouselItem[] {
  return nonCarouselBank.filter((item) => item.platform === platform)
}
