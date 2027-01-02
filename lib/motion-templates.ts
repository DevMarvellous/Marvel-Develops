export type TemplateCategory = 'all' | 'ai' | 'seo' | 'social' | 'dev' | 'compare'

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

export interface TemplateMeta {
  key: TemplateKey
  label: string
  category: Exclude<TemplateCategory, 'all'>
  badge: string
  title: string
  nodes: string
  footer: string
}

export const TEMPLATES: TemplateMeta[] = [
  // === SEO & AEO (5) ===
  {
    key: 'seo-aeo',
    label: 'SEO & AI Search Radar',
    category: 'seo',
    badge: 'SEO + AEO / GEO · 2027',
    title: 'Rank Across Search & AI',
    nodes: 'Google, ChatGPT, Perplexity, Bing',
    footer: "Comment 'SEARCH' for the free GEO kit",
  },
  {
    key: 'seo-funnel',
    label: 'SEO → Traffic → Lead Funnel',
    category: 'seo',
    badge: 'SEARCH CONVERSION FUNNEL',
    title: 'How Search Becomes Leads',
    nodes: 'Google, Bing, ChatGPT, WhatsApp',
    footer: 'Rank on search, convert cleanly on mobile',
  },
  {
    key: 'aeo-citation',
    label: 'How AI Search Cites Your Site',
    category: 'seo',
    badge: 'AEO / GEO SIGNALS',
    title: 'Get Cited by AI Answers',
    nodes: 'llms.txt Guide, JSON-LD Schema, FAQ Markup, Perplexity',
    footer: "Comment 'SEARCH' for the exact checklist",
  },
  {
    key: 'indexnow-ping',
    label: 'Instant Indexing Broadcast',
    category: 'seo',
    badge: 'INDEXNOW · ZERO WAITING',
    title: 'Ping Every Engine at Once',
    nodes: 'Google, Bing, ChatGPT, Perplexity',
    footer: 'Stop waiting weeks for new pages to index',
  },
  {
    key: 'seo-audit-radar',
    label: '4-Pillar SEO & GEO Score Sweep',
    category: 'seo',
    badge: 'LIVE TECHNICAL AUDIT',
    title: 'Website Health Score: 98/100',
    nodes: 'Google, Bing, ChatGPT, Cloudflare',
    footer: 'Test any URL free: /tools/website-grader',
  },

  // === AI & AGENTS (11) ===
  {
    key: 'antigravity-hub',
    label: 'Antigravity Agent Hub',
    category: 'ai',
    badge: 'GOOGLE ANTIGRAVITY STACK',
    title: 'One Agent, Full Creative Stack',
    nodes: 'Gemini, Google Flow, Nano Banana, VS Code',
    footer: "Comment 'ANTIGRAVITY' for the free PDF",
  },
  {
    key: 'tool-matrix',
    label: '2×2 Brand Logo Spotlight Grid',
    category: 'ai',
    badge: 'AI MODELS · 2027 GUIDE',
    title: '4 AI Models Worth Knowing',
    nodes: 'Gemini, Claude, ChatGPT, Perplexity',
    footer: "Comment 'SKILLS' for the starter pack",
  },
  {
    key: 'workflow',
    label: 'AI Pipeline Flow (Glowing Pulses)',
    category: 'ai',
    badge: 'AUTOMATED PIPELINE',
    title: 'How My $0 AI System Runs',
    nodes: 'WhatsApp, Gemini, Google Sheets, Gmail',
    footer: "Comment 'INBOX' for the setup spec",
  },
  {
    key: 'stack',
    label: '$0 AI Stack Hub (Connected)',
    category: 'ai',
    badge: 'GOOGLE AI ECOSYSTEM',
    title: 'My $0 Daily AI Creator Stack',
    nodes: 'Gemini, Antigravity, Google Flow, NotebookLM',
    footer: 'Zero extra subscriptions required',
  },
  {
    key: 'terminal',
    label: 'Live AI Agent Terminal',
    category: 'ai',
    badge: 'AGENT TERMINAL · LIVE LOG',
    title: 'Watching an AI Agent Ship',
    nodes: 'Read codebase & find bug, Patch 2 files cleanly, Run TypeScript check, Zero errors — ready to ship',
    footer: "Comment 'AGENTS' for the free spec",
  },
  {
    key: 'agent-loop',
    label: 'How an AI Agent Thinks (Orbit)',
    category: 'ai',
    badge: 'AGENT EXECUTION LOOP',
    title: 'The 4-Step AI Agent Loop',
    nodes: 'Plan, Tool Call, Observe, Verify',
    footer: "Comment 'AGENTS' for tool-calling rules",
  },
  {
    key: 'model-router',
    label: 'Smart AI Model Router / Fallback',
    category: 'ai',
    badge: 'ZERO-DOWNTIME ROUTING',
    title: 'Smart AI Model Fallback',
    nodes: 'Groq Primary, Gemini Fallback, Clean Verified Reply, $0 / Month API Cost',
    footer: "Comment 'CHATBOT' for the setup guide",
  },
  {
    key: 'token-meter',
    label: 'AI Context Window & Memory Gauge',
    category: 'ai',
    badge: 'CONTEXT ROT FIX',
    title: 'Why Long AI Chats Break',
    nodes: 'System Rules (Locked), Recent 10 Turns, Compacted Summary, Old Noisy Logs (Drop)',
    footer: "Comment 'AGENTS' for compaction rules",
  },
  {
    key: 'multi-agent-swarm',
    label: 'Multi-Agent Swarm Orchestrator',
    category: 'ai',
    badge: 'PARALLEL AI WORKERS',
    title: '1 Coordinator, 3 Workers',
    nodes: 'Antigravity, Gemini, Claude, Groq',
    footer: 'Split big work into fast focused agents',
  },
  {
    key: 'rag-pipeline',
    label: 'How RAG Knowledge Search Works',
    category: 'ai',
    badge: 'RETRIEVAL AUGMENTED AI',
    title: 'Turn Docs Into Grounded AI',
    nodes: 'Notion, Google Drive, Supabase, Gemini',
    footer: 'Stop AI hallucinations with your real docs',
  },
  {
    key: 'chat-ui-demo',
    label: 'Live AI Chat Bubble Demo',
    category: 'ai',
    badge: 'WEBSITE AI ASSISTANT',
    title: 'Instant Answers, Zero SaaS Bill',
    nodes: 'Gemini, Groq, WhatsApp, Google Sheets',
    footer: "Comment 'CHATBOT' for free code",
  },
  {
    key: 'dual-orbit',
    label: 'Dual-Ring AI Ecosystem Orbit',
    category: 'ai',
    badge: 'AI LANDSCAPE · 2027',
    title: 'Models Orbiting Your Workflow',
    nodes: 'Gemini, ChatGPT, Claude, Perplexity',
    footer: 'Pick the right model for each job',
  },

  // === SOCIAL & GROWTH (6) ===
  {
    key: 'social-repurpose',
    label: '1 Idea → 4 Platforms',
    category: 'social',
    badge: 'CONTENT REPURPOSING ENGINE',
    title: '1 Build → 4 Platforms',
    nodes: 'LinkedIn, X, Instagram, Substack',
    footer: 'Create once, distribute everywhere',
  },
  {
    key: 'timeline',
    label: '60-Second AI Build Timeline',
    category: 'social',
    badge: '60-SECOND WORKFLOW',
    title: 'From Idea to Live Link',
    nodes: '1-Line Spec, Antigravity, Auto-Check, Vercel',
    footer: "Comment 'ANTIGRAVITY' for the playbook",
  },
  {
    key: 'stat-flip',
    label: '3-Card Viral Hook Cascade',
    category: 'social',
    badge: 'NO AI SLOP RULES',
    title: 'Make AI Output Look Human',
    nodes: 'Cut Vague Buzzwords, Lock Exact Constraints, Show Real Screen Proof, Save for your next post',
    footer: 'Simple rules beat generic prompts',
  },
  {
    key: 'lead-magnet-flywheel',
    label: 'Viral DM Lead-Magnet Flywheel',
    category: 'social',
    badge: 'CREATOR GROWTH LOOP',
    title: 'Turn Views Into Warm Leads',
    nodes: 'LinkedIn, X, Substack, WhatsApp',
    footer: 'One keyword post compounds every week',
  },
  {
    key: 'carousel-hook',
    label: 'Kinetic Big-Word Hook Slam',
    category: 'social',
    badge: 'SCROLL-STOPPER MOTION',
    title: 'Read This Before Posting',
    nodes: 'Ship Real Demos, Skip Fake Hype, Use Clean Logos, Loop It Under 5MB',
    footer: 'Upload on LinkedIn via Photo button',
  },
  {
    key: 'notification-stack',
    label: 'Live Lead Notification Stack',
    category: 'social',
    badge: 'REAL-TIME SIGNALS',
    title: 'When Systems Work Quietly',
    nodes: 'LinkedIn, Google Sheets, Gmail, WhatsApp',
    footer: 'Every lead captured automatically',
  },
  {
    key: 'roadmap-ladder',
    label: '4-Step Skill / Growth Ladder',
    category: 'social',
    badge: 'BUILDER PROGRESSION',
    title: 'From Learner to Live Portfolio',
    nodes: 'VS Code, GitHub, Vercel, LinkedIn',
    footer: 'Ship real URLs people can click',
  },

  // === DEV & SYSTEMS (3) ===
  {
    key: 'git-deploy',
    label: 'Code → Build → Live Deploy Rail',
    category: 'dev',
    badge: 'SHIPPING PIPELINE',
    title: 'Push Once, Live Worldwide',
    nodes: 'VS Code, GitHub, Vercel, Cloudflare',
    footer: 'Sub-second global deploys for $0',
  },
  {
    key: 'zero-db-stack',
    label: 'Zero-Database Production Stack',
    category: 'dev',
    badge: 'ZERO-DB ARCHITECTURE',
    title: 'Fast Sites, $0 Database Bills',
    nodes: 'Next.js, Google Sheets, Resend, Cloudflare',
    footer: 'Clean static speed + instant forms',
  },
  {
    key: 'webhook-bridge',
    label: 'Dual-Lane Webhook Bridge',
    category: 'dev',
    badge: 'WORKFLOW AUTOMATION',
    title: 'Connect Apps Without Fees',
    nodes: 'n8n, Make, Google Sheets, Brevo',
    footer: 'Trigger → Process → Deliver cleanly',
  },

  // === COMPARE & DATA (3) ===
  {
    key: 'compare',
    label: 'Before vs. After Impact Bars',
    category: 'compare',
    badge: 'BEFORE VS AFTER',
    title: '1 Prompt vs. 1 Real System',
    nodes: 'Manual Replies, AI Auto-Reply, Static Post, Coded Motion GIF',
    footer: 'Built in code, zero AI video credits',
  },
  {
    key: 'prompt-upgrade',
    label: 'Lazy Prompt → Pro Prompt Split',
    category: 'compare',
    badge: 'PROMPT UPGRADE',
    title: 'Stop Writing Lazy Prompts',
    nodes: 'Build me a cool site, Goal + Real Audience, Exact Design Rules, Output Format & Limits',
    footer: "Comment 'UNVIBE' for all 11 rules",
  },
  {
    key: 'cost-stack',
    label: 'Subscription Killer ($0 vs Paid)',
    category: 'compare',
    badge: 'COST BREAKDOWN',
    title: 'Swap Paid SaaS for Free Tools',
    nodes: 'Zapier → n8n, Mailchimp → Brevo, Loom → OpenScreen, Paid CRM → Google Sheets',
    footer: 'Save $100+/mo while shipping faster',
  },
]

export const PRESETS = Object.fromEntries(TEMPLATES.map((t) => [t.key, t])) as Record<
  TemplateKey,
  TemplateMeta
>

export const CATEGORIES: { key: TemplateCategory; label: string }[] = [
  { key: 'all', label: `All (${TEMPLATES.length})` },
  { key: 'ai', label: `AI & Agents (${TEMPLATES.filter((t) => t.category === 'ai').length})` },
  { key: 'seo', label: `SEO & AEO (${TEMPLATES.filter((t) => t.category === 'seo').length})` },
  { key: 'social', label: `Social (${TEMPLATES.filter((t) => t.category === 'social').length})` },
  { key: 'dev', label: `Dev (${TEMPLATES.filter((t) => t.category === 'dev').length})` },
  { key: 'compare', label: `Compare (${TEMPLATES.filter((t) => t.category === 'compare').length})` },
]
