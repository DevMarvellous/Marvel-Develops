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
  {
    slug: 'website-seo-security-starter',
    dmKeyword: 'STARTER',
    badge: 'DM Keyword: STARTER',
    title: 'Website Security, SEO & AI-Search Starter Pack',
    shortDescription:
      'Extracted straight from my live production sites: hardened HTTP security headers, AI-crawler robots.txt, rate limiter, and XSS sanitizer—works on any website or stack.',
    formatLabel: 'Production Starter (.MD)',
    readTime: '3-min setup',
    downloadUrl: '/free-gifts/website-seo-security-starter.md',
    downloadFilename: 'Marvel-Develops-Website-SEO-Security-Starter.md',
    highlights: [
      'Real HTTP security headers (HSTS, X-Frame-Options, nosniff, Permissions-Policy) for any host or framework',
      'AI-crawler friendly robots.txt config (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot)',
      'Zero-database sliding-window IP rate limiter + HTML sanitizer (works across modern web stacks)',
    ],
    ctaNote: 'Test your finished site live with my free Website SEO & AI-Search Grader.',
  },
  {
    slug: 'n8n-invoice-chaser',
    dmKeyword: 'INVOICES',
    badge: 'DM Keyword: INVOICES',
    title: 'Importable n8n Automated Invoice & 3-Day Chaser Workflow',
    shortDescription:
      'A real 1-click importable n8n workflow that checks Google Sheets daily at 9AM, filters invoices overdue 3+ days, and emails a polite follow-up automatically.',
    formatLabel: 'Importable n8n .JSON',
    readTime: '4-min import',
    downloadUrl: '/free-gifts/n8n-invoice-payment-chaser.json',
    downloadFilename: 'marvel-develops-n8n-invoice-chaser.json',
    highlights: [
      'Valid n8n JSON graph: Daily Schedule -> Google Sheets Filter -> Overdue >= 3d IF -> Email',
      'Zero manual chasing and zero Zapier per-task fees',
      'Pairs directly with the free Invoice & Receipt PDF Studio (/tools/invoice-generator)',
    ],
    ctaNote: 'Want custom invoicing portals or WhatsApp payment reminders? Reach out directly.',
  },
  {
    slug: 'ai-website-chatbot-guide',
    dmKeyword: 'CHATBOT',
    badge: 'DM Keyword: CHATBOT',
    title: 'How to Build a Zero-Cost AI Chatbot / Agent on Any Website',
    shortDescription:
      'Extracted straight from my live site: Groq-first inference, automatic Gemini fallback, IP rate-limiting, and strict system-prompt guardrails—for $0/month.',
    formatLabel: 'Production Guide (.MD)',
    readTime: '4-min setup',
    downloadUrl: '/free-gifts/ai-website-chatbot-setup-guide.md',
    downloadFilename: 'Marvel-Develops-Zero-Cost-AI-Chatbot-Guide.md',
    highlights: [
      'Real Groq + Gemini automatic fallback code (zero paid chatbot SaaS fees)',
      'Exact IP rate-limit, HTML sanitizer & message-length security guardrails',
      'Plain-English system prompt rules so your bot never hallucinates fake prices',
    ],
    ctaNote: 'Want a custom AI chatbot or WhatsApp lead agent built for your business? Reply or reach out directly.',
  },
  {
    slug: 'antigravity-agent-playbook',
    dmKeyword: 'ANTIGRAVITY',
    badge: 'DM Keyword: ANTIGRAVITY',
    title: 'The Practical Antigravity Agent Playbook (Branded 5-Page PDF)',
    shortDescription:
      'A field-tested 5-page PDF guide to Google Antigravity across Desktop App, VS Code extension, CLI, Gemini Neon vs. Helium models, 5-layer customizations, and production GEMINI.md guardrails.',
    formatLabel: 'Branded PDF (5 Pages)',
    readTime: '5-min read',
    downloadUrl: '/free-gifts/antigravity-agent-playbook.pdf',
    downloadFilename: 'Marvel-Develops-Antigravity-Agent-Playbook.pdf',
    highlights: [
      'Exact breakdown of Antigravity App, VS Code/JetBrains extensions, agy CLI & Python SDK',
      'How to pair Gemini Neon, Helium & /compact so you ship faster without burning quota',
      'Copy-paste production GEMINI.md safety rules + 15-minute setup checklist',
    ],
    ctaNote: 'Want custom websites, web apps, or AI automations built 1-on-1? Reach out directly.',
  },
]

export function getFreeGiftBySlug(slug: string): FreeGiftItem | undefined {
  return MARVEL_FREE_GIFTS.find((g) => g.slug === slug)
}
