import type { NonCarouselItem } from '@/lib/non-carousel-types'

/**
 * FUNNEL & FACELESS SCREEN-RECORD CONTENT PACK (35 Pieces)
 *
 * 10 Faceless / Screen-Record Video Shorts (zero room/background filming required)
 * 8 LinkedIn Comment-to-DM Hand-Raiser Posts (with ready DM reply scripts)
 * 12 High-Volume X & Threads Posts (takes, humor, mini teardowns, soft hand-raisers)
 * 5 Substack Newsletter Funnel Issues (human story -> insight -> quiet 2-line P.S.)
 */

export const funnelVideoScripts: NonCarouselItem[] = [
  {
    id: 'fvid-01',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Speed & Conversions',
    title: 'The Slow 3G Test Most Owners Never Run',
    hookPreview: 'Watch what happens when I open this business site on normal mobile data instead of office Wi-Fi.',
    body: `[ON SCREEN: Open Chrome DevTools (F12), click Network tab, switch "No throttling" to "Slow 3G", hit refresh on a real heavy business site with a timer visible.]
VOICEOVER:
You always check your website on fast Wi-Fi, so you think it feels fine. Watch what your actual customer sees on normal mobile data.

[ON SCREEN: Staring at a blank white screen as 1s, 2s, 3s, 4s, 5s tick by. Zoom slightly on the spinning tab icon.]
VOICEOVER:
One second. Two seconds. Four seconds. Still blank.
At five seconds, a cold visitor from Instagram does not wait politely. They hit back and message the next person on their feed.

[ON SCREEN: Switch tab to a fast static build like faadey.com or marveldevelops.com loading in under 1 second on the same throttled profile.]
VOICEOVER:
Look at the difference when you strip out bloated plugins and giant uncompressed images. Instant load, instant trust.

[ON SCREEN: Show DevTools Network tab dropdown one last time.]
VOICEOVER:
Try this exact 10-second test on your own site tonight. If it takes more than 3 seconds, you are paying for clicks that never even see your headline.`,
    postingNote: 'Record browser window at 1080x1920 (or crop 16:9 to vertical in CapCut). Calm voiceover, normal mic, zero camera needed.',
  },
  {
    id: 'fvid-02',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Messaging & Clarity',
    title: 'Rewriting a Confusing Homepage Headline Live in 20 Seconds',
    hookPreview: 'I read this homepage three times and still had no idea what they sell. Let me fix it in 20 seconds.',
    body: `[ON SCREEN: Open a real or anonymized business hero section with a vague headline like "Empowering Modern Excellence Through Tailored Solutions." Highlight the text with your mouse.]
VOICEOVER:
I just read this headline twice and I genuinely still do not know what this company sells. Could be a bank, a gym, or a catering business.

[ON SCREEN: Right-click -> Inspect Element. Edit the H1 text live to: "Same-day Lagos and UK procurement with live online order tracking." Edit the subtext to: "No WhatsApp chasing. Submit your request in 2 minutes and track every step."]
VOICEOVER:
Watch what happens when we swap corporate poetry for plain English.
Who you help. What you actually do. Why it beats the messy way they do it now.

[ON SCREEN: Edit the button text from "Learn More" to "Get a Delivery Quote" and zoom out to show the whole clean hero.]
VOICEOVER:
And kill "Learn More" on your main button. Tell people what happens when they click.
A clear headline beats a fancy animation every single day of the week.`,
    postingNote: 'Great 30-second screen recording. Editing live in Chrome Inspect Element holds attention because viewers watch the text change in real time.',
  },
  {
    id: 'fvid-03',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Automation & AI',
    title: 'The $10 Automation Replacing Manual WhatsApp Lead Sorting',
    hookPreview: 'A client was losing 2 hours a day copying website inquiries into spreadsheets and WhatsApp. Here is the fix.',
    body: `[ON SCREEN: Open an n8n workflow canvas showing 4 clean connected nodes: Webhook (Website Form) -> Google Gemini (Summarize & Score) -> Google Sheets (Log Lead) -> Slack / WhatsApp Alert.]
VOICEOVER:
Here is a simple $10-a-month workflow that saves small teams 10 hours every single week.

[ON SCREEN: Click on the Form trigger node, then highlight the Gemini node and the formatted output message.]
VOICEOVER:
Normally, someone fills out a form on your website, the email sits unread for 6 hours, and by the time you reply, the buyer moved on.
With this setup, the second they hit submit, AI reads their request, logs it neatly in Google Sheets, emails them a clean confirmation, and pings your phone on WhatsApp or Slack with a 2-line summary in under 15 seconds.

[ON SCREEN: Show the clean Slack/WhatsApp alert popping up with Name, Budget, Service Needed, and a direct reply link.]
VOICEOVER:
Zero Zapier per-task bills. Zero leads slipping through the cracks.
If you want to see which manual tasks are draining your week, grab the free 15-point checklist at marveldevelops.com/checklist.`,
    postingNote: 'Zoom in slightly on each n8n node as you mention it so mobile viewers can read the node labels clearly.',
  },
  {
    id: 'fvid-04',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'AI Search & Visibility',
    title: 'Asking ChatGPT to Recommend a Local Business Live',
    hookPreview: 'Buyers are literally asking ChatGPT who to hire now. Watch why most websites never get mentioned.',
    body: `[ON SCREEN: Open ChatGPT or Perplexity in a clean browser tab. Type: "Recommend a reliable bespoke fashion brand in Nigeria that ships to the UK" or "Best logistics and procurement company in Lagos with online tracking."]
VOICEOVER:
Watch how buyers search in 2026. Half of them do not even scroll past page one of Google anymore. They ask ChatGPT or Perplexity who to trust.

[ON SCREEN: Show the AI listing 3 specific businesses with clear bullet points pulled directly from their websites.]
VOICEOVER:
Look at why these sites showed up and 50 others got completely ignored.
AI tools read your site like a hurried assistant. If your homepage only has vague slogans and pretty photos with zero clear service details or FAQs, the AI has no facts to quote, so it skips you.

[ON SCREEN: Quickly show a clean FAQ section and plain service summary on marveldevelops.com.]
VOICEOVER:
Write plainly what you sell, where you deliver, and answer your top 8 buyer questions directly on your site. Clarity wins both humans and AI search.`,
    postingNote: 'Use a clean incognito browser window so no personal tabs or bookmarks distract the viewer.',
  },
  {
    id: 'fvid-05',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Lead Leaks',
    title: 'Checking Why a Contact Form Silently Drops Paying Leads',
    hookPreview: 'This business owner thought sales were slow for two months. Turns out their contact form was dead.',
    body: `[ON SCREEN: Open a real business contact page, fill out a quick test inquiry, click Send, and open Chrome DevTools Network tab showing a red 500 error or endless spinner.]
VOICEOVER:
I check small business websites every week, and this is the most expensive bug I keep finding.

[ON SCREEN: Hover over the red failed request or show a form that says "Sent!" while no confirmation email ever lands in the inbox.]
VOICEOVER:
The owner thinks business is slow this month. Meanwhile, people are actually filling out their form, hitting submit, and either getting a silent error or the message is landing straight in spam because nobody configured email delivery properly.

[ON SCREEN: Switch to a clean working submission showing an instant confirmation screen plus a formatted lead email arriving in Gmail within 3 seconds.]
VOICEOVER:
Do yourself a favor tonight: go to your own website on your phone, send yourself a fake inquiry, and time how long it takes to reach your inbox. You might catch a very expensive leak in 30 seconds.`,
    postingNote: 'Blur out any private business name if you record a real broken form, or demonstrate using a quick local demo form.',
  },
  {
    id: 'fvid-06',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Ads & Landing Pages',
    title: 'Watching an Instagram Ad Burn Cash in Real Time',
    hookPreview: 'This business is paying Meta every day to send people to a page that makes it hard to buy.',
    body: `[ON SCREEN: Open Meta Ad Library, click a live ad for a specific service (e.g. a consultation or product), and follow the destination URL in mobile view.]
VOICEOVER:
Watch how easy it is to burn ad money without even realizing it.
This company paid for a super clear Instagram ad promoting one specific offer.

[ON SCREEN: Show the destination page loading into a cluttered general homepage with 9 menu links, a popup newsletter box, and no mention of the offer from the ad.]
VOICEOVER:
You tap the ad, expecting that exact offer, and instead you get dumped onto a crowded homepage with a popup asking for your email and zero mention of what you just clicked on.
Nobody hunts through your navigation menu on mobile. They just close the tab.

[ON SCREEN: Switch to marveldevelops.com/start showing a distraction-free, single-offer mobile page with one clear headline and one button.]
VOICEOVER:
Never send paid ads to your general homepage. Build one focused page that matches the exact promise of the ad and gives people one obvious next step.`,
    postingNote: 'Keep the ad brand blurred or cropped to protect their privacy. Focus the camera/crop on the mismatch between ad promise and landing page.',
  },
  {
    id: 'fvid-07',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'WhatsApp & Sales',
    title: 'Replacing "How Much Is This?" DM Chaos With a 1-Tap Order Link',
    hookPreview: 'If customers have to screenshot your product and ask "how much" on WhatsApp, watch this upgrade.',
    body: `[ON SCREEN: Open faadey.com in mobile preview (390px wide). Scroll smoothly through the Lookbook photos and tap one bespoke outfit.]
VOICEOVER:
If you sell high-ticket products and close deals on WhatsApp, you know the worst part: customers sending blurry screenshots saying "how much for this one?" and you spending 20 minutes asking for sizes and styles.

[ON SCREEN: Tap the "Order on WhatsApp" button on a specific outfit card. Show the pre-filled WhatsApp message pop up containing the exact design name automatically.]
VOICEOVER:
Look how clean this is on a storefront I built for Faadey Couture.
A buyer in London or Lagos browses the lookbook on their phone, taps the exact outfit they want, and WhatsApp opens with the exact style name already pre-filled.

[ON SCREEN: Highlight the pre-filled WhatsApp text box cleanly.]
VOICEOVER:
The buyer does zero typing. The business owner gets an instant, qualified order inquiry instead of playing guessing games. Simple software beats messy DMs every time.`,
    postingNote: 'Uses real verified proof (Faadey Couture). Super visual on mobile view.',
  },
  {
    id: 'fvid-08',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Operations Systems',
    title: 'How One Tracking Page Killed 85% of Status Phone Calls',
    hookPreview: 'Before this page existed, staff answered "where is my order?" dozens of times every single day.',
    body: `[ON SCREEN: Open fraogo.com self-serve tracking page. Type a sample tracking code and show the clean live status timeline appearing immediately.]
VOICEOVER:
If your staff spend half the afternoon answering "hi, any update on my order?" calls, hiring another person will not fix it. Customers just want to see where their package is without calling you.

[ON SCREEN: Slowly scroll the status steps (Received -> Processing -> In Transit -> Delivered) and flash a clean generated PDF invoice.]
VOICEOVER:
When I built the operations portal for Fraogo, we gave customers one simple page where they paste their code and see the exact live stage of their order. Plus automated emails whenever the status moves, and 1-click PDF invoicing on the back end.

[ON SCREEN: End on the clean status timeline.]
VOICEOVER:
Result? Over 15 hours saved every week and about 85% fewer status calls interrupting the team. Give customers a clear window into their order and your phone finally goes quiet.`,
    postingNote: 'Real proof from Fraogo. Keep cursor movements slow and deliberate so viewers can read the timeline.',
  },
  {
    id: 'fvid-09',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Websites & Trust',
    title: 'The 390-Pixel Phone Screen Test',
    hookPreview: 'Your website looks gorgeous on your 15-inch laptop. Too bad 80% of your buyers are on a phone.',
    body: `[ON SCREEN: Show a website looking wide and neat on desktop. Then open DevTools Device Toolbar and switch it to iPhone 14 (390px width).]
VOICEOVER:
Most business owners approve their new website on a big laptop screen and never check it on a normal phone. Watch what happens when we shrink this to phone size.

[ON SCREEN: Scroll down slowly on the 390px mobile view: giant logo, huge stock banner, 3 paragraphs of text, and finally the Contact button 4 swipes down.]
VOICEOVER:
Giant banner. Wall of text. Another banner. Four full thumbs-down scrolls before a visitor even sees a button to contact or book you.
Meanwhile, 8 out of 10 people clicking from Instagram, WhatsApp, or LinkedIn are holding a phone with one thumb.

[ON SCREEN: Switch to a clean mobile-first hero where the headline, 1-line summary, and bright primary CTA all sit comfortably inside the first phone screen.]
VOICEOVER:
Rule of thumb: your clear offer and your main button should fit inside the very first phone screen without scrolling. Check yours right now.`,
    postingNote: 'Super relatable and easy to record in 60 seconds with Chrome Device Mode.',
  },
  {
    id: 'fvid-10',
    platform: 'video-scripts',
    formatLabel: 'Faceless Screen Short',
    pillar: 'Lead Magnet Funnel',
    title: 'Scoring Your Business Operations in 90 Seconds (Free Checklist)',
    hookPreview: 'Before you pay anyone for a new website or software, score your business on these 3 questions first.',
    body: `[ON SCREEN: Open marveldevelops.com/checklist in a clean browser tab. Scroll slowly over the interactive checkboxes and click 3 items to watch the live score bar update.]
VOICEOVER:
Before you spend money on a website rebuild or new tools, take 90 seconds and check where you are actually losing time and leads.

[ON SCREEN: Zoom gently on 3 specific items: mobile load speed, WhatsApp/invoice manual chasing, and contact form response time.]
VOICEOVER:
Number one: if a new lead messages you right now, do they get a clean response in under 5 minutes?
Number two: can a customer check their order or book you without 12 back-and-forth WhatsApp texts?
Number three: if someone Googles or asks AI about your service, does your site actually explain what you do clearly?

[ON SCREEN: Click the live score summary / Print PDF button at the bottom of marveldevelops.com/checklist.]
VOICEOVER:
I built a free 15-point interactive checklist at marveldevelops.com/checklist. No login wall, takes 2 minutes, gives you an instant score you can save as a PDF. Go test your setup.`,
    postingNote: 'Direct soft-funnel short pointing cleanly to marveldevelops.com/checklist. Pin the URL in the top comment on Reels/Shorts/TikTok.',
  },
]

