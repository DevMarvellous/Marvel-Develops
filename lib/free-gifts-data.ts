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
  {
    slug: 'unvibe-website-design-rules',
    dmKeyword: 'UNVIBE',
    badge: 'DM Keyword: UNVIBE',
    title: 'The "Unvibe" Anti-AI-Slop Frontend Engineering Spec',
    shortDescription:
      '11 strict anti-template CSS & UX engineering rules, WCAG 2.2 AA contrast tokens, reduced-motion defaults, and a drop-in coding-agent audit prompt.',
    formatLabel: 'Frontend Spec (.MD)',
    readTime: '4-min read',
    downloadUrl: '/free-gifts/unvibe-website-design-rules.md',
    downloadFilename: 'Marvel-Develops-Unvibe-Frontend-Spec.md',
    highlights: [
      'All 11 anti-template house rules (no middot pills, eyebrow labels, gradients, or overused fonts)',
      'Exact WCAG 2.2 AA CSS token starter (>= 4.5:1 body, >= 3:1 large text & UI controls)',
      'Copy-paste Audit Mode & GEMINI.md / SKILL.md rules block for coding agents',
    ],
    ctaNote: 'Want a custom, non-template website engineered from scratch? Reach out directly.',
  },
  {
    slug: 'primary-inbox-email-deliverability',
    dmKeyword: 'INBOX',
    badge: 'DM Keyword: INBOX',
    title: 'Primary-Inbox Email Deliverability & Paced Batch-Sender Spec',
    shortDescription:
      'Exact SPF/DKIM/DMARC subdomain isolation, Gmail Promotions filter triggers, plain-text MIME payload, and a zero-dependency Node.js paced batch sender.',
    formatLabel: 'Deliverability Spec (.MD)',
    readTime: '4-min setup',
    downloadUrl: '/free-gifts/primary-inbox-email-deliverability-spec.md',
    downloadFilename: 'Marvel-Develops-Primary-Inbox-Deliverability-Spec.md',
    highlights: [
      'Subdomain sending isolation (mail.yourdomain.com) + root Reply-To architecture',
      'DNS SPF, DKIM, and DMARC records + why HTML/links/footers trigger Promotions',
      'Complete Node 18+ batch sender with 15-25s random jitter & JSON idempotency log',
    ],
    ctaNote: 'Need automated lead capture and Primary-Inbox delivery wired for your site? Reach out directly.',
  },
  {
    slug: 'coded-linkedin-gif-engine',
    dmKeyword: 'MOTION',
    badge: 'DM Keyword: MOTION',
    title: 'Zero-Dependency HTML5 Canvas -> GIF89a LinkedIn Motion Engine',
    shortDescription:
      'The exact GIF89a binary header, 256-color LUT quantization, LZW sub-block encoder, and seamless-loop Canvas math behind crisp < 5 MB LinkedIn moving images.',
    formatLabel: 'Engine Spec (.MD)',
    readTime: '5-min read',
    downloadUrl: '/free-gifts/coded-linkedin-gif-engine.md',
    downloadFilename: 'Marvel-Develops-Coded-LinkedIn-GIF-Engine.md',
    highlights: [
      'Exact LinkedIn feed GIF limits (< 5 MB, <= 300 frames, 10-15 fps, Photo button rule)',
      'GIF89a byte layout: NETSCAPE2.0 infinite loop, Global Color Table & centisecond timing',
      'O(1) 5-bit RGB LUT quantization & seamless t in [0, 1) Canvas motion formulas',
    ],
    ctaNote: 'Try it live with zero installs at marveldevelops.com/tools/motion-studio.',
  },
  {
    slug: 'ai-agent-prompt-architecture',
    dmKeyword: 'AGENTS',
    badge: 'DM Keyword: AGENTS',
    title: 'Production AI Agent & Tool-Calling Architecture Spec',
    shortDescription:
      'Bounded Plan-Act-Observe-Verify loops, flat JSON Schema tool contracts, Zod output validation, context compaction, and Groq -> Gemini fallback routing.',
    formatLabel: 'Architecture Spec (.MD)',
    readTime: '5-min read',
    downloadUrl: '/free-gifts/ai-agent-prompt-architecture.md',
    downloadFilename: 'Marvel-Develops-AI-Agent-Architecture-Spec.md',
    highlights: [
      'Bounded agent execution loop with read-before-write & permission gates',
      'Clean JSON Schema tool definitions, structured output validation & error contract',
      'Context-window compaction rules + reasoning-model max_tokens gotcha fix',
    ],
    ctaNote: 'Want custom AI agents wired cleanly into your product? Reach out directly.',
  },
  {
    slug: 'local-ffmpeg-video-mastering',
    dmKeyword: 'FFMPEG',
    badge: 'DM Keyword: FFMPEG',
    title: 'Local FFmpeg Video, Audio & GIF Mastering Command Kit',
    shortDescription:
      'Copy-paste local FFmpeg CLI commands for -14 LUFS loudness mastering, lossless trim/concat, 9:16 reframing, silence removal, and < 5 MB 2-pass LinkedIn GIFs.',
    formatLabel: 'CLI Command Kit (.MD)',
    readTime: '3-min ref',
    downloadUrl: '/free-gifts/local-ffmpeg-video-mastering.md',
    downloadFilename: 'Marvel-Develops-FFmpeg-Mastering-Kit.md',
    highlights: [
      'Exact -14 LUFS streaming loudness normalization & automatic silence removal',
      'Lossless trim/concat (-c copy), 16:9 -> 9:16 center crop & fast web H.264',
      '2-pass palettegen/paletteuse LinkedIn GIF encoding strictly under 5 MB',
    ],
    ctaNote: 'Zero watermarks, zero monthly SaaS bills — run everything locally.',
  },
  {
    slug: 'apple-liquid-glass-css-tokens',
    dmKeyword: 'GLASS',
    badge: 'DM Keyword: GLASS',
    title: 'Apple Liquid Glass & Modern UI CSS Token Kit',
    shortDescription:
      'Dual-track material system (solid content vs. translucent glass controls), backdrop-filter specular rim recipes, concentric radius math, and spring easing tokens.',
    formatLabel: 'CSS Token Kit (.MD)',
    readTime: '4-min setup',
    downloadUrl: '/free-gifts/apple-liquid-glass-css-tokens.md',
    downloadFilename: 'Marvel-Develops-Liquid-Glass-CSS-Kit.md',
    highlights: [
      'Exact blur(24px) saturate(180%) recipes with @supports opaque fallbacks',
      'Concentric border-radius formula (R_outer = R_inner + padding) & display tracking',
      'Interruptible spring-curve transitions with full prefers-reduced-motion safety',
    ],
    ctaNote: 'Use straight in Tailwind, plain CSS, or React apps.',
  },
]

export function getFreeGiftBySlug(slug: string): FreeGiftItem | undefined {
  return MARVEL_FREE_GIFTS.find((g) => g.slug === slug)
}
