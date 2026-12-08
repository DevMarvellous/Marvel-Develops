 // ============================================================================
// MARVEL DEVELOPS — AUTHORITY CONTENT BANK
//
// Structured international content bank for Instagram, LinkedIn, X, TikTok,
// and short-form video. Powers /admin/content (Mobile Content Vault).
// ============================================================================

import type { CarouselTemplate, CarouselVisualEdition, SlideVisual } from './carousel-svg'
import { contentBankBatch3a } from './content-bank-batch3a'
import { contentBankBatch3b } from './content-bank-batch3b'

export type ContentPillar =
  | 'Websites & Sales'
  | 'SEO & AI Search'
  | 'Automation'
  | 'Digital Marketing'
  | 'Business Leverage'
  | 'Tech & Reports'
  | 'Builder Mindset'

export interface CarouselSlide {
  kind: 'cover' | 'point' | 'comparison' | 'checklist' | 'cta'
  theme?: 'dark' | 'light'
  eyebrow?: string
  headline: string
  highlight?: string
  body?: string
  bullets?: string[]
  stat?: { value: string; label: string }
  actionTag?: string
  visual?: SlideVisual
  accent?: 'blue' | 'gold' | 'emerald'
}

export interface ContentPost {
  id: string
  batch: string
  pillar: ContentPillar
  title: string
  hookType: string
  defaultTemplate?: CarouselTemplate
  visualEdition?: CarouselVisualEdition
  canvaEditUrl?: string
  slides: CarouselSlide[]
  instagramCaption: string
  linkedinPost: string
  linkedinFirstComment: string
  xPost: string
  videoScript: string
}

export const contentPillars: ('All' | ContentPillar)[] = [
  'All',
  'Websites & Sales',
  'SEO & AI Search',
  'Automation',
  'Digital Marketing',
  'Business Leverage',
  'Tech & Reports',
  'Builder Mindset',
]