export const funnelLinkedinPosts: NonCarouselItem[] = [
  {
    id: 'flin-01',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Lead Leaks & Audits',
    title: 'The 60-Second Contact Form Bug Costing Quiet Money',
    hookPreview: 'I audited 6 small business websites this month. Two of them had completely broken contact forms.',
    body: `I audited 6 small business websites this month. Two of them had completely broken contact forms.

The owners thought January and February were just "slow months." Meanwhile, warm buyers were typing out inquiries, hitting Send, and watching the form quietly fail in the background because nobody tested the site after a plugin update.

Another two took over 6 seconds to open on mobile data. On a phone, 6 seconds feels like forever. People do not wait politely; they close the tab and message your competitor.

Catching leaks like this takes two minutes, not a full website rebuild. Run a quick quarterly check on your own front door before spending another cent on marketing.

I put together a plain-English 15-point Operations & Website Audit Checklist you can click through in 2 minutes (with a live score and printable PDF).

Comment "CHECKLIST" below and I will DM you the direct link. Zero pitch attached.`,
    firstComment: 'Prefer to grab it straight away without waiting for a DM? Here is the free interactive checklist: https://marveldevelops.com/checklist',
    postingNote: `DM REPLY SCRIPT (send within 15 mins of comment):
"Hey [First Name], thanks for commenting! Here is the free 15-point checklist (no signup wall, takes 2 mins): https://marveldevelops.com/checklist

Quick curiosity: are you mostly trying to tighten up your website leads right now, or cut down on manual admin/WhatsApp chasing?"`,
  },
  {
    id: 'flin-02',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Automation & Ops',
    title: 'How We Cut 15 Hours of Manual WhatsApp Chasing Every Week',
    hookPreview: 'A logistics owner told me his team answered "where is my order?" over 40 times a day.',
    body: `A logistics owner told me his team answered "where is my order?" over 40 times a day.

Every single status update meant digging through WhatsApp chats, calling a dispatch rider, typing a reply, and then manually editing a Word document to send an invoice. By 4 PM, nobody had touched actual growth work.

When I built the operations platform for Fraogo, we did not add complicated enterprise software. We fixed three boring bottlenecks:
1. A self-serve tracking page where customers paste a code and see live order stages.
2. Automatic email updates triggered whenever staff update an order status.
3. A 1-click PDF invoice generator that emails branded receipts straight from the order screen.

Status calls dropped by roughly 85%, and the team got back over 15 hours a week.

Most growing businesses are sitting on 2 or 3 repetitive loops just like this without realizing how simple they are to automate.

If you want me to send over the 1-page breakdown of the 5 workflows I automate first for service businesses, comment "FLOW" and I will send it straight to your DMs.`,
    firstComment: 'You can also see the live Fraogo build and other shipped platforms here: https://marveldevelops.com/work',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], sending over the quick breakdown. The 5 loops that save the most hours right away are: (1) instant form-to-WhatsApp/email lead alerts, (2) self-serve order/project status tracking, (3) 1-click PDF invoicing, (4) pre-call qualification + calendar reminders, and (5) automated review/follow-up checks.

You can also run your setup through my free 2-min audit here: https://marveldevelops.com/checklist

Which manual task eats the most hours in your week right now?"`,
  },
  {
    id: 'flin-03',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Websites & Trust',
    title: 'Why Paid Ads Pointing to Your Homepage Burn Money',
    hookPreview: 'Clicked 5 Instagram ads from service businesses yesterday. Four dumped me onto a cluttered homepage.',
    body: `Clicked 5 Instagram ads from service businesses yesterday. Four of them dumped me straight onto a cluttered homepage.

Think about what happens in a buyer's head when they tap an ad promising one clear service, and land on a page talking about 6 different things with a popup asking for their newsletter email.

They get mildly annoyed for 3 seconds, then tap back to Instagram. You still pay for the click.

Whenever I build a campaign landing page for a client or for myself, I strip out the distractions:
- One headline matching the exact promise of the ad
- Plain proof (real work, real reviews, zero hype)
- Mobile load time under 2 seconds
- One obvious button to book or message on WhatsApp

I am opening 3 free 2-minute Loom website teardowns this week. I will open your link on mobile, record my screen, and show you the exact 2 or 3 fixes that will lift conversions immediately.

Comment "AUDIT" and I will DM you to grab your link.`,
    firstComment: 'Want to see what a clean, distraction-free ad landing page looks like in practice? Check mine here: https://marveldevelops.com/start',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], happy to record a quick 2-minute teardown for you! Drop your website link (and let me know if you are running ads or relying on organic traffic right now). I will send the private video back within 24 hours."`,
  },
  {
    id: 'flin-04',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'WhatsApp & Sales',
    title: 'Selling to Diaspora Buyers Without Making Them Work Hard',
    hookPreview: 'A buyer in London or Toronto will not spend 20 minutes begging for your prices in Instagram DMs.',
    body: `A buyer in London or Toronto will not spend 20 minutes begging for your prices in Instagram DMs.

I saw this firsthand when rebuilding the online storefront for Faadey Couture, a bespoke Nigerian fashion and footwear brand serving clients across Nigeria, the UK, the US, and Canada.

Their old setup was a heavy WordPress site plus scattered Instagram inquiries. High-ticket diaspora buyers wanted to browse styles cleanly on their phone, zoom into the craftsmanship, and inquire without typing out paragraphs.

We replaced the heavy site with a sub-1-second mobile lookbook and a 1-tap WhatsApp order button that automatically pre-fills the exact style name into the chat. On the back end, staff can upload new pieces from their smartphone in 10 seconds flat.

When you respect a busy buyer's time, closing gets noticeably easier.

If you sell high-ticket products or services and still lose buyers inside messy DMs, comment "FIX" and I will share the exact storefront checklist we used.`,
    firstComment: 'Full case study of the Faadey Couture build is live here: https://marveldevelops.com/work',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], here is the Faadey breakdown + the quick audit checklist we use to spot mobile friction: https://marveldevelops.com/checklist

