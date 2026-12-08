// ============================================================================
// MARVEL DEVELOPS — BATCH 03 (PART B: POSTS 34–48)
// Focus: Websites & Sales, Automation, SEO & AI Search, Digital Marketing,
//        Business Leverage, Tech & Reports, and Builder Mindset
// ============================================================================

import type { ContentPost } from './content-bank'

export const contentBankBatch3b: ContentPost[] = [
  {
    id: 'homepage-above-the-fold-blueprint',
    batch: 'Batch 03',
    pillar: 'Websites & Sales',
    title: 'The Only 4 Things That Belong at the Top of Your Website',
    hookType: 'Teardown / Website Hero',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'HERO BLUEPRINT',
        headline: 'The Only 4 Things That Belong At The Top Of Your Site.',
        highlight: 'Top Of Your Site',
        body: 'Win attention before the visitor even touches their thumb to scroll.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE CLEAN STRUCTURE',
        headline: 'Focus Beats Decoration',
        highlight: 'Decoration',
        body: 'Cut extra menus and competing links so the eye lands straight on your promise.',
        visual: {
          type: 'browser',
          url: 'yourbusiness.com',
          mode: 'focused',
          caption: 'Headline + subheadline + proof + 1 clear button above the fold',
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'ITEMS 01 & 02',
        headline: 'Clear Promise + Target Buyer',
        highlight: 'Clear Promise',
        bullets: [
          'Headline: state the exact outcome you deliver in plain words.',
          'Subheadline: explain who it is for and how it works in 1–2 lines.',
          'Skip clever poetry nobody understands quickly.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'ITEMS 03 & 04',
        headline: 'One Main Button + Visible Proof',
        highlight: 'Visible Proof',
        bullets: [
          'Button label matches action: "Book a 15-Min Call" or "Get Free Audit".',
          'Show 1–2 real numbers or client results right below the button.',
          'Add one calm visual showing your product or service in action.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT TO REMOVE',
        headline: 'Cut Auto-Sliding Carousels At The Top',
        highlight: 'Auto-Sliding',
        body: 'Moving hero sliders distract readers and split your message across 4 weak offers.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: '5-SECOND CHECK',
        headline: 'Screenshot Your Top Screen And Audit It Today.',
        highlight: 'Top Screen',
        body: 'Could a new visitor explain what you sell from that single screenshot?',
        actionTag: 'SAVE · SHARE WITH SOMEONE LAUNCHING A SITE',
        accent: 'emerald',
      },
    ],
    instagramCaption: `You have roughly 5 seconds when someone lands on your website. Everything depends on the top screen before they scroll.

Only 4 things belong there:
1. A plain-English headline stating what you do
2. A short subheadline naming who you help
3. One unmistakable main action button
4. One piece of concrete proof right underneath

Cut moving image sliders and vague slogans — clarity converts.

#webdesign #landingpage #smallbusiness #websites #conversion`,
    linkedinPost: `The top section of your homepage carries 80% of the weight. If a visitor cannot decode what you do before scrolling, most won't scroll at all.

Only four blocks belong above the fold:
1. Clear outcome headline (skip vague buzzwords)
2. Short subheadline naming who it is for
3. One unmistakable main button
4. Real proof or client outcome line directly underneath

Bonus fix: delete auto-sliding hero banners. Nobody reads slide 3 — pick your strongest message and lead with it.

Does the top of your website pass a 5-second screenshot test?`,
    linkedinFirstComment: `Take a screenshot of your site on mobile right now and ask a friend outside your industry what you sell — their answer tells you everything.`,
    xPost: `4 things belong at the top of your website:

1. Plain headline: what you solve
2. Subheadline: who it's for
3. One clear main button
4. One real proof line underneath

Delete hero sliders. Clarity sells.`,
    videoScript: `[0–3s HOOK]
Only four things belong at the top of your website — everything else just distracts buyers.

[3–15s PROBLEM]
Moving sliders, vague slogans, and five competing buttons confuse visitors in the first five seconds so they close the tab.

[15–45s BREAKDOWN]
Keep it to four blocks: first, a clear headline saying what outcome you deliver. Second, a short line naming who you help. Third, one main action button. Fourth, concrete proof right underneath. That single screenshot should tell a stranger everything.

[45–60s CTA]
Save this and screenshot the top of your own site today.`,
  },
  {
    id: 'why-your-pricing-page-scares-buyers',
    batch: 'Batch 03',
    pillar: 'Websites & Sales',
    title: 'Why Hiding Your Pricing Costs You Better Clients',
    hookType: 'Sales & Trust',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'TRANSPARENT PRICING',
        headline: 'Hiding Your Pricing Costs You The Best Buyers.',
        highlight: 'Hiding Your Pricing',
        body: 'Good buyers do not want a mystery call just to find out whether you cost $500 or $50,000.',
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'BUYER EXPERIENCE',
        headline: '"Contact Us" Only vs Clear Ranges',
        highlight: 'Clear Ranges',
        visual: {
          type: 'split',
          left: {
            tag: 'HIDDEN PRICING',
            title: 'Mystery Sales Calls',
            points: ['Attracts tire-kickers', 'Scares busy executives away', 'Wastes 30-min qualification calls'],
            tone: 'danger',
          },
          right: {
            tag: 'STARTING RANGES',
            title: 'Pre-Qualified Leads',
            points: ['Right budgets book fast', 'Builds instant honesty & trust', 'Every discovery call counts'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHEN CUSTOM QUOTES VARY',
        headline: 'You Do Not Need Exact Prices — Show Anchors',
        highlight: 'Show Anchors',
        bullets: [
          'Show realistic "Starting from $X" tiers for common packages.',
          'List what is included in each tier clearly.',
          'Let custom projects state "Custom Scope ($X+ depending on integrations)".',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE BONUS EFFECT',
        headline: 'Clear Tiers Filter Out Bad Fits Automatically',
        highlight: 'Filter Out',
        bullets: [
          'Tiny budgets opt out quietly instead of wasting an hour on Zoom.',
          'Serious buyers respect directness and arrive ready to talk.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'ADD PROOF BESIDE NUMBERS',
        headline: 'Pair Price Ranges With Outcomes',
        highlight: 'Outcomes',
        body: 'Always connect investment to time saved, extra sales captured, or staff payroll reduced.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'PRICING HONESTY',
        headline: 'Respect Your Buyer’s Time With Clear Starting Numbers.',
        highlight: 'Starting Numbers',
        body: 'When buyers know your ballpark upfront, sales conversations start warmer.',
        actionTag: 'SAVE · DO YOU SHOW PRICES ON YOUR SITE?',
        accent: 'gold',
      },
    ],
    instagramCaption: `When every service page says only "Contact Us for Pricing," busy high-budget buyers often assume you will trap them in a pushy sales pitch — and bounce.

At the same time, bargain hunters book your calendar only to hear your price and vanish.

Show starting ranges instead:
- "Starter Website Builds from $X"
- "Custom Client Portals from $Y"
- Clear list of what's included + timeline

It respects serious buyers' time and saves your calendar automatically.

#pricing #sales #b2b #smallbusiness #websites`,
    linkedinPost: `Putting zero price ranges anywhere on your website creates two opposite problems:

1. Serious buyers with real budgets hesitate to book because they hate mystery sales calls.
2. People with 10% of your minimum budget fill up your calendar.

Even if every project is customized, showing transparent "Starting from" ranges or sample tiers solves both issues immediately.

Right-fit buyers feel respected. Poor fits self-filter politely. Every Zoom call becomes meaningful.

Do you list starting prices on your website, or keep pricing private until calls?`,
    linkedinFirstComment: `Showing 2–3 clear package tiers plus a "Custom Build" starting threshold works smoothly for almost every service firm.`,
    xPost: `Zero pricing on your site =
- Good buyers skip the mystery call
- Tiny budgets fill your calendar

Post "Starting from $X" tiers + clear inclusions.
Better calls. Less wasted time.`,
    videoScript: `[0–3s HOOK]
Hiding your pricing behind a contact button might be chasing away your best clients.

[3–15s PROBLEM]
Busy buyers want to know whether you charge five hundred or fifteen thousand before booking a thirty-minute Zoom call. And without ranges, low-budget leads waste your calendar.

[15–45s BREAKDOWN]
You don't need rigid prices for custom work — just show clear starting numbers and tiers. List what is included and typical timelines. Right-fit clients appreciate the honesty, and poor fits filter themselves out automatically.

[45–60s CTA]
Save this and review how clearly your offer shows starting ranges.`,
  },
  {
    id: 'email-welcome-mistake-most-brands-make',
    batch: 'Batch 03',
    pillar: 'Digital Marketing',
    title: 'Why Most New Subscribers Forget You Within 48 Hours',
    hookType: 'Email Marketing / Retention',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'EMAIL RETENTION',
        headline: 'New Subscribers Forget You In 48 Hours Without A Welcome.',
        highlight: '48 Hours',
        body: 'Working hard for an email signup and then going quiet for 3 weeks kills trust fast.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE FIRST WEEK',
        headline: 'A Clean 4-Email Welcome Flow',
        highlight: 'Welcome Flow',
        body: 'Teach, share one proof example, and ask a real reply question automatically.',
        visual: {
          type: 'flow',
          title: 'AUTOMATED FIRST-WEEK SEQUENCE',
          steps: [
            { label: 'Instant Delivery', sub: 'Send promised asset' },
            { label: 'Day 2 Quick Win', sub: '1 tip they use fast', active: true },
            { label: 'Day 4 Case Proof', sub: 'Before & after story' },
            { label: 'Day 7 Question', sub: 'Invite 1 real reply' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'MISTAKE 01',
        headline: 'Stop Sending Giant Newsletters First',
        highlight: 'Giant Newsletters',
        bullets: [
          'Welcome emails should read like a plain note from a real person.',
          'Avoid heavy banner graphics that land in Promotions tabs.',
          'Keep emails short: 150–250 words and one clear idea.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'MISTAKE 02',
        headline: 'Pitching Too Hard On Email One',
        highlight: 'Email One',
        bullets: [
          'Deliver what they asked for right at the top.',
          'Earn curiosity before asking for a purchase.',
          'Replies boost inbox delivery for every email you send later.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'BEST TRICK',
        headline: 'Ask One Easy Question In Your P.S.',
        highlight: 'One Easy Question',
        body: '"Reply with your biggest bottleneck right now — I read every email." Conversations beat broadcasts.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'SET IT UP ONCE',
        headline: 'Write Your 4 Welcome Emails Once And Automate Forever.',
        highlight: 'Automate Forever',
        body: 'Every future subscriber gets your sharpest first impression automatically.',
        actionTag: 'SAVE · HOW DO YOU WELCOME NEW SUBSCRIBERS?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `When someone joins your email list, their interest is highest in the first 48 hours. If they get a confirmation screen and silence for 2 weeks, they forget why they signed up.

Build a simple 4-email welcome flow once:
1. Instant: deliver the promised checklist/guide fast
2. Day 2: 1 short practical tip they can use in 5 minutes
3. Day 4: 1 brief real client before-and-after story
4. Day 7: ask one real question to start conversations

Keep them plain, short, and human.

#emailmarketing #digitalmarketing #newsletters #automation #smallbusiness`,
    linkedinPost: `Working hard to get an email subscriber and then waiting 3 weeks to send them anything wastes your warmest window.

The first 48 hours after signup are when attention is highest.

A simple 4-email welcome sequence runs once you build it:
- Email 1 (Instant): deliver the resource cleanly with zero fluff
- Email 2 (Day 2): share one practical 3-minute win
- Email 3 (Day 4): tell a real client story showing what changed
- Email 4 (Day 7): invite a real 1-sentence reply ("What are you building right now?")

Plain-text emails feel human, land in primary inboxes, and start actual client conversations.

Do new subscribers get an automatic welcome flow from you today?`,
    linkedinFirstComment: `Inviting replies in your welcome email also signals email providers that people want your messages, improving open rates long-term.`,
    xPost: `Your email subscribers are warmest in the first 48 hours.

Automate a 4-email welcome flow:
- Instant: deliver promised guide
- Day 2: 1 fast tactical tip
- Day 4: 1 real proof story
- Day 7: ask 1 question for replies

Plain text beats heavy graphics.`,
    videoScript: `[0–3s HOOK]
If someone joins your email list today and gets nothing for two weeks, they will completely forget who you are.

[3–15s PROBLEM]
Brands spend money getting leads, then go silent until their next monthly newsletter. By then, subscribers mark it spam or ignore it.

[15–45s BREAKDOWN]
Write four short plain-text welcome emails once: immediately deliver what you promised, send one quick useful tip on day two, share a real before-and-after client story on day four, and ask a genuine question on day seven to spark real replies.

[45–60s CTA]
Save this and set up those four emails once so every subscriber gets your best welcome.`,
  },
  {
    id: 'case-study-beats-testimonials',
    batch: 'Batch 03',
    pillar: 'Websites & Sales',
    title: '1 Specific Before-and-After Story Beats 20 Generic Testimonials',
    hookType: 'Proof / Authority',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'BETTER PROOF',
        headline: '1 Specific Story Beats 20 "Great Work!" Quotes.',
        highlight: '1 Specific Story',
        body: 'Buyers barely believe generic 5-star praise anymore — they trust concrete before-and-after details.',
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'WEAK VS STRONG PROOF',
        headline: 'Generic Praise vs Concrete Case Snapshot',
        highlight: 'Case Snapshot',
        visual: {
          type: 'split',
          left: {
            tag: 'GENERIC QUOTE',
            title: '"Amazing Team!"',
            points: ['Could be written about anyone', 'Shows zero business impact', 'Easy for skeptics to ignore'],
            tone: 'danger',
          },
          right: {
            tag: 'MINI CASE STUDY',
            title: 'Real Result Shown',
            points: ['Exact messy problem before', 'System built in clear steps', 'Verified hours or calls saved'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE 3-PART TEMPLATE',
        headline: 'Write A Strong Case Study In 10 Minutes',
        highlight: '10 Minutes',
        bullets: [
          '1. The Before Bottleneck: what was breaking or leaking hours?',
          '2. The Simple Fix: what system, site, or workflow changed?',
          '3. The Concrete Result: realistic measurable improvement.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'KEEP NUMBERS REALISTIC',
        headline: 'Honest Numbers Outperform Crazy Claims',
        highlight: 'Honest Numbers',
        bullets: [
          '"Saved 15 hours/week" sounds believable and serious.',
          '"10x revenue overnight" makes smart buyers suspicious.',
          'Show screenshots of real products or workflows whenever possible.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHERE TO USE THEM',
        headline: 'Put One Story Everywhere Buyers Decide',
        highlight: 'Everywhere',
        body: 'Put a 3-sentence case snapshot near your homepage form, pricing section, and proposals.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'BUILD PROOF TODAY',
        headline: 'Write Down 3 Real Before-And-After Wins.',
        highlight: 'Before-And-After',
        body: 'A single realistic story converts better than a wall of vague adjectives.',
        actionTag: 'SAVE · SHARE WITH YOUR TEAM',
        accent: 'gold',
      },
    ],
    instagramCaption: `"They were great to work with!" is nice to read — yet a new buyer scrolling your website barely blinks at it.

Buyers want to recognize THEIR problem in someone else's story.

Use this 3-part format for every finished project:
1. Before: what bottleneck was costing time or sales?
2. Fix: what system or clean solution was shipped?
3. After: what measurable improvement happened (hours saved, calls reduced, speed gained)?

Keep metrics realistic and grounded — honest numbers sell bigger projects than hype.

#socialproof #casestudy #sales #webdesign #b2b`,
    linkedinPost: `One specific before-and-after story closes more deals than twenty generic "great job, highly recommend!" testimonials.

When a B2B buyer checks your site, they are asking one question:
"Have you fixed the exact problem I have right now?"

Write short 3-part proof blocks instead:
1. The bottleneck before (messy spreadsheets, manual WhatsApp order tracking, slow storefront)
2. What changed (clean portal, fast site, automated invoicing)
3. The measurable shift (hours/week saved, fewer status messages, faster replies)

Real, realistic numbers build 10× more credibility than exaggerated "10x growth" slogans.

When did you last turn a client win into a clear 3-line story?`,
    linkedinFirstComment: `You don't need a 2,000-word PDF — 3 punchy bullet points and 1 real screenshot on your homepage already work.`,
    xPost: `1 concrete before-and-after story > 20 "great service!" quotes.

Format:
1. Problem before
2. What you built/fixed
3. Realistic measured result

Buyers trust specific proof.`,
    videoScript: `[0–3s HOOK]
Nobody trusts generic five-star quotes anymore — here is what actually convinces buyers.

[3–15s PROBLEM]
Quotes like "amazing work, highly recommend" tell a new customer zero information about whether you can solve their specific problem.

[15–45s BREAKDOWN]
Write a three-part story instead: first, name the exact headache before; second, explain simply what system you built; third, show a realistic result like fifteen hours saved each week or eighty percent fewer status calls. Honest specifics close high-ticket buyers fast.

[45–60s CTA]
Save this three-part structure and write up one real client win today.`,
  },
  {
    id: 'automation-breaks-without-process',
    batch: 'Batch 03',
    pillar: 'Automation',
    title: 'Never Automate a Broken Process — Fix the Steps First',
    hookType: 'Operations / Systems Truth',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OPERATIONS FIRST',
        headline: 'Automating A Messy Process Just Makes Chaos Faster.',
        highlight: 'Messy Process',
        body: 'Software scales whatever workflow you hand it — clean up the steps before wiring tools.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE RIGHT ORDER',
        headline: 'Four Steps Before Touching Any Tool',
        highlight: 'Any Tool',
        body: 'Simplify manually for one week, document it cleanly, THEN automate.',
        visual: {
          type: 'flow',
          title: 'CLEAN AUTOMATION BUILD ORDER',
          steps: [
            { label: 'Map Current Steps', sub: 'Write every handoff' },
            { label: 'Cut Dead Steps', sub: 'Remove duplicates', active: true },
            { label: 'Test Manually', sub: 'Verify 5 real runs' },
            { label: 'Automate & Alert', sub: 'Add error pings' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'SIGNS A PROCESS IS BROKEN',
        headline: 'Three Red Flags Before Automating',
        highlight: 'Red Flags',
        bullets: [
          'Two staff members do the same task in two totally different ways.',
          'Nobody knows where the final source of truth lives.',
          'Half your steps exist only to catch mistakes from earlier steps.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'PROTECT RELIABILITY',
        headline: 'Always Build Failure Alerts',
        highlight: 'Failure Alerts',
        bullets: [
          'If a webhook or API stalls, alert your phone or email immediately.',
          'Never let an unpaid or failed lead vanish silently.',
          'Keep a simple fallback log.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY SIMPLER LASTS',
        headline: 'A 4-Step Flow Beats A 25-Step Maze',
        highlight: '4-Step Flow',
        body: 'Fewer moving parts break less, cost less to maintain, and stay easy for any teammate to understand.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'SYSTEMS DISCIPLINE',
        headline: 'Write It Clean On Paper First. Then Wire It.',
        highlight: 'On Paper First',
        body: 'Half of a workflow problem disappears just by drawing the steps clearly.',
        actionTag: 'SAVE · SHARE WITH AN OPERATIONS LEAD',
        accent: 'blue',
      },
    ],
    instagramCaption: `Automating a broken workflow does not fix your operations — it just runs bad habits at 100 miles an hour.

Follow this order before connecting Zapier, Make, or n8n:
1. Write down every current step on paper
2. Delete duplicate approvals and pointless steps
3. Test the clean steps manually across 5 real orders
4. Wire the automation + add error alerts if anything fails

Simple 4-step workflows last for years.

#automation #n8n #operations #businesssystems #smallbusiness`,
    linkedinPost: `The fastest way to break a business automation is automating steps nobody agreed on in the first place.

When two team members handle customer intake differently and nobody knows which spreadsheet is accurate, wiring software on top only produces faster errors.

Always do these 4 steps first:
1. Map the current workflow honestly
2. Cut unnecessary handoffs and duplicate entries
3. Run the cleaner steps manually 5 times
4. Automate cleanly AND include instant failure alerts

Clean process first. Code and automation second.

What is one workflow in your team that needs simplifying before anyone automates it?`,
    linkedinFirstComment: `Rule we use on every n8n build: every automation gets an error-notification branch so silent failures never slip through.`,
    xPost: `Never automate chaos.

Order:
1. Map current steps
2. Delete dumb steps
3. Test 5 times manually
4. Automate + add failure alerts

Simple 4-step flows rarely break.`,
    videoScript: `[0–3s HOOK]
If you automate a messy process, you just create mistakes faster.

[3–15s PROBLEM]
Teams often jump straight into connecting tools while two staff members are still doing the job in completely different ways.

[15–45s BREAKDOWN]
Write every step on paper first. Cut out duplicate work nobody needs. Run the clean version manually five times to verify it works. THEN automate it, and always wire up an instant error alert if a step fails.

[45–60s CTA]
Save this before building your next workflow.`,
  },
  {
    id: 'google-search-console-5-min-check',
    batch: 'Batch 03',
    pillar: 'SEO & AI Search',
    title: 'The 5-Minute Monthly Search Check Most Site Owners Skip',
    hookType: 'Quick Win / SEO Hygiene',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'FREE SEO TOOL',
        headline: 'The 5-Minute Monthly Search Check Most Owners Skip.',
        highlight: '5-Minute',
        body: 'Google Search Console shows free data on why people find or miss your business.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT TO CHECK',
        headline: 'Three Numbers Worth 5 Minutes A Month',
        highlight: 'Three Numbers',
        body: 'Ignore vanity dashboards — just monitor indexing, click rate, and broken pages.',
        visual: {
          type: 'scorecard',
          title: 'MONTHLY GOOGLE & BING HEALTH',
          metrics: [
            { label: 'Key Pages Indexed', score: 100, display: '100%' },
            { label: 'Broken 404 Errors', score: 98, display: 'Zero' },
            { label: 'Sitemap Status', score: 100, display: 'Clean' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'CHECK 01',
        headline: 'High Impressions, Low Clicks = Weak Title',
        highlight: 'Weak Title',
        bullets: [
          'If thousands see your link and under 1% click, rewrite the page title.',
          'Make the promise match what the searcher typed.',
          'Include clear benefits instead of bland brand names.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'CHECK 02',
        headline: 'Spot Pages Sitting On Page 2 (Positions 8–18)',
        highlight: 'Positions 8–18',
        bullets: [
          'Pages ranking #9–#15 are one small update away from page 1.',
          'Add 3 answered FAQs and internal links from your other guides.',
          'Refresh outdated years or missing examples.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'CHECK 03',
        headline: 'Check Bing Webmaster Tools Too',
        highlight: 'Bing Webmaster',
        body: 'Bing powers Microsoft searches AND feeds ChatGPT Search — verify zero crawl errors on both.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'MONTHLY RITUAL',
        headline: 'Put A 5-Minute Search Check On Your Calendar.',
        highlight: 'Search Check',
        body: 'Free data, practical fixes, zero paid SEO software required.',
        actionTag: 'SAVE · DO YOU CHECK GOOGLE SEARCH CONSOLE MONTHLY?',
        accent: 'blue',
      },
    ],
    instagramCaption: `You don't need expensive SEO tools to spot quick traffic wins. Google Search Console is free — yet most business owners set it up once and never open it again.

Check these 3 things in 5 minutes each month:
1. Pages with high impressions + tiny click rate -> improve the blue headline title
2. Keywords ranking positions #9–#18 -> add clear FAQs and links from other pages
3. Unindexed pages or 404 errors -> fix in Search Console and Bing Webmaster Tools

Takes 5 minutes and compounds every month.

#seo #googlesearchconsole #digitalmarketing #smallbusiness #websitetips`,
    linkedinPost: `Most small businesses ignore the best free traffic report available to them: Google Search Console (and Bing Webmaster Tools).

Here is a 5-minute monthly routine that beats expensive SEO dashboards:
1. Find pages ranking positions #8–#18: expand them slightly with real buyer questions and internal links to push onto page 1.
2. Find high-impression, low-click queries: rewrite your page title tag so it earns the click.
3. Check Indexing Errors & 404s so important service pages never quietly drop out of search.

Simple hygiene beats chasing algorithm rumors every time.

When was the last time you opened Search Console?`,
    linkedinFirstComment: `Pro tip: export Search Console queries sorted by Impressions descending — top lines with <1.5% CTR are instant headline upgrade wins.`,
    xPost: `5-min monthly Google Search Console check:

1. High impressions + low CTR -> rewrite title tag
2. Positions 8–18 -> add FAQ + internal links
3. Indexing tab -> fix broken/dropped URLs

Free data. Zero expensive tools needed.`,
    videoScript: `[0–3s HOOK]
You do not need expensive software for SEO — spend five minutes inside Google Search Console once a month.

[3–15s PROBLEM]
Most business owners connect Search Console when their site launches and never open it again, missing easy traffic sitting right on page two.

[15–45s BREAKDOWN]
Look at three simple things: pages getting lots of views with few clicks need sharper titles; pages ranking between eight and eighteen just need a couple more clear answers and links to climb onto page one; and check indexing in both Google and Bing so zero pages silently fail.

[45–60s CTA]
Save this and put a five-minute monthly check on your calendar.`,
  },
  {
    id: 'why-clients-ghost-after-proposals',
    batch: 'Batch 03',
    pillar: 'Business Leverage',
    title: 'Why Clients Ghost After Receiving Your Proposal (And How to Stop It)',
    hookType: 'Sales Closing Fix',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SALES CLOSING',
        headline: 'Why Clients Ghost After Reading Your Proposal.',
        highlight: 'Ghost',
        body: 'Emailing a cold PDF and waiting silently almost guarantees "we need to think about it."',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE FIX',
        headline: 'Never Send A Proposal Without A Walkthrough',
        highlight: 'A Walkthrough',
        body: 'Present scope, price, and next steps live — or attach a 3-minute screen video.',
        visual: {
          type: 'flow',
          title: 'PROPOSAL FLOW THAT CLOSES',
          steps: [
            { label: 'Align On Call', sub: 'Confirm budget range' },
            { label: '2-Page Summary', sub: 'Plain outcome focus', active: true },
            { label: 'Live Review / Loom', sub: 'Walk through choices' },
            { label: 'Clear Next Step', sub: 'Deposit or yes/no date' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY SILENCE HAPPENS',
        headline: 'Three Reasons Proposals Stall',
        highlight: 'Proposals Stall',
        bullets: [
          'They saw a surprise price because you never checked budget on the call.',
          'The PDF had 12 confusing pages instead of 1 clear summary.',
          'Nobody scheduled a decision follow-up date before hanging up.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'BETTER FOLLOW-UP',
        headline: 'Replace "Just Checking In" With Value',
        highlight: 'Just Checking In',
        bullets: [
          'Ask directly: "Does timeline or budget feel off anywhere?"',
          'Make a "no" easy — closing dead deals frees mental space.',
          'Give 2 clear start dates if your calendar fills up honestly.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'KEEP IT SHORT',
        headline: 'A Good Proposal Takes 2 Minutes To Read',
        highlight: '2 Minutes',
        body: 'Problem summary, exact deliverables, timeline, price, and payment steps. Nothing else needed.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'CLOSE CALMLY',
        headline: 'Discuss Numbers Before Formatting A Single Slide.',
        highlight: 'Discuss Numbers',
        body: 'Surprises kill deals; clarity closes them.',
        actionTag: 'SAVE · WHAT IS YOUR FAVORITE PROPOSAL TIP?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Sending a 12-page proposal PDF into a cold inbox and hoping for a "yes" is why so many service deals go silent.

Fix how you send proposals:
1. Check budget ballpark on the discovery call FIRST (zero price shock later)
2. Keep the proposal short: problem, solution, timeline, price, next step
3. Walk through it live or include a 3-minute video walkthrough
4. Agree on a clear decision date before ending the call

And stop sending "just checking in!" — ask directly if scope or timing feels off.

#sales #b2bsales #freelancing #entrepreneurship #consulting`,
    linkedinPost: `If clients keep ghosting right after receiving your proposal, the problem is rarely the PDF design — it happens before you hit send.

Three simple adjustments cut proposal ghosting dramatically:
1. Confirm the ballpark investment aloud on the discovery call so the written number is never a shock.
2. Cut 12 pages down to a 2-minute summary: problem, deliverables, timeline, price, start step.
3. Walk through it together live (or send a short 2–3 min video walkthrough) and set a specific decision day.

Bonus: make it easy for a prospect to say "not right now." Clear answers beat awkward silence.

How do you present proposals today — live call or email PDF?`,
    linkedinFirstComment: `A short 3-minute Loom video explaining the proposal scope often doubles reply speed compared to plain text.`,
    xPost: `Why proposals get ghosted:
- Price surprise (not discussed on call)
- 12 pages of fluff
- Sent into a cold inbox with no review call

Fix: confirm budget live -> 2-page summary -> 3-min walkthrough -> set decision day.`,
    videoScript: `[0–3s HOOK]
If clients disappear right after you send a proposal, stop emailing cold PDFs and hoping for the best.

[3–15s PROBLEM]
Most deals stall because the client sees a surprise price inside a ten-page document with nobody there to explain what they are paying for.

[15–45s BREAKDOWN]
Fix three things: discuss the budget range aloud on your first call so there are zero surprises. Keep your written summary under two pages. And walk through it on a quick call or attach a three-minute screen video explaining each milestone. Always agree on a clear decision day.

[45–60s CTA]
Save this before sending your next proposal.`,
  },
  {
    id: 'one-core-post-five-platforms',
    batch: 'Batch 03',
    pillar: 'Digital Marketing',
    title: 'How One Good Idea Turns Into 5 Posts Without Burning Out',
    hookType: 'Content Leverage System',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'CONTENT LEVERAGE',
        headline: 'One Strong Idea Should Feed Five Platforms.',
        highlight: 'Five Platforms',
        body: 'Do not invent 35 different topics every week — turn 1 real lesson into every format.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE HUB MODEL',
        headline: 'Write Deep Once. Repurpose Everywhere.',
        highlight: 'Write Deep Once',
        body: 'One practical guide or breakdown feeds LinkedIn, Instagram, X, video, and newsletter cleanly.',
        visual: {
          type: 'radar',
          centerLabel: '1 CORE LESSON',
          nodes: ['LinkedIn', 'IG Carousel', 'Short Video', 'X Summary', 'Newsletter', 'Site Guide'],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHERE IDEAS COME FROM',
        headline: 'Mine Real Client Conversations',
        highlight: 'Real Client',
        bullets: [
          'Every question a client asked on Zoom this week is a post.',
          'Every bug or system bottleneck you fixed is a case snippet.',
          'Every bad industry habit you dislike is a contrarian post.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'ADAPT THE SHAPE',
        headline: 'Same Insight, Native Platform Feel',
        highlight: 'Native Platform',
        bullets: [
          'X: 1 punchy takeaway under 240 characters.',
          'Instagram/LinkedIn: visual carousel + short story caption.',
          'Video: 45-second talking breakdown using the same 3 points.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'ZERO GUILT',
        headline: 'Nobody Sees All Your Platforms Every Day',
        highlight: 'Every Day',
        body: 'Repetition builds memory. If someone reads it twice, they usually needed the reminder.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'BUILD A VAULT',
        headline: 'Create Once. Multiply Everywhere.',
        highlight: 'Multiply',
        body: 'Store every angle together in one place so daily posting takes under 5 minutes.',
        actionTag: 'SAVE · HOW MANY PLATFORMS DO YOU POST TO?',
        accent: 'blue',
      },
    ],
    instagramCaption: `Trying to invent 5 brand-new ideas every day is the fastest path to quitting content in week 3.

Instead, build around ONE strong real-world lesson a week:
- 1 visual carousel (Instagram + LinkedIn)
- 1 crisp story post (LinkedIn)
- 1 short 200-char punchline (X)
- 1 45-second phone video using the exact same points
- 1 deeper breakdown (blog or Substack)

Same core value, shaped natively for each app. Zero daily blank-page stress.

#contentmarketing #socialmedia #personalbrand #productivity #creators`,
    linkedinPost: `Posting consistently across platforms gets easy the day you stop inventing fresh topics for every single app.

One client problem or system lesson should power an entire week:
- Deep guide / Substack essay: full nuance and story
- Visual carousel: 5–6 scannable slides for LinkedIn & Instagram
- X post: one sharp takeaway under 240 characters
- Short phone video: reading those exact 3 steps naturally in 45 seconds

Nobody follows you everywhere and catches every post. Repeating strong insights builds clarity, not annoyance.

What is your main starting format — written essay, carousel, or video?`,
    linkedinFirstComment: `Keeping a simple Content Vault where slides + captions + scripts sit side by side cuts daily posting time down to 5 minutes.`,
    xPost: `Stop inventing 30 ideas a week.

Take 1 real lesson -> shape it into:
- 1 Carousel
- 1 LinkedIn post
- 1 Short video script
- 1 Punchy X post
- 1 Newsletter

Create once. Distribute everywhere.`,
    videoScript: `[0–3s HOOK]
If posting across platforms feels exhausting, you are inventing way too many ideas from scratch.

[3–15s PROBLEM]
Trying to come up with a new topic every single morning for Instagram, LinkedIn, X, and video burns almost everyone out by week three.

[15–45s BREAKDOWN]
Take ONE real question a client asked you this week. Turn it into one carousel, one short LinkedIn breakdown, one punchy tweet, and one forty-five-second video speaking through the exact same points. Different formats reach different people with zero blank-page stress.

[45–60s CTA]
Save this and try reusing one idea across three apps this week.`,
  },
  {
    id: 'manual-spreadsheets-cost-report',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'When a Spreadsheet Stops Saving Money and Starts Costing Sales',
    hookType: 'Systems Upgrade / Tech',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OPERATIONS REPORT',
        headline: 'When Spreadsheets Start Costing You Real Sales.',
        highlight: 'Costing You',
        body: 'Excel and Google Sheets are brilliant tools — until your business outgrows manual tabs.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE TIPPING POINT',
        headline: 'Manual Work Bottlenecks Growth',
        highlight: 'Bottlenecks',
        body: 'As order volume rises, manual copy-paste slows deliveries and triggers human mistakes.',
        visual: {
          type: 'curve',
          title: 'ERRORS & HOURS LOST AS ORDERS GROW',
          xStart: '20 orders/mo',
          xEnd: '500 orders/mo',
          seriesA: { label: 'Manual Sheets', points: [8, 28, 72, 130, 195], tone: 'danger' },
          seriesB: { label: 'Connected Portal', points: [8, 12, 15, 18, 22], tone: 'success' },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: '4 WARNING SIGNS',
        headline: 'How To Spot Spreadsheet Overload',
        highlight: 'Overload',
        bullets: [
          'Two teammates accidentally overwrite each other’s rows.',
          'Someone spends Friday afternoons checking "is this invoice paid?".',
          'Broken formulas silently miscalculate quotes.',
          'Customers constantly ask for updates you keep inside private tabs.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SMART UPGRADE',
        headline: 'Keep Sheets Where They Shine, Replace The Chaos',
        highlight: 'Replace The Chaos',
        bullets: [
          'Keep quick financial math in Sheets or accounting tools.',
          'Move daily orders, client tracking, and invoicing to a clean portal.',
          'Let web forms and payments update records automatically.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'REAL RESULT',
        headline: 'Same Staff, Half The Follow-Up Noise',
        highlight: 'Follow-Up Noise',
        body: 'In real logistics builds we shipped, self-serve tracking and automated invoicing saved 15+ hours weekly.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'SPOT THE LEAKS',
        headline: 'Find Where Manual Spreadsheets Slow Your Team Down.',
        highlight: 'Slow Your Team',
        body: 'Score your business across 15 practical operations checkpoints in 2 minutes.',
        stat: { value: 'marveldevelops.com/checklist', label: 'Free interactive score + printable PDF' },
        accent: 'gold',
      },
    ],
    instagramCaption: `Spreadsheets are amazing for starting a business — and terrible when your whole team lives inside 14 messy tabs.

4 signs your business outgrew manual spreadsheets:
1. Staff accidentally overwrite rows or break formulas
2. Someone spends hours checking which invoices were paid
3. Customers constantly ask for status updates stored in private tabs
4. New website leads have to be copy-pasted manually

Keep Sheets for quick math. Move daily orders, client tracking, and billing into a simple automated workflow or portal.

Want to score which operational bottlenecks cost you the most hours? Run the free 2-minute check at marveldevelops.com/checklist.

#operations #businesssystems #automation #smallbusiness #spreadsheets`,
    linkedinPost: `Every growing service or logistics company eventually hits the spreadsheet ceiling.

Sheets are undefeated for quick financial modeling and early tracking. The trouble starts when 5 staff members copy-paste live customer orders, payments, and inventory across disconnected tabs every hour.

Four unmistakable signs it is time to upgrade:
1. Broken formulas or overwritten rows cause awkward client errors
2. Chasing invoice status takes hours every Friday
3. Customers constantly message "any update?" because they cannot see progress
4. Website inquiries still require manual copy-paste into your tracker

Moving just order tracking and invoicing into a clean automated flow consistently reclaims 10–15+ hours a week without hiring anyone new.

Which spreadsheet in your business still breaks most often?`,
    linkedinFirstComment: `You can score your full operations & automation setup across 15 checkpoints here (free, no call required): https://marveldevelops.com/checklist`,
    xPost: `4 signs your business outgrew spreadsheets:

1. Staff overwrite rows or break formulas
2. Hours lost checking unpaid invoices
3. Clients constantly ask "any update?"
4. Leads still copied & pasted by hand

Keep Sheets for math. Move live ops to a connected system.`,
    videoScript: `[0–3s HOOK]
Spreadsheets save money when you start out — until one day they quietly start costing you sales.

[3–15s PROBLEM]
When your whole team copies customer orders, payments, and deadlines across five different tabs, formulas break, invoices slip, and staff spend hours answering "any update?" messages.

[15–45s BREAKDOWN]
Watch for four signs: overwritten rows, manual payment chasing, private tracking clients can't see, and leads copied by hand. Keep spreadsheets for quick math, and move live tracking and invoicing into an automated workflow or portal. We have seen simple upgrades give teams back fifteen hours every week.

[45–60s CTA]
Score where your business loses the most manual hours in two minutes at marveldevelops.com/checklist.`,
  },
  {
    id: 'internal-links-free-seo-boost',
    batch: 'Batch 03',
    pillar: 'SEO & AI Search',
    title: 'The Free SEO Fix Hiding Inside Your Existing Pages',
    hookType: 'Quick Win / Internal Linking',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'INTERNAL LINKING',
        headline: 'The Free SEO Fix Already Sitting On Your Website.',
        highlight: 'Free SEO Fix',
        body: 'Orphan pages nobody links to rarely rank — connect your best pages cleanly.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HOW IT WORKS',
        headline: 'Connect Pages Like A Real Web',
        highlight: 'Like A Real Web',
        body: 'Link high-traffic articles directly to your key service and offer pages naturally.',
        visual: {
          type: 'radar',
          centerLabel: 'CORE SERVICE',
          nodes: ['Guide #1', 'Checklist', 'Case Study', 'FAQ Page', 'About Page', 'Blog Hub'],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THREE EASY RULES',
        headline: 'How To Add Internal Links Correctly',
        highlight: 'Add Internal Links',
        bullets: [
          'Use clear words: "see our website cost guide" beats "click here".',
          'Add 2–4 helpful links inside every new article back to older pages.',
          'Also edit OLD popular posts to link forward to new pages.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FIX ORPHAN PAGES',
        headline: 'No Page Should Have Zero Incoming Links',
        highlight: 'Zero Incoming',
        bullets: [
          'Search engines follow links to discover priority pages.',
          'AI search engines use page relationships to grasp your expertise.',
          'Human readers stay longer when the logical next guide sits right there.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'DON’T OVERDO IT',
        headline: 'Keep Links Helpful For Humans First',
        highlight: 'Humans First',
        body: 'Link only where a reader genuinely wants deeper context — never cram 20 blue links per paragraph.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: '15-MINUTE UPGRADE',
        headline: 'Connect Your Top 3 Articles To Your Main Offer Today.',
        highlight: 'Main Offer',
        body: 'Zero budget, zero plugins, noticeable lift in both reader flow and search visibility.',
        actionTag: 'SAVE · SHARE WITH ANYONE RUNNING A BLOG',
        accent: 'blue',
      },
    ],
    instagramCaption: `Most websites publish blog guides in isolation — zero links pointing between related articles, and zero clear paths back to their main service page.

Search engines AND human readers rely on internal links to understand which pages matter most.

15-minute SEO upgrade today:
1. Open your 3 most-visited articles
2. Link naturally using clear words ("see our operations checklist") instead of "click here"
3. Point each guide to related articles AND your primary service/resource page
4. Make sure zero good pages sit orphaned with no incoming links

#seo #blogging #digitalmarketing #websitetips #contentstrategy`,
    linkedinPost: `One of the highest-return SEO fixes takes 15 minutes and costs nothing: cleaning up internal links on pages you already published.

When a page sits "orphaned" with zero internal links pointing to it, Google, Bing, and visitors treat it as unimportant.

A simple checklist whenever you publish or audit content:
- Link backward from your new post to 2–3 relevant older guides
- Go back into 2 older posts and link forward to the new one
- Replace vague "click here" links with clear phrasing describing the destination
- Connect helpful guides directly to your core resource or service pages

Better for search crawlers, and way better for readers exploring your site.

Have you checked how many internal links point to your best pages?`,
    linkedinFirstComment: `Rule of thumb: every published guide should receive at least 2–3 internal links from other relevant pages on your domain.`,
    xPost: `Free 15-min SEO fix already on your site:

Internal linking.
- Zero orphan pages
- Link new posts -> old posts
- Link old posts -> new posts
- Describe what the link is ("website cost guide", not "click here")

Helps Google, Bing, and actual readers.`,
    videoScript: `[0–3s HOOK]
There is a free SEO fix already sitting inside your website, and it takes fifteen minutes.

[3–15s PROBLEM]
Most businesses publish blog posts that never link to each other, leaving good pages hidden with zero incoming links so Google assumes they barely matter.

[15–45s BREAKDOWN]
Open your top three articles today and add clear links connecting them to related guides and your main service pages. Use descriptive wording instead of "click here," and also update older popular posts to point toward newer ones.

[45–60s CTA]
Save this fifteen-minute fix and link your top pages together today.`,
  },
  {
    id: 'client-onboarding-first-48-hours',
    batch: 'Batch 03',
    pillar: 'Business Leverage',
    title: 'Win the Entire Project in the First 48 Hours After Payment',
    hookType: 'Client Retention & Referrals',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'CLIENT ONBOARDING',
        headline: 'Win The Whole Project In The First 48 Hours.',
        highlight: 'First 48 Hours',
        body: 'Buyer’s remorse hits right after wiring money — great onboarding melts it away instantly.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SYSTEM',
        headline: 'Four Steps Right After A Client Pays',
        highlight: 'Client Pays',
        body: 'Make clients feel completely looked after without manual scrambling.',
        visual: {
          type: 'flow',
          title: 'CALM 48-HOUR ONBOARDING FLOW',
          steps: [
            { label: 'Welcome Note', sub: 'Receipt + next steps' },
            { label: 'Asset Checklist', sub: '1 place to upload', active: true },
            { label: 'Kickoff Date', sub: 'Calendar booked' },
            { label: 'Friday Updates', sub: 'Clear weekly rhythm' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT CLIENTS WORRY ABOUT',
        headline: 'Kill Doubt Before It Starts',
        highlight: 'Kill Doubt',
        bullets: [
          'They wonder: "Did my payment go through? What happens next?"',
          'Never leave them waiting days for a basic confirmation.',
          'One clean welcome link beats 6 scattered WhatsApp voice notes.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STOP CHASING LOGOS',
        headline: 'Collect Assets Upfront In One Form',
        highlight: 'Assets Upfront',
        bullets: [
          'Request brand files, access, and goals on day 1.',
          'Explain WHY you need each item so it feels easy.',
          'Set a target date for asset submission so launches don’t slip.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'SET BOUNDARIES EARLY',
        headline: 'Tell Clients How Communication Works',
        highlight: 'Communication Works',
        body: 'Share expected reply hours and Friday progress updates on day 1 — calm boundaries create happier clients.',
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FIRST IMPRESSIONS',
        headline: 'Smooth Onboarding Turns Clients Into Raving Referrers.',
        highlight: 'Raving Referrers',
        body: 'Write your 48-hour checklist once and reuse it on every single client.',
        actionTag: 'SAVE · HOW DO YOUR FIRST 48 HOURS FEEL?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Right after a client pays a big deposit is when buyer's remorse creeps in fastest. If they get silence for 3 days, stress starts immediately.

Script your first 48 hours once:
1. Instant welcome confirmation + clear milestone timeline
2. One clean place to submit files, logins, and brand details
3. Confirmed kickoff call slot
4. Clear communication rhythm (e.g., weekly Friday progress summaries)

Organized onboarding protects your boundaries AND earns effortless referrals.

#clientexperience #servicebusiness #freelancing #operations #businessgrowth`,
    linkedinPost: `The emotional tone of an entire 8-week project is almost always set in the first 48 hours after payment clears.

Silence right after a wire transfer creates instant buyer anxiety.
A calm, organized onboarding sequence builds immediate relief and authority:

1. Same-day welcome message + exact milestones and dates
2. Single organized upload link for brand assets and logins (zero 14-email threads)
3. Kickoff call locked on the calendar
4. Clear communication expectation (reply hours + Friday progress recaps)

Set expectations kindly on Day 1, and half your future scope-creep problems disappear automatically.

What is the best onboarding touch you ever experienced as a client?`,
    linkedinFirstComment: `Even a simple Notion/web checklist + automated welcome email after deposit feels night-and-day compared to ad-hoc DMs.`,
    xPost: `Win the project in the first 48 hours after payment:

1. Same-day welcome + dates
2. 1 clean upload link for assets/access
3. Lock kickoff call
4. Set Friday update rhythm

Kill buyer anxiety early. Boundaries + clarity build trust.`,
    videoScript: `[0–3s HOOK]
You win or lose a client project in the first forty-eight hours right after they pay.

[3–15s PROBLEM]
Right after someone sends a big deposit is when nervousness hits. If you go quiet for three days because you're busy prepping, they immediately start worrying.

[15–45s BREAKDOWN]
Automate four simple steps: send an instant welcome with exact milestone dates, give them one clean checklist link to drop logos and logins, lock the kickoff call on the calendar, and set clear Friday progress updates from day one.

[45–60s CTA]
Save this checklist and make your next onboarding calm and unforgettable.`,
  },
  {
    id: 'short-form-video-hook-formula',
    batch: 'Batch 03',
    pillar: 'Digital Marketing',
    title: 'Why Most Business Videos Lose Viewers in the First 3 Seconds',
    hookType: 'Video Growth Formula',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SHORT-FORM VIDEO',
        headline: 'Most Business Videos Lose Viewers In 3 Seconds.',
        highlight: '3 Seconds',
        body: '"Hey guys, happy Tuesday!" makes thumbs scroll away before you reach your point.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'ATTENTION DROP-OFF',
        headline: 'Where Viewers Leave Short Videos',
        highlight: 'Viewers Leave',
        body: 'Cut greeting fluff and state the problem immediately to keep watch time high.',
        visual: {
          type: 'bars',
          title: 'WHAT STOPS THE SCROLL ON MOBILE',
          items: [
            { label: 'Direct Specific Hook (0–3s)', value: 85, display: 'High Hold', tone: 'success' },
            { label: 'Visual Screen Demo + Value', value: 72, display: 'Strong Watch', tone: 'accent' },
            { label: '"Hey Guys, Quick Update" Intro', value: 18, display: 'Instant Skip', tone: 'danger' },
          ],
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'KILL THE INTRO',
        headline: 'Start Straight With The Mistake Or Math',
        highlight: 'Mistake Or Math',
        bullets: [
          'Skip "Hey guys, welcome back to my page."',
          'Start with: "If your website does X, fix these 3 leaks."',
          'Or contrast: "Why X costs $300/mo when $10 handles the same job."',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HOLD ATTENTION',
        headline: 'Keep Sentences Short And Show Your Screen',
        highlight: 'Show Your Screen',
        bullets: [
          'Show a real chart, workflow, or webpage — not only your ceiling.',
          'Add big readable captions — many watch muted at work.',
          'Cut pauses when editing so pacing feels tight.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'END CLEANLY',
        headline: 'Leave One Clear Takeaway At 45–60 Seconds',
        highlight: '45–60 Seconds',
        body: 'Don’t ramble for 3 minutes saying goodbye. End right after your last strong point.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'FILMING TIP',
        headline: 'Cut Your First Two Sentences Next Time You Film.',
        highlight: 'First Two Sentences',
        body: 'Almost every phone clip gets twice as strong when it begins at sentence three.',
        actionTag: 'SAVE · SHARE WITH A CREATOR OR FOUNDER',
        accent: 'gold',
      },
    ],
    instagramCaption: `"Hey guys, happy Wednesday, quick video today..." — by the time you finish saying hello, 80% of viewers already swiped past.

Short-form Reels, TikToks, and Shorts work cleanly with this pacing:
1. 0–3s: Skip greetings — name the painful mistake or clear contrast immediately
2. 3–45s: 3 tight points + show real screens/diagrams + big readable captions
3. 45–60s: End cleanly with one saveable takeaway

Best editing trick: delete the first 2 seconds of almost every video you shoot.

#videomarketing #reels #tiktoktips #contentcreation #personalbrand`,
    linkedinPost: `The fastest upgrade for business owners filming Reels, TikToks, or YouTube Shorts takes zero fancy camera gear:

Cut the first 5 seconds of greeting fluff.

"Hey everyone, hope your week is going well, today I wanted to share..." gets swiped past before your actual insight starts.

Try this clean 60-second structure instead:
- Second 0–3: Lead directly with the mistake, number, or question
- Second 3–45: Walk through 3 tight steps while showing real screens or simple visuals (plus big captions for silent viewers)
- Second 45–60: Stop cleanly right on your takeaway — skip long goodbyes

Starting directly at sentence three feels awkward while recording — and hooks way more buyers on playback.

#videocontent #marketing #founders`,
    linkedinFirstComment: `Watching muted with large bottom-center captions is how over half of LinkedIn and Instagram feeds get consumed during work hours.`,
    xPost: `Delete the first 5 seconds of your short videos.

Nobody stays for "Hey guys, hope you're having a good Tuesday..."

Start at sentence #3:
- Clear mistake or number
- Big captions (half watch muted)
- End right on the takeaway.`,
    videoScript: `[0–3s HOOK]
If your business videos get zero views, delete the first three seconds right now.

[3–15s PROBLEM]
When you start a video saying "hey guys, happy Thursday, quick update," viewers scroll past before you ever get to the helpful part.

[15–45s BREAKDOWN]
Start straight on the problem or clear math in second one. Show your actual screen or a clean diagram so it isn't boring, add big captions because people watch muted, and cut long pauses when editing. Stop right after your final point.

[45–60s CTA]
Save this script tip and start your next video right at sentence three.`,
  },
  {
    id: 'when-to-build-custom-vs-buy-saas',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'Buy Off-the-Shelf Software vs. Build Custom: A Clear Rule',
    hookType: 'Buyer Decision Guide',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SOFTWARE DECISIONS',
        headline: 'When To Buy Monthly Software — And When To Build Custom.',
        highlight: 'Build Custom',
        body: 'Avoid wasting money custom-building standard tools, OR forcing unique ops into rigid apps.',
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'THE CLEAR RULE',
        headline: 'Commodity Workflow vs Core Advantage',
        highlight: 'Core Advantage',
        visual: {
          type: 'split',
          left: {
            tag: 'BUY OFF-THE-SHELF',
            title: 'Standard Back-Office',
            points: ['Accounting, email & calendars', 'Every firm needs the same thing', 'Low monthly cost, quick setup'],
            tone: 'danger',
          },
          right: {
            tag: 'BUILD CUSTOM',
            title: 'Your Secret Sauce',
            points: ['Client portals & order ops', 'Pricing & task fees explode', 'How buyers experience your brand'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'NEVER CUSTOM BUILD THESE',
        headline: 'Four Things To Always Rent',
        highlight: 'Always Rent',
        bullets: [
          'Email hosting & team calendars.',
          'Core accounting & tax software.',
          'Payment gateways (Stripe / Paystack).',
          'Basic video calls & file storage.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHEN CUSTOM WINS',
        headline: 'Three Signs Custom Software Pays Back Fast',
        highlight: 'Pays Back Fast',
        bullets: [
          'You pay $500+/mo stitching 4 apps that still break weekly.',
          'Clients complain your portal or intake feels clunky.',
          'Your team loses 15+ hours/week moving data between tools.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'MIDDLE GROUND',
        headline: 'Start Small: Connect First, Replace Later',
        highlight: 'Connect First',
        body: 'Often a lightweight custom portal + automated workflows solves 90% of bottlenecks in weeks, not years.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'AUDIT YOUR STACK',
        headline: 'See Where Custom Systems Save The Most Hours First.',
        highlight: 'Most Hours',
        body: 'Score your current tools and workflows across 15 checkpoints in 2 minutes.',
        stat: { value: 'marveldevelops.com/checklist', label: 'Free interactive score + printable PDF' },
        accent: 'blue',
      },
    ],
    instagramCaption: `Business owners often make one of two expensive software mistakes:
1. Trying to custom-code things off-the-shelf tools already handle cheaply (email, accounting, Stripe)
2. Paying $600+/mo forcing unique client operations into 5 rigid apps stitched with duct tape

Use this simple rule:
- RENT commodity back-office tools
- OWN what makes your customer experience fast and distinct (client portals, custom workflows, intake flows)

Not sure where your current stack leaks the most time? Score your systems free at marveldevelops.com/checklist.

#softwaredevelopment #automation #saas #businessowners #operations`,
    linkedinPost: `A simple rule for deciding when to buy monthly SaaS vs. build custom software:

Rent commodity utilities.
Build or own your customer experience and core operations.

Never waste engineering budget rebuilding:
- Email & calendars
- Core accounting
- Payment processing (Stripe, Paystack)

Consider a lean custom portal or workflow system when:
- You spend $500+/mo on disconnected per-seat tools that still need spreadsheets
- Clients keep emailing for updates because your workflow has no clean tracking
- Staff burn 10–15+ hours/week doing copy-paste bridging work

Clean software pays back fast when it solves real daily friction.

Where does off-the-shelf software frustrate your team most right now?`,
    linkedinFirstComment: `Take the free 15-point Website & Operations Audit here to spot the highest-leverage fix first: https://marveldevelops.com/checklist`,
    xPost: `Buy SaaS vs. Build Custom rule:

RENT commodity tools:
- Email, calendar, accounting, payments

OWN what differentiates you:
- Custom client portals
- Intake & order ops
- High-volume workflows

Save engineering budget for where it actually multiplies margin.`,
    videoScript: `[0–3s HOOK]
Should you keep paying monthly for off-the-shelf software, or build something custom? Here is a clear rule.

[3–15s PROBLEM]
Some founders waste money trying to rebuild standard tools like email or accounting from scratch. Others waste years forcing unique client workflows into rigid subscriptions that never quite fit.

[15–45s BREAKDOWN]
Always rent commodity back-office tools like email, accounting, and Stripe. Look at custom portals or workflows when per-seat bills cross five hundred a month, staff copy-paste data for ten-plus hours a week, or customers keep asking for status updates.

[45–60s CTA]
Score your current tools and bottlenecks in two minutes at marveldevelops.com/checklist.`,
  },
  {
    id: 'weekly-founder-review-15-mins',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'The 15-Minute Friday Review That Keeps Your Week on Track',
    hookType: 'Habit / Clarity',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'WEEKLY CLARITY',
        headline: 'The 15-Minute Friday Check That Fixes Next Week.',
        highlight: '15-Minute',
        body: 'Without a quick weekly pause, months disappear reacting to urgent noise.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE 3 SCORES',
        headline: 'Check Progress Over Activity',
        highlight: 'Progress',
        body: 'Track what actually grew the business this week in 15 quiet minutes.',
        visual: {
          type: 'scorecard',
          title: 'EVERY FRIDAY AT 4 PM',
          metrics: [
            { label: 'Shipped & Delivered', score: 90, display: 'Work Done' },
            { label: 'Leads & Conversations', score: 78, display: 'Pipeline' },
            { label: 'Main Goal Next Wk', score: 100, display: '1–3 Priorities' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'QUESTIONS 01 & 02',
        headline: 'Write Down What Worked And What Dragged',
        highlight: 'What Dragged',
        bullets: [
          'What actually finished and moved client results forward?',
          'Which meeting or manual chore stole wasted hours?',
          'Can that chore be deleted, scripted, or batched next week?',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'QUESTION 03',
        headline: 'Pick Next Week’s Top 3 Priorities Before Leaving',
        highlight: 'Top 3 Priorities',
        bullets: [
          'Never start Monday morning wondering what matters most.',
          'Three real goals beat a 28-item wishlist.',
          'Put your #1 item inside Monday morning’s deep block.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'KEEP IT SIMPLE',
        headline: 'One Notebook Or Clean Doc Is Plenty',
        highlight: 'Plenty',
        body: 'You don’t need a fancy template system — just 15 honest minutes every Friday before shutting your laptop.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'START THIS FRIDAY',
        headline: 'Close Your Week On Purpose.',
        highlight: 'On Purpose',
        body: 'Monday mornings feel ten times lighter when Friday already picked the target.',
        actionTag: 'SAVE · DO YOU RUN A WEEKLY REVIEW?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `Without a 15-minute pause every Friday, whole months vanish replying to messages with no clear momentum.

Run this simple check every Friday before closing your laptop:
1. What shipped or closed this week?
2. Which repetitive chore stole hours (and can it be deleted or automated)?
3. What are ONLY 3 priorities for Monday–Friday next week?

Walk into Monday calm instead of scrambling through unread alerts.

#productivity #mindset #founders #habits #timemanagement`,
    linkedinPost: `The highest-leverage 15 minutes of the week happens on Friday afternoon, not Monday morning.

Before shutting down for the weekend, ask 3 short questions in a plain doc:
1. What shipped this week that genuinely moved revenue or client trust forward?
2. Which task dragged or ate too many manual hours (delete, simplify, or automate)?
3. What are the TOP 3 priorities for next week?

When you start Monday morning already knowing priority #1, you protect your sharpest hours before inbox chaos arrives.

Do you run a Friday reset, or plan Monday morning?`,
    linkedinFirstComment: `Three real wins a week turns into 150 finished milestones a year — consistency beats 18-item daily checklists.`,
    xPost: `15-minute Friday review:

1. What shipped this week?
2. What stole hours (delete/automate)?
3. Top 3 priorities for Monday?

Start Monday calm with your #1 task already picked.`,
    videoScript: `[0–3s HOOK]
Monday morning stress usually starts because you skipped fifteen minutes on Friday afternoon.

[3–15s PROBLEM]
When you close your laptop on Friday without checking what worked and what's next, you wake up Monday morning straight into unread messages and panic.

[15–45s BREAKDOWN]
Every Friday at four, take fifteen minutes in a plain note: write down what shipped this week, spot one chore that stole wasted hours so you can delete or automate it, and pick ONLY three priorities for next week. Monday feels completely different.

[45–60s CTA]
Save this and try it this Friday before closing your laptop.`,
  },
  {
    id: 'why-simple-websites-age-better',
    batch: 'Batch 03',
    pillar: 'Websites & Sales',
    title: 'Why Simple, Fast Websites Outperform Trendy Redesigns',
    hookType: 'Longevity / Design Truth',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'TIMELESS DESIGN',
        headline: 'Simple, Fast Websites Beat Trendy Effects Every Year.',
        highlight: 'Simple, Fast',
        body: 'Heavy scroll animations look cool for designers and quietly frustrate paying customers.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT CONVERTS LONG-TERM',
        headline: 'Where Buyers Actually Care',
        highlight: 'Actually Care',
        body: 'Speed, clear contrast, plain headlines, and effortless mobile action win every year.',
        visual: {
          type: 'bars',
          title: 'WHAT KEEPS VISITORS ENGAGED',
          items: [
            { label: 'Clear Words + Proof + Fast Load', value: 94, display: 'Top Impact', tone: 'success' },
            { label: 'Readable Typography & Spacing', value: 82, display: 'Builds Trust', tone: 'accent' },
            { label: 'Heavy 3D Spinners & Pop-Ups', value: 22, display: 'Slows Mobile', tone: 'danger' },
          ],
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY TRENDS HURT',
        headline: 'The Hidden Cost Of Heavy Tricks',
        highlight: 'Heavy Tricks',
        bullets: [
          'Hijacked scrolling makes reading feel broken on phones.',
          'Slow 4MB scripts wreck cellular load speed and search rankings.',
          'Trendy designs look dated in 18 months — clean layouts last 5+ years.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT TIMELESS LOOKS LIKE',
        headline: 'Four Traits Of Sites That Stay Strong',
        highlight: 'Stay Strong',
        bullets: [
          'Crisp type with clear hierarchy and plenty of whitespace.',
          'Real photos and working product shots instead of stock filler.',
          'Sub-1.5s loads and high-contrast buttons anywhere on mobile.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'DESIGNER EGO VS SALES',
        headline: 'Build For Buyers, Not Design Awards',
        highlight: 'For Buyers',
        body: 'Awards don’t pay payroll. Easy navigation, fast speed, and clear offers do.',
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'SCORE YOUR SITE',
        headline: 'Check How Fast And Clear Your Site Really Is.',
        highlight: 'Fast And Clear',
        body: 'Take our free 2-minute 15-point audit checklist and spot quick fixes today.',
        stat: { value: 'marveldevelops.com/checklist', label: 'Instant score + printable PDF checklist' },
        accent: 'gold',
      },
    ],
    instagramCaption: `Every year a new wave of heavy scroll animations and giant glowing graphics trends online — and every year, simple fast websites quietly win more clients.

Why simple ages better:
1. Sub-1.5 second mobile speed keeps paid traffic from bouncing
2. Clean spacing and readable typography never look dated in 18 months
3. Clear offers and real proof convert buyers instead of confusing them

Build for your paying buyer, not design-award judges.

Score how your website stacks up across 15 practical checks at marveldevelops.com/checklist.

#webdesign #websites #conversion #smallbusiness #digitalmarketing`,
    linkedinPost: `Trendy websites win design awards. Simple, fast websites win clients.

Heavy scroll-jacking effects and huge script bundles feel impressive inside a studio demo — and feel sluggish on cellular data for a busy customer trying to find pricing or book a call.

Sites that age well for 5+ years always rely on the same fundamentals:
- Crisp typography and generous breathing room
- Real proof and product visuals over generic stock filler
- Fast mobile loading under 1.5 seconds
- Plain headlines and obvious next steps

Before chasing a flashy redesign, audit clarity and speed first.

Which frustrates you faster on a company site: slow loading or hijacked scrolling?`,
    linkedinFirstComment: `Run your website and operations through our 15-point interactive audit in 2 minutes here: https://marveldevelops.com/checklist`,
    xPost: `Trendy websites age in 18 months.
Simple, fast websites win buyers for 5+ years.

Prioritize:
- Sub-1.5s mobile load
- Crisp readable spacing
- Real proof over stock fluff
- Zero scroll-jacking

Build for customers, not awards.`,
    videoScript: `[0–3s HOOK]
Simple, fast websites quietly beat flashy trendy redesigns every single year.

[3–15s PROBLEM]
Heavy 3D animations and hijacked scrolling look cool in agency demos, yet load painfully slow on mobile data and frustrate buyers trying to book.

[15–45s BREAKDOWN]
Websites that age well stick to four basics: clear headlines in plain English, real proof and product screenshots, clean readable spacing, and loads under one and a half seconds on cellular. Trends fade fast — clarity keeps converting for years.

[45–60s CTA]
Score your own site across fifteen practical checks in two minutes at marveldevelops.com/checklist.`,
  },
  {
    id: 'why-people-buy-from-the-nicest-reply',
    batch: 'Batch 03',
    pillar: 'Websites & Sales',
    title: 'The 14-Tab Rule: Why Buyers Pick the Clearest Business (Not the Cheapest)',
    hookType: 'Human Buyer Psychology',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'BUYER PSYCHOLOGY',
        headline: 'Buyers Rarely Pick the Cheapest Option.',
        highlight: 'Cheapest Option',
        body: 'They pick the business that feels clearest, fastest, and easiest to trust.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE 14-TAB PARADOX',
        headline: 'Nobody Enjoys Comparing 14 Tabs',
        highlight: '14 Tabs',
        body: 'People open 10 websites to compare prices, get tired in 4 minutes, and pay the first business that replies nicely with a straight answer.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT ACTUALLY WINS',
        headline: '3 Things That Beat a Lower Price',
        highlight: 'Beat a Lower Price',
        bullets: [
          'A homepage that explains what you do in 5 plain seconds.',
          'A fast reply (under 5 minutes) instead of "I will check tomorrow."',
          'Real before-and-after proof instead of loud bragging.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'STOP HIDING THE NEXT STEP',
        headline: 'Make It Easy to Pay You',
        highlight: 'Easy to Pay You',
        body: 'If a customer has to hunt for your button, log into Gmail, or wait 8 hours for a reply, they quietly move on.',
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'QUICK REALITY CHECK',
        headline: 'Fix Clarity Before Dropping Your Price.',
        highlight: 'Fix Clarity',
        body: 'Test your own website and reply speed like a tired stranger tonight.',
        actionTag: 'marveldevelops.com/checklist',
        accent: 'gold',
      },
    ],
    instagramCaption: `Be honest: have you ever opened 10 tabs to compare prices and still bought from the one business that replied nicely in 2 minutes?

Most business owners think they lose deals because their price is too high.
Half the time, they just made the customer work too hard to understand what they sell or how to reach them.

Fix clarity and reply speed before cutting your price.

#businessgrowth #sales #websites #smallbusiness #marveldevelops`,
    linkedinPost: `We like to think buyers are doing careful spreadsheet math across 10 vendors.

In reality, most buyers are tired, busy, and slightly skeptical. They open 8 tabs, get annoyed by slow sites and vague slogans, and hire the one business that speaks plainly and replies fast without attitude.

Before lowering your price this quarter, test your own buyer experience like a stranger. You might not have a pricing problem at all.`,
    linkedinFirstComment: `You can run a quick 2-minute check on your own site and lead flow at https://marveldevelops.com/checklist`,
    xPost: `Buyers open 14 tabs to compare prices and still pay the first business that speaks plainly and replies in 2 minutes.

Fix clarity and speed before cutting your price.`,
    videoScript: `HOOK (curious, slight smile):
Be honest with me — have you ever opened 10 tabs to compare prices, and still bought from the one business that replied nicely in two minutes?

BODY:
Every single time, right? People think buying is pure math. It's not. Most buyers are just tired and looking for one business that doesn't stress them out.
If your website is clear in five seconds, shows real proof, and replies fast without attitude, you beat cheaper competitors all week.

CLOSE:
Don't drop your price until you fix how hard it is to buy from you.`,
  },
  {
    id: 'your-whatsapp-is-not-a-website',
    batch: 'Batch 03',
    pillar: 'Automation',
    title: 'WhatsApp Is Great for Closing Sales. Terrible for Running Operations.',
    hookType: 'Relatable Operations Truth',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'OPERATIONS REALITY',
        headline: 'WhatsApp Is Great for Sales. Terrible for Operations.',
        highlight: 'Terrible for Operations',
        body: 'Once you pass 30 orders a week, chat threads start leaking money.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE DAILY SCENE',
        headline: 'Scrolling Past 90 Voice Notes for One Receipt',
        highlight: '90 Voice Notes',
        body: 'A dispatch rider is waiting outside while someone zooms into a blurry transfer screenshot from last Thursday.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT BREAKS FIRST',
        headline: '3 Quiet Leaks Inside Chat-Only Businesses',
        highlight: '3 Quiet Leaks',
        bullets: [
          'Customers message "any update?" 40 times a day.',
          'Unpaid invoices get forgotten because nobody tracks them.',
          'New staff cannot see order history trapped on the owner\'s phone.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SIMPLE FIX',
        headline: 'Keep WhatsApp for People. Use a System for Records.',
        highlight: 'System for Records',
        bullets: [
          'One clean tracking link so customers check status themselves.',
          'Automatic PDF receipts & polite payment reminders.',
          'All orders logged in one dashboard your team can actually search.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'BUY BACK YOUR TUESDAY',
        headline: 'Stop Running a Growing Company Inside a Chat App.',
        highlight: 'Chat App',
        body: 'Spot the exact manual leaks eating your week in 2 minutes.',
        actionTag: 'marveldevelops.com/checklist',
        accent: 'blue',
      },
    ],
    instagramCaption: `It is 2026. Rockets land themselves backwards on boats, and half of us are still scrolling past 90 WhatsApp voice notes trying to verify one bank transfer screenshot.

WhatsApp is amazing for chatting and closing a sale.
It is terrible as your company database.

Keep WhatsApp for real human conversations. Move tracking, receipts, and order records into one clean system.

#automation #smallbusiness #operations #systems #marveldevelops`,
    linkedinPost: `WhatsApp feels effortless when a business handles 5 orders a week.

Around 30+ orders a week, the cracks show up fast:
- Staff digging through old chats for payment screenshots
- Constant "any update on my order?" interruptions
- Invoices typed manually at 11 PM

You don't need giant corporate software to fix it. You just need one clean tracking link, automatic receipts, and a searchable order log so WhatsApp goes back to closing sales.`,
    linkedinFirstComment: `Take the free 2-minute 15-point operations audit here: https://marveldevelops.com/checklist`,
    xPost: `WhatsApp is great for closing a sale.
It is terrible as your company database.

Keep chat for humans. Put orders, tracking, and receipts in one clean system.`,
    videoScript: `HOOK (amused disbelief):
It is 2026. Rockets literally land themselves backwards on boats. And yet half of small businesses are still zooming into blurry transfer screenshots inside WhatsApp.

BODY:
The dispatch rider is outside, the customer says "I paid ten minutes ago," and somebody is scrolling past 90 voice notes playing detective.
WhatsApp is awesome for talking to customers and closing deals. It is terrible as your database. Give customers a clean tracking link and automate your receipts so you get your afternoon back.

CLOSE:
Send this to a business owner whose WhatsApp search bar is fighting for its life right now.`,
  },
]