export const contentBank: ContentPost[] = [
  {
    id: 'pretty-websites-lose-clients',
    batch: 'Batch 01',
    pillar: 'Websites & Sales',
    title: 'Why Pretty Websites Lose Paying Clients in 5 Seconds',
    hookType: 'Contrarian / Website Sales',
    defaultTemplate: 'editorial',
    visualEdition: 'editorial-v2',
    canvaEditUrl: 'https://canva.link/2i5oknnh5hfzler',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'WEBSITE CONVERSION',
        headline: 'Why Pretty Websites Lose Paying Clients in 5 Seconds.',
        highlight: 'Lose Paying Clients',
        body: 'Most business homepages look like art galleries and convert like empty storefronts.',
        visual: {
          type: 'cover-hero',
          variant: 'funnel',
          badge: '5-SECOND CONVERSION AUDIT',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'MISTAKE 01',
        headline: 'Vague Clever Headlines',
        highlight: 'Clever Headlines',
        body: '"Empowering Digital Synergy for Tomorrow" tells a busy buyer zero useful information.',
        bullets: [
          'State exactly what you build or solve in under 10 words.',
          'Name who you help right in the subheadline.',
          'Clarity beats cleverness on every split test.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'MISTAKE 02',
        headline: 'Too Many Competing Buttons',
        highlight: 'Competing Buttons',
        body: '6 navbar links and 3 hero buttons force hesitation — stick to 1 clear button.',
        visual: {
          type: 'browser',
          url: 'yourcompany.com',
          mode: 'leaky',
          caption: 'Every top-bar link competes against your main action button',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'MISTAKE 03',
        headline: 'Zero Proof Above the Fold',
        highlight: 'Above the Fold',
        body: 'Buyers spending $3,000+ scan for evidence before scrolling.',
        bullets: [
          'Show concrete outcomes (hours saved, calls cut, speed gained).',
          'Put recognizable metrics or client results near the top.',
          'Cut generic adjectives like "best-in-class" or "world-leading".',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'MISTAKE 04',
        headline: 'Slow Mobile Load Times',
        highlight: 'Mobile Load Times',
        body: 'Target under 1.5 seconds on cellular — over 65% of business traffic is mobile.',
        visual: {
          type: 'bars',
          title: 'MOBILE VISITOR DROP-OFF BY LOAD SPEED',
          items: [
            { label: 'Under 1.5s (Fast Stack)', value: 18, display: 'Low Bounce', tone: 'success' },
            { label: '3.0s (Average Builder)', value: 52, display: '32% Exit', tone: 'accent' },
            { label: '5.0s+ (Heavy Template)', value: 88, display: '53%+ Lost', tone: 'danger' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'checklist',
        theme: 'light',
        eyebrow: 'SAVEABLE 5-SECOND TEST',
        headline: 'Pass This Audit Today',
        bullets: [
          'Can a stranger explain what you sell in 5 seconds?',
          'Is there one unmistakable main action button?',
          'Does your mobile page load under 1.5 seconds?',
          'Is there real proof right under your hero?',
        ],
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FREE 2-MINUTE AUDIT',
        headline: 'Score Your Website & Systems in 2 Minutes.',
        body: 'Take the free 15-Point Business Systems & Automation Audit — instant score + printable PDF.',
        stat: { value: 'marveldevelops.com/checklist', label: 'Save this post · Share with a founder' },
        accent: 'gold',
      },
    ],
    instagramCaption: `A pretty website that confuses buyers in 5 seconds costs more than an ugly website that converts.

Most business sites fail on the exact same 4 leaks:
1. Clever, vague hero headlines
2. Too many competing buttons
3. Zero concrete proof near the top
4. Slow mobile load speed

Swipe through Slide 6 to run the 5-Second Test on your own homepage today.

Want to score your full website + business automation stack in 2 minutes? Grab the free interactive checklist at marveldevelops.com/checklist (link in bio).

Save this for your next website refresh.

#webdesign #conversionrateoptimization #b2bmarketing #smallbusinessowner #webdevelopment`,
    linkedinPost: `Most business websites fail the 5-second test.

You spend thousands on sleek animations and trendy fonts, yet visitors leave without booking a call.

After auditing dozens of SMB websites, the leaks are almost always the same 4 things:

1. Clever headlines nobody understands ("Empowering Tomorrow's Solutions")
2. Too many competing links fighting for attention in the header
3. Proof buried at the bottom of the page instead of right below the hero
4. Heavy templates taking 4+ seconds to load on mobile

Swipe through this 7-slide breakdown to audit your homepage in under 2 minutes.

Which of these 4 mistakes do you see most often on business sites?`,
    linkedinFirstComment: `Here's the free 15-Point Website & Automation Audit Checklist mentioned on Slide 7 (instant score + printable PDF): https://marveldevelops.com/checklist`,
    xPost: `Your website loses paying business buyers in 5 seconds for 4 simple reasons:

1. Clever hero headline nobody can decode
2. 6 competing header links fighting your main button
3. Zero concrete proof above the fold
4. Slow 4-second mobile load speed

Fix those 4 before spending another dollar on ads.

Full 15-point audit checklist: marveldevelops.com/checklist`,
    videoScript: `HOOK (look straight at camera, slightly amused):
Be honest with me. Have you ever opened a business website, read the headline three times, and still had zero idea what they actually sell?

BODY (conversational, natural pace):
Because I see this almost every day. Someone pays good money for a nice website, and then the very first sentence on the screen says "Empowering innovative digital solutions for tomorrow."
Bro, what does that even mean? Do you sell bread? Do you fix roofs? Do you build software?

When a real customer taps your link, they are probably in traffic or half-watching TV. They give you five seconds.
If they have to think hard just to understand what you do, they are not going to investigate. They just close the tab and message your competitor whose page simply says "We deliver packages across Lagos in 3 hours."

So before you pay anyone to redesign your site, just fix three boring things:
Say what you sell in plain English. Put one obvious button on the screen instead of six. And test it on your own phone without Wi-Fi.

CLOSE (casual, zero cheese):
If you want to check your own site in two minutes, the free checklist is at marveldevelops.com/checklist.`,
  },
  {
    id: 'chatgpt-perplexity-ai-seo-2026',
    batch: 'Batch 01',
    pillar: 'SEO & AI Search',
    title: 'How to Make ChatGPT & Perplexity Recommend Your Business',
    hookType: 'Teardown / 2026 Shift',
    defaultTemplate: 'blueprint',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'AI SEARCH · 2026',
        headline: 'How to Make ChatGPT & Perplexity Recommend Your Business.',
        highlight: 'ChatGPT & Perplexity',
        body: 'Google rankings matter — yet buyers now ask AI who to hire before clicking a single link.',
        visual: {
          type: 'cover-hero',
          variant: 'orbital',
          badge: 'AI ENGINE DISCOVERY',
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 01 · CRAWLER ACCESS',
        headline: 'Check Your robots.txt Today',
        highlight: 'robots.txt',
        body: 'Many websites accidentally block AI search crawlers while allowing Google.',
        bullets: [
          'Explicitly allow Bingbot and OAI-SearchBot (powers ChatGPT Search).',
          'Allow PerplexityBot and ClaudeBot on public pages.',
          'Keep /admin and private routes cleanly blocked.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 02 · BING INDEXNOW',
        headline: 'Wire Up Bing IndexNow',
        highlight: 'Bing IndexNow',
        body: 'Notify Bing in seconds instead of waiting weeks for crawl bots.',
        visual: {
          type: 'flow',
          title: 'INSTANT AI SEARCH PIPELINE',
          steps: [
            { label: 'Publish Page', sub: 'Clean HTML' },
            { label: 'IndexNow API', sub: '< 1 sec ping', active: true },
            { label: 'Bing Index', sub: 'Minutes' },
            { label: 'AI Citations', sub: 'Eligible' },
          ],
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 03 · PUBLISH /llms.txt',
        headline: 'Add an /llms.txt Cheat-Sheet',
        highlight: '/llms.txt',
        body: 'Just like robots.txt guides search bots, /llms.txt gives AI engines a clean Markdown summary of your business.',
        bullets: [
          'State clearly who you are and who you serve.',
          'List your core services, best guides, and key links.',
          'Include verified contact details and social URLs.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 04 · STRUCTURED FAQ',
        headline: 'Add Structured FAQ Answers',
        highlight: 'FAQ Answers',
        body: 'AI engines love direct Question → Answer blocks they can verify and quote word-for-word.',
        bullets: [
          'Answer real buyer questions (cost, timeline, ownership, process).',
          'Add clean structured FAQ markup inside your page code.',
          'Keep every answer under 3 plain sentences.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 05 · ENTITY CONSISTENCY',
        headline: 'Match Your Positioning Everywhere',
        highlight: 'Positioning Everywhere',
        body: 'AI engines verify your domain against every public profile you own.',
        visual: {
          type: 'radar',
          centerLabel: 'YOUR DOMAIN',
          nodes: ['LinkedIn', 'X Profile', 'Bing Places', 'GitHub', 'Substack', '/llms.txt'],
        },
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'AI SEARCH READY',
        headline: 'Check Your Site for Google, Bing & AI Search.',
        highlight: 'Bing & AI Search',
        body: 'Save this 5-step blueprint and send it to whoever maintains your site.',
        actionTag: 'SAVE FOR YOUR NEXT SITE AUDIT',
        accent: 'emerald',
      },
    ],
    instagramCaption: `Buyers are no longer scrolling 10 pages of Google. They open ChatGPT, Perplexity, or Copilot and ask: "Who builds reliable custom software / websites for my industry?"

If your site is only set up for 2019 Google SEO, AI engines skip right over you.

Here is the exact 5-step AI Search checklist I ship on modern sites:
1. Welcome Bingbot, OAI-SearchBot & PerplexityBot in robots.txt
2. Connect Bing Webmaster Tools + IndexNow
3. Publish a clean /llms.txt file on your root domain
4. Add structured FAQ answers in your page code
5. Keep your bio, domain & services identical across LinkedIn, X, and Google Business Profile

Save this and send it to whoever manages your website.

Have you started tracking traffic coming from ChatGPT or Perplexity yet?

#seo #aiseo #chatgptsearch #webdevelopment #digitalmarketing`,
    linkedinPost: `90% of businesses still optimize ONLY for Google — and completely ignore how ChatGPT Search, Copilot, and Perplexity pick who to recommend.

Last week I rolled out a clean 5-part AI Search setup on my own site, and Bing indexed every route cleanly in minutes.

Here is the exact 5-step blueprint (swipe the slides to save it):

1. Open robots.txt to Bingbot, OAI-SearchBot, and PerplexityBot
2. Implement Bing IndexNow (ChatGPT Search relies heavily on Bing's index)
3. Publish /llms.txt — a plain Markdown directory of your services, guides, and links
4. Ship structured FAQ answers covering real buyer cost & timeline questions
5. Keep entity details consistent across LinkedIn, Google Business Profile, and your site

Are you already tracking traffic coming from ChatGPT and Perplexity in your analytics?`,
    linkedinFirstComment: `Here is a real example of Step 3 (/llms.txt) live in production if you want to inspect the Markdown structure: https://marveldevelops.com/llms.txt`,
    xPost: `90% of websites only optimize for Google and stay invisible on ChatGPT Search & Perplexity.

5 technical fixes that make AI engines cite your business:

1. Allow Bingbot + OAI-SearchBot + PerplexityBot in robots.txt
2. Wire up Bing IndexNow (instant indexing)
3. Ship /llms.txt on your root domain
4. Add structured FAQ markup in code
5. Trim thin AI filler blog posts

Send this to a founder or dev who needs it.`,
    videoScript: `HOOK (casual, leaning in):
Quick question: when was the last time you opened page two of Google? Probably 2019, right?

BODY (plain English, zero dev jargon):
Now half of us don't even click links anymore. We just open ChatGPT or Perplexity and type "Who is a good dentist near me?" or "Who builds custom websites for fashion brands?" and we call the two names it gives us.

Here is the crazy part: most good businesses don't show up in those answers at all. Not because they are bad at their job, but because their website barely explains what they do in clear sentences.

AI tools don't guess. They read your website like a very literal intern. If your homepage is just pretty pictures and vague slogans, ChatGPT skips right past you and recommends your louder competitor.

Put a plain FAQ on your homepage answering the exact questions customers ask you on WhatsApp, and write clearly about who you serve and where you operate.

CLOSE:
Go ask ChatGPT to recommend a business in your exact niche right now. If your name doesn't come up, you know what to fix this week.`,
  },
  {
    id: 'zapier-vs-self-hosted-n8n-math',
    batch: 'Batch 01',
    pillar: 'Automation',
    title: 'Why Small Businesses Pay $300/Mo for Zapier When $10/Mo Runs Unlimited Tasks',
    hookType: 'Hard Math Comparison',
    defaultTemplate: 'swiss',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'WORKFLOW AUTOMATION',
        headline: 'Why Businesses Pay $300/Mo for Zapier When $10/Mo Runs Unlimited Tasks.',
        highlight: '$10/Mo Runs Unlimited',
        body: 'Per-task billing quietly taxes you every time your order volume grows.',
        visual: {
          type: 'cover-hero',
          variant: 'bars',
          badge: '50,000 TASKS / MONTH MATH',
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE TRAP',
        headline: 'Zapier Looks Cheap on Day 1',
        highlight: 'Cheap on Day 1',
        body: '$29/mo feels tiny at 30 leads — then 400 orders × 5 workflow steps hits 50,000 tasks.',
        visual: {
          type: 'curve',
          title: 'MONTHLY COST AS VOLUME GROWS',
          xStart: '500 tasks/mo',
          xEnd: '50,000 tasks/mo',
          seriesA: { label: 'Per-Task Tools', points: [29, 75, 145, 230, 310], tone: 'danger' },
          seriesB: { label: 'Self-Hosted n8n', points: [10, 10, 10, 12, 12], tone: 'success' },
        },
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'dark',
        eyebrow: '50,000 TASKS / MONTH MATH',
        headline: 'Zapier vs. Make vs. Self-Hosted n8n',
        highlight: 'Self-Hosted n8n',
        body: 'Switching to self-hosted n8n keeps $3,400+/yr inside your business.',
        visual: {
          type: 'bars',
          title: 'MONTHLY BILL AT 50,000 TASKS',
          items: [
            { label: 'Zapier (Per-Task Billing)', value: 300, display: '$300+/mo', tone: 'danger' },
            { label: 'Make (Operations Tier)', value: 60, display: '$35–$60/mo', tone: 'accent' },
            { label: 'Self-Hosted n8n (Own Server)', value: 12, display: '$5–$10/mo', tone: 'success' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHEN ZAPIER STILL WINS',
        headline: 'Be Honest About Trade-Offs',
        body: 'Switch to n8n when volume or complexity grows — keep Zapier if:',
        bullets: [
          'You run under 500 tasks/month on a solo workflow.',
          'You rely on an obscure connector that only Zapier supports.',
          'You want zero server setup for a 2-step personal zap.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'TOP 4 WORKFLOWS TO OWN',
        headline: 'What Growing Teams Move to n8n First',
        bullets: [
          'Website form → CRM + instant Slack/email alert (<30 sec)',
          'Order confirmed → Auto branded PDF invoice + Stripe link',
          '48-hour polite payment reminders before due dates',
          'Monday morning automated revenue & lead summary',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'OWN YOUR AUTOMATIONS',
        headline: 'Stop Paying a Per-Task Tax on Growth.',
        highlight: 'Per-Task Tax',
        body: 'Compare your monthly workflow volume before your next renewal.',
        actionTag: 'SAVE THIS MATH · SHARE WITH OPS',
        accent: 'gold',
      },
    ],
    instagramCaption: `Per-task automation pricing punishes you for growing your business.

When you handle 500 orders a week and each order triggers 4–5 steps (CRM entry, Slack alert, PDF invoice, confirmation email), your Zapier bill quietly climbs past $250–$300/month.

Running self-hosted n8n on a basic $5–$10/month cloud server gives you:
- Unlimited workflow runs
- Full visual control
- 100% data privacy (customer data stays on your server)
- Over $3,000/year saved as volume scales

Swipe Slide 3 for the exact side-by-side math.

Which automation tool runs your workflows right now — Zapier, Make, or n8n?

#n8n #workflowautomation #zapier #saasfounder #smallbusinessautomation`,
    linkedinPost: `Per-task automation billing quietly taxes your margins every time sales grow.

Here is the real math at 50,000 monthly operations (easy to hit once every lead or order triggers a CRM update, Slack alert, PDF invoice, and follow-up email):

• Zapier: ~$300+/month
• Make: ~$35–$60/month
• Self-hosted n8n: ~$5–$10/month on a basic cloud server (unlimited tasks + full data privacy)

That is $3,400+/year kept inside your business instead of paying a toll on every webhook.

To be fair: if you run under 500 simple tasks/month, Zapier is completely fine. The second your workflow volume scales, owning your automation stack pays for itself in weeks.

Which tool is running your core business workflows right now — Zapier, Make, n8n, or custom code?`,
    linkedinFirstComment: `If you run under 500 tasks/month Zapier is fine — once you cross 10,000+ monthly executions, Make or self-hosted n8n usually pays for the migration in week one.`,
    xPost: `Paying $300/month for Zapier at 50,000 tasks is an avoidable growth tax.

Same 50,000 monthly tasks:
- Zapier: ~$300+/mo
- Make: ~$35–$60/mo
- Self-hosted n8n on a basic cloud server: ~$5–$10/mo

Unlimited workflows. Full data ownership. $3,400+/yr saved.

Zapier is great at 300 tasks/mo. At scale, own your pipes.`,
    videoScript: `HOOK (dry humor, holding up coffee/phone):
Paying $300 a month for Zapier just to move rows into a spreadsheet is honestly a polite robbery.

BODY (clear, relatable math):
Look, Zapier is great when you're starting out and paying $20. Nobody argues with that.
The trap happens the moment your business actually grows. Every single customer order triggers five tiny steps — send an email, update a sheet, ping your team, generate a receipt. Suddenly you're burning 30,000 tasks a month and getting billed $300 for basic plumbing.

Here is what most smart teams switch to once the bill gets annoying: self-hosted n8n.
You put it on a basic $10-a-month server, build the exact same automations visually, and you don't pay per task anymore. Same workflows, your data stays on your own server, and you keep over $3,000 a year in your pocket.

CLOSE:
Use the easy tools to start. Just don't keep paying rent on simple automations once they get expensive.`,
  },
  {
    id: 'ad-traffic-to-homepage-mistake',
    batch: 'Batch 01',
    pillar: 'Digital Marketing',
    title: 'Sending Paid Ad Traffic to Your Homepage Wastes Half Your Budget',
    hookType: 'Cost-Aversion / Meta Ads',
    defaultTemplate: 'kinetic',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'META & GOOGLE ADS',
        headline: 'Sending Paid Ad Traffic to Your Homepage Wastes Half Your Budget.',
        highlight: 'Wastes Half Your Budget',
        body: 'Cold ad clickers give you 3 seconds — stop dropping them into a maze.',
        visual: {
          type: 'cover-hero',
          variant: 'funnel',
          badge: 'PAID AD CONVERSION FIX',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE PROBLEM',
        headline: 'Homepages Have Too Many Exits',
        highlight: 'Too Many Exits',
        body: 'Every top-bar link is an exit door for a click you just paid $3–$12 to earn.',
        visual: {
          type: 'split',
          left: {
            tag: 'HOMEPAGE',
            title: 'Too Many Exits',
            points: [
              '6 navbar links leak clicks',
              'Written for 5 audiences',
              'Higher cost per lead on ads',
            ],
            tone: 'danger',
          },
          right: {
            tag: '/start PAGE',
            title: '1 Ad → 1 Action',
            points: [
              'Zero navbar distractions',
              'Matches exact ad promise',
              'Fires clean Lead events',
            ],
            tone: 'success',
          },
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE FIX · DEDICATED /start PAGE',
        headline: '1 Ad → 1 Distraction-Free Page',
        highlight: 'Distraction-Free Page',
        body: 'Zero navbar clutter. One goal: convert the exact ad click.',
        visual: {
          type: 'browser',
          url: 'yourcompany.com/start',
          mode: 'focused',
          caption: 'Exact ad message match lifts cold conversion fast',
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'ANATOMY OF A WINNING AD PAGE',
        headline: 'The 4 Blocks That Convert Cold Clicks',
        bullets: [
          'Message Match: Headline mirrors the exact promise of your ad.',
          'Visual Proof: 2 concrete before/after results right below the fold.',
          '3 Short Outcome Cards: What changes after working with you.',
          'Frictionless Action: Short form + direct calendar button.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'TRACKING MATTERS MOST',
        headline: 'Fire Real Conversion Events',
        body: 'Optimizing Meta Ads for "Link Clicks" brings accidental taps and bots.',
        bullets: [
          'Install Meta Pixel + track real Lead & Schedule events.',
          'Keep the page on your main domain to feed 1 retargeting pool.',
          'Add noindex so ad copy never competes with your organic SEO.',
        ],
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'STOP LEAKING AD SPEND',
        headline: 'Fix the Landing Page Before Scaling Budget.',
        highlight: 'Fix the Landing Page',
        body: 'Match your ad promise word-for-word and cut exit links before raising spend.',
        actionTag: 'SAVE BEFORE YOUR NEXT AD CAMPAIGN',
        accent: 'emerald',
      },
    ],
    instagramCaption: `Before you blame your Meta Ads creative, check where your ad clicks are landing.

Sending paid Instagram or Google clicks straight to a busy homepage leaks 40–60% of your budget through navbar exits (Blog, About, Pricing, Careers).

What converts cold traffic instead:
1. A distraction-free landing page on your own domain (yoursite.com/start)
2. Zero navbar links — only your logo + main action button
3. Exact message match between the ad hook and page headline
4. Meta Pixel firing real Lead & Schedule events (never optimize for plain clicks)

Save this blueprint before launching your next paid campaign.

#metaads #facebookads #landingpagedesign #conversionoptimization #digitalmarketing`,
    linkedinPost: `One of the fastest ways to cut your Cost Per Lead in half has zero to do with changing your ad targeting.

Stop sending cold Meta and Google Ads traffic to your homepage.

Your homepage is built for everyone — press, existing customers, job seekers, and curious browsers. Every top-nav link is an exit door for a click you just paid $3–$12 to earn.

Instead, build a single distraction-free landing page right on your own domain (e.g. yourcompany.com/start):

• Minimal header (logo + 1 main button, zero navbar maze)
• Headline matching the exact promise of your ad
• 2 concrete proof points right below the fold
• Meta Pixel firing real Lead & Schedule conversion events (marked noindex so it never cannibalizes organic SEO)

Swipe through the 6-slide breakdown to check your funnel before spending another dollar on ads.`,
    linkedinFirstComment: `Bookmark Slide 4 before launching your next campaign — exact message-match + zero navbar clutter cuts wasted ad spend immediately.`,
    xPost: `Sending paid Meta or Google Ads traffic to your homepage leaks half your budget through navbar links.

Fix it in 1 afternoon:
1. Build a clean /start page on your own domain
2. Strip the navbar (logo + 1 main button only)
3. Match the headline to the exact ad hook
4. Fire real Lead & Schedule Pixel events
5. Mark it noindex

Same ad spend. Way lower cost per lead.`,
    videoScript: `HOOK (direct, slightly blunt):
If you are paying for Instagram ads and sending people straight to your homepage, you are basically paying for guests to enter your shop and then handing them six exit doors.

BODY (specific real scene):
Think about what actually happens when you tap an ad on Instagram. You were curious about ONE specific offer.
Then the page opens and the top menu says: Home, About Us, Blog, Careers, Gallery, Services.
So you tap "About Us," get distracted by a WhatsApp notification, and forget why you even clicked. That business just paid for your click and got nothing.

Next time you run an ad, send people to one clean page with zero menu links at the top.
Repeat the exact promise from your ad at the top of the page, show one piece of real proof, and give them one button to message you or book.

CLOSE:
Same ad budget, way less wasted money. Try it before you blame the ad algorithm.`,
  },
  {
    id: '6-technical-seo-fixes-devs-forget',
    batch: 'Batch 01',
    pillar: 'SEO & AI Search',
    title: '6 Technical SEO Fixes Most Developers Forget to Ship',
    hookType: 'Checklist / Tech + Business Authority',
    defaultTemplate: 'blueprint',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'TECHNICAL SEO CHECKLIST',
        headline: '6 Technical SEO Fixes Most Developers Forget to Ship.',
        highlight: 'Forget to Ship',
        body: 'Great code means little if Google and Bing flag errors on launch day.',
        visual: {
          type: 'cover-hero',
          variant: 'grid-prism',
          badge: 'LAUNCH-DAY TECH AUDIT',
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'CHECK 01 & 02',
        headline: 'Meta Lengths & Unique Titles',
        bullets: [
          'Keep every meta description strictly between 120 and 155 characters (Bing flags anything over 160 or under 70).',
          'Never let sub-pages inherit the homepage title — give every route unique metadata.',
          'Set explicit canonical URLs on every page.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'CHECK 03 & 04',
        headline: 'Clean Sitemap & Real 301 Redirects',
        bullets: [
          'Remove thin draft pages, admin panels, and test routes from sitemap.xml.',
          'Every retired URL needs a permanent 301 redirect — never leave 404 dead ends.',
          'Verify robots.txt declares your exact sitemap URL.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'CHECK 05',
        headline: 'Social Share Images Must Be Raster',
        body: 'SVG graphics look razor-sharp on pages, yet WhatsApp, LinkedIn, and X ignore SVG in OpenGraph cards.',
        bullets: [
          'Always pass a 1200×630 PNG or JPG to og:image and twitter:image.',
          'Verify zero broken image paths before shipping.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'CHECK 06',
        headline: 'Structured JSON-LD + Server Rendering',
        highlight: 'JSON-LD + Server Rendering',
        body: 'Render marketing pages on the server, ship valid JSON-LD, and ping Bing IndexNow.',
        visual: {
          type: 'scorecard',
          title: 'PRODUCTION DEPLOY HEALTH TARGETS',
          metrics: [
            { label: 'Unique Meta & Canonical', score: 100, display: '100%' },
            { label: 'Clean 301 & Sitemap', score: 100, display: '0 Errors' },
            { label: 'Schema & IndexNow', score: 96, display: 'Ready' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'BOOKMARK FOR LAUNCH DAY',
        headline: 'Run These 6 Checks Before Every Deploy.',
        highlight: '6 Checks',
        body: 'Clean technical SEO compounds organically every single month.',
        actionTag: 'SAVE · SHARE WITH A DEVELOPER',
        accent: 'gold',
      },
    ],
    instagramCaption: `Most developers build a fast Next.js site, push to Vercel, and forget the 6 technical SEO details that decide whether Google and Bing actually rank it.

Bookmark this launch-day checklist:
1. Meta descriptions strictly 120–155 characters (Bing flags >160)
2. Unique title & description on every route (zero homepage duplicates)
3. Spotless sitemap.xml (no thin drafts or test routes)
4. Permanent 301 redirects for any removed URL
5. Raster PNG/JPG for og:image (WhatsApp & LinkedIn skip SVGs)
6. Server-rendered HTML + valid JSON-LD + Bing IndexNow

Send this to a developer or founder launching a site this month.

#technicalseo #nextjs #webdevelopment #seotips #buildinpublic`,
    linkedinPost: `I recently audited a production Next.js site in Google Search Console and Bing Webmaster Tools.

Even on a fast, modern build, the exact same 6 technical SEO bugs show up almost every time:

1. Meta descriptions over 160 characters (Bing flags these as errors immediately)
2. Client-side pages missing dedicated metadata, duplicating the homepage title
3. Sitemaps bloated with thin stub pages that dilute domain authority
4. Deleted routes throwing 404s instead of clean 301 redirects
5. SVG images passed into og:image (causing blank social previews on LinkedIn & WhatsApp)
6. Entire marketing pages marked 'use client' instead of streaming clean server HTML

Swipe through the 6-slide checklist and bookmark it for your next production launch.`,
    linkedinFirstComment: `Which of these 6 technical SEO checks catches your team off guard most often right before launch?`,
    xPost: `6 technical SEO bugs most Next.js devs forget before pushing to Vercel:

1. Meta descriptions >160 chars (Bing flags them)
2. Client pages inheriting homepage title/description
3. Thin draft pages left inside sitemap.xml
4. Deleted URLs returning 404 instead of 301
5. SVGs used in og:image (LinkedIn/X drop them)
6. Entire page.tsx marked 'use client'

Bookmark for launch day.`,
    videoScript: `HOOK (relatable builder honesty):
You ever share your brand-new website link in a WhatsApp chat and the preview shows a weird blank box or the wrong title? Yeah, that hurts.

BODY (plain English, no code jargon):
Most people think once a website looks nice on their laptop, launch day is done.
Then they share the link on WhatsApp or LinkedIn and there is no preview image. Or half their pages still have the exact same browser title as the homepage, so Google has no clue which page is which.

Before you announce any new website, do a 2-minute sanity check:
Paste your link into a WhatsApp chat with yourself and make sure the banner image actually loads.
Check that every page has its own clear title.
And submit your own contact form on your phone to be 100% sure the email actually hits your inbox.

CLOSE:
Half the "nobody is contacting us" problems I see are literally just broken forms and lazy launch checks.`,
  },
  {
    id: 'stop-sending-google-forms-high-ticket',
    batch: 'Batch 01',
    pillar: 'Websites & Sales',
    title: 'Stop Sending Google Forms to $5,000+ Clients',
    hookType: 'Authority / Buyer Psychology',
    defaultTemplate: 'prism',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'HIGH-TICKET CLIENT EXPERIENCE',
        headline: 'Stop Sending Google Forms to $5,000+ Clients.',
        highlight: 'Google Forms',
        body: 'Free forms work for lunch surveys. In high-ticket sales, they quietly erode trust.',
        visual: {
          type: 'cover-hero',
          variant: 'grid-prism',
          badge: 'HIGH-TICKET ONBOARDING',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'BUYER PSYCHOLOGY',
        headline: 'Onboarding Signals How You Deliver',
        body: 'Before a serious client signs a $5,000–$20,000 contract, they judge how organized you are by your intake process.',
        bullets: [
          'A generic purple form signals "we haven’t invested in our own systems."',
          'Clients compare your polish against every competitor they spoke with.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE HIDDEN FRICTION',
        headline: '3 Ways Generic Forms Lose Leads',
        bullets: [
          'Forcing busy executives to sign into a personal Gmail to upload a file.',
          'Zero brand context, zero next-step clarity, flat wall of text boxes.',
          'Dead-end "Your response has been recorded" screen with no confirmation email.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE UPGRADE',
        headline: 'What a Branded Intake Portal Does',
        highlight: 'Branded Intake Portal',
        body: 'Zero forced logins — automatic confirmation, calendar sync & CRM alert.',
        visual: {
          type: 'flow',
          title: 'MODERN CLIENT INTAKE PIPELINE',
          steps: [
            { label: 'Branded Intake', sub: 'Your domain' },
            { label: 'Auto Scope', sub: 'Instant email', active: true },
            { label: 'Book Call', sub: 'Calendar sync' },
            { label: 'CRM Alert', sub: 'Under 60s' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SIMPLE ROI MATH',
        headline: 'One Extra Closed Deal Pays For It 5x Over',
        stat: { value: '+45%', label: 'Higher brief completion with guided, branded intake flows' },
        body: 'If one client is worth $5,000+, keeping a clunky free form is the most expensive "free" tool in your business.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'UPGRADE YOUR FIRST IMPRESSION',
        headline: 'Your Intake Process Is Your First Proof of Quality.',
        highlight: 'First Proof of Quality',
        body: 'Replace generic links with a clean branded onboarding flow before your next $5k pitch.',
        actionTag: 'SAVE · HOW DO YOU ONBOARD CLIENTS?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Google Forms is great for quick team polls — and terrible when pitching a $5,000+ client.

Before a high-ticket buyer wires a deposit, your intake experience silently tells them how organized your business actually is.

Generic forms create 3 silent leaks:
1. Forced Google sign-ins for file uploads
2. Zero brand trust or context
3. Dead-end confirmation screens with no instant follow-up email

Moving prospects to a guided intake page on your own domain lifts completion rates and lets you command premium pricing with confidence.

What tool currently handles your client onboarding?

#b2bsales #clientexperience #webdesign #businesssystems #saasfounders`,
    linkedinPost: `Unpopular opinion for agencies, consultants, and service firms:

Stop sending Google Forms to $5,000+ prospects.

When a decision-maker is about to sign a serious retainer or project contract, every touchpoint signals how organized you are.

A generic Google Form creates three quiet leaks:
1. Forced personal Gmail logins just to upload a brief
2. Zero brand credibility or guidance
3. A dead-end "Your response has been recorded" screen with no automatic confirmation or calendar link

Compare that to sending a prospect to yourcompany.com/start — branded, mobile-first, conditional steps, instant confirmation email, and an automatic CRM + Slack alert for your team.

If winning just ONE extra client pays for a custom intake portal 5x over, "free" forms are quietly costing you money.

What does your client onboarding flow look like right now?`,
    linkedinFirstComment: `What are you using for client intake right now — custom portal, Typeform, Tally, or Google Forms?`,
    xPost: `Sending a Google Form to a $5,000+ client quietly costs you deals.

3 leaks in generic forms:
- Forced Gmail login to upload files
- Zero brand authority
- Dead-end "response recorded" screen with no follow-up

One extra closed client pays for a branded intake portal 5x over.

Build it on your own domain.`,
    videoScript: `HOOK (dry humor, raised eyebrow):
Asking someone to pay you serious money after filling out a plain purple Google Form feels like showing up to a bank loan meeting in bathroom slippers.

BODY (real buyer psychology):
Look, Google Forms is fine for a quick class survey or asking friends what food they want.
But when a serious client is deciding whether to trust you with a big budget, the tiny details speak louder than your pitch.
If they click your link and get hit with a generic form that asks them to sign in to Gmail just to send a file, their brain quietly downgrades you before you even get on the call.

Put a clean intake page on your own website. No forced login, five clear questions, and an instant confirmation email so they immediately feel like they're dealing with a pro.

CLOSE:
People judge how you will handle their project by how you handle the first two minutes.`,
  },
  {
    id: 'charging-500-vs-5000-clients',
    batch: 'Batch 01',
    pillar: 'Business Leverage',
    title: 'Why Charging $500 Attracts Nightmare Clients (And $5,000 Attracts Great Ones)',
    hookType: 'Pricing Psychology',
    defaultTemplate: 'swiss',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'PRICING & LEVERAGE',
        headline: 'Why Charging $500 Attracts Nightmare Clients.',
        highlight: '$500 Attracts',
        body: 'Low prices do not lower client expectations — they attract buyers with the highest stress per dollar.',
        visual: {
          type: 'cover-hero',
          variant: 'bars',
          badge: 'HIGH-LEVERAGE PRICING',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE $500 CLIENT TRAP',
        headline: 'Every Dollar Feels Like Their Last Dollar',
        body: 'When a buyer stretches for a $500 fix, anxiety drives every interaction:',
        bullets: [
          'They ask for 12 unbudgeted revisions at 11 PM.',
          'They stall for 3 weeks over a single missing paragraph.',
          'You spend 30 hours on one $500 job ($16/hour).',
        ],
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'dark',
        eyebrow: 'THE $5,000 BUYER DIFFERENCE',
        headline: 'Serious Buyers Pay For Speed & Certainty',
        highlight: 'Speed & Certainty',
        body: 'One great $5,000 client matches ten $500 jobs with 90% less admin.',
        visual: {
          type: 'split',
          left: {
            tag: '$500 BUYER',
            title: 'Buys Cheap Hours',
            points: [
              '12 unbudgeted revisions',
              'Micromanages every pixel',
              '10 clients needed / mo',
            ],
            tone: 'danger',
          },
          right: {
            tag: '$5,000+ BUYER',
            title: 'Buys Solved Bottlenecks',
            points: [
              'Sends clear brief fast',
              'Cares about speed & ROI',
              '1 client = 90% less stress',
            ],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'HOW TO EARN $5,000+ PROJECTS',
        headline: 'Stop Selling "Pages." Sell Business Outcomes.',
        bullets: [
          'Do not sell "a 5-page website." Sell faster lead capture & higher ad conversion.',
          'Tie your system to hours saved ($1,500+/mo) or leaked sales recovered.',
          'Show a clean intake portal + fixed scope + 30-day post-launch support.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE PROOF REQUIREMENT',
        headline: 'Charge More Only When You Remove Risk',
        body: 'High prices without strong execution is a scam. High prices backed by fixed milestones and clear ROI is a bargain for the buyer.',
        stat: { value: 'Value > Price', label: 'A $5,000 portal that saves $1,500/mo pays back in 90 days' },
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'PRICING PRINCIPLE',
        headline: 'Sell Solved Bottlenecks. Not Cheap Hours.',
        highlight: 'Solved Bottlenecks',
        body: 'Fixed scope, clear ROI math, and fast delivery earn premium fees honestly.',
        actionTag: 'SAVE · AGREE OR DISAGREE?',
        accent: 'gold',
      },
    ],
    instagramCaption: `The hardest clients I have ever dealt with in software were never the $5,000+ buyers. They were the $300–$500 bargain hunters.

Why?
When someone spends $500 they barely want to part with, they micromanage every button, ask for free extra pages, and burn 30 hours of your week.

When a real business owner invests $5,000 in a custom portal or automation that saves their team 15 hours a week, they send the brief on time, trust your judgment, and stay out of your way.

Raise your value first:
- Stop selling "pages" — sell solved operational bottlenecks
- Lock a clear fixed scope upfront
- Back every build with fast communication and 30 days of launch support

One great $5,000 project beats ten chaotic $500 jobs every single month.

#businessleverage #pricingstrategy #freelancing #webdevelopment #entrepreneurship`,
    linkedinPost: `Counterintuitive truth every builder and consultant learns the hard way:

$500 clients demand 5× more hand-holding than $5,000 clients.

When someone is stretching to buy the cheapest possible website or automation, every revision feels emotional. You end up spending 30 hours answering "quick tweaks" for $16/hour.

A business owner investing $5,000+ into a custom portal, conversion site, or workflow automation is buying back 15 hours a week of payroll time. They want speed, clarity, and an expert who owns the outcome.

To command $5,000+ without chasing leads:
1. Stop pitching deliverables ("5 Next.js pages") — pitch measurable fixes ("cut status inquiries and convert paid ad clicks").
2. Give a fixed scope and timeline upfront.
3. Replace messy Google Forms with a crisp branded intake experience.

Make your systems obviously worth 3× what they cost.

Have you noticed cheaper clients are always harder to work with too?`,
    linkedinFirstComment: `Do you notice the exact same pattern in your industry — cheaper clients asking for 5× more revisions?`,
    xPost: `Unpopular business truth:

$500 clients ask for 12 revisions, text at midnight, and blame you for low sales.

$5,000 clients send the brief, approve milestones fast, and refer 3 friends.

One $5,000 deal = ten $500 deals with 90% less stress.

Sell solved business bottlenecks, not cheap hours.`,
    videoScript: `HOOK (honest laugh / real talk):
Have you noticed that the client who begs for the biggest discount is almost always the one texting you at 11:45 PM on a Sunday?

BODY (sharp, relatable):
It sounds backwards until you live through it.
When someone only hires you because you are the cheapest option, they don't trust your judgment — they're just stressed about the money. So they micromanage every color, ask for "just one tiny extra thing" twelve times, and drain your whole week.

Higher-paying clients usually care about one thing: did you solve the problem cleanly without wasting their time?
And the fastest way to attract them isn't pretending to be fancy. It's stopping the "I build websites" pitch and starting to talk about the actual headache you remove — faster leads, fewer missed orders, less manual chaos.

CLOSE:
Tell me I'm lying — hasn't your cheapest client always been your loudest one?`,
  },
  {
    id: 'busy-is-not-a-business-model',
    batch: 'Batch 01',
    pillar: 'Business Leverage',
    title: 'Busy Is Not a Business Model: 4 Systems That Buy Back 15 Hours a Week',
    hookType: 'Operational Leverage',
    defaultTemplate: 'kinetic',
    visualEdition: 'editorial-v2',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OPERATIONAL LEVERAGE',
        headline: 'Busy Is Not a Business Model.',
        highlight: 'Not a Business Model',
        body: 'Working 12 hours a day answering routine messages does not scale — systems do.',
        visual: {
          type: 'cover-hero',
          variant: 'nodes',
          badge: '15+ HRS / WK RECLAIMED',
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE REAL COST MATH',
        headline: '15 Hours/Week = 60 Hours/Month Lost',
        body: 'If you or your manager spend just 3 hours a day on manual admin, you lose 780 hours every year:',
        bullets: [
          'At $25/hour, that is $19,500/year burned on copy-paste work.',
          'Zero extra capacity left for closing bigger deals.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'SYSTEM 01 & 02',
        headline: 'Fix Lead Speed & Self-Serve Status',
        bullets: [
          'Instant Lead Routing: Web form → CRM + Slack/email alert in <30 seconds (no manual data entry).',
          'Self-Serve Client Tracking: Clients check order or project progress on your domain instead of emailing "any update?"',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'SYSTEM 03 & 04',
        headline: 'Automate Invoices & Pre-Call Filtering',
        bullets: [
          '1-Click Billing & Reminders: Branded PDF invoice sent on deal close + polite 48-hr due reminder automatically.',
          'Branded Intake Qualifier: Prospects answer 3 scope questions and pick a Calendly slot before you ever get on Zoom.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'comparison',
        theme: 'dark',
        eyebrow: 'WHAT HAPPENS AFTER',
        headline: 'Same Team. Double the Order Capacity.',
        highlight: 'Double the Order Capacity',
        body: 'Reclaim 15+ hours every week without adding extra admin payroll.',
        visual: {
          type: 'curve',
          title: 'WEEKLY ORDER CAPACITY OVER TIME',
          xStart: 'Month 1',
          xEnd: 'Month 6',
          seriesA: { label: 'Manual Ops', points: [25, 38, 42, 43, 44], tone: 'muted' },
          seriesB: { label: 'Automated Stack', points: [25, 52, 86, 128, 170], tone: 'success' },
        },
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FIND YOUR BIGGEST TIME LEAK',
        headline: 'See Which System to Build First in 2 Minutes.',
        body: 'Score your business across 15 practical checkpoints — instant score + PDF.',
        stat: { value: 'marveldevelops.com/checklist', label: 'Save this post · Run the audit today' },
        accent: 'gold',
      },
    ],
    instagramCaption: `Being exhausted from answering emails and chasing invoices all day is not a badge of honor — it is a systems problem.

Do the simple math:
3 hours a day spent copying form leads, writing manual invoices, and replying to "any update?" emails = 15 hours a week = 780 hours a year.

At $25/hour, that is $19,500/year wasted on work software can run automatically.

Install these 4 systems before hiring another admin assistant:
1. Instant web form → CRM + Slack alert (<30 sec)
2. Self-serve client status portal (cuts 80%+ update messages)
3. Automated PDF invoices + polite 48-hour payment nudges
4. Guided intake form + automatic Calendly booking

Want to see which of these 4 is leaking the most hours in your business? Score your operations in 2 minutes at marveldevelops.com/checklist.

#businesssystems #productivity #entrepreneurship #automation #operations`,
    linkedinPost: `Working 12 hours a day replying to status emails, copying leads into spreadsheets, and writing manual invoices is not a growth strategy.

Here is the math most service business owners miss:

3 hours a day of manual admin = 15 hours a week = 780 hours every year.
Even valued at $25/hour, that is $19,500/year burned on repetitive tasks a computer handles in milliseconds.

Before hiring extra admin staff, install these 4 high-leverage systems:
1. Instant Lead Sync: Form submission → CRM + Slack alert in under 30 seconds
2. Self-Serve Status Page: Clients check order or project milestones on your domain
3. Automated Billing & Nudges: Branded PDF invoice on confirmation + polite 48-hr reminder
4. Pre-Call Qualifier: Prospects submit scope details and pick a Calendly slot automatically

Your team gets 15+ hours back every week, and your business handles 2× the clients with zero extra payroll.

Which manual task currently steals the most hours from your week?`,
    linkedinFirstComment: `Take the free 15-Point Business Systems & Automation Audit (live score + printable PDF) here: https://marveldevelops.com/checklist`,
    xPost: `Busy is not a business model.

3 hours/day on manual admin = 780 hours/year = $19,500+ burned on copy-paste work.

Install these 4 systems before hiring more admin staff:
1. Form → CRM + instant alert (<30s)
2. Self-serve client status portal
3. Auto PDF invoices + 48h reminders
4. Pre-call intake + Calendly sync

Software works 24/7 with zero payroll.`,
    videoScript: `HOOK (blunt, relatable):
Some of us aren't actually growing our business — we are just really good at staying exhausted for 12 hours a day.

BODY (real everyday picture):
Look at what actually ate your Tuesday.
You answered "any update on my order?" fourteen times on WhatsApp. You typed three invoices manually from scratch. You chased one payment you forgot to remind someone about last week.
You worked hard all day, and yet the business didn't move forward by one inch.

Before you stress about hiring more staff, automate the boring stuff that keeps interrupting you:
Instant replies when someone fills your form. A simple tracking link so customers stop asking for updates. Automatic payment reminders so you don't feel awkward chasing people.

CLOSE:
Being busy feels productive right up until you realize a $10 tool could have done half your Tuesday.`,
  },

  // ==========================================================================
  // BATCH 02 — 10 NEW CAROUSELS (80/20 non-salesy endings)
  // ==========================================================================
  {
    id: 'contact-form-asking-too-much',
    batch: 'Batch 02',
    pillar: 'Websites & Sales',
    title: 'Your Contact Form Is Asking Too Much',
    hookType: 'Friction / Lead Capture',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'LEAD CAPTURE',
        headline: 'Your Contact Form Is Asking Too Much.',
        highlight: 'Asking Too Much',
        body: 'Every extra field is a reason for a busy buyer to close the tab.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE PROBLEM',
        headline: 'Nobody Wants A 12-Field Form',
        highlight: '12-Field Form',
        body: 'A first message should take 30 seconds, not a tax return.',
        bullets: [
          'Ask only what you need to reply.',
          'Name, email, and one open question is enough.',
          'Collect the rest on the discovery call.',
        ],
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'dark',
        eyebrow: 'BEFORE VS AFTER',
        headline: 'Short Forms Get Answered',
        highlight: 'Short Forms',
        body: 'Same page, same traffic, less friction.',
        visual: {
          type: 'split',
          left: {
            tag: 'LONG FORM',
            title: '12 Fields',
            points: ['Budget, deadline, company size', 'Feels like a screening test', 'Easy to abandon midway'],
            tone: 'danger',
          },
          right: {
            tag: 'SHORT FORM',
            title: '3 Fields',
            points: ['Name, email, one question', 'Feels like a conversation', 'Quick to finish on mobile'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'REMOVE THE FEAR',
        headline: 'Say What Happens Next',
        highlight: 'What Happens Next',
        bullets: [
          'Add one line: "I reply within 1 business day."',
          'Show a real person or a clear brand name.',
          'Confirm with an instant thank-you email.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SIMPLE MATH',
        headline: 'A Small Lift Is Real Money',
        highlight: 'Real Money',
        body: 'At 1,000 monthly visitors, a 2% form rate gives 20 leads. A 3% rate gives 30, with no extra ad spend.',
        stat: { value: '+10 Leads', label: 'From a 1-point lift on 1,000 visitors' },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'QUICK WIN',
        headline: 'Cut One Field Today.',
        highlight: 'One Field',
        body: 'Open your contact form and delete the field nobody needs.',
        actionTag: 'SAVE · WHICH FIELD WOULD YOU CUT?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Most contact forms ask for far more than a first message needs.

Every extra field is a small reason to leave. A busy buyer on a phone will not fill in 12 boxes just to ask a question.

Try this instead:
1. Name
2. Email
3. One open question

Then tell them what happens next ("I reply within 1 business day") and confirm with an instant thank-you email.

At 1,000 monthly visitors, going from a 2% to a 3% form rate is 10 extra leads with zero extra ad spend.

Which field would you cut first?

#conversionrateoptimization #webdesign #leadgeneration #smallbusiness #websitetips`,
    linkedinPost: `Your contact form might be the most expensive page on your website.

Not because it costs money, but because every extra field quietly costs you leads.

A first message should take about 30 seconds. Instead, many forms ask for budget, deadline, company size, and phone number before anyone has spoken to a human.

What works better:
1. Name, email, and one open question
2. One line that says what happens next
3. An instant confirmation email

Do the math: at 1,000 monthly visitors, a 2% form rate gives 20 leads. A 3% rate gives 30. Same traffic, same ad spend.

Collect the detail on the discovery call, where it belongs.

How many fields does your contact form have right now?`,
    linkedinFirstComment: `If you try the 3-field version, give it a few weeks and compare the form completion rate before and after.`,
    xPost: `Your contact form is asking too much.

Better:
1. Name
2. Email
3. One open question

Say what happens next. Send an instant confirmation.

At 1,000 visitors, 2% to 3% is 10 extra leads with no extra ad spend.`,
    videoScript: `[0–3s HOOK]
If your contact form has more than five fields, it is probably costing you leads.

[3–15s PROBLEM]
A first message should take thirty seconds. When a form asks for budget, deadline, company size, and phone number, a busy buyer on a phone just leaves.

[15–45s BREAKDOWN]
Cut it down to name, email, and one open question. Add one line telling them what happens next, like "I reply within one business day." Then send an instant thank-you email. At a thousand visitors a month, moving from two percent to three percent is ten extra leads, and you did not spend a cent more on ads.

[45–60s CTA]
Save this and tell me in the comments which field you would delete first.`,
  },
  {
    id: 'title-tag-is-your-google-ad',
    batch: 'Batch 02',
    pillar: 'SEO & AI Search',
    title: 'Your Title Tag Is Your Ad On Google',
    hookType: 'How-To / On-Page SEO',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'ON-PAGE SEO',
        headline: 'Your Title Tag Is Your Ad On Google.',
        highlight: 'Your Ad',
        body: 'It is the first thing a buyer reads. Most businesses waste it.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'MISTAKE 01',
        headline: 'Stop Writing "Home | Welcome"',
        highlight: 'Home | Welcome',
        body: 'A title that says nothing earns no clicks.',
        bullets: [
          'Lead with what you do and who it is for.',
          'Keep it under about 60 characters.',
          'Put your brand name last, not first.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE FORMULA',
        headline: 'A Simple Title Formula',
        highlight: 'Title Formula',
        body: 'Four parts, in this order.',
        visual: {
          type: 'flow',
          title: 'BUILD A TITLE THAT EARNS THE CLICK',
          steps: [
            { label: 'What You Do', sub: 'Websites for dentists' },
            { label: 'Who It Helps', sub: 'Local clinics', active: true },
            { label: 'Brand Name', sub: 'Short, at the end' },
            { label: 'Under 60', sub: 'No cut-off text' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'MISTAKE 02',
        headline: 'One Unique Title Per Page',
        highlight: 'Unique Title',
        bullets: [
          'Duplicate titles confuse search engines.',
          'Give every service page its own promise.',
          'Match the title to the page headline.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'comparison',
        theme: 'dark',
        eyebrow: 'SIDE BY SIDE',
        headline: 'Weak Title vs Strong Title',
        highlight: 'Strong Title',
        visual: {
          type: 'split',
          left: {
            tag: 'WEAK',
            title: 'Home | Welcome',
            points: ['No keyword', 'No benefit', 'Wastes the click'],
            tone: 'danger',
          },
          right: {
            tag: 'STRONG',
            title: 'Websites for Dentists',
            points: ['Says what you do', 'Names who it helps', 'Earns the click'],
            tone: 'success',
          },
        },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FIVE-MINUTE FIX',
        headline: 'Rewrite One Title Today.',
        highlight: 'One Title',
        body: 'Start with your most important service page.',
        actionTag: 'SAVE FOR YOUR NEXT SEO AUDIT',
        accent: 'emerald',
      },
    ],
    instagramCaption: `Your title tag is the blue headline people see on Google. For most businesses, it says "Home | Welcome" and earns nothing.

A better formula, in this order:
1. What you do
2. Who it helps
3. Your brand name
4. Under about 60 characters

"Websites for Dentists | Brand" beats "Home | Welcome" every time.

Also: give every page its own unique title. Duplicates confuse search engines and waste your best real estate.

Pick your most important page and rewrite its title today.

#seo #onpageseo #smallbusiness #websitetips #digitalmarketing`,
    linkedinPost: `Your title tag is the closest thing your website has to an ad on Google.

Yet most business sites still use titles like "Home | Welcome" or just the company name.

A simple structure that works:
1. What you do
2. Who it helps
3. Your brand name last
4. Under roughly 60 characters so it is not cut off

Two more rules:
- Every page gets its own unique title
- The title should match the page headline

"Websites for Dentists | Brand" tells a searcher exactly why to click. "Home | Welcome" tells them nothing.

This is a five-minute fix with a long-term payoff.

What does the title tag on your homepage say right now?`,
    linkedinFirstComment: `Quick check: search your own brand on Google and read your homepage title as if you were a stranger. Would you click it?`,
    xPost: `Your title tag is your ad on Google.

Formula:
1. What you do
2. Who it helps
3. Brand name last
4. Under ~60 characters

"Websites for Dentists | Brand" > "Home | Welcome"

Unique title on every page.`,
    videoScript: `[0–3s HOOK]
The blue link on Google is an ad you wrote, and most businesses wrote it badly.

[3–15s PROBLEM]
Your title tag is the first thing a buyer reads. If yours says "Home | Welcome", it earns no clicks, no matter how good your site is.

[15–45s BREAKDOWN]
Use this order: what you do, who it helps, then your brand name, and keep it under about sixty characters. Give every page its own unique title. "Websites for Dentists | Brand" beats "Home | Welcome" every single time.

[45–60s CTA]
Rewrite one title today, then save this video for your next SEO check.`,
  },
  {
    id: 'five-automations-one-weekend',
    batch: 'Batch 02',
    pillar: 'Automation',
    title: '5 Automations A Small Business Can Build In One Weekend',
    hookType: 'Listicle / Quick Wins',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SMALL BUSINESS AUTOMATION',
        headline: '5 Automations You Can Build In One Weekend.',
        highlight: 'One Weekend',
        body: 'No developer team. No huge budget. Just fewer repetitive tasks.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'AUTOMATION 01',
        headline: 'Catch Every Lead Instantly',
        highlight: 'Every Lead',
        bullets: [
          'Form submission creates a CRM row and an email alert.',
          'An auto-reply confirms you got the message.',
          'The confirmation includes your booking link.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'AUTOMATION 02',
        headline: 'From Won Deal To Paid Invoice',
        highlight: 'Paid Invoice',
        body: 'Stop typing invoices by hand.',
        visual: {
          type: 'flow',
          title: 'GET PAID WITH FEWER STEPS',
          steps: [
            { label: 'Deal Marked Won', sub: 'In your CRM' },
            { label: 'Invoice Built', sub: 'PDF, auto-filled', active: true },
            { label: 'Sent To Client', sub: 'With payment link' },
            { label: 'Gentle Reminder', sub: 'If still unpaid' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'AUTOMATION 03',
        headline: 'Status Updates Without Emails',
        highlight: 'Without Emails',
        bullets: [
          'Send a message when a project stage changes.',
          'Share one tracking link instead of replying.',
          'End the "any update?" emails.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'AUTOMATIONS 04 AND 05',
        headline: 'Reports And Reminders On Autopilot',
        highlight: 'On Autopilot',
        bullets: [
          'A weekly leads and revenue summary lands in your inbox.',
          'Appointment reminders cut no-shows.',
          'Read it Monday, act on it by 10am.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'PICK ONE',
        headline: 'Start With The Task You Hate Most.',
        highlight: 'Hate Most',
        body: 'Automate one thing this weekend and build from there.',
        actionTag: 'SAVE · WHICH ONE SAVES YOU THE MOST TIME?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `You do not need a big budget to automate your business. These five can be set up in a weekend:

1. Lead capture: form submission creates a CRM row, an email alert, and an auto-reply
2. Deal won to invoice: PDF invoice built and sent with a payment link
3. Gentle payment reminders if an invoice is still unpaid
4. Project status updates sent when a stage changes
5. A weekly leads and revenue summary in your inbox

Start with the task you hate most. Automate one thing, then build from there.

Which one would save you the most time?

#automation #smallbusiness #n8n #workflowautomation #productivity`,
    linkedinPost: `Five automations a small business can realistically build in one weekend:

1. Instant lead capture: form to CRM row, email alert, and an auto-reply with a booking link
2. Deal won to invoice: a PDF invoice is built and sent with a payment link
3. Payment reminders when an invoice is still unpaid
4. Project status updates when a stage changes, instead of "any update?" emails
5. A weekly leads and revenue summary that lands in your inbox

None of these need a developer team. They need clear steps you already repeat every week.

My advice: pick the task you dislike most and automate only that this weekend.

Which of the five would save your team the most time?`,
    linkedinFirstComment: `The best first automation is usually the one tied to money: lead alerts and invoice reminders tend to pay back fastest.`,
    xPost: `5 automations to build in one weekend:

1. Lead form to CRM + alert + auto-reply
2. Deal won to invoice, sent automatically
3. Payment reminders
4. Project status updates
5. Weekly leads & revenue summary

Start with the task you hate most.`,
    videoScript: `[0–3s HOOK]
Here are five automations you can build in one weekend without hiring a developer.

[3–15s PROBLEM]
Most small teams lose hours every week copying leads into spreadsheets, typing invoices, and answering "any update?" messages.

[15–45s BREAKDOWN]
One: send every form submission to your CRM with an email alert and an auto-reply. Two: build and send the invoice automatically when a deal is won. Three: send a polite reminder if it is still unpaid. Four: message the client when a project stage changes. Five: get a weekly summary of leads and revenue every Monday.

[45–60s CTA]
Pick the one you hate most and automate it this weekend. Save this and tell me which one you chose.`,
  },
  {
    id: 'followers-are-not-customers',
    batch: 'Batch 02',
    pillar: 'Digital Marketing',
    title: 'Followers Are Not Customers',
    hookType: 'Contrarian / Social To Sales',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SOCIAL TO SALES',
        headline: 'Followers Are Not Customers.',
        highlight: 'Not Customers',
        body: 'Likes feel good. A clear path to an offer pays the bills.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'FIX 01',
        headline: 'Your Bio Is A Billboard',
        highlight: 'A Billboard',
        bullets: [
          'Say who you help and the result.',
          'One clear link, not a link maze.',
          'Pin a post that explains your offer.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FIX 02',
        headline: 'Build A Path, Not Just A Feed',
        highlight: 'A Path',
        body: 'Every post should lead somewhere.',
        visual: {
          type: 'flow',
          title: 'FROM SCROLL TO CONVERSATION',
          steps: [
            { label: 'Attention Post', sub: 'Earns the stop' },
            { label: 'Profile Visit', sub: 'Clear bio and link', active: true },
            { label: 'Free Resource', sub: 'Earns the email' },
            { label: 'Conversation', sub: 'Reply or booking' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'FIX 03',
        headline: 'Track What Pays, Not What Pops',
        highlight: 'What Pays',
        visual: {
          type: 'split',
          left: {
            tag: 'VANITY',
            title: 'Likes And Views',
            points: ['Feels like progress', 'Hard to tie to revenue', 'Easy to chase'],
            tone: 'danger',
          },
          right: {
            tag: 'BUSINESS',
            title: 'Leads And Calls',
            points: ['Clicks to your offer', 'Replies and bookings', 'Tracks to revenue'],
            tone: 'success',
          },
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FIX 04',
        headline: 'One Offer, Repeated',
        highlight: 'One Offer',
        bullets: [
          'Pick one primary action per post.',
          'Repeat the same offer in different formats.',
          'Measure replies, not applause.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'CHECK YOUR PROFILE',
        headline: 'Would A Stranger Know What To Do Next?',
        highlight: 'What To Do Next',
        body: 'If not, fix the path before posting more.',
        actionTag: 'SAVE · WHAT IS YOUR ONE CLEAR OFFER?',
        accent: 'gold',
      },
    ],
    instagramCaption: `You can have 10,000 followers and still have no customers.

Followers are attention. Customers need a path:
1. A bio that says who you help and the result
2. One clear link
3. A free resource that earns an email
4. A real conversation or booking

Track what pays, not what pops. Leads, replies, and calls matter more than likes and views.

Pick one offer and repeat it in different formats.

Would a stranger know what to do next on your profile?

#socialmediamarketing #smallbusiness #contentmarketing #digitalmarketing #entrepreneurship`,
    linkedinPost: `Followers are not customers.

I see it constantly: strong content, growing audience, and no clear path from "nice post" to "let's talk."

Four fixes that help:
1. Your bio should say who you help and the result
2. Use one clear link instead of a link maze
3. Offer something useful that earns an email address
4. Track leads, replies, and calls instead of likes and views

Then pick one offer and repeat it in different formats. Consistency of offer beats variety of content.

If a stranger visited your profile today, would they know what to do next?`,
    linkedinFirstComment: `Honest question: what is the one action you want a new profile visitor to take? If it takes you a minute to answer, that is the first thing to fix.`,
    xPost: `Followers are not customers.

Fix the path:
1. Bio: who you help + result
2. One clear link
3. A free resource that earns an email
4. A real conversation

Track leads and calls, not likes.`,
    videoScript: `[0–3s HOOK]
You can have ten thousand followers and still have no customers.

[3–15s PROBLEM]
Followers are attention, but customers need a clear path from your post to your offer.

[15–45s BREAKDOWN]
Make your bio say who you help and the result. Use one clear link. Offer a free resource that earns an email address. Then track leads, replies, and calls, not likes and views. Pick one offer and repeat it in different formats.

[45–60s CTA]
Look at your profile like a stranger would. If they would not know what to do next, fix that first.`,
  },
  {
    id: 'packages-beat-custom-quotes',
    batch: 'Batch 02',
    pillar: 'Business Leverage',
    title: 'Stop Quoting Every Project From Scratch',
    hookType: 'Offer Design / Leverage',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OFFER DESIGN',
        headline: 'Stop Quoting Every Project From Scratch.',
        highlight: 'From Scratch',
        body: 'A clear package sells faster than a blank-page proposal.',
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'THE DIFFERENCE',
        headline: 'Custom Quote vs Clear Package',
        highlight: 'Clear Package',
        visual: {
          type: 'split',
          left: {
            tag: 'CUSTOM QUOTE',
            title: 'Starts From Zero',
            points: ['Long back-and-forth', 'Price anxiety on both sides', 'Slow to close'],
            tone: 'danger',
          },
          right: {
            tag: 'PACKAGE',
            title: 'Defined Scope',
            points: ['Fixed price and timeline', 'Easy to compare and approve', 'Faster to close'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT MAKES A GOOD ONE',
        headline: 'Anatomy Of A Good Package',
        highlight: 'Good Package',
        bullets: [
          'One problem it clearly solves.',
          'A fixed scope and delivery time.',
          'A price you can explain in one line.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHY IT SCALES',
        headline: 'Repeatable Beats Reinventing',
        highlight: 'Repeatable',
        body: 'The more repeatable your delivery, the less time every new client costs you.',
        stat: { value: '1 Process', label: 'Built once, delivered many times' },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STAY FLEXIBLE',
        headline: 'Keep Room For Custom Work',
        highlight: 'Custom Work',
        bullets: [
          'Offer tiers: Starter, Standard, Advanced.',
          'Add optional extras at fixed prices.',
          'Reserve custom builds for bigger budgets.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FOR SERVICE BUSINESSES',
        headline: 'Sell A Result, Not A Blank Page.',
        highlight: 'A Result',
        body: 'Define it once and sell it many times.',
        actionTag: 'SAVE · DO YOU SELL PACKAGES OR QUOTES?',
        accent: 'blue',
      },
    ],
    instagramCaption: `If every project starts with a blank-page quote, you are rebuilding your sales process every time.

A clear package is easier to buy and faster to sell:
- One problem it clearly solves
- A fixed scope and delivery time
- A price you can explain in one line

Keep room for custom work with tiers (Starter, Standard, Advanced) and optional extras at fixed prices. Reserve fully custom builds for bigger budgets.

The more repeatable your delivery, the less time each new client costs you.

Do you sell packages or custom quotes?

#businessgrowth #servicebusiness #freelancing #pricingstrategy #entrepreneurship`,
    linkedinPost: `Stop quoting every project from scratch.

Custom quotes create long back-and-forth, price anxiety on both sides, and slow closes.

A clear package fixes most of that:
1. One problem it clearly solves
2. A fixed scope and delivery time
3. A price you can explain in one line

You do not have to give up flexibility. Offer tiers (Starter, Standard, Advanced), add optional extras at fixed prices, and keep fully custom work for bigger budgets.

The real benefit is leverage: a process you build once can be delivered many times.

Do you sell packages or custom quotes today?`,
    linkedinFirstComment: `If you already have a package, what is the one-line price explanation you use? Curious to see how others phrase it.`,
    xPost: `Stop quoting every project from scratch.

A good package has:
1. One clear problem solved
2. Fixed scope and timeline
3. A price you can explain in one line

Tiers for flexibility. Custom work for bigger budgets.

Repeatable beats reinventing.`,
    videoScript: `[0–3s HOOK]
If you quote every project from scratch, you are slowing down your own sales.

[3–15s PROBLEM]
Custom quotes mean long back-and-forth, price anxiety on both sides, and slow closes.

[15–45s BREAKDOWN]
Build a package instead: one problem it solves, a fixed scope and delivery time, and a price you can explain in one line. Add tiers like Starter, Standard, and Advanced, plus optional extras at fixed prices. Keep fully custom work for bigger budgets.

[45–60s CTA]
Repeatable beats reinventing. Save this and tell me whether you sell packages or quotes.`,
  },
  {
    id: 'website-used-with-one-thumb',
    batch: 'Batch 02',
    pillar: 'Websites & Sales',
    title: 'Your Website Is Used With One Thumb',
    hookType: 'Checklist / Mobile Experience',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'MOBILE EXPERIENCE',
        headline: 'Your Website Is Used With One Thumb.',
        highlight: 'One Thumb',
        body: 'Design for the phone in a hand, not the monitor on a desk.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'RULE 01',
        headline: 'Make Buttons Easy To Hit',
        highlight: 'Easy To Hit',
        bullets: [
          'Use large, well-spaced tap targets.',
          'Keep the main action within easy thumb reach.',
          'Never place tiny links side by side.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'RULE 02',
        headline: 'Hit These Mobile Targets',
        highlight: 'Mobile Targets',
        body: 'Common guideline numbers to check against.',
        visual: {
          type: 'scorecard',
          title: 'MOBILE PAGE HEALTH TARGETS',
          metrics: [
            { label: 'Readable Text', score: 100, display: '16px+' },
            { label: 'Tap Targets', score: 90, display: '44px+' },
            { label: 'Load Speed', score: 85, display: '< 2.5s' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'RULE 03',
        headline: 'Cut Pop-Ups That Block Content',
        highlight: 'Block Content',
        bullets: [
          'Full-screen pop-ups frustrate mobile visitors.',
          'Delay or shrink any prompt you must keep.',
          'Make the close button obvious.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'RULE 04',
        headline: 'Test On A Real Phone',
        highlight: 'Real Phone',
        bullets: [
          'Open your site on cellular, not Wi-Fi.',
          'Try booking or buying with one hand.',
          'Fix the first thing that annoys you.',
        ],
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'TRY IT NOW',
        headline: 'Use Your Own Site With One Thumb.',
        highlight: 'One Thumb',
        body: 'The first friction you feel is the one your visitors feel too.',
        actionTag: 'SAVE · WHEN DID YOU LAST TEST ON YOUR PHONE?',
        accent: 'blue',
      },
    ],
    instagramCaption: `Most visitors will see your website on a phone, held in one hand.

Four rules for a thumb-friendly site:
1. Large, well-spaced tap targets (aim for 44px or more)
2. Readable text (16px or more) and a fast load (under about 2.5 seconds)
3. No full-screen pop-ups that block content
4. Test on a real phone, on cellular, using one hand

The first thing that annoys you is the thing that annoys your visitors.

When did you last use your own website with one thumb?

#webdesign #mobileux #websitetips #conversionrateoptimization #smallbusiness`,
    linkedinPost: `Most of your website visitors are on a phone, probably using one hand.

A quick mobile checklist:
1. Large, well-spaced tap targets (a common guideline is 44px or more)
2. Readable body text (16px or more)
3. Fast loading (aim for under about 2.5 seconds)
4. No full-screen pop-ups that block the content
5. Test on a real phone, on cellular data, with one thumb

None of this is glamorous, but each friction point quietly costs you enquiries.

When did you last try to book or buy on your own site from your phone?`,
    linkedinFirstComment: `Try this today: open your site on your phone on mobile data and try to complete your main action with one hand. Note the first thing that annoys you.`,
    xPost: `Your website is used with one thumb.

Check:
1. Big, spaced tap targets (44px+)
2. Readable text (16px+)
3. Loads fast (< ~2.5s)
4. No pop-ups blocking content
5. Test on a real phone, on cellular

First annoyance = your visitors' annoyance.`,
    videoScript: `[0–3s HOOK]
Pick up your phone and use your own website with one thumb. What annoyed you first?

[3–15s PROBLEM]
Most of your visitors are on a phone, in one hand. Tiny buttons, slow loads, and pop-ups that block the page quietly cost you enquiries.

[15–45s BREAKDOWN]
Use large, well-spaced tap targets, around forty-four pixels or more. Keep text at sixteen pixels or more. Aim for a load time under about two and a half seconds. Cut pop-ups that block content, and test on a real phone on mobile data.

[45–60s CTA]
Fix the first thing that annoys you. Save this for your next website review.`,
  },
  {
    id: 'first-to-reply-usually-wins',
    batch: 'Batch 02',
    pillar: 'Automation',
    title: 'The First To Reply Usually Wins',
    hookType: 'Speed-To-Lead',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'LEAD RESPONSE',
        headline: 'The First To Reply Usually Wins.',
        highlight: 'First To Reply',
        body: 'Leads cool down fast. Slow follow-up hands them to a competitor.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHY SPEED MATTERS',
        headline: 'Interest Fades Quickly',
        highlight: 'Fades Quickly',
        body: 'An illustration of how attention drops without a fast reply.',
        visual: {
          type: 'curve',
          title: 'ILLUSTRATIVE LEAD INTEREST OVER TIME',
          xStart: 'Minutes',
          xEnd: 'Days',
          seriesA: { label: 'Slow reply', points: [60, 45, 25, 12, 6], tone: 'danger' },
          seriesB: { label: 'Instant reply', points: [60, 58, 52, 46, 40], tone: 'success' },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE FIX',
        headline: 'Build An Instant Response Flow',
        highlight: 'Instant Response',
        visual: {
          type: 'flow',
          title: 'FROM FORM TO BOOKED CALL',
          steps: [
            { label: 'Form Submitted', sub: 'Lead arrives' },
            { label: 'Auto-Reply Sent', sub: 'Within seconds', active: true },
            { label: 'Owner Alerted', sub: 'Phone or Slack' },
            { label: 'Call Booked', sub: 'Via your link' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WRITE IT WELL',
        headline: 'What The Auto-Reply Should Say',
        highlight: 'Auto-Reply',
        bullets: [
          'Thank them by name.',
          'Say when a human will follow up.',
          'Include a booking link.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'KEEP IT HUMAN',
        headline: 'Automate Speed, Not Sincerity',
        highlight: 'Not Sincerity',
        bullets: [
          'Send a personal message after the auto-reply.',
          'Keep replies short and specific.',
          'Never hide behind the bot.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'TEST YOURSELF',
        headline: 'Time Your Own Lead Response.',
        highlight: 'Your Own',
        body: 'Submit your own form and see how long a reply takes.',
        actionTag: 'SAVE · HOW FAST DO YOU REPLY TO LEADS?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `When a new lead arrives, the clock starts. Slow follow-up often hands the buyer to whoever replies first.

A simple instant response flow:
1. Form is submitted
2. Auto-reply goes out within seconds
3. You get an alert on your phone
4. They book a call from your link

What the auto-reply should say:
- Thank them by name
- Say when a human will follow up
- Include a booking link

Automate the speed, not the sincerity. Send a personal message after the auto-reply.

Try it: submit your own form and time the reply.

#leadgeneration #automation #salestips #smallbusiness #crm`,
    linkedinPost: `When a new lead arrives, the clock starts.

Slow follow-up often hands the buyer to whoever replies first, so speed is one of the cheapest advantages a small business can build.

A simple instant response flow:
1. Form submitted
2. Auto-reply sent within seconds
3. Owner alerted by phone or Slack
4. Call booked through your link

A good auto-reply thanks them by name, says when a human will follow up, and includes a booking link.

One rule: automate the speed, not the sincerity. Follow up with a short personal message.

When did you last submit your own contact form and time the reply?`,
    linkedinFirstComment: `Do this today: submit your own contact form from your phone and note how long it takes to hear back. The result is often a surprise.`,
    xPost: `The first to reply usually wins the lead.

Instant flow:
1. Form submitted
2. Auto-reply in seconds
3. You get alerted
4. Booking link included

Automate the speed. Keep the personal follow-up.`,
    videoScript: `[0–3s HOOK]
When a lead fills your form, the clock starts, and slow replies lose deals.

[3–15s PROBLEM]
Most small businesses answer leads hours later. By then, the buyer has often spoken to someone else.

[15–45s BREAKDOWN]
Set up an instant flow: the form creates a CRM entry, an auto-reply goes out within seconds, you get an alert on your phone, and the reply includes your booking link. The auto-reply should thank them by name and say when a human will follow up. Then send a short personal message.

[45–60s CTA]
Submit your own form and time the reply. Save this and tell me how fast yours is.`,
  },
  {
    id: 'free-google-listing-most-owners-ignore',
    batch: 'Batch 02',
    pillar: 'SEO & AI Search',
    title: 'The Free Listing Most Business Owners Ignore',
    hookType: 'Local SEO / Free Win',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'LOCAL SEARCH',
        headline: 'The Free Listing Most Owners Ignore.',
        highlight: 'Free Listing',
        body: 'Your Google Business Profile can bring calls before your website does.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 01',
        headline: 'Fill In Every Section',
        highlight: 'Every Section',
        bullets: [
          'Accurate name, address, and phone number.',
          'Correct hours, including holidays.',
          'The most precise categories you can pick.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 02',
        headline: 'Keep Details Consistent',
        highlight: 'Consistent',
        body: 'Mismatched details across the web erode trust.',
        visual: {
          type: 'radar',
          centerLabel: 'YOUR BUSINESS',
          nodes: ['Website', 'Google Profile', 'Facebook', 'Directories', 'LinkedIn', 'Bing Places'],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 03',
        headline: 'Show Real Photos',
        highlight: 'Real Photos',
        bullets: [
          'Upload clear photos of your work or team.',
          'Refresh them every few months.',
          'Avoid generic stock images.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 04',
        headline: 'Collect And Answer Reviews',
        highlight: 'Answer Reviews',
        bullets: [
          'Ask happy clients for an honest review.',
          'Reply politely to every review.',
          'Never fake or buy reviews.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'TEN-MINUTE CHECK',
        headline: 'Search Your Own Business Name.',
        highlight: 'Own Business Name',
        body: 'See what a customer sees, then fix the gaps.',
        actionTag: 'SAVE · IS YOUR PROFILE FULLY FILLED IN?',
        accent: 'blue',
      },
    ],
    instagramCaption: `Your Google Business Profile is free, and for local businesses it can bring in calls before your website does.

Four steps:
1. Fill in every section: accurate name, address, phone, hours, and precise categories
2. Keep details consistent across your website, Facebook, directories, and Bing Places
3. Upload real photos of your work or team and refresh them regularly
4. Ask for honest reviews and reply to every one (never fake or buy them)

Search your own business name and see what a customer sees.

Is your profile fully filled in?

#localseo #googlebusinessprofile #smallbusiness #seo #digitalmarketing`,
    linkedinPost: `Your Google Business Profile is free, and many local businesses barely touch it.

Four steps worth ten minutes:
1. Fill in every section: name, address, phone, hours (including holidays), and the most precise categories
2. Keep your details identical across your website, Facebook, directories, and Bing Places
3. Upload real photos of your work or team, and refresh them every few months
4. Ask happy clients for honest reviews and reply to every one

Do not fake or buy reviews. It is against the rules and customers can tell.

Search your own business name and read the result like a stranger. What would you fix first?`,
    linkedinFirstComment: `Consistency is the underrated part: the same business name, address, and phone number everywhere helps both customers and search engines trust you.`,
    xPost: `Your Google Business Profile is free.

1. Fill in every section
2. Keep details consistent everywhere
3. Use real photos
4. Ask for honest reviews and reply to all

Search your own business name. Fix the gaps.`,
    videoScript: `[0–3s HOOK]
There is a free listing most business owners ignore, and it can bring in calls.

[3–15s PROBLEM]
Your Google Business Profile often shows up before your website, but many owners leave it half empty.

[15–45s BREAKDOWN]
Fill in every section, with an accurate name, address, phone, hours, and precise categories. Keep those details identical across your website and other listings. Upload real photos. Ask happy clients for honest reviews and reply to every one, and never fake them.

[45–60s CTA]
Search your own business name and see what a customer sees. Save this and fix one gap today.`,
  },
  {
    id: 'delete-automate-delegate',
    batch: 'Batch 02',
    pillar: 'Business Leverage',
    title: 'Delete. Automate. Delegate.',
    hookType: 'Framework / Time Leverage',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'TIME LEVERAGE',
        headline: 'Delete. Automate. Delegate.',
        highlight: 'Automate',
        body: 'Before hiring help, decide what should exist at all.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE ORDER MATTERS',
        headline: 'A Simple Order Of Operations',
        highlight: 'Order Of Operations',
        visual: {
          type: 'flow',
          title: 'WORK THROUGH EVERY TASK IN THIS ORDER',
          steps: [
            { label: 'Delete', sub: 'Remove it entirely' },
            { label: 'Automate', sub: 'Let software run it', active: true },
            { label: 'Delegate', sub: 'Hand it to a person' },
            { label: 'Do It Yourself', sub: 'Only what is left' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 01',
        headline: 'Delete First',
        highlight: 'Delete',
        bullets: [
          'Reports nobody reads.',
          'Meetings without a decision.',
          'Steps that exist out of habit.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 02',
        headline: 'Automate The Repeatable',
        highlight: 'Repeatable',
        bullets: [
          'Same steps every time? Automate it.',
          'Lead alerts, invoices, and reminders.',
          'Check it monthly so it stays accurate.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 03',
        headline: 'Delegate The Rest',
        highlight: 'The Rest',
        bullets: [
          'Write a short how-to for each task.',
          'Hand it over with clear success criteria.',
          'Keep your time for sales and strategy.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'THIS WEEK',
        headline: 'Pick One Task To Delete.',
        highlight: 'Delete',
        body: 'The cheapest hour you can save is the one you stop spending.',
        actionTag: 'SAVE · WHAT WILL YOU DELETE THIS WEEK?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Before you hire help or buy another tool, run every task through this order:

1. Delete it: reports nobody reads, meetings without decisions, steps that exist out of habit
2. Automate it: lead alerts, invoices, reminders, anything that repeats the same way
3. Delegate it: write a short how-to, define success, and hand it over
4. Do it yourself: only what is left

Most people skip straight to step 3 or 4. The biggest wins usually hide in step 1.

What will you delete this week?

#productivity #businessgrowth #automation #timemanagement #entrepreneurship`,
    linkedinPost: `Before you hire help or buy another tool, run every task through this order:

1. Delete: reports nobody reads, meetings without decisions, steps that exist out of habit
2. Automate: lead alerts, invoices, reminders, anything that repeats the same way
3. Delegate: write a short how-to, define what success looks like, hand it over
4. Do it yourself: only what is left

Most teams jump straight to delegating. The biggest time savings often come from deleting tasks that should not exist at all.

What is one task you could delete this week?`,
    linkedinFirstComment: `A quick exercise: list everything you did last week. Mark each item delete, automate, delegate, or keep. The pattern is usually eye-opening.`,
    xPost: `Run every task through this order:

1. Delete it
2. Automate it
3. Delegate it
4. Do it yourself (only what's left)

Most people skip to step 3. The biggest wins hide in step 1.`,
    videoScript: `[0–3s HOOK]
Before you hire anyone, run every task through this order: delete, automate, delegate.

[3–15s PROBLEM]
Most owners jump straight to delegating, which just hands a bad process to another person.

[15–45s BREAKDOWN]
First delete: reports nobody reads, meetings without decisions, steps that exist out of habit. Then automate anything that repeats the same way, like lead alerts, invoices, and reminders. Then delegate the rest with a short how-to and clear success criteria. What is left is your real work.

[45–60s CTA]
Pick one task to delete this week. Save this and tell me what you chose.`,
  },
  {
    id: 'rent-or-own-your-audience',
    batch: 'Batch 02',
    pillar: 'Digital Marketing',
    title: 'Rent Your Audience Or Own It',
    hookType: 'Contrarian / Owned Audience',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OWNED AUDIENCE',
        headline: 'Rent Your Audience Or Own It.',
        highlight: 'Own It',
        body: 'Platforms can change your reach overnight. Your email list cannot.',
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'THE DIFFERENCE',
        headline: 'Social Reach vs Email List',
        highlight: 'Email List',
        visual: {
          type: 'split',
          left: {
            tag: 'RENTED',
            title: 'Social Followers',
            points: ['Algorithm decides reach', 'Platform can change rules', 'Hard to contact directly'],
            tone: 'danger',
          },
          right: {
            tag: 'OWNED',
            title: 'Email List',
            points: ['You decide when to send', 'Portable if platforms change', 'Direct line to buyers'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 01',
        headline: 'Give A Reason To Subscribe',
        highlight: 'Reason To Subscribe',
        bullets: [
          'Offer one genuinely useful checklist.',
          'Say exactly what they will get.',
          'Ask for the email address only.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STEP 02',
        headline: 'Send A Simple Welcome Sequence',
        highlight: 'Welcome Sequence',
        visual: {
          type: 'flow',
          title: 'FIRST EIGHT DAYS',
          steps: [
            { label: 'Day 0: Deliver', sub: 'Send the freebie' },
            { label: 'Day 2: Teach', sub: 'One useful tip', active: true },
            { label: 'Day 5: Prove', sub: 'A real example' },
            { label: 'Day 8: Invite', sub: 'A soft next step' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STEP 03',
        headline: 'Send Consistently',
        highlight: 'Consistently',
        bullets: [
          'Pick a schedule you can keep.',
          'Lead with one useful idea.',
          'Keep one clear call to action.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'OWN YOUR REACH',
        headline: 'Build The List Before You Need It.',
        highlight: 'The List',
        body: 'Start with one useful freebie and one welcome email.',
        actionTag: 'SAVE · DO YOU HAVE AN EMAIL LIST YET?',
        accent: 'blue',
      },
    ],
    instagramCaption: `Social platforms can change your reach overnight. An email list is the audience you actually own.

Rented: social followers. The algorithm decides who sees you.
Owned: your email list. You decide when to send.

How to start:
1. Offer one genuinely useful checklist and say exactly what they get
2. Send a simple welcome sequence: deliver on day 0, teach on day 2, share proof on day 5, invite on day 8
3. Send consistently on a schedule you can keep

Build the list before you need it.

Do you have an email list yet?

#emailmarketing #digitalmarketing #smallbusiness #contentmarketing #entrepreneurship`,
    linkedinPost: `Social followers are rented. An email list is owned.

Platforms can change reach, rules, or features overnight. A list of people who asked to hear from you is a direct line you control.

How to start without overcomplicating it:
1. Offer one genuinely useful checklist and say exactly what people will get
2. Send a simple welcome sequence: deliver on day 0, teach on day 2, share a real example on day 5, make a soft invitation on day 8
3. Send on a schedule you can keep, with one idea and one clear call to action

Build the list before you need it.

Do you have an email list yet, and how often do you send?`,
    linkedinFirstComment: `If you already have a list, what was the first freebie that worked for you? I would like to hear what people offer.`,
    xPost: `Social followers are rented. Your email list is owned.

Start simple:
1. One useful freebie
2. A welcome sequence (day 0, 2, 5, 8)
3. Send consistently

Build the list before you need it.`,
    videoScript: `[0–3s HOOK]
Are you renting your audience, or do you own it?

[3–15s PROBLEM]
Social platforms can change your reach overnight. Your followers belong to the platform, not to you.

[15–45s BREAKDOWN]
An email list is the audience you own. Offer one genuinely useful checklist and say exactly what people will get. Then send a simple welcome sequence: deliver on day zero, teach something on day two, share a real example on day five, and make a soft invitation on day eight. Then send consistently.

[45–60s CTA]
Build the list before you need it. Save this and tell me if you have one yet.`,
  },
  ...contentBankBatch3a,
  ...contentBankBatch3b,
]
