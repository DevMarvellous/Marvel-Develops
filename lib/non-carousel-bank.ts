export * from '@/lib/non-carousel-types'
export { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
export {
  substackPersonalPosts,
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'

import type { NonCarouselItem, NonCarouselPlatform } from '@/lib/non-carousel-types'
import { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
import {
  substackPersonalPosts,
  youtubeCommunityPosts,
  beehiivDigestPosts,
} from '@/lib/non-carousel-longform'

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