Are most of your buyers coming through Instagram/WhatsApp right now, or do you already have a website taking orders?"`,
  },
  {
    id: 'flin-05',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'AI Search & Visibility',
    title: 'Test What ChatGPT Says About Your Business Today',
    hookPreview: 'Open ChatGPT right now and ask it to recommend a business like yours in your city.',
    body: `Open ChatGPT or Perplexity right now and ask it to recommend a business like yours in your city.

Did your name show up? If not, it is usually not because your service is weak. It is because your website gives search engines and AI tools nothing clear to read.

Most small business websites hide what they actually do behind clever slogans, giant image banners with zero text, and no FAQ page answering real buyer questions.

Getting picked up in Google and AI search does not require shady tricks. Four basics handle 80% of it:
1. State exactly what you do and who you serve in the top two lines.
2. Put a plain-English FAQ section on your homepage answering pricing, process, and turnaround.
3. Add clean structured schema and fast mobile performance.
4. Keep your descriptions consistent across your site, LinkedIn, and Google Business Profile.

I put together a quick 5-point AI Search & Website Clarity check inside my free Operations Audit.

Comment "AI" and I will send the link over to your inbox.`,
    firstComment: 'Direct link to the free 2-minute interactive checklist: https://marveldevelops.com/checklist',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], here is the checklist link: https://marveldevelops.com/checklist (items 1-5 cover website clarity and search visibility).

