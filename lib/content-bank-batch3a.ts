// ============================================================================
// MARVEL DEVELOPS — BATCH 03 (PART A: POSTS 19–33)
// Focus: Builder Mindset, Tech & Industry Reports, Operational Truths
// ============================================================================

import type { ContentPost } from './content-bank'

export const contentBankBatch3a: ContentPost[] = [
  {
    id: 'ship-ugly-v1-beat-perfection',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Why Shipping an Imperfect V1 Beats Polishing Forever',
    hookType: 'Builder Reality',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'BUILDER MINDSET',
        headline: 'Why Shipping Version 1 Beats Polishing Forever.',
        highlight: 'Version 1',
        body: 'Perfection before launch is usually fear wearing a productive disguise.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE LEARNING CURVE',
        headline: 'Real Users Teach What Planning Never Can',
        highlight: 'Real Users',
        body: 'One week live with real customers beats six months guessing alone.',
        visual: {
          type: 'curve',
          title: 'FEEDBACK LEARNED OVER 90 DAYS',
          xStart: 'Week 1',
          xEnd: 'Week 12',
          seriesA: { label: 'Polishing in Private', points: [10, 14, 17, 19, 21], tone: 'muted' },
          seriesB: { label: 'Shipped V1 + Iterated', points: [10, 35, 68, 110, 160], tone: 'success' },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT ACTUALLY HAPPENS',
        headline: 'Three Costs of Waiting Too Long',
        highlight: 'Waiting Too Long',
        bullets: [
          'You build five features nobody asked for.',
          'Someone faster takes the feedback loop first.',
          'You burn energy without getting a single real signal.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE RIGHT STANDARD',
        headline: 'Simple and Working Beats Big and Stuck',
        highlight: 'Simple and Working',
        bullets: [
          'Pick the one core problem your product solves.',
          'Cut nice-to-have settings until version 2.',
          'Launch to 5 real users and watch where they pause.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE RULE',
        headline: 'Embarrassment Fades Fast. Stagnation Does Not.',
        highlight: 'Stagnation',
        body: 'Every solid software system you admire looked rough in its first week online.',
        stat: { value: 'Ship Friday', label: 'Put something real in a user’s hands this week' },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'STOP WAITING',
        headline: 'Put Version 1 In Front Of Real People This Week.',
        highlight: 'Version 1',
        body: 'Momentum comes from launching, listening, and fixing the next small thing.',
        actionTag: 'SAVE · WHAT ARE YOU SITTING ON RIGHT NOW?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Most projects do not fail because the founder built the wrong button. They stall because nobody ever launched version 1.

Polishing colors and extra settings for months in private feels productive, yet real progress starts the day a real customer touches it.

Keep version 1 honest and small:
1. Pick the one main problem it solves
2. Cut extra settings until version 2
3. Put it in front of 5 real people and watch what breaks

What have you been polishing longer than you should have?

#buildinpublic #startuplife #entrepreneurship #mindset #software`,
    linkedinPost: `Polishing a product in private for 6 months is one of the easiest ways to burn time without learning anything.

Here is the difference:
- Polishing in private: guessing what buyers want
- Shipping version 1: getting real answers in 48 hours

You do not need ten extra features on day one. You need one working solution in front of 5 real people so you can watch where they hesitate, what they actually ask for, and what they pay for.

Every reliable business system I have built got noticeably better AFTER week one live — never before launch.

What is sitting in drafts or "almost ready" for you right now?`,
    linkedinFirstComment: `Done is the only way you find out what needs fixing next.`,
    xPost: `One week live with real users teaches more than 6 months polishing in private.

Version 1 needs:
- 1 core problem solved
- Zero extra fluff features
- 5 real people testing it

Ship it. Watch where they get stuck. Fix that next.`,
    videoScript: `[0–3s HOOK]
If you have been working on a project for months and nobody has tested it yet, you are stuck in the trap.

[3–15s PROBLEM]
Waiting until everything feels spotless usually means guessing in the dark. You end up building features nobody asked for.

[15–45s BREAKDOWN]
Ship version one with just the main thing it solves. Cut every nice-to-have setting for later. Put it in front of five real people this week and watch where they get confused. That feedback in forty-eight hours beats months of thinking alone.

[45–60s CTA]
Save this reminder and go put version one out there.`,
  },
  {
    id: 'why-most-web-traffic-is-mobile-report',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'What Mobile Traffic Reports Actually Mean for Small Businesses',
    hookType: 'Industry Report Breakdown',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'TECH & TRAFFIC REPORT',
        headline: 'Most Web Traffic Is Now Mobile. What That Actually Means.',
        highlight: 'Now Mobile',
        body: 'Over 60% of global visits happen on phones — yet most companies review sites on laptops.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT THE NUMBERS SAY',
        headline: 'Where Your First Impressions Happen',
        highlight: 'First Impressions',
        body: 'Across public web reports, mobile leads almost every local and social click.',
        visual: {
          type: 'bars',
          title: 'TYPICAL SHARE OF DISCOVERY VISITS',
          items: [
            { label: 'Phone (Instagram, WhatsApp, Search)', value: 64, display: '~60–70%', tone: 'success' },
            { label: 'Laptop / Office Desktop', value: 33, display: '~30–35%', tone: 'accent' },
            { label: 'Tablet Devices', value: 4, display: '< 5%', tone: 'muted' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE BLIND SPOT',
        headline: 'Why Owners Miss Broken Mobile Pages',
        highlight: 'Broken Mobile',
        bullets: [
          'You design and approve the site on a wide office screen.',
          'Your office runs on fast Wi-Fi; buyers open links on cellular.',
          'Buttons that feel fine with a mouse feel cramped under a thumb.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT TO FIX FIRST',
        headline: 'Three Plain-English Mobile Fixes',
        highlight: 'Mobile Fixes',
        bullets: [
          'Put your main headline and action button visible immediately without scrolling.',
          'Make phone numbers and booking links 1-tap clickable.',
          'Compress giant hero photos so pages open fast on 4G.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE TAKEAWAY',
        headline: 'Desktop Is Second Screen Now',
        highlight: 'Second Screen',
        body: 'A buyer often finds you on a phone, checks your speed and clarity in 5 seconds, and finishes later.',
        stat: { value: 'Mobile First', label: 'Fix the phone view before adding desktop animations' },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'CHECK TODAY',
        headline: 'Open Your Own Site On Cellular Right Now.',
        highlight: 'Cellular',
        body: 'What feels slow or awkward to tap is quietly costing you inquiries.',
        actionTag: 'SAVE · SHARE WITH YOUR WEB PERSON',
        accent: 'blue',
      },
    ],
    instagramCaption: `Public web traffic reports keep showing the same pattern: around 60% or more of website visits now come from mobile phones.

Here is what that means in real life for a business owner:
1. You probably approve your website on a big laptop screen on fast office Wi-Fi
2. Your customers open it from Instagram, LinkedIn, or WhatsApp on a phone on mobile data
3. If the first screen takes too long or buttons are cramped, they leave before seeing your work

Fix the phone experience first: fast images, readable text, and one obvious button at the top.

#webdesign #mobilefirst #smallbusiness #techreports #websites`,
    linkedinPost: `Every major web traffic report points to the same simple reality: roughly 60%+ of global web visits come from phones.

Yet most business websites are still reviewed on a 15-inch laptop connected to office Wi-Fi.

That gap explains why so many good companies wonder why paid social clicks bounce without booking:
- Heavy hero images stall on cellular connections
- Multi-column menus squeeze onto tiny screens
- Key proof sits three scrolls down instead of right under the headline

Before spending on another desktop animation, open your own site on mobile data using one hand. Fix whatever slows you down first.

Do most of your leads come from desktop or phone clicks?`,
    linkedinFirstComment: `Google Search Console and GA4 both show mobile vs desktop clicks clearly in under 30 seconds — always worth checking before any redesign.`,
    xPost: `Around 60%+ of web visits happen on phones, yet most founders only inspect their site on a wide laptop.

Before redesigning anything:
- Open your site on cellular data
- Check how fast the top loads
- Try tapping your main button with one thumb

Fix the phone view first.`,
    videoScript: `[0–3s HOOK]
More than half your website visitors are on their phones, yet almost nobody builds for that first.

[3–15s PROBLEM]
You approve your website on a big laptop on office Wi-Fi. Meanwhile, customers tap your link from social media on cellular data, and if it stalls, they bounce.

[15–45s BREAKDOWN]
Do three simple fixes this week: make sure your main headline and button show without scrolling, compress heavy images so pages load fast on mobile data, and make your booking or WhatsApp links one tap to open.

[45–60s CTA]
Save this and test your site on cellular data right now.`,
  },
  {
    id: 'boring-problems-make-real-money',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Why Boring Business Problems Make More Money Than Trendy Ideas',
    hookType: 'Business Reality',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'PRACTICAL BUSINESS',
        headline: 'Boring Problems Make Real Money. Trendy Ones Make Likes.',
        highlight: 'Boring Problems',
        body: 'Invoicing, scheduling, and follow-up never trend on social media — and businesses gladly pay for them.',
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'SIDE BY SIDE',
        headline: 'Trendy vs Practical Solutions',
        highlight: 'Practical Solutions',
        visual: {
          type: 'split',
          left: {
            tag: 'TRENDY',
            title: 'Cool To Show Off',
            points: ['Crowded with hype', 'Hard to explain ROI', 'Easy for clients to pause'],
            tone: 'danger',
          },
          right: {
            tag: 'PRACTICAL',
            title: 'Fixes A Daily Headache',
            points: ['Saves real payroll hours', 'Obvious value on day 1', 'Clients renew every year'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'EXAMPLES',
        headline: 'Four "Boring" Things Clients Happily Pay For',
        highlight: 'Happily Pay For',
        bullets: [
          'Chasing late invoices automatically.',
          'Letting customers check order status themselves.',
          'Routing website leads into one clean dashboard.',
          'Sending appointment reminders so buyers show up.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY IT WORKS',
        headline: 'Pain Budgets Beat Curiosity Budgets',
        highlight: 'Pain Budgets',
        body: 'Companies cut experimental toys first when budgets tighten. They protect anything saving time every week.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHERE TO LOOK',
        headline: 'Follow Complaints, Not Headlines',
        highlight: 'Follow Complaints',
        bullets: [
          'Ask a business owner what took 2 hours yesterday.',
          'Look for spreadsheets held together by copy-paste.',
          'Build the simplest clean fix for that exact job.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'BUILDER TAKEAWAY',
        headline: 'Solve Something Annoying. Get Paid Well.',
        highlight: 'Annoying',
        body: 'Quiet, useful systems outlast every hype cycle.',
        actionTag: 'SAVE · WHAT BORING PROBLEM DO YOU SOLVE?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Everyone wants to build the flashy app of the month. Meanwhile, the quietest builders make steady money solving "boring" everyday business headaches:

- Automatic invoice reminders
- Self-serve customer order tracking
- Turning messy spreadsheets into simple portals
- Instant lead follow-up

Businesses cut experimental toys fast when budgets tighten. They happily pay for anything that saves staff hours every week.

Follow real complaints instead of social trends.

#entrepreneurship #businessmindset #automation #b2b #builders`,
    linkedinPost: `In software and services, "boring" is usually where the healthiest margins hide.

Trendy tools win applause online and get cut when budgets tighten.
Practical systems — automated invoicing, lead routing, client portals, appointment reminders — protect hours and revenue every single week.

When a business owner says "we spend every Friday afternoon copying numbers between spreadsheets," that is rarely glamorous, and it is almost always worth paying to fix.

Solve an expensive daily annoyance before chasing a trendy category.

What is a "boring" problem in your industry people quietly pay good money to solve?`,
    linkedinFirstComment: `Always ask: "If this disappeared tomorrow, would the client's week break?" If yes, you built something valuable.`,
    xPost: `Boring problems pay steady money:
- Chasing unpaid invoices
- Order status tracking
- Lead routing & reminders
- Replacing manual spreadsheets

Solve a weekly headache, not a trendy headline.`,
    videoScript: `[0–3s HOOK]
The most profitable business problems are almost always the boring ones.

[3–15s PROBLEM]
Everybody wants to build something flashy that gets applause online. Yet when businesses look at their budgets, shiny toys get cut first.

[15–45s BREAKDOWN]
What gets paid for every month? Fixing late invoices, letting customers track their own orders, stopping spreadsheet copy-paste, and sending appointment reminders so clients actually show up. Nobody brags about those at dinner, yet they save staff hours every single week.

[45–60s CTA]
Save this and start looking for annoying weekly tasks people hate doing.`,
  },
  {
    id: 'ai-search-shift-report-explained',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'How AI Search Is Changing How People Pick Who to Trust',
    hookType: '2026 Search Shift',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'AI SEARCH & GEO',
        headline: 'Buyers Now Ask AI Before Clicking Google.',
        highlight: 'Ask AI',
        body: 'What AI answer tools mean for businesses trying to get found online.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE OLD VS NEW FLOW',
        headline: 'From 10 Blue Links To Shortlists',
        highlight: 'Shortlists',
        body: 'Instead of opening 8 tabs, busy buyers ask one direct question and review 3 named recommendations.',
        visual: {
          type: 'flow',
          title: 'HOW MODERN BUYERS FIND VENDORS',
          steps: [
            { label: 'Buyer Asks AI', sub: 'Names exact need' },
            { label: 'AI Scans Sources', sub: 'Search + clarity', active: true },
            { label: 'Shortlist Given', sub: '2–4 names shown' },
            { label: 'Website Checked', sub: 'Trust verified' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT AI LOOKS FOR',
        headline: 'Clarity Beats Clever Slogans',
        highlight: 'Clarity',
        bullets: [
          'Plain statements of who you help and what you deliver.',
          'Consistent business details across LinkedIn, Google, and your site.',
          'Direct answers to real cost and timeline questions.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT DROPS TRUST',
        headline: 'Thin Content Confuses Engines',
        highlight: 'Thin Content',
        bullets: [
          '50 short, recycled blog posts add noise instead of authority.',
          'Fewer deep guides outperform dozens of shallow posts.',
          'Outdated pricing or mismatched profiles create doubt.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'ONE TEST TODAY',
        headline: 'Ask ChatGPT About Your Own Niche',
        highlight: 'Your Own Niche',
        body: 'Type what a client would ask: "Who builds [your service] for [your client]?" See who shows up.',
        stat: { value: 'Be Quoted', label: 'Write clear facts an assistant can verify easily' },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: '2026 VISIBILITY',
        headline: 'Clear Websites Win Search And AI.',
        highlight: 'Search And AI',
        body: 'Good structure for humans, Bing, and Google also helps AI tools recommend you.',
        actionTag: 'SAVE · TEST THIS PROMPT ON CHATGPT TODAY',
        accent: 'emerald',
      },
    ],
    instagramCaption: `A big shift is happening in how buyers find businesses online.

Instead of opening 10 Google tabs, many people open ChatGPT or Perplexity and ask directly: "Who helps with [problem]?" Then they inspect the 2–4 names on that shortlist.

What helps AI engines trust and cite your business:
1. Plain statements of what you do and who it is for
2. Real answers to buyer questions (timelines, process, pricing range)
3. Clean technical basics (Bing IndexNow, robots access, consistent LinkedIn/Google info)
4. Fewer, deeper guides instead of 50 shallow filler posts

Type what your client would search into ChatGPT today and see what comes up.

#aiseo #geo #digitalmarketing #seo #smallbusiness`,
    linkedinPost: `Buyer discovery is quietly shifting from "10 blue links" to AI shortlists.

More B2B buyers now ask ChatGPT, Copilot, or Perplexity who to look at before opening a browser tab.

The reassuring part: you do not need gimmicks to benefit from GEO (AI Search optimization). The fundamentals win everywhere:
1. Plain-English positioning so both humans and AI know exactly what you sell
2. Direct, honest answers to buyer questions
3. Solid Bing + Google indexing and clean sitemap hygiene
4. Fewer, thorough guides instead of thin filler content

Try searching your own service category as a stranger would. Does your business look easy to understand and verify?`,
    linkedinFirstComment: `Notice how closely Bing search quality connects to ChatGPT Search — most site owners set up Google and skip Bing completely.`,
    xPost: `Buyers used to click 10 links. Now they ask AI and check the 3 names it lists.

How to show up in AI search:
- Clear positioning (what + who)
- Honest FAQ answers
- Clean Google + Bing indexing
- Deep guides over thin filler

Clarity wins everywhere.`,
    videoScript: `[0–3s HOOK]
More buyers are asking AI who to hire before they ever click a Google link.

[3–15s PROBLEM]
Instead of opening ten browser tabs, they ask ChatGPT or Perplexity for a shortlist and pick from three names. If your website is vague, you get skipped.

[15–45s BREAKDOWN]
Make your website easy for both humans and AI search to verify: state clearly what you do and who you help, answer real buyer cost and process questions, register with Bing as well as Google, and cut shallow filler posts.

[45–60s CTA]
Try asking ChatGPT what your client would search today. Save this for your site check.`,
  },
  {
    id: 'lean-teams-outship-big-agencies',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'Why 2-Person Tech Teams Now Outship 20-Person Agencies',
    hookType: 'Industry Shift',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'THE 2026 TEAM SHIFT',
        headline: 'Small Teams Now Outship Big Teams.',
        highlight: 'Small Teams',
        body: 'Modern tools took away the speed advantage large headcounts used to own.',
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'HEADCOUNT VS SPEED',
        headline: 'Bloated Meetings vs Focused Builders',
        highlight: 'Focused Builders',
        visual: {
          type: 'split',
          left: {
            tag: 'LARGE LAYERED TEAM',
            title: 'Slow Handoffs',
            points: ['5 calls before 1 edit', 'Work passed down 4 layers', 'Overhead baked into price'],
            tone: 'danger',
          },
          right: {
            tag: 'LEAN TEAM',
            title: 'Direct Execution',
            points: ['Direct chat with the builder', 'Modern AI & cloud tooling', 'Fast feedback in days'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT CHANGED',
        headline: 'Modern Infrastructure Leveled The Field',
        highlight: 'Leveled The Field',
        bullets: [
          'Cloud hosting and frameworks cut months of setup.',
          'Automation tools link CRM, billing, and alerts in hours.',
          'Good builders leverage AI to ship twice as fast with fewer errors.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHAT BUYERS CARE ABOUT',
        headline: 'Clients Buy Outcomes, Not Office Size',
        highlight: 'Outcomes',
        bullets: [
          'Zero game of telephone between sales and tech.',
          'Clear accountability from one person who knows the whole build.',
          'Faster updates after launch.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FOR BUILDERS',
        headline: 'Stay Lean, Keep Quality High',
        highlight: 'Quality High',
        body: 'Speed without craft just breaks faster. Lean only wins when judgment stays sharp.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'THE NEW ADVANTAGE',
        headline: 'Small, Sharp, And Fast Wins Now.',
        highlight: 'Sharp, And Fast',
        body: 'In 2026, direct skill beats layers of coordination.',
        actionTag: 'SAVE · WOULD YOU HIRE A LEAN TEAM OR LARGE FIRM?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Headcount used to equal capability. In software today, modern tools have flipped that.

A focused 1–3 person team using solid frameworks, automation, and AI tooling can now ship what used to take 15 people and 4 layers of account managers.

Why buyers feel the difference:
- Direct communication with the person actually building
- Fewer meetings, faster real launches
- Money goes into the product, not office overhead

Small and sharp wins — as long as craft stays high.

#techtrends #softwareengineering #smallbusiness #startups #builders`,
    linkedinPost: `One of the quietest shifts in tech right now: headcount no longer guarantees speed.

For years, businesses thought hiring a 20-person firm meant safer, faster delivery. Often it meant:
- Account managers translating between client and builder
- Weeks of alignment calls before anything shipped
- Big overhead priced into every invoice

With modern frameworks, cloud infrastructure, and AI-assisted workflows, a lean 1–2 person specialist setup ships cleaner work in days instead of quarters — with zero telephone game.

As long as judgment and testing stay strict, small and fast wins.

When hiring technical help, do you prefer a big firm or a focused small team?`,
    linkedinFirstComment: `Wait-times between asking for a small change and seeing it live tell you everything about how bloated a setup really is.`,
    xPost: `Modern tooling removed headcount's speed edge.

1–2 sharp builders talking directly to the client now outship layered 20-person setups — in both speed and price.

Fewer handoffs. Better accountability.`,
    videoScript: `[0–3s HOOK]
Two focused builders can now outship a twenty-person team, and clients are starting to notice.

[3–15s PROBLEM]
With big layered teams, a simple request passes through three account managers and five meetings before anyone actually builds it.

[15–45s BREAKDOWN]
Modern cloud tools, solid templates, and AI workflows let small teams handle hosting, design, automation, and code cleanly in days instead of months. Plus you speak directly to the person building your system, with zero overhead baked into the bill.

[45–60s CTA]
Save this and let me know: big team or lean specialist?`,
  },
  {
    id: 'tutorial-hell-vs-building-real-things',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: "Watching 50 Tutorials Won't Make You Better — Building 1 Project Will",
    hookType: 'Motivation / Learning',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'REAL SKILL BUILDING',
        headline: 'Stop Watching Tutorials. Build 1 Real Thing.',
        highlight: 'Build 1 Real Thing',
        body: 'Videos make you feel smart. Fixing your own broken build makes you actually skilled.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE TRAP',
        headline: 'Why Tutorials Feel So Comfortable',
        highlight: 'Comfortable',
        bullets: [
          'The teacher already solved every messy error.',
          'Copy-pasting feels like momentum without risk.',
          'The moment you open a blank screen, everything goes blank.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE BETTER LOOP',
        headline: 'Build First. Search Only When Stuck.',
        highlight: 'Build First',
        body: 'Flip the ratio from 80% watching to 80% building.',
        visual: {
          type: 'flow',
          title: 'HOW REAL SKILL COMPOUNDS',
          steps: [
            { label: 'Pick Small Problem', sub: '1 clear outcome' },
            { label: 'Build Until Stuck', sub: 'Write from scratch', active: true },
            { label: 'Look Up Fix', sub: 'Just that 1 blocker' },
            { label: 'Finish & Ship', sub: 'Own real proof' },
          ],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'STARTER PROJECTS',
        headline: 'Three Projects Better Than Any Course',
        highlight: 'Any Course',
        bullets: [
          'A booking or intake page for a local business you know.',
          'An invoice tracker that replaces a messy sheet.',
          'An automation that sends form leads into an email alert.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'PORTFOLIO BENEFIT',
        headline: 'Clients Hire Proof, Not Certificates',
        highlight: 'Hire Proof',
        body: 'One working live link opens ten times more doors than five course certificates.',
        stat: { value: '1 Live Link', label: 'Beats 10 certificates on every client call' },
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'CLOSE THE VIDEO TAB',
        headline: 'Open A Blank Project Today.',
        highlight: 'Blank Project',
        body: 'Make it tiny, get stuck, solve one bug, and finish it.',
        actionTag: 'SAVE · WHAT WAS THE FIRST REAL PROJECT YOU BUILT?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `You can watch 50 hours of coding or business videos and still freeze the moment you open a blank screen.

Why? Because tutorials edit out all the real mistakes that actually teach you.

Flip your learning loop this week:
1. Pick one tiny real-world problem (a booking page, invoice generator, or simple tracker)
2. Start building until you hit a wall
3. Look up ONLY the fix for that exact blocker
4. Finish and put it live

One live working link beats ten certificates.

#coding #selftaught #learning #mindset #webdevelopment`,
    linkedinPost: `Watching tutorials is the safest way to feel busy while staying stuck.

When you follow along with an instructor, every broken dependency and weird edge case has already been cleaned up for you. Real confidence only arrives when something breaks in your own project and you figure out why.

Try flipping your rule:
80% building real things.
20% looking up answers when you get stuck.

Pick a tiny problem for a real business, build it from a blank screen, get stuck twice, fix both bugs, and finish it.

One real shipped project teaches more — and opens more doors — than ten course certificates.

What was the first project you built on your own?`,
    linkedinFirstComment: `Real-world bugs are frustrating in the moment and priceless six months later.`,
    xPost: `Watching 50 tutorials builds comfort.
Building 1 real project from scratch builds skill.

Flip the rule:
Build first -> get stuck -> search only that fix -> finish it.

1 live link > 10 certificates.`,
    videoScript: `[0–3s HOOK]
Stop watching another ten-hour tutorial — it is keeping you stuck.

[3–15s PROBLEM]
Tutorials feel safe because the instructor edited out every error. The moment you open a blank project on your own, you freeze.

[15–45s BREAKDOWN]
Flip it: pick one tiny real problem, like an intake form or simple invoice page. Build until you hit a wall. Then search ONLY how to fix that exact problem. Repeat until it is live. You learn ten times faster and walk away with a real link you can show clients.

[45–60s CTA]
Close the playlist today, start something small, and save this reminder.`,
  },
  {
    id: 'why-good-products-fail-bad-ui-ux',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'Why Great Products Still Lose to Simpler UI/UX',
    hookType: 'Product / Design Truth',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'PRODUCT UI / UX',
        headline: 'Better Tech Loses When Nobody Can Figure It Out.',
        highlight: 'Loses',
        body: 'Customers judge how easy your product is to use before they ever discover how smart it is.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FIRST GLANCE',
        headline: 'Cluttered Screens Trigger Exit',
        highlight: 'Trigger Exit',
        body: 'Simple focus guides buyers straight to action; clutter makes them hesitate.',
        visual: {
          type: 'browser',
          url: 'yourproduct.com',
          mode: 'focused',
          caption: 'Clarity on screen turns curious visitors into confident users',
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHERE PRODUCTS LOSE USERS',
        headline: 'Three Common UI/UX Leaks',
        highlight: 'UI/UX Leaks',
        bullets: [
          'Too many buttons competing on the very first screen.',
          'Confusing labels using internal company words instead of plain terms.',
          'Long setup steps before showing any useful result.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE SIMPLE FIX',
        headline: 'Design For A Tired Buyer At 9 PM',
        highlight: 'Tired Buyer',
        bullets: [
          'Make the main button obvious in 2 seconds.',
          'Keep labels plain: "Book a Call", "Track Order", "Download PDF".',
          'Hide advanced settings behind a secondary tab.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY SIMPLER WINS',
        headline: 'Easy To Use Feels More Trustworthy',
        highlight: 'More Trustworthy',
        body: 'In psychology and real split tests, people assume a calmer, cleaner product is safer and better built.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'DESIGN RULE',
        headline: 'If You Have To Explain Where To Click, Simplify It.',
        highlight: 'Simplify It',
        body: 'Good UI/UX removes thinking so buyers move forward naturally.',
        actionTag: 'SAVE · WHERE DO NEW USERS GET STUCK ON YOUR SITE?',
        accent: 'blue',
      },
    ],
    instagramCaption: `Strong software and solid services lose every week to weaker competitors with simpler UI/UX.

Why? Because a busy visitor cannot judge your engine in 5 seconds — they judge how calm and obvious your screen feels.

Three simple UI/UX fixes:
1. Make the main next step unmistakable in 2 seconds
2. Use everyday labels ("Track Order", "Download PDF", "Book a Call")
3. Hide advanced controls until someone needs them

Design for a tired buyer checking their phone at 9 PM. If it feels effortless, trust goes up immediately.

#uiux #webdesign #productdesign #smallbusiness #software`,
    linkedinPost: `The "best" technical product rarely wins automatically. The clearest one usually does.

Before a buyer ever experiences how powerful your backend or service is, they spend 10 seconds navigating your UI/UX.

Three friction points that quietly cost conversions:
1. Five buttons fighting for equal attention on screen one
2. Internal jargon on buttons instead of plain human actions
3. Asking for 10 setup details before showing any value

Calmer screens signal higher quality. Remove one unnecessary choice on your main screen this week and watch completion rates move.

What is one UI/UX annoyance that immediately makes you close a website or app?`,
    linkedinFirstComment: `Watch a friend use your product without saying a word — wherever they pause for 3 seconds is your next fix.`,
    xPost: `Better tech loses to simpler UI/UX every day.

Design for a tired user at 9 PM:
- 1 obvious main button
- Plain-English labels
- Zero setup maze before value

If you have to explain where to click, simplify it.`,
    videoScript: `[0–3s HOOK]
Your competitor might not have a better product — they might just have simpler UI and UX.

[3–15s PROBLEM]
Customers cannot see how smart your code or service is in five seconds. They only feel whether your screen is confusing or easy.

[15–45s BREAKDOWN]
Three fast fixes: put one obvious main action button on the screen, label things in plain English like "Track Order" or "Book a Call," and move extra settings out of sight. Design for a tired buyer checking their phone at nine PM.

[45–60s CTA]
Watch someone use your site without helping them. Wherever they pause, fix that next.`,
  },
  {
    id: 'consistency-beats-going-viral',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Why 100 Quiet Useful Posts Beat 1 Viral Spike',
    hookType: 'Long-Term Motivation',
    defaultTemplate: 'swiss',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'COMPOUNDING TRUST',
        headline: '100 Quiet Useful Posts Beat 1 Viral Spike.',
        highlight: 'Quiet Useful Posts',
        body: 'Virality brings random curiosity. Consistency brings buyers who already trust you.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE REAL CURVE',
        headline: 'Audience Trust Compounds Slowly',
        highlight: 'Compounds Slowly',
        body: 'One viral spike fades in 48 hours; steady useful publishing stacks trust every month.',
        visual: {
          type: 'curve',
          title: 'RELEVANT BUYER INQUIRIES OVER 6 MONTHS',
          xStart: 'Month 1',
          xEnd: 'Month 6',
          seriesA: { label: '1 Viral Spike Only', points: [10, 85, 22, 12, 10], tone: 'danger' },
          seriesB: { label: 'Consistent Useful Posts', points: [8, 18, 35, 62, 110], tone: 'success' },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY VIRAL FAILS BUSINESSES',
        headline: 'High Views, Wrong Crowd',
        highlight: 'Wrong Crowd',
        bullets: [
          'Broad viral hooks attract viewers who will never buy.',
          'Useful, specific posts reach fewer people — mostly real buyers.',
          'Clients often read quietly for months before messaging you.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HOW TO STAY CONSISTENT',
        headline: 'Keep A Simple Repeatable Schedule',
        highlight: 'Repeatable',
        bullets: [
          'Batch ideas once a week from real client questions.',
          'Pick a pace you can keep even during busy work weeks.',
          'Stop judging post #12 against someone at post #500.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE SILENT BUYER',
        headline: 'Lurkers Become Your Best Clients',
        highlight: 'Best Clients',
        body: 'High-value clients rarely leave fire emojis. They watch quietly, then DM when the timing hits.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'KEEP GOING',
        headline: 'Show Up When Nobody Is Clapping Yet.',
        highlight: 'Keep Going',
        body: 'Post 50 through post 100 is where almost all momentum actually starts.',
        actionTag: 'SAVE · HOW MANY POSTS DEEP ARE YOU THIS YEAR?',
        accent: 'gold',
      },
    ],
    instagramCaption: `Chasing viral posts burns builders out faster than almost anything else.

A viral spike brings 48 hours of noise from people outside your market. Meanwhile, 100 quiet, specific posts answering real customer problems build an unmistakable reputation.

The best clients rarely leave comments every day — they watch quietly for weeks, then message you when their project opens up.

Pick a pace you can sustain during busy weeks and keep going.

#contentmarketing #mindset #personalbrand #consistency #businessgrowth`,
    linkedinPost: `One truth nobody tells you early on when posting about your work:

Your best buyers rarely like or comment on every post.
They lurk quietly for months, read your breakdowns, see you show up consistently, and then send a direct message when they need help.

That is why 100 quiet, useful posts beat 1 random viral spike every time:
- Viral hooks pull random viewers who never convert
- Consistent, specific posts build calm authority with exact decision-makers

Pick a realistic weekly rhythm you can hold even in busy client weeks. Trust compounds slower than views — and lasts ten times longer.

Have you ever had a client say "I have been reading your posts for months"?`,
    linkedinFirstComment: `Every post adds another stone to your proof pile — even the quiet ones with 12 likes.`,
    xPost: `Virality = 48 hours of noise from the wrong crowd.
Consistency = quiet buyers reading for months before DMing you.

Build a publishing pace you can hold for 100 posts.`,
    videoScript: `[0–3s HOOK]
Stop worrying about going viral — one viral post rarely pays the bills.

[3–15s PROBLEM]
Viral spikes attract random viewers who scroll past two days later. Meanwhile, publishing on quiet weeks feels invisible, so most people quit at post fifteen.

[15–45s BREAKDOWN]
The best clients rarely leave comments every day. They read quietly for months, see you solve real problems consistently, and message you the week they actually need help. Pick a simple weekly rhythm you can keep even when work gets busy.

[45–60s CTA]
Save this for the quiet days and keep showing up.`,
  },
  {
    id: 'build-assets-not-just-hours',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Stop Only Selling Hours — Start Building Reusable Assets',
    hookType: 'Leverage / Career & Business',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'CAREER & BUSINESS LEVERAGE',
        headline: 'Hours Run Out. Reusable Assets Multiply.',
        highlight: 'Assets Multiply',
        body: 'Write once, refine once, and let templates, code, and guides work while you sleep.',
        accent: 'gold',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'TIME VS ASSETS',
        headline: 'Trading Hours vs Building Assets',
        highlight: 'Building Assets',
        visual: {
          type: 'split',
          left: {
            tag: 'ONLY HOURS',
            title: 'Caps At Your Calendar',
            points: ['Stop working, income stops', 'Repeat the same explanations', 'Every week starts at zero'],
            tone: 'danger',
          },
          right: {
            tag: 'REUSABLE ASSETS',
            title: 'Compounds Every Month',
            points: ['Templates & tools speed delivery', 'Guides answer questions 24/7', 'Every month adds leverage'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'WHAT COUNTS AS AN ASSET',
        headline: 'Four Assets Any Builder Can Create',
        highlight: 'Four Assets',
        bullets: [
          'Code templates and starter kits you reuse on client builds.',
          'Checklists and audit tools that bring leads automatically.',
          'Clear guides and SOPs so you never explain things twice.',
          'Digital products or mini-courses built from real experience.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'HOW TO START',
        headline: 'Turn Repeated Work Into Templates',
        highlight: 'Into Templates',
        bullets: [
          'Notice anything you built or explained 3 times.',
          'Save a clean reusable version after delivering it.',
          'Improve that template slightly on the next client.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE WIN-WIN',
        headline: 'Clients Get Better Quality Faster Too',
        highlight: 'Better Quality',
        body: 'Tested templates have fewer bugs and ship faster than rushing from scratch.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'WEEKLY HABIT',
        headline: 'Save One Reusable Asset Every Week.',
        highlight: 'Reusable Asset',
        body: 'Six months from now, your delivery speed will feel effortless.',
        actionTag: 'SAVE · WHAT DID YOU BUILD ONCE AND REUSE MANY TIMES?',
        accent: 'gold',
      },
    ],
    instagramCaption: `You only get 24 hours in a day. If every dollar depends on reinventing work from scratch, you eventually hit a wall.

Smart builders turn repeated effort into assets:
1. Clean starter templates instead of blank projects
2. Reusable automations and components
3. Checklists and guides that answer common questions 24/7
4. Short how-to docs saved every time a process works

Rule of thumb: the third time you explain or build something, turn it into an asset.

#leverage #entrepreneurship #freelancing #productivity #businessgrowth`,
    linkedinPost: `If you explain the same concept three times or write the same setup from scratch twice, turn it into an asset.

Selling hours alone caps at your calendar. Assets multiply your output:
- Tested starter templates mean faster client delivery with fewer bugs
- Public checklists and guides educate prospects before the first call
- Documented workflows let you automate or hand work off cleanly

You do not need to stop doing client work to build leverage. Just save the cleanest version of everything you already build.

What is one asset you built once that still saves you hours every month?`,
    linkedinFirstComment: `Tested templates actually improve client outcomes — you skip rookie bugs and invest your energy in the parts unique to their business.`,
    xPost: `Hours cap at your calendar. Assets multiply.

The 3rd time you build or explain the same thing:
- Save it as a template
- Turn it into a checklist or guide
- Reuse and improve it on the next client

Every week adds leverage instead of starting at zero.`,
    videoScript: `[0–3s HOOK]
If you only trade hours for money, every single Monday starts back at zero.

[3–15s PROBLEM]
Doing custom work from scratch every time exhausts you and forces you to explain the exact same things over and over.

[15–45s BREAKDOWN]
Start turning repeated work into reusable assets. Save clean code templates and checklists. Turn common client questions into articles or interactive audits. Document workflows that actually work. Not only does that save you time, clients get faster, higher-quality results because your foundation is already battle-tested.

[45–60s CTA]
The third time you build something, save it as an asset. Follow for more practical systems.`,
  },
  {
    id: 'small-business-security-basics',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: '5 Simple Security Habits Every Business Owner Should Set Up Today',
    hookType: 'Practical Security / Tech',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'PRACTICAL SECURITY',
        headline: '5 Simple Security Habits To Protect Your Business.',
        highlight: 'Protect Your Business',
        body: 'Most small business hacks come from basic mistakes, not genius movie hackers.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'TARGET CHECKLIST',
        headline: 'The Three Pillars Of Safe Ops',
        highlight: 'Safe Ops',
        body: 'Lock down accounts, limit access, and protect backups before trouble arrives.',
        visual: {
          type: 'scorecard',
          title: 'ESSENTIAL BUSINESS SECURITY BASICS',
          metrics: [
            { label: '2FA On All Logins', score: 100, display: '100%' },
            { label: 'Unique Passwords', score: 100, display: 'Unique' },
            { label: 'Off-Site Backups', score: 95, display: 'Automated' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'HABITS 01 & 02',
        headline: 'Stop Reusing One Password Everywhere',
        highlight: 'One Password',
        bullets: [
          'Use a password manager so every login is unique and strong.',
          'Turn on Two-Factor Authentication (2FA) via an authenticator app, not SMS when possible.',
          'Protect your main email account first — everything resets through it.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HABITS 03 & 04',
        headline: 'Give Team Members Only What They Need',
        highlight: 'What They Need',
        bullets: [
          'Never share the owner password — create separate staff logins.',
          'Revoke access the day someone leaves a role.',
          'Add clear role permissions on admin dashboards and domains.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'HABIT 05',
        headline: 'Automate Off-Site Backups',
        highlight: 'Off-Site Backups',
        bullets: [
          'Run daily backups of customer data and website assets.',
          'Test restoring one backup once a quarter so you know it works.',
        ],
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: '30-MINUTE WIN',
        headline: 'Secure Your Main Email & Domain Registrar Today.',
        highlight: 'Main Email',
        body: 'One afternoon of basic hygiene prevents years of business headaches.',
        actionTag: 'SAVE · SHARE WITH YOUR BUSINESS PARTNER OR TEAM',
        accent: 'blue',
      },
    ],
    instagramCaption: `Most small businesses do not get hacked by Hollywood-style attacks. They lose accounts from one reused password or a missing 2FA check.

Five habits worth 30 minutes this week:
1. Use a password manager so no two accounts share a password
2. Turn on authenticator-app 2FA on your email, domain, and bank tools
3. Give staff separate logins instead of sharing owner credentials
4. Remove old contractor/staff logins immediately when work ends
5. Keep automatic off-site backups (and test them)

Lock down your main email and domain registrar first.

#cybersecurity #smallbusiness #tech #businessowners #security`,
    linkedinPost: `Most security headaches for small businesses come down to basic gaps — not complex exploits.

Five simple steps worth half an hour this week:
1. Put every login in a password manager (zero reused passwords)
2. Turn on app-based Two-Factor Authentication (2FA) on your main email, domain registrar, cloud hosting, and social accounts
3. Stop sharing one owner login — create separate accounts for team members
4. Revoke access immediately when contractors or staff leave
5. Verify automatic daily backups exist somewhere separate from your main server

Cheap prevention beats expensive recovery every time.

Which one of these five does your business still need to tighten up?`,
    linkedinFirstComment: `Start with your domain registrar (Cloudflare, Namecheap, GoDaddy) and primary Gmail/Workspace account — those are the keys to everything else.`,
    xPost: `5 security basics every business owner should set up today:

1. Password manager (zero reused passwords)
2. App-based 2FA on email & domain registrar
3. Separate staff logins (no shared owner account)
4. Remove old staff/contractor access fast
5. Automated off-site backups

30 minutes now saves a nightmare later.`,
    videoScript: `[0–3s HOOK]
Most small businesses do not get hacked by movie geniuses — they lose everything from one reused password.

[3–15s PROBLEM]
If your domain registrar, bank alert, and admin dashboard all share a password with no two-factor check, one leaked website login puts your whole company at risk.

[15–45s BREAKDOWN]
Fix five basics in thirty minutes: use a password manager with unique passwords, turn on an authenticator app on your main email and domain account, stop sharing your owner login with staff, remove old contractor logins fast, and make sure backups run automatically.

[45–60s CTA]
Save this and lock down your email and domain login right after this video.`,
  },
  {
    id: 'open-source-vs-monthly-subscriptions',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'The Hidden Math of Software Subscriptions Over 3 Years',
    hookType: 'Cost Report / Math',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'SOFTWARE COST MATH',
        headline: 'Small Monthly Tools Quietly Become Huge Annual Bills.',
        highlight: 'Huge Annual Bills',
        body: 'That "$49/month" tool stack often costs $10,000+ over 3 years as seats and tasks grow.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE 3-YEAR VIEW',
        headline: 'What "Only $29/Mo" Actually Costs At Scale',
        highlight: '3-Year View',
        body: 'Adding per-seat pricing across 6 tools compounds quickly for a 5-person team.',
        visual: {
          type: 'bars',
          title: '3-YEAR SOFTWARE SPEND (5-PERSON TEAM)',
          items: [
            { label: '5 Per-Seat SaaS Apps ($600/mo)', value: 21600, display: '$21,600', tone: 'danger' },
            { label: 'Mixed SaaS + Open-Source Stack', value: 7800, display: '$7,800', tone: 'accent' },
            { label: 'Owned Core + Focused Tools', value: 3600, display: '$3,600', tone: 'success' },
          ],
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHERE MONEY LEAKS',
        headline: 'Three Subscription Traps',
        highlight: 'Subscription Traps',
        bullets: [
          'Paying per team seat even for staff who log in twice a month.',
          'Paying for bloated all-in-one suites when you use 15% of features.',
          'Paying price hikes every renewal because migrating feels painful.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE BALANCED RULE',
        headline: 'Rent Commodity Tools. Own Core Workflows.',
        highlight: 'Own Core',
        bullets: [
          'Keep great cheap tools where off-the-shelf works cleanly (email, calendar).',
          'Self-host or build custom where volume/seat taxes hurt (workflows, portals).',
          'Audit unused seats every quarter.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'QUICK AUDIT',
        headline: 'Check Your Bank Statement For "Ghost" Tools',
        highlight: 'Ghost Tools',
        body: 'Nearly every business finds 2–3 subscriptions nobody has opened in 60 days.',
        stat: { value: 'Audit Qtrly', label: 'Cancel unused seats before scaling new tools' },
        accent: 'gold',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'PROTECT MARGINS',
        headline: 'Calculate The 3-Year Cost Before Subscribing.',
        highlight: '3-Year Cost',
        body: 'Multiply monthly tool quotes by 36 and factor in future staff seats.',
        actionTag: 'SAVE · HOW MANY MONTHLY TOOLS DO YOU PAY FOR?',
        accent: 'gold',
      },
    ],
    instagramCaption: `A "$49/month" software tool rarely stays $49/month.

By the time you add 5 team seats, upgrade for one locked feature, and combine 5–6 apps, you quietly spend $500–$700/month — over $20,000 across 3 years.

Smart rule before subscribing:
- Always multiply monthly quotes by 36 (3-year cost)
- Rent simple standard tools (email, calendar, accounting)
- Own core high-volume systems (automations, custom client portals)
- Cancel ghost subscriptions nobody opened in 60 days

Audit your bank statement this week — almost everyone finds $100+/mo hiding in unused seats.

#saas #businessfinance #automation #smallbusiness #operations`,
    linkedinPost: `Monthly software pricing hides true cost behind small numbers.

"$39/user/month" sounds painless on day one. Then you add 5 team members, connect 4 other subscriptions, and cross task limits. Across 36 months, a modest small-business stack easily hits $15,000–$21,000+.

My rule of thumb for clients:
- Rent commodity tools where off-the-shelf works cleanly (email, calendars, accounting)
- Own your core systems where per-seat or per-task billing punishes growth (client portals, workflow automation with n8n)
- Run a quarterly bank-statement check for "ghost" tools nobody opened in 60 days

Do you multiply monthly software quotes by 36 before approving them?`,
    linkedinFirstComment: `Cancellation audits usually pay for themselves inside 15 minutes.`,
    xPost: `Always multiply monthly SaaS quotes by 36.

$500/mo across 5 tools = $18,000 over 3 years.

Rent commodity tools (email/calendar).
Own high-volume pipes (portals/workflows).
Cancel ghost seats every quarter.`,
    videoScript: `[0–3s HOOK]
That "only forty-nine dollars a month" software subscription is quietly costing your business thousands.

[3–15s PROBLEM]
Per-seat and per-task software fees multiply silently as you hire staff and win customers. Across three years, a small stack easily hits twenty thousand dollars.

[15–45s BREAKDOWN]
Before subscribing to anything new, multiply the price by thirty-six. Rent standard tools like email and calendars, own high-volume systems like client portals and self-hosted automations, and check your bank statement every quarter for ghost tools nobody logs into.

[45–60s CTA]
Save this and go cancel one unused subscription today.`,
  },
  {
    id: 'say-no-to-good-ideas',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Focus Means Saying No to Good Ideas, Not Just Bad Ones',
    hookType: 'Motivation / Strategy',
    defaultTemplate: 'kinetic',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'FOCUS & EXECUTION',
        headline: 'Saying No To Bad Ideas Is Easy. Saying No To Good Ones Wins.',
        highlight: 'Good Ones Wins',
        body: 'Every extra project pulls energy out of the one thing already ready to grow.',
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE SCATTERED BUILDER',
        headline: 'What Half-Built Ideas Cost You',
        highlight: 'Cost You',
        bullets: [
          'Five 40%-finished projects bring zero clients.',
          'Splitting marketing confuses buyers on what you actually do.',
          'Context switching steals deep focus all week.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE FOCUSED ENGINE',
        headline: 'Let One Brand Feed Everything Else',
        highlight: 'One Brand',
        body: 'Point every platform toward one clear identity before launching side bets.',
        visual: {
          type: 'radar',
          centerLabel: '1 MAIN OFFER',
          nodes: ['LinkedIn', 'Website', 'YouTube', 'Case Studies', 'Substack', 'Referrals'],
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE PARKING LOT RULE',
        headline: 'Do Not Kill Good Ideas — Park Them',
        highlight: 'Park Them',
        bullets: [
          'Keep a "Later Notes" doc for shiny ideas.',
          'Revisit the list only AFTER your current goal ships.',
          '90% of urgent ideas look optional 30 days later.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FINISH LINE POWER',
        headline: 'Finish One Thing All The Way',
        highlight: 'All The Way',
        body: 'One polished, well-marketed offer beats five clever side projects every year.',
        accent: 'emerald',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'PROTECT YOUR FOCUS',
        headline: 'Pick Your Main Thing And Say No Everywhere Else.',
        highlight: 'Main Thing',
        body: 'Not forever — just until the main engine runs smoothly on its own.',
        actionTag: 'SAVE · WHAT IDEA ARE YOU PARKING THIS MONTH?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `Anyone can say no to terrible ideas. The real discipline as a founder or builder is saying no to good ideas so your main thing actually finishes.

5 projects stuck at 40% make zero impact.
1 focused offer taken all the way builds reputation, referrals, and revenue.

Use a "Later List": write the exciting idea down, close the doc, and only open it after your current priority is shipped and stable.

#focus #entrepreneurship #mindset #productivity #builders`,
    linkedinPost: `Focus is rarely about rejecting bad ideas — bad ideas are obvious.
Focus is saying "not yet" to genuinely good ideas while your main project still needs you.

When builders split attention across three brands, two tools, and four platforms before any one of them gains traction, everything stays at 40%.

Try the Parking Lot rule:
- Write every new idea into a "Later" note so you don't forget it
- Commit 100% of your build and marketing energy to ONE core offer for 90 days
- Open the Later list only when the main system is running cleanly

What good idea have you had to say "not yet" to recently?`,
    linkedinFirstComment: `One strong asset finished all the way unlocks the budget and freedom to fund the other ideas later.`,
    xPost: `Bad ideas are easy to ignore.
Good ideas are what kill momentum.

Park every exciting new idea in a "Later" note until your main offer is built, marketed, and paying reliably.

Finish one thing all the way.`,
    videoScript: `[0–3s HOOK]
Saying no to bad ideas is easy. Saying no to good ideas is what separates winners.

[3–15s PROBLEM]
Smart builders get distracted by exciting new opportunities every week. So instead of finishing one thing cleanly, you end up with five projects all stuck halfway.

[15–45s BREAKDOWN]
Use a Later Note: write the good idea down so you do not lose it, close the file, and pour everything into finishing your one main offer first. Ninety percent of distractions look way less urgent thirty days later.

[45–60s CTA]
Save this and protect your main focus this month.`,
  },
  {
    id: 'speed-builds-instant-trust',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Why Fast Execution Builds More Trust Than Fancy Credentials',
    hookType: 'Trust & Delivery',
    defaultTemplate: 'editorial',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'CLIENT TRUST',
        headline: 'Speed Builds More Trust Than Fancy Credentials.',
        highlight: 'Speed Builds',
        body: 'Clear replies, quick demos, and fast turnaround signal competence immediately.',
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HOW MOMENTUM WORKS',
        headline: 'What Buyers Remember After Week One',
        highlight: 'Week One',
        body: 'Fast clarity beats slow perfection at every stage of a project.',
        visual: {
          type: 'flow',
          title: 'THE FAST-TRUST EXPERIENCE',
          steps: [
            { label: 'Fast Reply', sub: 'Same day answer' },
            { label: 'Quick Preview', sub: 'Day 2–3 mockups', active: true },
            { label: 'Clear Milestones', sub: 'No mystery updates' },
            { label: 'Clean Launch', sub: 'On time + calm' },
          ],
        },
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'WHY SPEED WORKS',
        headline: 'Wait Time Creates Buyer Doubt',
        highlight: 'Buyer Doubt',
        bullets: [
          'Silence after payment makes every client nervous.',
          'A 48-hour first preview proves they hired the right person.',
          'Fast progress turns buyers into vocal referrers.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'NOT RUSHED',
        headline: 'Speed Means Prepared, Not Sloppy',
        highlight: 'Prepared',
        bullets: [
          'Use solid checklists and clean starter setups.',
          'Communicate next steps before the client asks.',
          'Respect deadlines — never overpromise a week if it takes three.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE SECRET WEAPON',
        headline: 'Be The Easiest Person To Work With',
        highlight: 'Easiest Person',
        body: 'Most competitors are slow, vague, and hard to reach. Just being responsive puts you in the top 5%.',
        stat: { value: '< 24 Hrs', label: 'Consistent update rhythm removes almost all client friction' },
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'REPUTATION FLYWHEEL',
        headline: 'Fast Delivery Turns One Client Into Three.',
        highlight: 'One Client Into Three',
        body: 'People love recommending builders who make their week easier.',
        actionTag: 'SAVE · SHARE WITH A TEAM MEMBER',
        accent: 'blue',
      },
    ],
    instagramCaption: `Clients rarely ask for your resume when you reply fast, share a clear plan, and show real progress inside 48 hours.

Speed does not mean sloppy code or rushed design. It means being prepared, cutting wasted silence, and removing guesswork.

Most service providers make clients chase them for updates. Simply staying responsive and showing early previews puts you ahead of 95% of your market.

#clientexperience #freelancing #entrepreneurship #reputation #businessgrowth`,
    linkedinPost: `One of the cheapest competitive advantages in any service business is simply moving faster than clients expect.

Think about what most buyers experience after hiring someone:
- Silence for 4 days
- Vague status messages
- Delayed first drafts

Flip that experience:
- Same-day acknowledgement
- Early preview within 48–72 hours
- Weekly proactive updates before the client asks

Fast communication does not mean sloppy work — it comes from solid systems and preparation. And it turns one client into three referrals faster than any badge or title.

What impressed you most the last time you hired a great vendor or freelancer?`,
    linkedinFirstComment: `Early visibility kills buyer anxiety immediately — even a rough interactive preview on day 3 reassures a client hugely.`,
    xPost: `Most competitors are slow and hard to reach.

Simply:
- Reply the same day
- Show a first preview fast
- Send proactive updates before asked

Speed + preparation beats fancy credentials every time.`,
    videoScript: `[0–3s HOOK]
If you want clients to trust you fast without bragging about credentials, move faster than they expect.

[3–15s PROBLEM]
Most buyers get ghosted for days after paying a deposit. Silence makes clients nervous, even if you are working hard behind the scenes.

[15–45s BREAKDOWN]
Reply the same day, share an early preview within forty-eight hours, and send short updates before anyone has to ask "how is it going?" Speed comes from preparation, not rushing, and it makes people excited to refer you.

[45–60s CTA]
Save this and try sending an update before your client asks today.`,
  },
  {
    id: 'what-ai-actually-replaces-report',
    batch: 'Batch 03',
    pillar: 'Tech & Reports',
    title: 'What AI Actually Replaces (And What Becomes More Valuable)',
    hookType: 'AI Reality Report',
    defaultTemplate: 'blueprint',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'AI REALITY REPORT',
        headline: 'What AI Replaces — And What Gets More Valuable.',
        highlight: 'More Valuable',
        body: 'Typing speed is getting cheap. Judgment, context, and trust are getting expensive.',
        accent: 'blue',
      },
      {
        kind: 'comparison',
        theme: 'light',
        eyebrow: 'THE CLEAR SPLIT',
        headline: 'What Gets Cheap vs What Gains Value',
        highlight: 'Gains Value',
        visual: {
          type: 'split',
          left: {
            tag: 'GETTING CHEAP',
            title: 'Generic Execution',
            points: ['First-draft filler copy', 'Basic boilerplate templates', 'Routine data entry & sorting'],
            tone: 'danger',
          },
          right: {
            tag: 'RISING IN VALUE',
            title: 'Human Ownership',
            points: ['Spotting the real bottleneck', 'Connecting tools safely', 'Accountability & taste'],
            tone: 'success',
          },
        },
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'FOR BUSINESS OWNERS',
        headline: 'How Smart Teams Use AI Today',
        highlight: 'Smart Teams',
        bullets: [
          'First drafts of emails, summaries, and meeting notes.',
          'Answering repetitive FAQ inquiries safely with clean guardrails.',
          'Speeding up small builds while humans verify accuracy.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'FOR BUILDERS',
        headline: 'Become The Architect, Not The Typist',
        highlight: 'The Architect',
        bullets: [
          'Understand business margins and customer friction.',
          'Catch mistakes AI misses silently in security and data flow.',
          'Own outcomes end-to-end instead of selling raw keystrokes.',
        ],
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'THE REAL SHIFT',
        headline: 'Average Effort Drops. High Taste Stands Out.',
        highlight: 'High Taste',
        body: 'When everyone has access to AI text and templates, clear thinking and honest proof stand out twice as loudly.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'STAY AHEAD',
        headline: 'Pair AI Speed With Human Judgment.',
        highlight: 'Human Judgment',
        body: 'Let software handle repetition so you can focus on decisions and clients.',
        actionTag: 'SAVE · HOW ARE YOU USING AI IN YOUR WORK RIGHT NOW?',
        accent: 'emerald',
      },
    ],
    instagramCaption: `AI is not making every skill worthless — it is repricing different kinds of work.

Getting cheaper fast:
- Generic first drafts and filler blogs
- Basic boilerplate templates
- Manual copy-paste data sorting

Becoming MORE valuable:
- Knowing WHICH problem is worth solving
- Connecting systems cleanly without security leaks
- Plain taste, real client communication, and accountability

Use AI for speed. Keep your human judgment sharp for everything that matters.

#ai #futureofwork #techreports #businessowners #builders`,
    linkedinPost: `Most conversations about AI swing between "it replaces everything" and "it's just hype." The reality is simpler.

AI rapidly lowers the price of generic output: first-draft filler, boilerplate templates, and routine data sorting.

At the same time, it increases the value of:
1. Diagnosing the actual business bottleneck
2. System design (connecting website, billing, CRM, and automation without breaking security)
3. Human taste, proof, and accountability when something goes live

As a builder or business owner, don't compete on typing speed. Compete on clear thinking and reliable execution.

Where has AI actually saved you real hours without hurting quality?`,
    linkedinFirstComment: `Always review AI output before shipping — speed only helps when quality and accuracy stay intact.`,
    xPost: `AI drops the price of:
- Boilerplate templates
- Filler content
- Manual sorting

AI raises the value of:
- Problem diagnosis
- System architecture
- Taste & accountability

Use AI for speed. Sell human judgment.`,
    videoScript: `[0–3s HOOK]
AI is not replacing everything — it is making generic output cheap and good judgment way more valuable.

[3–15s PROBLEM]
Boilerplate text, basic code snippets, and copy-paste sorting are getting automated fast. Anyone selling only raw typing speed feels the squeeze.

[15–45s BREAKDOWN]
What gets MORE valuable? Understanding which business problem matters, wiring websites and automations safely so nothing breaks, and bringing real taste and human accountability. When everyone uses AI, honest clarity and reliability stand out fast.

[45–60s CTA]
Save this and focus on building judgment, not just output.`,
  },
  {
    id: 'protect-two-hours-deep-work',
    batch: 'Batch 03',
    pillar: 'Builder Mindset',
    title: 'Two Uninterrupted Hours Beat Eight Hours of Constant Notifications',
    hookType: 'Focus / Productivity',
    defaultTemplate: 'prism',
    slides: [
      {
        kind: 'cover',
        theme: 'dark',
        eyebrow: 'DEEP WORK',
        headline: '2 Focused Hours Beat 8 Hours Of Pings.',
        highlight: '2 Focused Hours',
        body: 'Checking messages every 4 minutes makes a 2-hour job take all day.',
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'OUTPUT COMPARISON',
        headline: 'Where Your Real Work Gets Done',
        highlight: 'Real Work',
        body: 'One protected morning block finishes more meaningful work than fragmented afternoons.',
        visual: {
          type: 'bars',
          title: 'MEANINGFUL WORK COMPLETED PER HOUR',
          items: [
            { label: 'Phone-Free Deep Block (9–11 AM)', value: 92, display: 'High Output', tone: 'success' },
            { label: 'Open Tabs + Slack / Email Checking', value: 40, display: 'Half Speed', tone: 'accent' },
            { label: 'Reactive Fires + Calls All Day', value: 18, display: 'Scattered', tone: 'danger' },
          ],
        },
        accent: 'gold',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'THE TRAP',
        headline: 'Busyness Feels Like Progress',
        highlight: 'Feels Like Progress',
        bullets: [
          'Answering 40 quick chats feels productive — nothing big moves.',
          'Every interruption pulls 15–20 minutes of refocus time.',
          'End of the day: exhausted with the real task untouched.',
        ],
        accent: 'blue',
      },
      {
        kind: 'point',
        theme: 'dark',
        eyebrow: 'HOW TO PROTECT IT',
        headline: 'Build One Daily "Builders Block"',
        highlight: 'Builders Block',
        bullets: [
          'Block 90–120 minutes at your sharpest hour (usually morning).',
          'Phone face-down in another room or Do Not Disturb.',
          'Answer WhatsApp, Slack, and email in two set windows after.',
        ],
        accent: 'emerald',
      },
      {
        kind: 'point',
        theme: 'light',
        eyebrow: 'FOR CLIENTS TOO',
        headline: 'Deep Focus Ships Cleaner Systems',
        highlight: 'Cleaner Systems',
        body: 'Set clear expectations: automated instant replies handle urgency while deep blocks protect quality.',
        accent: 'blue',
      },
      {
        kind: 'cta',
        theme: 'dark',
        eyebrow: 'TRY TOMORROW MORNING',
        headline: 'Finish Your Hardest Task Before Lunch.',
        highlight: 'Before Lunch',
        body: 'Guard two quiet hours first — handle messages afterward.',
        actionTag: 'SAVE · WHAT HOUR DO YOU DO YOUR BEST WORK?',
        accent: 'gold',
      },
    ],
    instagramCaption: `If you end 10-hour workdays exhausted while your biggest project barely moved, you probably do not have a time problem — you have an interruption problem.

Every WhatsApp notification or Slack check splits focus for 15+ minutes.

Try this for 5 mornings straight:
1. Block 2 quiet hours at your sharpest time of day
2. Put your phone in another room (or Do Not Disturb)
3. Work on ONLY your hardest, highest-value task
4. Open messages and email afterward in clean batches

You will finish more before noon than most distracted weeks.

#deepwork #productivity #focus #mindset #founders`,
    linkedinPost: `Two protected, notification-free hours consistently outproduce an entire 8-hour day spent reacting to pings.

It is easy to confuse fast replies with real progress. Answering 35 messages feels busy — yet your biggest client build or sales strategy barely moves.

Simple rule I rely on:
- Protect the first 90–120 minutes of the morning for ONE meaningful task
- Phone on Do Not Disturb (urgent website leads trigger automated confirmations anyway)
- Batch WhatsApp, Slack, and email after that block finishes

Notice how calm the rest of your day feels once the hardest thing is already shipped before lunch.

What time of day do you protect for your best work?`,
    linkedinFirstComment: `Automated lead confirmations buy you uninterrupted morning focus without letting customers feel ignored.`,
    xPost: `2 uninterrupted hours > 8 reactive hours.

Rule:
- First 90–120 mins: phone on DND, 1 hard task
- Batch messages and calls after
- Ship before lunch

Exhausted from notifications is not productive.`,
    videoScript: `[0–3s HOOK]
Two focused hours in the morning will beat eight hours of reacting to your phone.

[3–15s PROBLEM]
When you check WhatsApp, Slack, and email every five minutes, a two-hour build drags out all day, and you end the night tired with nothing big finished.

[15–45s BREAKDOWN]
Guard ninety to one hundred twenty minutes at your sharpest hour. Put your phone on Do Not Disturb and finish your hardest work before lunch. Let automated confirmations handle incoming leads, then reply to messages cleanly in batches afterward.

[45–60s CTA]
Save this and protect your first two hours tomorrow morning.`,
  },
]
