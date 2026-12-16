 export type BespokeVisualKind = 'carousel' | 'single'

export interface BespokeVisualItem {
  id: string
  kind: BespokeVisualKind
  title: string
  category: 'Websites & Speed' | 'Automations & AI' | 'Business Systems' | 'Plain-English Tech'
  styleNote: string
  slides: string[]
  caption: string
  hashtags: string
}

export const bespokeVisualsBank: BespokeVisualItem[] = [
  // ==========================================
  // 5 BESPOKE 5-SLIDE CAROUSELS (25 PNGs)
  // ==========================================
  {
    id: 'bp-c1-five-second-test',
    kind: 'carousel',
    title: '4 Seconds — Why Visitors Leave a Website Fast',
    category: 'Websites & Speed',
    styleNote: 'Nano Banana studio photography + Source Serif 4 editorial',
    slides: [
      '/content-vault/carousels/01-five-second-website-test/slide-01.png',
      '/content-vault/carousels/01-five-second-website-test/slide-02.png',
      '/content-vault/carousels/01-five-second-website-test/slide-03.png',
      '/content-vault/carousels/01-five-second-website-test/slide-04.png',
      '/content-vault/carousels/01-five-second-website-test/slide-05.png',
    ],
    caption:
      'Most websites do not lose visitors because the offer is bad. They lose them in the first 4 seconds because the page loads slowly on mobile data, hides what the business actually does, or buries the next step.\n\nTurn off Wi-Fi tonight and open your own link on 4G. See what a cold buyer actually experiences.\n\nIf you want an honest look at what to fix first, send me a DM or visit marveldevelops.com.',
    hashtags: '#webdesign #smallbusiness #conversion #websitespeed #marveldevelops',
  },
  {
    id: 'bp-c2-ask-before-paying-dev',
    kind: 'carousel',
    title: 'Before You Pay Any Developer (Including Me), Ask These 4 Questions',
    category: 'Websites & Speed',
    styleNote: 'Swiss editorial newsprint + cobalt serif',
    slides: [
      '/content-vault/carousels/02-ask-before-paying-dev/slide-01.png',
      '/content-vault/carousels/02-ask-before-paying-dev/slide-02.png',
      '/content-vault/carousels/02-ask-before-paying-dev/slide-03.png',
      '/content-vault/carousels/02-ask-before-paying-dev/slide-04.png',
      '/content-vault/carousels/02-ask-before-paying-dev/slide-05.png',
    ],
    caption:
      'You do not need to understand code to protect your budget when hiring a developer.\n\nAsk 4 simple questions before paying a deposit:\n1. Will I own my domain and full source code?\n2. Will it load fast on normal mobile data?\n3. What is the exact fixed price and delivery date?\n4. What happens for 30 days after launch?\n\nGood developers love clear expectations. Save this before your next project.',
    hashtags: '#businessowners #webdevelopment #hiringtips #software #marveldevelops',
  },
  {
    id: 'bp-c3-one-page-vs-ten-page',
    kind: 'carousel',
    title: 'How a 1-Page Website Outsells a Cluttered 10-Page Site',
    category: 'Websites & Speed',
    styleNote: 'Deep navy & crisp white conversion architecture',
    slides: [
      '/content-vault/carousels/03-one-page-vs-ten-page/slide-01.png',
      '/content-vault/carousels/03-one-page-vs-ten-page/slide-02.png',
      '/content-vault/carousels/03-one-page-vs-ten-page/slide-03.png',
      '/content-vault/carousels/03-one-page-vs-ten-page/slide-04.png',
      '/content-vault/carousels/03-one-page-vs-ten-page/slide-05.png',
    ],
    caption:
      'More pages do not automatically mean more trust. Often they just give a busy buyer 10 ways to get lost and close the tab.\n\nA sharp 1-page site with one plain-English promise, real proof, a simple process, and one obvious button launches faster and converts cold traffic cleaner.\n\nClarity converts. Clutter costs leads.',
    hashtags: '#landingpage #webdesign #marketingtips #digitalbusiness #marveldevelops',
  },
  {
    id: 'bp-c4-ai-wont-replace-automations-will',
    kind: 'carousel',
    title: "AI Won't Replace Your Business — Simple Automations Will Outrun You",
    category: 'Automations & AI',
    styleNote: 'High-contrast obsidian + signal amber (2027 edition)',
    slides: [
      '/content-vault/carousels/04-ai-wont-replace-automations-will/slide-01.png',
      '/content-vault/carousels/04-ai-wont-replace-automations-will/slide-02.png',
      '/content-vault/carousels/04-ai-wont-replace-automations-will/slide-03.png',
      '/content-vault/carousels/04-ai-wont-replace-automations-will/slide-04.png',
      '/content-vault/carousels/04-ai-wont-replace-automations-will/slide-05.png',
    ],
    caption:
      'Forget the sci-fi AI hype for a second.\n\nThe real advantage in 2027 belongs to small businesses using boring, reliable automations:\n- Replying to every inquiry in under 60 seconds\n- Sending onboarding details without copy-pasting\n- Following up automatically so warm leads never go cold\n\nPick the one task you hate repeating daily and automate that first.',
    hashtags: '#automation #ai #smallbusiness #workflows #n8n #marveldevelops',
  },
  {
    id: 'bp-c5-tech-terms-plain-english',
    kind: 'carousel',
    title: "Tech Terms Explained Like You're a Normal Human",
    category: 'Plain-English Tech',
    styleNote: 'Forest emerald & tactile index card editorial',
    slides: [
      '/content-vault/carousels/05-tech-terms-plain-english/slide-01.png',
      '/content-vault/carousels/05-tech-terms-plain-english/slide-02.png',
      '/content-vault/carousels/05-tech-terms-plain-english/slide-03.png',
      '/content-vault/carousels/05-tech-terms-plain-english/slide-04.png',
      '/content-vault/carousels/05-tech-terms-plain-english/slide-05.png',
    ],
    caption:
      'Developers love making simple concepts sound complicated. Here are 4 tech terms in plain English:\n\n- Domain = your street address; Hosting = the building\n- Paid Ads = renting a billboard; SEO = owning a storefront\n- API = a waiter carrying orders between two apps automatically\n\nIf someone cannot explain what you are paying for in plain English, pause before paying.',
    hashtags: '#techsimplified #businessowners #seo #websites #marveldevelops',
  },

  // ==========================================
  // 12 BESPOKE 1-IMAGE POSTS (12 PNGs)
  // ==========================================
  {
    id: 'bp-s01-speed-9s-vs-3s',
    kind: 'single',
    title: '9s vs. 3s — They Never Even Saw Your Offer',
    category: 'Websites & Speed',
    styleNote: 'Dark Swiss poster with red/sky kinetic metrics',
    slides: ['/content-vault/singles/01-website-speed-9s-vs-3s.png'],
    caption:
      'If your website takes 9 seconds to load on normal phone data, cold visitors are already gone by second 3.\n\nThey did not reject your product or your price. They never even saw your headline.\n\nSpeed is trust.',
    hashtags: '#websitespeed #mobilefirst #webdesign #marveldevelops',
  },
  {
    id: 'bp-s02-whatsapp-chaos-vs-link',
    kind: 'single',
    title: 'Scattered WhatsApp Chats vs. One Clean Link',
    category: 'Business Systems',
    styleNote: 'Clean 2-column Before/After comparison diagram',
    slides: ['/content-vault/singles/02-whatsapp-chaos-vs-booking-link.png'],
    caption:
      'WhatsApp is great for closing a real conversation. It is terrible as your entire order, pricing, and tracking system.\n\nOne clean booking or request link stops you from typing the same price list 30 times a day and keeps every lead organized.',
    hashtags: '#businesssystems #whatsappbusiness #automation #marveldevelops',
  },
  {
    id: 'bp-s03-seo-vs-ai-search-2027',
    kind: 'single',
    title: 'How Buyers Find You in 2027: Google vs. AI Search',
    category: 'Plain-English Tech',
    styleNote: '2-panel editorial split (Cool Slate vs. Cobalt)',
    slides: ['/content-vault/singles/03-seo-vs-ai-search-2027.png'],
    caption:
      'Google did not disappear — AI assistants like ChatGPT and Perplexity just became the second front door.\n\nIn 2027, clear plain-English websites with real FAQs and fast mobile pages win both Google links and AI recommendations.',
    hashtags: '#seo #aisearch #geo #digitalmarketing #2027 #marveldevelops',
  },
  {
    id: 'bp-s04-60-second-phone-test',
    kind: 'single',
    title: 'The 60-Second Phone Test (5-Point Mobile Audit)',
    category: 'Websites & Speed',
    styleNote: 'Deep emerald & crisp ivory printed checklist',
    slides: ['/content-vault/singles/04-60-second-phone-test.png'],
    caption:
      'Open your own website on mobile data (not Wi-Fi) right now and run these 5 checks in 60 seconds.\n\nSave this card and test your site before spending money on ads.',
    hashtags: '#websiteaudit #mobileux #smallbusiness #marveldevelops',
  },
  {
    id: 'bp-s05-pretty-vs-clear',
    kind: 'single',
    title: 'Pretty Websites vs. Clear Websites',
    category: 'Websites & Speed',
    styleNote: 'Brutalist black-and-white Swiss typographic poster',
    slides: ['/content-vault/singles/05-pretty-vs-clear-websites.png'],
    caption:
      'Fancy animations never save a confusing offer.\n\nTell a stranger what you do, who it helps, and what button to tap next — in plain English. Clear websites beat pretty websites every time.',
    hashtags: '#copywriting #webdesign #conversion #marveldevelops',
  },
  {
    id: 'bp-s06-stop-buying-ai-tools',
    kind: 'single',
    title: "Stop Buying AI Tools You Don't Have a Workflow For",
    category: 'Automations & AI',
    styleNote: 'Editorial crimson & warm ivory quote card',
    slides: ['/content-vault/singles/06-stop-buying-ai-tools.png'],
    caption:
      'Paying for 5 shiny AI subscriptions will not save you time if your daily workflow is still scattered.\n\nFix one repetitive bottleneck first, then connect the simplest tool that runs it automatically.',
    hashtags: '#aitools #productivity #automation #marveldevelops',
  },
  {
    id: 'bp-s07-dont-automate-a-mess',
    kind: 'single',
    title: "Don't Automate a Mess — Simplify It First",
    category: 'Automations & AI',
    styleNote: 'Dark slate systems blueprint comparison',
    slides: ['/content-vault/singles/07-dont-automate-a-mess.png'],
    caption:
      'Connecting 7 messy spreadsheets and scattered DMs does not fix operations — it just makes chaos happen faster.\n\nCut the extra steps down to one clean intake form, then automate the replies and alerts.',
    hashtags: '#systems #automation #operations #marveldevelops',
  },
  {
    id: 'bp-s08-competitors-reply-faster',
    kind: 'single',
    title: "Your Competitors Aren't Smarter — They Just Reply Faster",
    category: 'Business Systems',
    styleNote: 'Full-bleed cobalt high-impact editorial poster',
    slides: ['/content-vault/singles/08-competitors-reply-faster.png'],
    caption:
      'When a buyer asks for a quote and waits 14 hours for a reply, they usually pay whoever responded cleanly in 2 minutes.\n\nAn instant auto-reply with next steps + a booking link fixes this overnight.',
    hashtags: '#sales #leadresponse #automation #businessgrowth #marveldevelops',
  },
  {
    id: 'bp-s09-laptop-only-website',
    kind: 'single',
    title: "If Your Website Only Looks Good on Your Laptop, It's Broken",
    category: 'Websites & Speed',
    styleNote: 'Desktop vs. real-buyer mobile frame graphic',
    slides: ['/content-vault/singles/09-laptop-only-website-is-broken.png'],
    caption:
      'Most business owners approve their website on a laptop screen — while 80%+ of their buyers tap the link on a phone from Instagram, WhatsApp, or LinkedIn.\n\nAlways design and test for one thumb first.',
    hashtags: '#mobilefirst #webdesign #ux #marveldevelops',
  },
  {
    id: 'bp-s10-bad-vs-clear-hero',
    kind: 'single',
    title: 'Homepage Teardown: Vague Buzzwords vs. Clear Promise',
    category: 'Websites & Speed',
    styleNote: 'Dark annotated UI teardown card (Red vs. Green)',
    slides: ['/content-vault/singles/10-bad-vs-clear-hero-headline.png'],
    caption:
      '“We deliver innovative, world-class solutions” tells a stranger nothing.\n\nRewrite your top line so anyone knows what you fix, who you help, and what to click in 4 seconds.',
    hashtags: '#homepage #copywriting #webdesign #marveldevelops',
  },
  {
    id: 'bp-s11-behind-1-click-automation',
    kind: 'single',
    title: 'What Actually Happens Behind a 1-Click Automation',
    category: 'Automations & AI',
    styleNote: 'Clean 4-step architectural flow diagram',
    slides: ['/content-vault/singles/11-behind-a-1-click-automation.png'],
    caption:
      'Zero sci-fi magic. Just 4 simple steps running automatically in under 5 seconds:\n1. Customer submits form\n2. AI summarizes & tags the lead\n3. Instant confirmation + booking link sent\n4. Clean alert lands on your phone.',
    hashtags: '#n8n #automation #workflows #aiagents #marveldevelops',
  },
  {
    id: 'bp-s12-ai-vs-working-form',
    kind: 'single',
    title: 'Everyone Wants "AI Integration" Until They Fix Their Contact Form',
    category: 'Plain-English Tech',
    styleNote: 'Obsidian & signal gold developer-humor card',
    slides: ['/content-vault/singles/12-ai-integration-vs-working-form.png'],
    caption:
      'Unpopular tech opinion: half the businesses asking for complex AI agents just need a fast website, a clear offer, and a contact form that actually sends instant alerts.\n\nNail the basics first, then layer AI on top.',
    hashtags: '#techhumor #ai #webdevelopment #startups #marveldevelops',
  },
]