Out of curiosity, did you try searching your business category on ChatGPT yet? Happy to glance at your site if you want a quick second pair of eyes."`,
  },
  {
    id: 'flin-06',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Automation & Sales',
    title: 'How 3 Pre-Qualification Questions Cut Inspection No-Shows by 70%',
    hookPreview: 'Nothing drains a service team faster than driving across town for someone who forgot the appointment.',
    body: `Nothing drains a service team faster than driving across town for a prospect who completely forgot the appointment.

This happens constantly in real estate inspections, clinic consultations, and high-ticket service calls. Someone says "sure, let's meet Thursday" in a casual chat, nothing gets confirmed, and your team wastes half a day in traffic.

When we automated the booking workflow for a real estate inspection process, we only added three small steps:
1. A 3-question intake check before locking a slot (filters out casual window-shoppers politely).
2. Automatic calendar invite with a direct map pin sent instantly.
3. An automatic WhatsApp confirmation ping 2 hours before the slot.

No-shows dropped by roughly 70%, and the team got back 10+ hours a week.

Good automation is rarely flashy. It just removes awkward human forgetfulness from your revenue pipeline.

Comment "CALL" if you want the exact 3-step booking flow we use, and I will DM it right over.`,
    firstComment: 'I also host free live practical walkthroughs on setting up simple business automations. Join the waitlist here: https://marveldevelops.com/events',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], here is the exact 3-step booking flow:
1) 3 short intake questions (service needed, budget/timeline, location) before the calendar opens.
2) Instant email + WhatsApp confirmation with date, time, and link/map pin.
3) Automated 2-hour reminder asking them to tap 'Confirm' or 'Reschedule'.

