export interface FreeGiftItem {
  slug: string
  dmKeyword: string
  badge: string
  title: string
  shortDescription: string
  formatLabel: string
  readTime: string
  downloadUrl: string
  downloadFilename: string
  highlights: string[]
  ctaNote: string
}

export const MARVEL_FREE_GIFTS: FreeGiftItem[] = [
  {
    slug: 'ai-skills-pack',
    dmKeyword: 'SKILLS',
    badge: 'DM Keyword: SKILLS',
    title: "The AI Builder's Curated Skill Pack",
    shortDescription:
      'My 8 highest-leverage open-source SKILL.md picks for clean frontend UI, local FFmpeg video mastering, and direct-response copy—plus a 60-second setup guide.',
    formatLabel: 'Compact .MD Guide (3 KB)',
    readTime: '3-min read',
    downloadUrl: '/free-gifts/marvel-ai-skills-starter-guide.md',
    downloadFilename: 'Marvel-Develops-AI-Skills-Pack.md',
    highlights: [
      'Exact breakdown of Impeccable, Apple Liquid Glass, Unvibe & Taste UI skills',
      'FFmpeg, Visual Video Director & Remotion video production skills',
      '60-second folder setup & prompt trigger guide for Antigravity, Claude & Cursor',
    ],
    ctaNote: 'Want hands-on help building real apps with AI? Check out Marvel Develops Academy.',
  },
  {
    slug: 'ai-search-geo-kit',
    dmKeyword: 'SEARCH',
    badge: 'DM Keyword: SEARCH',
    title: '2027 Google + AI Search (llms.txt & Schema) Kit',
    shortDescription:
      'Copy-paste production files straight from my live Next.js builds so your website indexes cleanly on Google & Bing and shows up in ChatGPT Search and Perplexity.',
    formatLabel: 'Production Code Kit (.MD)',
    readTime: '4-min setup',
    downloadUrl: '/free-gifts/google-ai-search-geo-kit.md',
    downloadFilename: 'Marvel-Develops-Google-AI-Search-Kit.md',
    highlights: [
      'Copy-paste public/llms.txt template ready for your domain',
      'Next.js app/robots.ts config welcoming Googlebot, Bingbot, OAI-SearchBot & PerplexityBot',
      'Clean Person + WebSite Schema.org JSON-LD + Bing IndexNow checklist',
    ],
    ctaNote: 'Test your live website right now with my free Website SEO & AI-Search Grader.',
  },
  {
    slug: 'n8n-lead-router',
    dmKeyword: 'WORKFLOW',
    badge: 'DM Keyword: WORKFLOW',
    title: 'Importable n8n Website Lead Router Workflow',
    shortDescription:
      'A real 1-click importable n8n JSON workflow that captures website inquiries, logs them into Google Sheets CRM, and fires an instant confirmation email—zero Zapier fees.',
    formatLabel: 'Importable n8n .JSON',
    readTime: '5-min import',
    downloadUrl: '/free-gifts/whatsapp-lead-router-n8n-workflow.json',
    downloadFilename: 'marvel-develops-n8n-lead-router.json',
    highlights: [
      'Valid n8n workflow JSON ready for Workflows -> Import from File',
      'Webhook trigger -> field normalizer -> Google Sheets CRM + instant email reply',
      'Zero per-task SaaS bloat—runs on self-hosted or cloud n8n',
    ],
    ctaNote: 'Want custom WhatsApp, invoicing, or CRM automations built for your business? Let us chat.',
  },
  {
    slug: 'nano-banana-prompts',
    dmKeyword: 'PROMPTS',
    badge: 'DM Keyword: PROMPTS',
    title: 'Non-AI-Looking Nano Banana Visual Prompts',
    shortDescription:
      'Clean, copy-paste studio prompts for LinkedIn banners, vertical tech carousels, YouTube thumbnails, and product hero shots without garbled AI text.',
    formatLabel: 'Swipe File (.MD)',
    readTime: '3-min read',
    downloadUrl: '/free-gifts/nano-banana-visual-prompts.md',
    downloadFilename: 'Marvel-Develops-Nano-Banana-Prompts.md',
    highlights: [
      'LinkedIn 1584x396 header prompt with portrait grounding & avatar safe-zone rules',
      '4:5 dark-mode SaaS workflow visual & Swiss light-mode carousel cover prompts',
      'Commercial macro tabletop product shot & 16:9 YouTube thumbnail templates',
    ],
    ctaNote: 'Need a sharp personal brand site or visual system to match? Reach out directly.',
  },
]

export function getFreeGiftBySlug(slug: string): FreeGiftItem | undefined {
  return MARVEL_FREE_GIFTS.find((g) => g.slug === slug)
}
