import type { HookEffect } from '@/lib/motion-hook-fx'

export type TemplateCategory =
  | 'all'
  | 'ai'
  | 'video'
  | 'seo'
  | 'social'
  | 'growth'
  | 'dev'
  | 'compare'

export type TemplateKey =
  | 'seo-aeo'
  | 'antigravity-hub'
  | 'social-repurpose'
  | 'tool-matrix'
  | 'workflow'
  | 'stack'
  | 'terminal'
  | 'prompt-upgrade'
  | 'agent-loop'
  | 'model-router'
  | 'timeline'
  | 'token-meter'
  | 'compare'
  | 'stat-flip'
  // 16 Extended Templates (15-30)
  | 'seo-funnel'
  | 'aeo-citation'
  | 'indexnow-ping'
  | 'seo-audit-radar'
  | 'multi-agent-swarm'
  | 'rag-pipeline'
  | 'chat-ui-demo'
  | 'dual-orbit'
  | 'lead-magnet-flywheel'
  | 'carousel-hook'
  | 'notification-stack'
  | 'roadmap-ladder'
  | 'git-deploy'
  | 'zero-db-stack'
  | 'webhook-bridge'
  | 'cost-stack'
  // 20 Extended Templates (31-50)
  | 'video-ai-pipeline'
  | 'prompt-layers'
  | 'voice-clone-flow'
  | 'mcp-tool-grid'
  | 'llm-arena-race'
  | 'schema-graph'
  | 'keyword-cluster'
  | 'page-speed-gauge'
  | 'local-seo-map'
  | 'content-pillar-tree'
  | 'dm-funnel-steps'
  | 'thread-hook-cards'
  | 'newsletter-growth'
  | 'course-launch-arc'
  | 'viral-retention-curve'
  | 'api-rate-shield'
  | 'edge-cache-map'
  | 'auth-security-layers'
  | 'price-value-stack'
  | 'roi-multiplier-bars'

export interface TemplateMeta {
  key: TemplateKey
  label: string
  category: Exclude<TemplateCategory, 'all'>
  defaultHook: HookEffect
  badge: string
  title: string
  nodes: string
  footer: string
}