You can also grab a spot on my free live workshop waitlist here if you like seeing these built live: https://marveldevelops.com/events

Are you dealing with no-shows on discovery calls or in-person visits right now?"`,
  },
  {
    id: 'flin-07',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Speed & Conversions',
    title: 'Your Website Does Not Need More Animations. It Needs Speed.',
    hookPreview: 'Watched a business pay good money for a flashy website that takes 7 seconds to open on an iPhone.',
    body: `Watched a business pay good money for a flashy website that takes 7 seconds to open on an iPhone.

The designer showed it off on a high-end MacBook plugged into fiber internet, and everyone clapped. Nobody tested it on normal 4G mobile data while sitting in a car.

In real life, heavy sliders, uncompressed 5MB photos, and 22 WordPress plugins quietly bleed away half your visitors before your logo even finishes fading in.

Every time I rebuild a bloated site into a lean modern web build, the very first thing owners notice is how snappy it feels in their own hand. Fast sites feel trustworthy before a visitor reads a single word.

Want me to check your site's real mobile speed and send you a 3-bullet report on what is slowing it down?

Comment "SPEED" below and I will DM you so you can drop your URL.`,
    firstComment: 'You can also score your full website + operations setup in 2 minutes here: https://marveldevelops.com/checklist',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], drop your website URL whenever you are ready! I will run a quick mobile speed and above-the-fold check and send you 3 plain-English fixes back (no developer jargon)."`,
  },
  {
    id: 'flin-08',
    platform: 'linkedin-text',
    formatLabel: 'DM Hand-Raiser',
    pillar: 'Events & Education',
    title: 'Live Breakdown: Turning Messy Admin Into Simple Systems',
    hookPreview: 'Most small business owners do not need 5 new hires. They need 2 boring workflows running cleanly.',
    body: `Most small business owners do not need 5 new hires. They need 2 boring workflows running cleanly in the background.

Every week I talk to founders running solid businesses on a fragile stack of 40 unread WhatsApp chats, manual Excel sheets, and hand-typed invoices. They are working hard, yet every extra customer creates twice as much stress.

Over the next few weeks, I am putting together a free, no-fluff live workshop walking through:
- How to audit your website and lead flow in under 10 minutes
- The exact $10/month automation stack (n8n + email + WhatsApp alerts) that replaces hours of copy-pasting
- Real live walkthroughs from production platforms I have built

Zero 45-minute hype pitch. Pure practical systems you can actually apply to your business the same week.

Comment "WORKSHOP" and I will DM you the early-access waitlist link.`,
    firstComment: 'Direct link to join the free live workshop waitlist: https://marveldevelops.com/events',
    postingNote: `DM REPLY SCRIPT:
"Hey [First Name], here is the early-access link for the free live session: https://marveldevelops.com/events

Quick question so I tailor the walkthrough: what is the #1 manual headache in your business right now (leads slipping through, slow website, or order/invoice admin)?"`,
  },
]

