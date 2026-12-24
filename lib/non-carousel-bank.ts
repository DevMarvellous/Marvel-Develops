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
export {
  funnelVideoScripts,
  funnelLinkedinPosts,
  funnelXThreadsPosts,
  funnelSubstackIssues,
} from '@/lib/funnel-content-pack'
export { videoShortsPack } from '@/lib/video-shorts-pack'
export { youtubeLongformPack } from '@/lib/youtube-longform-pack'
export { techVideoShortsPack } from '@/lib/tech-videos-shorts'
export { techVideoLongformPack } from '@/lib/tech-videos-longform'
export { socialVolumeX, socialVolumeLinkedin } from '@/lib/social-volume-pack'

import type { NonCarouselItem, NonCarouselPlatform } from '@/lib/non-carousel-types'
import { xThreadsPosts, linkedinTextPosts } from '@/lib/non-carousel-social'
import { substackNotes } from '@/lib/substack-notes'
import { substackArticles } from '@/lib/substack-articles'
import { substackExtraArticles, substackExtraNotes } from '@/lib/substack-extra'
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
import {
  funnelVideoScripts,
  funnelLinkedinPosts,
  funnelXThreadsPosts,
  funnelSubstackIssues,
} from '@/lib/funnel-content-pack'
import { videoShortsPack } from '@/lib/video-shorts-pack'
import { youtubeLongformPack } from '@/lib/youtube-longform-pack'
import { techVideoShortsPack } from '@/lib/tech-videos-shorts'
import { techVideoLongformPack } from '@/lib/tech-videos-longform'
import { socialVolumeX, socialVolumeLinkedin } from '@/lib/social-volume-pack'

export const substackPersonalPosts: NonCarouselItem[] = [
  ...funnelSubstackIssues,
  ...substackExtraArticles,
  ...humanSubstackNotes,
  ...substackArticles,
  ...substackNotes,
  ...substackExtraNotes,
]

export const nonCarouselBank: NonCarouselItem[] = [
  ...techVideoShortsPack,
  ...videoShortsPack,
  ...funnelVideoScripts,
  ...humanVideoScripts,
  ...techVideoLongformPack,
  ...youtubeLongformPack,
  ...socialVolumeX,
  ...funnelXThreadsPosts,
  ...humanXThreadsPosts,
  ...xThreadsPosts,
  ...socialVolumeLinkedin,
  ...funnelLinkedinPosts,
  ...humanLinkedinPosts,
  ...linkedinTextPosts,
  ...substackPersonalPosts,
  ...youtubeCommunityPosts,
  ...beehiivDigestPosts,
]

export function getNonCarouselByPlatform(platform: NonCarouselPlatform): NonCarouselItem[] {
  return nonCarouselBank.filter((item) => item.platform === platform)
}
