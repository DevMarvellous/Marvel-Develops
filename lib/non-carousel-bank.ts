export * from '@/lib/non-carousel-types'
export { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
export { substackNotes } from '@/lib/substack-notes'
export { substackArticles } from '@/lib/substack-articles'
export {
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'
export {
  humanXThreadsPosts,
  humanLinkedinPosts,
  humanSubstackNotes,
  humanVideoScripts,
} from '@/lib/human-content-pack'

import type { NonCarouselItem, NonCarouselPlatform } from '@/lib/non-carousel-types'
import { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
import { substackNotes } from '@/lib/substack-notes'
import { substackArticles } from '@/lib/substack-articles'
import {
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'
import {
  humanXThreadsPosts,
  humanLinkedinPosts,
  humanSubstackNotes,
  humanVideoScripts,
} from '@/lib/human-content-pack'

export const substackPersonalPosts: NonCarouselItem[] = [
  ...humanSubstackNotes,
  ...substackArticles,
  ...substackNotes,
]

export const nonCarouselBank: NonCarouselItem[] = [
  ...humanVideoScripts,
  ...humanXThreadsPosts,
  ...xThreadsPosts,
  ...humanLinkedinPosts,
  ...linkedinTextPosts,
  ...substackPersonalPosts,
  ...youtubeCommunityPosts,
  ...beehiivDigestPosts,
]

export function getNonCarouselByPlatform(platform: NonCarouselPlatform): NonCarouselItem[] {
  return nonCarouselBank.filter((item) => item.platform === platform)
}