export const funnelXThreadsPosts: NonCarouselItem[] = [
  {
    id: 'fx-01',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Human & Business',
    title: 'Speed Beats Fancy Every Time',
    hookPreview: 'A plain website that loads in 1 second will outsell a fancy 3D website that loads in 7 seconds.',
    body: `A plain website that loads in 1 second and clearly says what you sell will outsell a fancy animated website that takes 7 seconds to open on mobile.

Customers are trying to solve a problem, not judge a film festival.`,
    threadsVersion: `Unpopular web design opinion: a clean page that loads in 1 second with a clear button beats a flashy animated site that freezes your phone every single time.`,
    postingNote: 'Short punchy take. Great morning post on both X and Threads.',
  },
  {
    id: 'fx-02',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Builder Humor',
    title: 'The 14-Plugin WordPress Jenga Tower',
    hookPreview: 'Nothing makes a developer sweat faster than updating one plugin on a 2019 WordPress site.',
    body: `Opening a client's old WordPress dashboard with 34 outdated plugins feels like playing Jenga on a moving bus.

Update one slider plugin and suddenly the contact page speaks German.`,
    threadsVersion: `Anyone else have mild trauma from updating one single WordPress plugin and watching the entire homepage layout fold in half?`,
    postingNote: 'Dry builder humor that business owners who have dealt with broken WordPress sites also relate to instantly.',
  },
  {
    id: 'fx-03',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Operations Reality',
    title: 'WhatsApp Is a Chat App, Not a Warehouse',
    hookPreview: 'WhatsApp is amazing for closing a sale. It is terrible for tracking 60 active orders.',
    body: `WhatsApp is amazing for closing a sale.
It is terrible for tracking 60 active orders, 40 bank transfer screenshots, and 15 delivery addresses.

The minute you separate "chatting" from "tracking," your entire week gets quieter.`,
    threadsVersion: `Hot take for business owners: keep using WhatsApp to close deals, just stop using WhatsApp search as your entire database.`,
    postingNote: 'Direct contrarian truth. Pairs well with your Fraogo case study if someone replies asking how.',
  },
  {
    id: 'fx-04',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Builder Humor',
    title: 'The "No Budget Yet" Scope Creep Classic',
    hookPreview: 'Client: "Just a very simple site, nothing big." Also client: "Basically like Uber plus Amazon."',
    body: `Client: "We just need a super simple, lightweight website. Nothing crazy."

Me: "Cool, what should it do?"

Client: "Basically Airbnb, plus live Uber tracking, plus a social media feed."

Every developer has lived this exact Tuesday.`,
    threadsVersion: `Favorite recurring line in tech: "It's a super simple app, basically just Amazon plus Uber, should take like a week right?"`,
    postingNote: 'Light human humor to keep the feed fun and shareable.',
  },
  {
    id: 'fx-05',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Mini Teardown',
    title: 'Before & After: The Homepage Headline Fix',
    hookPreview: 'Before: "Delivering Innovative Excellence." After: "Same-day Lagos to UK procurement with live tracking."',
    body: `Mini website teardown:

Before: "Delivering tailored modern solutions for tomorrow's enterprises."
After: "Lagos and UK procurement with live order tracking and 1-click invoicing."

One makes visitors squint. The other gets quote requests. Say what you actually do.`,
    threadsVersion: `Website headline rule: if your competitor in a completely different industry could copy-paste your headline onto their site without changing a word, rewrite it today.`,
    postingNote: 'Concrete before/after contrast. Easy to bookmark and repost.',
  },
  {
    id: 'fx-06',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Mini Teardown',
    title: 'Before & After: Fixing an Instagram Ad Funnel',
    hookPreview: 'Ad promised a free skin consultation. Link sent me to a generic About Us page.',
    body: `Mini funnel teardown I saw today:

Before: Instagram ad offers a free consultation -> clicks go to a crowded homepage -> booking link is hidden inside a dropdown menu.
After: Clicks go to 1 clean page with the exact offer, 3 real reviews, and 1 big booking button.

Fix the page before spending another dollar on ads.`,
    threadsVersion: `Before you blame your Facebook or Instagram ads for "not working," click your own ad on your phone and see how many taps it takes to actually book you.`,
    postingNote: 'Sharp practical teardown aimed straight at paying business owners.',
  },
  {
    id: 'fx-07',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Mini Teardown',
    title: 'Before & After: 1-Tap WhatsApp Ordering',
    hookPreview: 'Before: customer sends blurry screenshot + "how much?". After: 1 tap pre-fills exact product name.',
    body: `Small upgrade that saves hours for fashion and retail brands:

Before: Customer screenshots your Instagram post, opens WhatsApp, sends it, asks "available?", and waits.
After: Fast mobile lookbook with a 1-tap WhatsApp button that pre-fills the exact style name automatically.

Less friction for the buyer. Cleaner leads for you.`,
    threadsVersion: `If you close orders on WhatsApp, pre-filling the product name into the WhatsApp link is the easiest conversion upgrade you can add to your storefront.`,
    postingNote: 'Directly reflects your real Faadey Couture engineering pattern.',
  },
  {
    id: 'fx-08',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Mini Teardown',
    title: 'Before & After: The Silent Lead Form',
    hookPreview: 'Before: form emails sit unread for 9 hours. After: instant WhatsApp alert + auto confirmation in 15 seconds.',
    body: `Before: A warm lead fills your website form at 2 PM. Nobody sees the email until 10 PM. Lead buys elsewhere.

After: Simple n8n workflow logs the lead to Google Sheets, emails an instant confirmation, and pings your phone on WhatsApp in 15 seconds.

Speed of reply closes more deals than clever sales scripts.`,
    threadsVersion: `Half of "we need more leads" problems are actually "we reply to leads 8 hours too late" problems.`,
    postingNote: 'Highlights your n8n automation skill without sounding technical.',
  },
  {
    id: 'fx-09',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Soft Hand-Raiser',
    title: 'Free 2-Min Mobile Website Teardowns (3 Slots)',
    hookPreview: 'I have 30 spare minutes today. Drop your website or reply "AUDIT" and I will send 2 honest fixes.',
    body: `I have 30 free minutes this afternoon.

If you run a real business and feel like your website gets clicks without turning into inquiries, reply "AUDIT" or drop your link.

I will check it on mobile and send you 2 plain-English fixes you can apply this week.`,
    threadsVersion: `Got 30 free minutes today. Drop your business website below (or reply "AUDIT") and I will tell you the #1 thing quietly costing you leads on mobile.`,
    postingNote: 'Soft hand-raiser. Reply publicly with 1 sharp tip, then DM a quick 90-second Loom to the best-fit business owners.',
  },
  {
    id: 'fx-10',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Soft Hand-Raiser',
    title: 'The Free 15-Point Operations Score',
    hookPreview: 'Built a 2-minute interactive checklist that scores where your website and admin are leaking hours.',
    body: `I built a free 15-point interactive checklist for business owners who want to know where their website and daily ops are leaking time and leads.

No email gate. Takes 2 minutes. Gives you a live score + printable PDF.

Reply "CHECKLIST" and I will drop you the link.`,
    threadsVersion: `Built a quick 2-minute self-audit for business owners to spot broken lead flows, slow pages, and manual WhatsApp bottlenecks. Reply "CHECKLIST" if you want the free link.`,
    postingNote: 'Send https://marveldevelops.com/checklist to every replier, plus ask 1 casual question about what score they got.',
  },
  {
    id: 'fx-11',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Soft Hand-Raiser',
    title: 'DM "SITE" for a 1-Screen Hero Rewrite',
    hookPreview: 'If your homepage headline sounds vague, DM me "SITE" and your URL. I will rewrite it free for 3 owners.',
    body: `Most websites lose half their visitors in the first 4 seconds because the top headline says nothing clear.

If you want a fresh pair of eyes on yours, DM me "SITE" with your URL. I will rewrite the top headline + button copy for the first 3 business owners who message me today.`,
    threadsVersion: `First 3 business owners who reply "SITE" with their link: I will rewrite your homepage headline and main button in plain English so visitors actually understand what you sell.`,
    postingNote: 'High-trust micro-offer. Takes 3 minutes per person and naturally opens real client conversations.',
  },
  {
    id: 'fx-12',
    platform: 'x-threads',
    formatLabel: 'Funnel / Volume',
    pillar: 'Soft Hand-Raiser',
    title: 'Replacing $100/mo Zapier Bills With Self-Hosted n8n',
    hookPreview: 'If you are paying $80-$200/mo on Zapier just to move leads into Sheets and WhatsApp, reply "FLOW".',
    body: `A lot of small businesses are paying $80 to $200/month on Zapier just to move form leads into Google Sheets, send emails, and trigger WhatsApp alerts.

The exact same setup runs cleanly on self-hosted n8n for roughly $10/month flat.

Reply "FLOW" and I will send you the 4-node layout I use.`,
    threadsVersion: `Paying $100+/month on Zapier for basic lead routing is wild when self-hosted n8n runs the exact same workflows for about $10/mo. Reply "FLOW" if you want my simple 4-step layout.`,
    postingNote: 'Attracts operations-minded founders who already spend money on tools. DM the 4-step layout + https://marveldevelops.com/checklist.',
  },
]

