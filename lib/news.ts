export interface NewsAuthor {
  name: string
  role: string
  avatar: string
}

export interface NewsArticle {
  slug: string
  title: string
  headlineSummary: string
  paragraphs: string[]
  category:
    | 'Fintech & Banking'
    | 'Startups & Funding'
    | 'AI & Innovation'
    | 'Policy & Telecom'
    | 'Big Tech'
  publishedAt: string
  readTime: string
  author: NewsAuthor
  coverImage: string
  sourceUrl?: string
  breaking?: boolean
  trending?: boolean
  tags: string[]
  keyTakeaways: string[]
}

export const newsCategories = [
  'All News',
  'Fintech & Banking',
  'Startups & Funding',
  'AI & Innovation',
  'Policy & Telecom',
  'Big Tech',
] as const

export type NewsCategory = (typeof newsCategories)[number]

export const defaultNewsAuthor: NewsAuthor = {
  name: 'Marvellous Adepoju',
  role: 'Tech & Infrastructure Editor, Marvel Develops',
  avatar: '/founder.jpg',
}

export const newsArticles: NewsArticle[] = [
  {
    slug: 'moniepoint-achieves-unicorn-status-110m-series-c',
    title: 'Moniepoint Achieves Unicorn Status as Valuation Hits $1 Billion in $110M Series C Funding',
    headlineSummary:
      'Nigerian business banking and payments leader Moniepoint has officially reached unicorn status following a $110 million Series C funding round led by Development Partners International.',
    category: 'Fintech & Banking',
    publishedAt: '2026-11-04T08:30:00Z',
    readTime: '3 min read',
    breaking: true,
    trending: true,
    coverImage: '/blog/editorial-automated-invoicing.svg',
    tags: ['Moniepoint', 'Fintech', 'Unicorn', 'Venture Capital', 'African Tech'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Valuation officially crosses $1 Billion, cementing Moniepoint as Nigeria’s newest tech unicorn.',
      'Round led by DPI with participation from Google’s Africa Investment Fund and Verod Capital.',
      'Funds earmarked for Pan-African expansion into Kenya and retail consumer banking tools.',
    ],
    paragraphs: [
      'In a major milestone for the African technology ecosystem, Moniepoint Inc. has officially crossed the $1 billion valuation mark after securing $110 million in fresh equity financing. The Series C round was spearheaded by Development Partners International (DPI) through its African Development Partners III fund, with participation from new global investors including Google’s Africa Investment Fund and Lightrock.',
      'Originally launched in 2015 as TeamApt providing backend infrastructure for commercial banks, Moniepoint pivoted to agent banking and merchant point-of-sale terminals in 2019. Today, the platform processes over 800 million transactions monthly worth in excess of $17 billion for more than 10 million business and consumer accounts across Nigeria.',
      'According to company executives, the newly secured capital will accelerate Moniepoint’s planned geographical expansion across East and West Africa, while funding enhanced digital credit products, working capital loans, and foreign exchange rails for cross-border African traders.',
    ],
  },
  {
    slug: 'starlink-rolls-out-affordable-mini-kits-across-nigeria',
    title: 'Starlink Introduces Compact "Mini" Hardware & Revised Data Plans in Nigeria',
    headlineSummary:
      'SpaceX’s Starlink has begun shipping its portable Starlink Mini hardware in Nigeria, offering lower upfront kit costs and backpack portability for remote tech workers and travelers.',
    category: 'Policy & Telecom',
    publishedAt: '2026-11-03T14:15:00Z',
    readTime: '4 min read',
    breaking: false,
    trending: true,
    coverImage: '/blog/editorial-client-portals.svg',
    tags: ['Starlink', 'SpaceX', 'Satellite Internet', 'Remote Work', 'Nigeria Telecom'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Starlink Mini hardware fits in a backpack and consumes under 35 Watts of power.',
      'Can be powered via USB-C PD power banks or small inverters for field engineering.',
      'Provides download speeds between 75 Mbps and 150 Mbps nationwide.',
    ],
    paragraphs: [
      'SpaceX has expanded its satellite internet catalog in Nigeria with the official rollout of the Starlink Mini dish. Designed for extreme portability, the new dish features an integrated Wi-Fi router directly built into the back of the antenna, weighing less than 1.5 kilograms.',
      'The compact hardware requires just 25 to 40 Watts of power, allowing software developers, remote agencies, and field logistics crews to operate high-speed satellite internet directly from a 100W USB-C portable power bank or small solar inverter during electrical blackouts.',
      'Despite economic currency adjustments, demand for satellite internet continues to surge across Nigerian secondary hubs like Ibadan, Akure, and Enugu where terrestrial fiber broadband remains largely unavailable.',
    ],
  },
  {
    slug: 'cbn-mandates-bvn-nin-linkage-pos-terminals',
    title: 'CBN Enforces Strict Digital Identity & Biometric Linkage for All POS Terminals',
    headlineSummary:
      'The Central Bank of Nigeria has mandated that all physical and virtual point-of-sale merchants complete automated BVN and NIN biometric verification to operate.',
    category: 'Policy & Telecom',
    publishedAt: '2026-11-02T11:00:00Z',
    readTime: '3 min read',
    breaking: false,
    trending: false,
    coverImage: '/blog/editorial-automated-invoicing.svg',
    tags: ['CBN', 'Fintech Compliance', 'POS Terminals', 'Identity Verification', 'Banking Regulations'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'All merchant aggregator terminals must be tied to verified Bank Verification Numbers.',
      'Unlinked merchant terminals face automated deactivation by interbank switches.',
      'Goal is to curb unauthorized card-skimming operations and untraceable cash-out syndicates.',
    ],
    paragraphs: [
      'In an aggressive move to tighten financial security across the nation’s 2.5 million agency banking terminals, the Central Bank of Nigeria (CBN) has instructed payment aggregators to immediately enforce biometric identification across all operational hardware.',
      'Under the new framework developed in partnership with NIBSS, every terminal must be digitally mapped to a verified CAC registration number or personal BVN. Interbank switches will automatically reject transaction batches originating from non-compliant devices.',
      'Fintech operators report that compliance rates have crossed 85% as operators race to integrate automated identity verification APIs into their merchant dashboards.',
    ],
  },
  {
    slug: 'paystack-enhances-virtual-accounts-api-faster-webhooks',
    title: 'Paystack Upgrades Dedicated Virtual Accounts API with Sub-Second Webhook Dispatch',
    headlineSummary:
      'Paystack has deployed a major upgrade to its dedicated customer bank transfer rail, delivering checkout webhook delivery times of under 800 milliseconds.',
    category: 'Fintech & Banking',
    publishedAt: '2026-10-31T09:45:00Z',
    readTime: '3 min read',
    breaking: false,
    trending: true,
    coverImage: '/blog/editorial-automated-invoicing.svg',
    tags: ['Paystack', 'APIs', 'Virtual Accounts', 'Webhooks', 'eCommerce'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Webhook callback latency dropped from 3.2 seconds to under 800 milliseconds.',
      'Dynamic virtual account numbers now supported across Wema, Titan, and Providus rails.',
      'Greatly reduces payment drop-offs on mobile web checkouts across Nigeria.',
    ],
    paragraphs: [
      'Stripe-owned fintech heavyweight Paystack has released an optimized architecture for its Dedicated Virtual Accounts (DVA) endpoint, enabling instant real-time bank transfer confirmation for online software applications and digital merchants.',
      'Bank transfer has surpassed card payments as the most popular online checkout method in Nigeria due to its high reliability. Paystack’s new infrastructure routes incoming transfers through multi-switch redundant pipes, ensuring instant order processing even during peak holiday shopping surges.',
      'Software developers can access the upgraded endpoints immediately with zero code changes required on existing webhook integrations.',
    ],
  },
  {
    slug: 'nigerian-ai-startups-train-indigenous-language-models',
    title: 'Nigerian AI Labs Train Local Language Models for Yoruba, Hausa & Pidgin Business Support',
    headlineSummary:
      'Engineering teams across Lagos and Abuja are releasing open-weight language models tuned on regional dialects to power local customer care bots and voice assistants.',
    category: 'AI & Innovation',
    publishedAt: '2026-10-29T16:20:00Z',
    readTime: '4 min read',
    breaking: false,
    trending: true,
    coverImage: '/blog/editorial-5-automations.svg',
    tags: ['AI Models', 'Indigenous Languages', 'NLP', 'Machine Learning', 'African AI'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Trained on over 100,000 hours of conversational Pidgin, Yoruba, and Hausa audio.',
      'Designed to handle customer care queries for micro-traders, banks, and utility providers.',
      'Reduces misunderstanding rates by 60% compared to generic Silicon Valley models.',
    ],
    paragraphs: [
      'A coalition of Nigerian artificial intelligence researchers and private software labs has unveiled a suite of domain-adapted language models specifically trained on West African dialects and code-switching conversational styles.',
      'While global foundation models frequently stumble on Nigerian colloquialisms and mixed Pidgin-English phrases, these specialized models understand nuances like *"Abeg I need to track my order wey I pay for yesterday"* with near-perfect sentiment accuracy.',
      'Pilot implementations across healthcare hotlines and commercial microfinance apps demonstrate significant increases in user task completion among non-English native speakers.',
    ],
  },
  {
    slug: 'cac-upgrades-digital-portal-instant-qr-certificates',
    title: 'CAC Deploys Instant QR-Code Incorporation Certificates on Upgraded Portal',
    headlineSummary:
      'The Corporate Affairs Commission has introduced digitized status reports and certificates with tamper-proof cryptographic QR codes for immediate verification.',
    category: 'Startups & Funding',
    publishedAt: '2026-10-27T10:10:00Z',
    readTime: '3 min read',
    breaking: false,
    trending: false,
    coverImage: '/blog/cover-software-costs-2026.jpg',
    tags: ['CAC', 'Business Registration', 'Government Tech', 'Compliance', 'Digital Governance'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'New certificates feature encrypted QR codes verifiable by commercial banks in seconds.',
      'Eliminates the multi-week wait for physical registration document collections.',
      'Reduces corporate bank account opening turnaround from 14 days to under 48 hours.',
    ],
    paragraphs: [
      'In a major upgrade to government digital services, Nigeria’s Corporate Affairs Commission (CAC) has decommissioned legacy paper certificate dispatch in favor of cryptographically secured digital documents.',
      'Founders incorporating Limited Liability companies or Business Names can now download their certified status reports immediately upon registrar approval. Commercial banks and payment gateways can scan the embedded QR code to verify incorporation legitimacy directly against CAC central servers.',
      'The initiative has been widely commended by the startup community for removing unnecessary legal friction during early company formation.',
    ],
  },
  {
    slug: 'lagos-digitizes-commercial-logistics-riders-unified-qr-badge',
    title: 'Lagos State Ministry of Transport Launches Unified Digital Barcode Permitting for Couriers',
    headlineSummary:
      'A new digital regulatory platform assigns unique QR credentials to dispatch motorcycles, preventing multiple local government revenue harassment stops.',
    category: 'Startups & Funding',
    publishedAt: '2026-10-24T13:30:00Z',
    readTime: '4 min read',
    breaking: false,
    trending: false,
    coverImage: '/blog/cover-operations-platform.jpg',
    tags: ['Lagos Logistics', 'Dispatch Riders', 'Transport Tech', 'Smart Cities', 'Delivery'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Single digital barcode consolidates state and local government delivery permits.',
      'Traffic enforcement officers scan credentials via smartphone in under 5 seconds.',
      'Reduces dispatch rider transit delays by over 40% across major commercial corridors.',
    ],
    paragraphs: [
      'The Lagos State Ministry of Transportation, in collaboration with licensed courier associations, has officially rolled out the Unified Digital Logistics Badge across all registered dispatch delivery motorcycles.',
      'Previously, dispatch operators faced frequent stops by local council revenue agents demanding contradictory paper stickers. The new cloud-backed platform consolidates all regulatory permits into a single weatherproof barcode attached to the motorcycle windshield.',
      'Logistics platform operators report that average delivery turnaround times between the Lagos Island and Mainland corridors have improved markedly following the enforcement of digital roadside scanning.',
    ],
  },
  {
    slug: 'cloud-giants-expand-local-currency-billing-nigeria',
    title: 'Global Cloud & Developer Platforms Expand Local Currency Billing Options in Africa',
    headlineSummary:
      'Major developer infrastructure providers are rolling out localized Naira payment processing to shield technology agencies against foreign exchange volatility.',
    category: 'Big Tech',
    publishedAt: '2026-10-20T15:00:00Z',
    readTime: '4 min read',
    breaking: false,
    trending: true,
    coverImage: '/blog/cover-custom-vs-saas.jpg',
    tags: ['Cloud Infrastructure', 'Billing', 'SaaS', 'FX Rates', 'Developers'],
    author: defaultNewsAuthor,
    keyTakeaways: [
      'Developers can pay for compute instances and API credits directly in Naira.',
      'Eliminates the monthly $20 to $100 spending caps on local debit cards.',
      'Supported via partnerships with local fintech switches and card processors.',
    ],
    paragraphs: [
      'In response to persistent foreign currency card limits that have frustrated African software developers, leading global developer platforms and hosting providers have partnered with local payment switches to accept domestic debit card settlements directly.',
      'Historically, Nigerian tech companies had to source virtual dollar cards or offshore corporate accounts to pay monthly cloud bills. The shift towards transparent local pricing removes significant operational friction for high-growth digital agencies and startups.',
      'Industry analysts predict that additional global enterprise SaaS vendors will introduce local payment options over the coming quarters to capture expanding developer market share.',
    ],
  },
]

export function getAllNews(): NewsArticle[] {
  return [...newsArticles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getBreakingNews(): NewsArticle[] {
  return getAllNews().filter((n) => n.breaking)
}

export function getTrendingNews(): NewsArticle[] {
  return getAllNews().filter((n) => n.trending)
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((n) => n.slug === slug)
}

export function getRelatedNews(currentSlug: string, limit = 3): NewsArticle[] {
  const current = getNewsBySlug(currentSlug)
  if (!current) return []
  return getAllNews()
    .filter((n) => n.slug !== currentSlug)
    .sort((a, b) => (a.category === current.category ? -1 : 1))
    .slice(0, limit)
}