export const TEMPLATES: TemplateMeta[] = [
  // === SEO & AEO (10) ===
  {
    key: 'seo-aeo',
    label: 'SEO & AI Search Radar',
    category: 'seo',
    defaultHook: 'flash',
    badge: 'SEO + AEO / GEO · 2027',
    title: 'Rank Across Search & AI',
    nodes: 'Google, ChatGPT, Perplexity, Bing',
    footer: "Comment 'SEARCH' for the free GEO kit",
  },
  {
    key: 'seo-funnel',
    label: 'SEO → Traffic → Lead Funnel',
    category: 'seo',
    defaultHook: 'prism-wipe',
    badge: 'SEARCH CONVERSION FUNNEL',
    title: 'How Search Becomes Leads',
    nodes: 'Google, Bing, ChatGPT, WhatsApp',
    footer: 'Rank on search, convert cleanly on mobile',
  },
  {
    key: 'aeo-citation',
    label: 'How AI Search Cites Your Site',
    category: 'seo',
    defaultHook: 'shockwave',
    badge: 'AEO / GEO SIGNALS',
    title: 'Get Cited by AI Answers',
    nodes: 'llms.txt Guide, JSON-LD Schema, FAQ Markup, Perplexity',
    footer: "Comment 'SEARCH' for the exact checklist",
  },
  {
    key: 'indexnow-ping',
    label: 'Instant Indexing Broadcast',
    category: 'seo',
    defaultHook: 'neon-pulse',
    badge: 'INDEXNOW · ZERO WAITING',
    title: 'Ping Every Engine at Once',
    nodes: 'Google, Bing, ChatGPT, Perplexity',
    footer: 'Stop waiting weeks for new pages to index',
  },
  {
    key: 'seo-audit-radar',
    label: '4-Pillar SEO & GEO Score Sweep',
    category: 'seo',
    defaultHook: 'iris-open',
    badge: 'LIVE TECHNICAL AUDIT',
    title: 'Website Health Score: 98/100',
    nodes: 'Google, Bing, ChatGPT, Cloudflare',
    footer: 'Test any URL free: /tools/website-grader',
  },
  {
    key: 'schema-graph',
    label: 'Structured Schema Entity Graph',
    category: 'seo',
    defaultHook: 'type-snap',
    badge: 'JSON-LD · AI DISCOVERY',
    title: 'Link Every Brand Signal',
    nodes: 'Person, Service, FAQPage, Review',
    footer: 'Structured data helps AI recommend your brand',
  },
  {
    key: 'keyword-cluster',
    label: 'Topic & Keyword Cluster Map',
    category: 'seo',
    defaultHook: 'zoom-burst',
    badge: 'SEO CONTENT CLUSTERS',
    title: 'Own a Topic, Not 1 Keyword',
    nodes: 'AI SEO, How-To, Tools, Local',
    footer: 'Connect supporting pages to rank faster',
  },
  {
    key: 'page-speed-gauge',
    label: 'Core Web Vitals 4-Gauge Score',
    category: 'seo',
    defaultHook: 'shutter',
    badge: 'CORE WEB VITALS · 99+',
    title: 'Speed Converts More Visitors',
    nodes: 'Performance, Accessibility, Best Practices, SEO',
    footer: 'Fast mobile pages lower ad and bounce costs',
  },
  {
    key: 'local-seo-map',
    label: 'Local SEO Map Pack Radar',
    category: 'seo',
    defaultHook: 'glitch',
    badge: 'LOCAL SEARCH VISIBILITY',
    title: 'Win Top-3 Local Map Results',
    nodes: 'Your Business, Google Maps, Local Pack #2, Local Pack #3',
    footer: 'Strong profiles + reviews capture nearby buyers',
  },
  {
    key: 'content-pillar-tree',
    label: 'Content Pillar Distribution Tree',
    category: 'seo',
    defaultHook: 'matrix-rain',
    badge: 'EVERGREEN CONTENT ENGINE',
    title: '1 Pillar Guide → 6 Assets',
    nodes: 'Flagship Guide, LinkedIn, YouTube, Substack',
    footer: 'Compound search traffic and social reach together',
  },

  // === AI & AGENTS (15) ===
  {
    key: 'antigravity-hub',
    label: 'Antigravity Agent Hub',
    category: 'ai',
    defaultHook: 'zoom-burst',
    badge: 'GOOGLE ANTIGRAVITY STACK',
    title: 'One Agent, Full Creative Stack',
    nodes: 'Gemini, Google Flow, Nano Banana, VS Code',
    footer: "Comment 'ANTIGRAVITY' for the free PDF",
  },
  {
    key: 'tool-matrix',
    label: '2×2 Brand Logo Spotlight Grid',
    category: 'ai',
    defaultHook: 'flash',
    badge: 'AI MODELS · 2027 GUIDE',
    title: '4 AI Models Worth Knowing',
    nodes: 'Gemini, Claude, ChatGPT, Perplexity',
    footer: "Comment 'SKILLS' for the starter pack",
  },
  {
    key: 'workflow',
    label: 'AI Pipeline Flow (Glowing Pulses)',
    category: 'ai',
    defaultHook: 'prism-wipe',
    badge: 'AUTOMATED PIPELINE',
    title: 'How My $0 AI System Runs',
    nodes: 'WhatsApp, Gemini, Google Sheets, Gmail',
    footer: "Comment 'INBOX' for the setup spec",
  },
  {
    key: 'stack',
    label: '$0 AI Stack Hub (Connected)',
    category: 'ai',
    defaultHook: 'iris-open',
    badge: 'GOOGLE AI ECOSYSTEM',
    title: 'My $0 Daily AI Creator Stack',
    nodes: 'Gemini, Antigravity, Google Flow, NotebookLM',
    footer: 'Zero extra subscriptions required',
  },
  {
    key: 'terminal',
    label: 'Live AI Agent Terminal',
    category: 'ai',
    defaultHook: 'matrix-rain',
    badge: 'AGENT TERMINAL · LIVE LOG',
    title: 'Watching an AI Agent Ship',
    nodes: 'Read codebase & find bug, Patch 2 files cleanly, Run TypeScript check, Zero errors — ready to ship',
    footer: "Comment 'AGENTS' for the free spec",
  },
  {
    key: 'agent-loop',
    label: 'How an AI Agent Thinks (Orbit)',
    category: 'ai',
    defaultHook: 'shockwave',
    badge: 'AGENT EXECUTION LOOP',
    title: 'The 4-Step AI Agent Loop',
    nodes: 'Plan, Tool Call, Observe, Verify',
    footer: "Comment 'AGENTS' for tool-calling rules",
  },
  {
    key: 'model-router',
    label: 'Smart AI Model Router / Fallback',
    category: 'ai',
    defaultHook: 'neon-pulse',
    badge: 'ZERO-DOWNTIME ROUTING',
    title: 'Smart AI Model Fallback',
    nodes: 'Groq Primary, Gemini Fallback, Clean Verified Reply, $0 / Month API Cost',
    footer: "Comment 'CHATBOT' for the setup guide",
  },
  {
    key: 'token-meter',
    label: 'AI Context Window & Memory Gauge',
    category: 'ai',
    defaultHook: 'glitch',
    badge: 'CONTEXT ROT FIX',
    title: 'Why Long AI Chats Break',
    nodes: 'System Rules (Locked), Recent 10 Turns, Compacted Summary, Old Noisy Logs (Drop)',
    footer: "Comment 'AGENTS' for compaction rules",
  },
  {
    key: 'multi-agent-swarm',
    label: 'Multi-Agent Swarm Orchestrator',
    category: 'ai',
    defaultHook: 'shutter',
    badge: 'PARALLEL AI WORKERS',
    title: '1 Coordinator, 3 Workers',
    nodes: 'Antigravity, Gemini, Claude, Groq',
    footer: 'Split big work into fast focused agents',
  },
  {
    key: 'rag-pipeline',
    label: 'How RAG Knowledge Search Works',
    category: 'ai',
    defaultHook: 'type-snap',
    badge: 'RETRIEVAL AUGMENTED AI',
    title: 'Turn Docs Into Grounded AI',
    nodes: 'Notion, Google Drive, Supabase, Gemini',
    footer: 'Stop AI hallucinations with your real docs',
  },
  {
    key: 'chat-ui-demo',
    label: 'Live AI Chat Bubble Demo',
    category: 'ai',
    defaultHook: 'flash',
    badge: 'WEBSITE AI ASSISTANT',
    title: 'Instant Answers, Zero SaaS Bill',
    nodes: 'Gemini, Groq, WhatsApp, Google Sheets',
    footer: "Comment 'CHATBOT' for free code",
  },
  {
    key: 'dual-orbit',
    label: 'Dual-Ring AI Ecosystem Orbit',
    category: 'ai',
    defaultHook: 'iris-open',
    badge: 'AI LANDSCAPE · 2027',
    title: 'Models Orbiting Your Workflow',
    nodes: 'Gemini, ChatGPT, Claude, Perplexity',
    footer: 'Pick the right model for each job',
  },
  {
    key: 'prompt-layers',
    label: 'Isometric 4-Layer Prompt Stack',
    category: 'ai',
    defaultHook: 'prism-wipe',
    badge: 'PROMPT ARCHITECTURE',
    title: 'Build Prompts Like Systems',
    nodes: 'System Role, Context & Docs, Constraints, Verified Output',
    footer: 'Stack clear context for repeatable AI output',
  },
  {
    key: 'mcp-tool-grid',
    label: 'MCP Tool Protocol Bus Grid',
    category: 'ai',
    defaultHook: 'neon-pulse',
    badge: 'MCP · CONNECTED TOOLS',
    title: 'One Protocol, 4 Live Tools',
    nodes: 'GitHub, Google Drive, Slack, Supabase',
    footer: 'Connect agents safely to real workflows',
  },
  {
    key: 'llm-arena-race',
    label: 'LLM Speed & Benchmark Race',
    category: 'ai',
    defaultHook: 'zoom-burst',
    badge: 'MODEL SPEED COMPARISON',
    title: 'Which AI Replies Fastest?',
    nodes: 'Groq, Gemini, Claude, ChatGPT',
    footer: 'Benchmark speed and cost on your real tasks',
  },

  // === VIDEO & MOTION (4) ===
  {
    key: 'video-ai-pipeline',
    label: 'AI Video Filmstrip & NLE Timeline',
    category: 'video',
    defaultHook: 'shutter',
    badge: 'AI VIDEO WORKFLOW · $0',
    title: 'Script to 1080p Render Loop',
    nodes: 'Script, Visuals, Edit, Publish',
    footer: 'Automate short-form cuts with zero credit fees',
  },
  {
    key: 'voice-clone-flow',
    label: 'Studio Voice & Waveform Flow',
    category: 'video',
    defaultHook: 'shockwave',
    badge: 'AUDIO & VOICE PIPELINE',
    title: 'Raw Mic to Clean Studio Voice',
    nodes: 'Mic Input, Noise Clean, Voice Model, Export Audio',
    footer: 'Crisp narration synced to every frame',
  },
  {
    key: 'viral-retention-curve',
    label: 'Viral Video Retention Curve',
    category: 'video',
    defaultHook: 'glitch',
    badge: 'SHORT-FORM RETENTION',
    title: 'Keep Viewers Past Second 3',
    nodes: 'Pattern Cut, Open Loop, Proof Frame, Seamless Loop',
    footer: 'Cut dead air so your watch time climbs',
  },
  {
    key: 'timeline',
    label: '60-Second AI Build Timeline',
    category: 'video',
    defaultHook: 'type-snap',
    badge: '60-SECOND WORKFLOW',
    title: 'From Idea to Live Link',
    nodes: '1-Line Spec, Antigravity, Auto-Check, Vercel',
    footer: "Comment 'ANTIGRAVITY' for the playbook",
  },

  // === SOCIAL (5) ===
  {
    key: 'social-repurpose',
    label: '1 Idea → 4 Platforms',
    category: 'social',
    defaultHook: 'flash',
    badge: 'CONTENT REPURPOSING ENGINE',
    title: '1 Build → 4 Platforms',
    nodes: 'LinkedIn, X, Instagram, Substack',
    footer: 'Create once, distribute everywhere',
  },
  {
    key: 'stat-flip',
    label: '3-Card Viral Hook Cascade',
    category: 'social',
    defaultHook: 'type-snap',
    badge: 'NO AI SLOP RULES',
    title: 'Make AI Output Look Human',
    nodes: 'Cut Vague Buzzwords, Lock Exact Constraints, Show Real Screen Proof, Save for your next post',
    footer: 'Simple rules beat generic prompts',
  },
  {
    key: 'carousel-hook',
    label: 'Kinetic Big-Word Hook Slam',
    category: 'social',
    defaultHook: 'zoom-burst',
    badge: 'SCROLL-STOPPER MOTION',
    title: 'Read This Before Posting',
    nodes: 'Ship Real Demos, Skip Fake Hype, Use Clean Logos, Loop It Under 5MB',
    footer: 'Upload on LinkedIn via Photo button',
  },
  {
    key: 'dm-funnel-steps',
    label: 'Social DM Conversion Funnel',
    category: 'social',
    defaultHook: 'prism-wipe',
    badge: 'COMMENT → DM → CALL',
    title: 'Turn Comments Into Calls',
    nodes: 'Reel Comment, WhatsApp DM, Free Guide, Booked Call',
    footer: 'Automated replies that route warm leads cleanly',
  },
  {
    key: 'thread-hook-cards',
    label: 'Stacked Viral Thread Card Deck',
    category: 'social',
    defaultHook: 'shutter',
    badge: 'THREAD ARCHITECTURE',
    title: '4 Cards That Hold Attention',
    nodes: 'Bold Hook, 3-Step Story, Real Proof, Direct CTA',
    footer: 'Structure every post to earn saves and replies',
  },

  // === GROWTH (6) ===
  {
    key: 'lead-magnet-flywheel',
    label: 'Viral DM Lead-Magnet Flywheel',
    category: 'growth',
    defaultHook: 'iris-open',
    badge: 'CREATOR GROWTH LOOP',
    title: 'Turn Views Into Warm Leads',
    nodes: 'LinkedIn, X, Substack, WhatsApp',
    footer: 'One keyword post compounds every week',
  },
  {
    key: 'notification-stack',
    label: 'Live Lead Notification Stack',
    category: 'growth',
    defaultHook: 'neon-pulse',
    badge: 'REAL-TIME SIGNALS',
    title: 'When Systems Work Quietly',
    nodes: 'LinkedIn, Google Sheets, Gmail, WhatsApp',
    footer: 'Every lead captured automatically',
  },
  {
    key: 'roadmap-ladder',
    label: '4-Step Skill / Growth Ladder',
    category: 'growth',
    defaultHook: 'shockwave',
    badge: 'BUILDER PROGRESSION',
    title: 'From Learner to Live Portfolio',
    nodes: 'VS Code, GitHub, Vercel, LinkedIn',
    footer: 'Ship real URLs people can click',
  },
  {
    key: 'newsletter-growth',
    label: 'Newsletter Subscriber Growth Chart',
    category: 'growth',
    defaultHook: 'flash',
    badge: 'AUDIENCE EQUITY · $0 ADS',
    title: 'Compound Readers Every Week',
    nodes: 'Substack, LinkedIn, Free Guide, Clients',
    footer: 'Owned email lists outperform changing feeds',
  },
  {
    key: 'course-launch-arc',
    label: '14-Day Course Launch Trajectory',
    category: 'growth',
    defaultHook: 'prism-wipe',
    badge: 'LAUNCH PLAYBOOK · 14 DAYS',
    title: 'Plan a Clean Offer Launch',
    nodes: 'Waitlist, Teasers, Stripe Open, Close Cart',
    footer: 'Build demand early before opening checkout',
  },
  {
    key: 'roi-multiplier-bars',
    label: 'Systemized ROI Multiplier Bars',
    category: 'growth',
    defaultHook: 'matrix-rain',
    badge: 'COMPOUNDING RETURNS',
    title: 'Manual Effort vs. Smart Systems',
    nodes: 'Month 1, Month 2, Month 3, Month 4',
    footer: 'Small automations compound every single month',
  },

  // === DEV & SYSTEMS (6) ===
  {
    key: 'git-deploy',
    label: 'Code → Build → Live Deploy Rail',
    category: 'dev',
    defaultHook: 'glitch',
    badge: 'SHIPPING PIPELINE',
    title: 'Push Once, Live Worldwide',
    nodes: 'VS Code, GitHub, Vercel, Cloudflare',
    footer: 'Sub-second global deploys for $0',
  },
  {
    key: 'zero-db-stack',
    label: 'Zero-Database Production Stack',
    category: 'dev',
    defaultHook: 'matrix-rain',
    badge: 'ZERO-DB ARCHITECTURE',
    title: 'Fast Sites, $0 Database Bills',
    nodes: 'Next.js, Google Sheets, Resend, Cloudflare',
    footer: 'Clean static speed + instant forms',
  },
  {
    key: 'webhook-bridge',
    label: 'Dual-Lane Webhook Bridge',
    category: 'dev',
    defaultHook: 'shockwave',
    badge: 'WORKFLOW AUTOMATION',
    title: 'Connect Apps Without Fees',
    nodes: 'n8n, Make, Google Sheets, Brevo',
    footer: 'Trigger → Process → Deliver cleanly',
  },
  {
    key: 'api-rate-shield',
    label: 'API Rate-Limit Shield Flow',
    category: 'dev',
    defaultHook: 'neon-pulse',
    badge: 'API HARDENING · SECURITY',
    title: 'Block Abuse, Protect Uptime',
    nodes: 'Cloudflare, Next.js API, Supabase, Stripe',
    footer: 'Rate limiting keeps your app fast and safe',
  },
  {
    key: 'edge-cache-map',
    label: 'Global Edge CDN Cache Map',
    category: 'dev',
    defaultHook: 'iris-open',
    badge: 'GLOBAL EDGE DELIVERY',
    title: 'Sub-25ms Pages Worldwide',
    nodes: 'Vercel, Cloudflare, Next.js, GitHub',
    footer: 'Serve static assets close to every visitor',
  },
  {
    key: 'auth-security-layers',
    label: '4-Layer Auth Security Stack',
    category: 'dev',
    defaultHook: 'shutter',
    badge: 'PRODUCTION SECURITY',
    title: 'Defense in Depth by Default',
    nodes: 'Cloudflare, Rate Limit, HMAC Auth, Sanitize',
    footer: 'Layered checks stop bad requests before they land',
  },

  // === COMPARE & DATA (4) ===
  {
    key: 'compare',
    label: 'Before vs. After Impact Bars',
    category: 'compare',
    defaultHook: 'type-snap',
    badge: 'BEFORE VS AFTER',
    title: '1 Prompt vs. 1 Real System',
    nodes: 'Manual Replies, AI Auto-Reply, Static Post, Coded Motion GIF',
    footer: 'Built in code, zero AI video credits',
  },
  {
    key: 'prompt-upgrade',
    label: 'Lazy Prompt → Pro Prompt Split',
    category: 'compare',
    defaultHook: 'glitch',
    badge: 'PROMPT UPGRADE',
    title: 'Stop Writing Lazy Prompts',
    nodes: 'Build me a cool site, Goal + Real Audience, Exact Design Rules, Output Format & Limits',
    footer: "Comment 'UNVIBE' for all 11 rules",
  },
  {
    key: 'cost-stack',
    label: 'Subscription Killer ($0 vs Paid)',
    category: 'compare',
    defaultHook: 'zoom-burst',
    badge: 'COST BREAKDOWN',
    title: 'Swap Paid SaaS for Free Tools',
    nodes: 'Zapier → n8n, Mailchimp → Brevo, Loom → OpenScreen, Paid CRM → Google Sheets',
    footer: 'Save $100+/mo while shipping faster',
  },
  {
    key: 'price-value-stack',
    label: 'Offer Price & Value Stack Card',
    category: 'compare',
    defaultHook: 'flash',
    badge: 'OFFER VALUE BREAKDOWN',
    title: 'Show Value Before the Price',
    nodes: 'Next.js Site, n8n Flows, Google SEO, Cloudflare',
    footer: 'Clear deliverables build buyer confidence fast',
  },
]

export const PRESETS = Object.fromEntries(TEMPLATES.map((t) => [t.key, t])) as Record<
  TemplateKey,
  TemplateMeta
>

export const CATEGORIES: { key: TemplateCategory; label: string }[] = [
  { key: 'all', label: `All (${TEMPLATES.length})` },
  { key: 'ai', label: `AI & Agents (${TEMPLATES.filter((t) => t.category === 'ai').length})` },
  { key: 'video', label: `Video (${TEMPLATES.filter((t) => t.category === 'video').length})` },
  { key: 'seo', label: `SEO & AEO (${TEMPLATES.filter((t) => t.category === 'seo').length})` },
  { key: 'social', label: `Social (${TEMPLATES.filter((t) => t.category === 'social').length})` },
  { key: 'growth', label: `Growth (${TEMPLATES.filter((t) => t.category === 'growth').length})` },
  { key: 'dev', label: `Dev (${TEMPLATES.filter((t) => t.category === 'dev').length})` },
  { key: 'compare', label: `Compare (${TEMPLATES.filter((t) => t.category === 'compare').length})` },
]