export const funnelSubstackIssues: NonCarouselItem[] = [
  {
    id: 'fsub-01',
    platform: 'substack-personal',
    formatLabel: 'Newsletter Funnel',
    pillar: 'Speed & Trust',
    title: 'The 6-Second Leak Nobody Notices on Office Wi-Fi',
    subtitle: 'Why testing your own business from a fast laptop hides the exact reason mobile buyers quietly leave.',
    coverImageIdea: 'Clean photo of a smartphone resting next to a coffee mug on a wooden table (Unsplash: "smartphone coffee wooden desk").',
    hookPreview: 'Last Tuesday a business owner told me his ads were bringing clicks, yet his phone barely rang all week...',
    body: `Last Tuesday, a business owner told me his ads were bringing steady clicks, yet his phone barely rang all week.

He pulled up his website on his MacBook over fast office Wi-Fi and looked genuinely confused. "Marvellous, look at it. It looks great. Why is nobody booking?"

I asked him to turn off Wi-Fi on his phone and open the exact same link on normal mobile data.

We both sat there watching a white screen. One second. Three seconds. Six seconds. By the time the top photo finally faded in, the booking button was still three scrolls down below a welcome paragraph nobody asked for.

He laughed out loud because the problem was instantly obvious once he saw it through a stranger's eyes.

Most business leaks are not dramatic. They are tiny bits of friction you stop noticing because you already know your own business inside out. You know what you sell, you have fast internet, and you know where the contact page lives. A brand-new customer holding their phone in traffic has none of that patience.

If you want a quick win this week, run this 2-minute check tonight:
1. Turn off Wi-Fi on your phone and open your own link from Instagram or LinkedIn.
2. Check if a total stranger can tell what you sell and how to pay or book you without scrolling once.
3. Submit a fake test message on your own contact form and time how long it takes to reach your inbox.

Nine times out of ten, fixing those three quiet leaks brings in more revenue than tweaking your logo or posting twice as often.

Talk soon,
Marvellous

P.S. If you want to score your full website and daily operations in 2 minutes, I put together a free interactive 15-point checklist (no signup wall, printable PDF) here: https://marveldevelops.com/checklist
If you run it and want a second pair of eyes on your lowest-scoring item, just hit Reply and tell me what broke.`,
    postingNote: 'Ready to send on Substack. Keep the tone calm and friendly. Reply-driven P.S. naturally starts 1-on-1 conversations with warm readers.',
  },
  {
    id: 'fsub-02',
    platform: 'substack-personal',
    formatLabel: 'Newsletter Funnel',
    pillar: 'Operations & WhatsApp',
    title: 'Why Your Phone Never Stops Buzzing After 5 PM',
    subtitle: 'The subtle difference between growing a business and accidentally becoming a full-time human switchboard.',
    coverImageIdea: 'Minimalist photo of a phone face down beside a closed notebook at dusk (Unsplash: "phone face down notebook evening").',
    hookPreview: 'A friend who runs a growing service business showed me his WhatsApp screen at dinner recently...',
    body: `A friend who runs a growing service business showed me his WhatsApp screen at dinner recently.

Forty-two unread chats. Half of them were customers asking variations of the exact same question: "Hi, did you get my transfer?" or "Hey, any update on my order?"

He is good at what he does, and business is growing. Yet somehow every extra 10 customers made his evenings more stressful instead of more free.

Here is the pattern I see over and over when I build internal systems for growing businesses: WhatsApp is incredible for closing a sale, and terrible for running operations.

When order tracking, receipts, quotes, and customer questions all live inside one endless chat feed, you become a human switchboard. You cannot step away for two hours without feeling like everything is catching fire.

When I built the operations platform for Fraogo (a multi-service logistics and procurement company), we did not try to reinvent their whole business. We just pulled three repetitive loops out of WhatsApp:
- Customers got a simple self-serve page to paste their code and check live order progress.
- Automated email updates fired whenever staff moved an order to the next stage.
- Staff got a 1-click PDF invoice tool instead of editing documents by hand.

Status calls dropped by roughly 85%, and the team got back more than 15 hours every single week.

Look at your last 20 customer messages tonight. If 12 of them are asking the exact same question, build a simple page or auto-reply to answer it once and get your evenings back.

Talk soon,
Marvellous

P.S. You can score how much manual admin is quietly draining your week using my free 15-point Operations Audit here: https://marveldevelops.com/checklist
Or simply hit Reply and tell me the single question customers ask you most often; I am happy to share the simplest way to automate it.`,
    postingNote: 'Uses real verified Fraogo proof in a calm story arc. Zero hype, strong emotional resonance for busy owners.',
  },
  {
    id: 'fsub-03',
    platform: 'substack-personal',
    formatLabel: 'Newsletter Funnel',
    pillar: 'Clarity & Messaging',
    title: 'Nobody Reads Slogans. People Read Answers.',
    subtitle: 'How one plain-English sentence at the top of your website beats three paragraphs of clever branding.',
    coverImageIdea: 'Open clean sketchbook with a single black pen on a bright desk (Unsplash: "minimal notebook black pen").',
    hookPreview: 'Have you ever opened a company website, scrolled halfway down the page, and still had zero clue what they do?',
    body: `Have you ever opened a company website, scrolled halfway down the page, and still had zero clue what they actually sell?

I see this every week. A solid, trustworthy business spends real money on a website, and then puts a poetic riddle right at the top: "Crafting Tomorrow's Possibilities Today" or "Where Excellence Meets Innovation."

Why do smart owners fall into this trap? Usually because plain English feels too simple. We worry that saying "We build bespoke native attire in Ondo and deliver worldwide to the UK and US" sounds boring compared to fancy corporate slogans.

In reality, the exact opposite happens.

When a busy buyer lands on your page, their brain asks three fast questions in under five seconds:
1. What do you actually do?
2. Is this for someone like me?
3. What do I click next?

If they have to decode a slogan to answer those three questions, they leave. Even better, in 2026, AI search tools like ChatGPT and Perplexity read your site the exact same way. When your page states clear facts, real services, and honest FAQs, both humans and AI tools know exactly when to recommend you.

Try reading the top headline of your website out loud to a friend who does not work in your industry. If they pause and ask "okay, so what do you actually do?", rewrite it until a 15-year-old gets it on the first try.

Clarity is never boring when someone is ready to pay you.

Talk soon,
Marvellous

P.S. Want to check how clear your website and lead flow really are? Take my free 2-minute interactive audit here: https://marveldevelops.com/checklist
If you want an honest rewrite of your current homepage headline, hit Reply with your URL and I will send one back.`,
    postingNote: 'Direct, readable in 2 minutes, and the P.S. reply offer generates warm inbound website audits naturally.',
  },
  {
    id: 'fsub-04',
    platform: 'substack-personal',
    formatLabel: 'Newsletter Funnel',
    pillar: 'AI & Practical Systems',
    title: 'The Quiet Way Small Teams Actually Use AI (No Hype)',
    subtitle: 'Forget humanoid robots. The highest-paying AI setups right now are tiny, boring 4-step workflows.',
    coverImageIdea: 'Minimal laptop showing a simple diagram on a calm desk with warm daylight (Unsplash: "calm workspace laptop daylight").',
    hookPreview: 'If you scroll social media for ten minutes, you would think every business needs a sci-fi AI department...',
    body: `If you scroll social media for ten minutes, you would think every small business needs a sci-fi AI department by Friday morning or it will go extinct.

Most of that noise is just people selling hype to other people selling hype.

When I actually build automations for real paying businesses, the stuff that earns its keep is surprisingly quiet and boring. Nobody wants a flashy AI gimmick that hallucinates in front of customers. Owners want their Tuesday back.

Here are the three tiny AI-assisted workflows I see paying off fastest right now:
1. Instant Lead Triage: A visitor submits your website form. Within 15 seconds, a lightweight workflow summarizes their request, logs it neatly in a Google Sheet, sends them a clean polite confirmation email, and pings your phone on WhatsApp or Slack.
2. Pre-Call Qualification: Before someone books your calendar, 3 short questions filter out mismatched requests and automatically attach their answers to your calendar invite so you show up prepared.
3. Clean FAQ Assistants: A focused website assistant trained strictly on your real services and turnaround times, answering basic late-night visitor questions accurately while you sleep.

You do not need an expensive enterprise suite to run this. Clean self-hosted tools like n8n connect the apps you already use for roughly $10 a month.

Start with one annoying task you repeated five times this week. Fix just that one loop, and ignore the rest of the AI circus.

Talk soon,
Marvellous

P.S. Not sure which manual bottleneck is worth automating first? Run through my free 15-point Operations Checklist here: https://marveldevelops.com/checklist
Or hit Reply and tell me the most repetitive task on your plate this week, and I will tell you honestly whether it is worth automating or just simplifying.`,
    postingNote: 'Grounded, anti-hype AI perspective that positions Marvellous as a practical engineer rather than an AI bro.',
  },
  {
    id: 'fsub-05',
    platform: 'substack-personal',
    formatLabel: 'Newsletter Funnel',
    pillar: 'Founder Mindset & Craft',
    title: 'How One Conversation Changed How I Build Everything',
    subtitle: 'Nobody wakes up wanting software, code, or design. They wake up wanting one specific headache gone.',
    coverImageIdea: 'Two coffee cups on a quiet cafe table in soft morning light (Unsplash: "two coffee cups quiet cafe").',
    hookPreview: 'Early in my career, I spent ten proud minutes explaining my technical stack to a client and got humbled fast...',
    body: `Early in my career, I spent ten proud minutes explaining my technical stack to a business owner.

I was talking about frontend frameworks, clean code, and fast hosting, feeling pretty pleased with myself. He listened politely, took a sip of water, and asked one simple question:

"That sounds great, Marvellous. So will my staff stop calling me at 10 PM to ask if a customer actually paid?"

I went quiet because he was completely right.

Whether you write code, design brands, run ads, or sell physical goods, it is dangerously easy to fall in love with your own craft and forget why the person across the table is actually paying you.

Clients rarely wake up excited about "a new website" or "workflow automation." They wake up tired of losing serious diaspora buyers to clunky links. Tired of driving across town for inspection no-shows. Tired of paying for Instagram ads that point to a broken page.

That one sentence changed how I scope every single project at Marvel Develops. Before writing a line of code, I now ask one plain question: "If this works 30 days from now, what specific headache disappears from your week?"

If you run a business yourself, try turning that exact lens on your own offer this week. Talk a little less about your ingredients, and a little more about the relief your buyer feels when the job is done right.

Talk soon,
Marvellous

P.S. If you want a quick diagnostic on where your website or lead process is creating unnecessary headaches right now, my free 15-point checklist takes 2 minutes: https://marveldevelops.com/checklist
And if you ever want to bounce a real bottleneck off me, my inbox is always open. Just hit Reply.`,
    postingNote: 'Warm personal story + sharp business lesson + quiet 2-line P.S. CTA. Works brilliantly as a welcome or monthly anchor issue.',
  },
]
