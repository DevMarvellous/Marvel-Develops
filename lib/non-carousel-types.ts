export type NonCarouselPlatform =
  | 'video-scripts'
  | 'x-threads'
  | 'linkedin-text'
  | 'substack-personal'
  | 'youtube-community'
  | 'beehiiv-digest'

export interface PlatformPlaybook {
  id: NonCarouselPlatform
  label: string
  shortLabel: string
  audience: string
  whatWins: string
  cadence: string
  voiceNote: string
}

export interface NonCarouselItem {
  id: string
  platform: NonCarouselPlatform
  formatLabel: string
  pillar: string
  title: string
  subtitle?: string
  coverImageIdea?: string
  hookPreview: string
  body: string
  threadsVersion?: string
  firstComment?: string
  pollOptions?: string[]
  outlinePoints?: string[]
  postingNote: string
}

export const PLATFORM_ORDER: NonCarouselPlatform[] = [
  'video-scripts',
  'x-threads',
  'linkedin-text',
  'substack-personal',
  'youtube-community',
  'beehiiv-digest',
]

export const PLATFORM_PLAYBOOKS: Record<NonCarouselPlatform, PlatformPlaybook> = {
  'video-scripts': {
    id: 'video-scripts',
    label: 'Video Scripts',
    shortLabel: 'Video Scripts',
    audience: 'TikTok, Instagram Reels, and YouTube Shorts viewers who scroll past robotic lectures in 1.5 seconds.',
    whatWins:
      '30–45 second spoken-word talking-head scripts with a human emotional or dry-humor hook, real everyday scenes, zero corporate jargon, and zero textbook "One, Two, Three" stiffness.',
    cadence: '3–4 short videos/week filmed casually on your phone in natural light.',
    voiceNote: 'Read it like you are talking to a friend over coffee — contractions, natural pauses, slight smile, zero announcer voice.',
  },
  'x-threads': {
    id: 'x-threads',
    label: 'X & Threads',
    shortLabel: 'X & Threads',
    audience: 'Founders, solo operators, marketers, and diaspora business owners scrolling fast.',
    whatWins:
      'Short sharp observations under 240 characters, dry relatable builder humor, 4-5 post threads with zero fluff, and honest questions that invite replies.',
    cadence: '1-2 short posts daily + 1 mini-thread/week. Cross-post straight to Threads (linked to Instagram).',
    voiceNote: 'Speak plainly like a smart friend at coffee. Periods and line breaks beat fancy framing.',
  },
  'linkedin-text': {
    id: 'linkedin-text',
    label: 'LinkedIn Text',
    shortLabel: 'LinkedIn Text',
    audience: 'B2B owners, service directors, logistics/retail leads, and diaspora operators.',
    whatWins:
      'Text-only posts with a punchy 2-line opening above "See more", crisp short paragraphs (not one-line broetry), and external links placed only in the first comment.',
    cadence: '2-3 text posts/week alongside your PDF Carousels. Zero static image uploads needed.',
    voiceNote: 'Zero agency buzzwords. Name one real bottleneck, share a relatable story or fix, and stop.',
  },
  'substack-personal': {
    id: 'substack-personal',
    label: 'Substack',
    shortLabel: 'Substack',
    audience: 'Readers following Marvellous for honest thoughts on everyday AI & tech, branding, business, and personal motivation.',
    whatWins:
      '1-2 finished weekly Full Articles (with a simple real photo) plus 3-5 short copy-paste Substack Notes per week for free organic discovery.',
    cadence: '1-2 Full Articles/week + daily Substack Notes (zero sales pitch).',
    voiceNote: 'Plain human English. Everything here is finished and ready to paste straight into Substack.',
  },
  'youtube-community': {
    id: 'youtube-community',
    label: 'YouTube Community',
    shortLabel: 'YT Community',
    audience: 'Channel subscribers and casual YouTube viewers on mobile home feeds.',
    whatWins:
      '4-option Polls (highest reach format on the Community tab) plus short 2-line behind-the-scenes check-ins that keep subscribers warm between uploads.',
    cadence: '1-2 polls or short check-ins per week.',
    voiceNote: 'Keep options concrete and slightly funny so people actually tap one.',
  },
  'beehiiv-digest': {
    id: 'beehiiv-digest',
    label: 'Beehiiv Digest',
    shortLabel: 'Beehiiv',
    audience: 'Business owners wanting one practical weekly fix (kept separate from your personal Substack).',
    whatWins:
      'Optional business-focused newsletter structured around "One Bottleneck, One Fix, One 5-Minute Check" so your personal Substack never turns salesy.',
    cadence: '1 focused issue/week or bi-weekly (only run this if Substack stays strictly personal).',
    voiceNote: 'Start with a real 2-line scene, explain why it costs money, then give one clean fix.',
  },
}
