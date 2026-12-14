import type { SingleVisualItem } from './single-visual-svg'

/**
 * SINGLE VISUALS & SUBSTACK INLINE DIAGRAMS BANK (40 Pieces)
 *
 * 20 Substack Inline Diagrams (sv-sub-01..sv-sub-20, 1200x675 16:9):
 *   One dedicated inline graphic paired with each of the 20 Substack Full Articles
 *   in lib/substack-articles.ts (12) and lib/substack-extra.ts (8).
 *
 * 20 Standalone Single-Image Posts (sv-li-01..sv-li-20, 1080x1350 4:5):
 *   High-save reference visuals for LinkedIn, X, and Instagram with complete
 *   copy-paste captions.
 */

export const singleVisualsBank: SingleVisualItem[] = [
  // =========================================================================
  // PART 1: 20 SUBSTACK INLINE DIAGRAMS (1200x675, 16:9)
  // =========================================================================
  {
    id: 'sv-sub-01',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'AI & Everyday Tech',
    title: 'Three Things Machines Still Cannot Fake',
    eyebrow: 'HUMAN TASTE > INSTANT VOLUME',
    headline: 'How Real Humans Stand Out in an AI Feed',
    highlight: 'Real Humans',
    subtitle: 'Average takes 5 seconds now. Trust still takes a real voice.',
    linkedArticleTitle: 'AI Made Average Cheap. Now Human Taste Is Everything.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Lived Context',
          detail: 'Share what actually broke on Tuesday.',
        },
        {
          step: '02',
          title: 'Sharp Restraint',
          detail: 'Cut any line you would never say aloud.',
        },
        {
          step: '03',
          title: 'Steady Voice',
          detail: 'Repeat honest perspective until readers trust you.',
        },
      ],
      bottomTakeaway: 'Use AI to think faster. Keep your voice unmistakably yours.',
    },
    caption:
      'Placement: Drop right after paragraph 5 ("You only need three things machines cannot fake"). Alt text: 3-step flow diagram showing Lived Context, Sharp Restraint, and Steady Voice as the three human advantages in an AI-heavy feed.',
    postingNote: 'Download as 1200x675 PNG in Warm Paper theme and insert inline mid-article on Substack.',
  },
  {
    id: 'sv-sub-02',
    format: 'substack-inline',
    defaultTheme: 'navy',
    pillar: 'AI & Everyday Tech',
    title: 'Old Google Search vs. AI Recommendations',
    eyebrow: 'HOW BUYERS SEARCH IN 2026',
    headline: 'Ten Blue Links vs. Two AI Picks',
    highlight: 'Two AI Picks',
    subtitle: 'Clarity wins both humans and search engines.',
    linkedArticleTitle: 'The Quiet Shift From Google Links to AI Recommendations',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Why Sites Get Skipped',
      leftPoints: [
        'Vague slogans with zero real facts',
        'Key answers trapped in Instagram stories',
        'No plain FAQ section on the site',
      ],
      rightTitle: 'Why Sites Get Quoted',
      rightPoints: [
        'One plain sentence stating what you do',
        'Honest FAQs covering scope and process',
        'Matching bio and links across platforms',
      ],
      bottomTakeaway: 'AI quotes clear facts and skips poetic riddles.',
    },
    caption:
      'Placement: Drop right before the 4-habit checklist near the bottom of the essay. Alt text: Side-by-side comparison showing why vague websites get skipped by AI search tools while clear, FAQ-backed sites get recommended.',
    postingNote: 'Works cleanly on both Substack Light Mode and Dark Mode.',
  },
  {
    id: 'sv-sub-03',
    format: 'substack-inline',
    defaultTheme: 'emerald',
    pillar: 'AI & Everyday Tech',
    title: 'The Quiet Three-Part Focus Setup',
    eyebrow: 'FEWER APPS, BETTER WEEKS',
    headline: 'Replace Six Apps With Three Boring Habits',
    highlight: 'Three Boring Habits',
    subtitle: 'Setting up tools feels productive while real work sits untouched.',
    linkedArticleTitle: 'Why Most People Feel Exhausted by Tools That Were Supposed to Save Time',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'One Capture Spot',
          detail: 'Park ideas fast so your mind stays clear.',
        },
        {
          step: '02',
          title: 'Three Daily Priorities',
          detail: 'Write down only what actually moves today.',
        },
        {
          step: '03',
          title: 'Mute Non-Urgent Pings',
          detail: 'Protect focus while finishing hard work.',
        },
      ],
      bottomTakeaway: 'Good software stays quiet in the background.',
    },
    caption:
      'Placement: Insert right after paragraph 3 ("Over the last year, I noticed my best weeks..."). Alt text: 3-step visual flow for a minimal focus stack: One Capture Spot, Three Daily Priorities, and Mute Non-Urgent Pings.',
    postingNote: 'Calm emerald tone pairs nicely with the minimal workspace cover photo.',
  },
  {
    id: 'sv-sub-04',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'Branding',
    title: 'The 5-Second Brand Gut Check',
    eyebrow: 'WHAT BUYERS ACTUALLY NOTICE',
    headline: 'Four Signals That Make Strangers Relax',
    highlight: 'Four Signals',
    subtitle: 'Branding is consistency that signals care across every tap.',
    linkedArticleTitle: 'Branding Is Not Your Logo. It Is the 5-Second Gut Check.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'VISUALS',
          title: 'Two Steady Colors',
          detail: 'No random color changes every week.',
        },
        {
          label: 'SPEED',
          title: 'Fast Mobile Load',
          detail: 'Opens cleanly on normal phone data.',
          highlight: true,
        },
        {
          label: 'CLARITY',
          title: 'Plain Top Headline',
          detail: 'Zero riddles about what you sell.',
        },
        {
          label: 'TONE',
          title: 'Consistent Voice',
          detail: 'Site, email, and invoice feel unified.',
        },
      ],
      bottomTakeaway: 'Pick a simple look and keep it steady for 90 days.',
    },
    caption:
      'Placement: Drop right above the closing paragraph. Alt text: 2x2 grid showing the four signals behind a strong 5-second brand impression: Two Steady Colors, Fast Mobile Load, Plain Top Headline, and Consistent Voice.',
    postingNote: 'Warm Paper looks native inside Substack essays.',
  },
  {
    id: 'sv-sub-05',
    format: 'substack-inline',
    defaultTheme: 'obsidian',
    pillar: 'Branding',
    title: 'Fake Scale vs. Honest Craft',
    eyebrow: 'HOW EARLY TRUST IS WON',
    headline: 'Corporate Theater vs. Radical Honesty',
    highlight: 'Radical Honesty',
    subtitle: 'One caught exaggeration kills the entire deal.',
    linkedArticleTitle: 'Why Pretending to Be Bigger Than You Are Backfires Online',
    data: {
      layout: 'matrix-split',
      leftTitle: 'What Backfires Fast',
      leftPoints: [
        'Inflated "500+ enterprise" claims',
        'Hiding behind vague "40-person" language',
        'Borrowed or fabricated case studies',
      ],
      rightTitle: 'What Earns Real Trust',
      rightPoints: [
        'Direct access to the actual builder',
        'Transparent founding-client deliverables',
        'Free honest audits before asking for money',
      ],
      bottomTakeaway: 'Real proof takes longer to build, and nobody can take it away.',
    },
    caption:
      'Placement: Insert right after "There is a much calmer, stronger way to earn trust early on." Alt text: Comparison matrix contrasting Corporate Theater against Radical Honesty for earning early client trust.',
    postingNote: 'High-contrast Obsidian card breaks up text nicely in long essays.',
  },
  {
    id: 'sv-sub-06',
    format: 'substack-inline',
    defaultTheme: 'crimson',
    pillar: 'Branding',
    title: 'The 90-Day Brand Familiarity Rule',
    eyebrow: 'BRAND MEMORY',
    headline: 'You Get Bored Before Buyers Remember You',
    highlight: 'Before Buyers Remember',
    linkedArticleTitle: 'Why Founders Get Bored of Their Brand Right Before People Remember It',
    data: {
      layout: 'quote-card',
      quote: 'By the time you feel sick of repeating your colors and core message, your audience is just barely starting to recognize you.',
      subtext: 'Give your current look 90 uninterrupted days before changing a single thing.',
      authorLine: 'Marvellous Adepoju',
    },
    caption:
      'Placement: Place right in the middle of the article to anchor the core takeaway. Alt text: Editorial quote card stating that founders get bored of their brand just as audiences begin recognizing it.',
    postingNote: 'Great shareable pull-quote graphic that readers also screenshot for Notes.',
  },
  {
    id: 'sv-sub-07',
    format: 'substack-inline',
    defaultTheme: 'navy',
    pillar: 'Business',
    title: 'Private Tinkering vs. Public Distribution',
    eyebrow: 'THE BUILDER TRAP',
    headline: 'Safe Editing vs. Revenue Actions',
    highlight: 'Revenue Actions',
    subtitle: 'Building feels safe because nobody inside your editor can say no.',
    linkedArticleTitle: 'The Builder Trap: Why Creating More Tools Feels Safer Than Selling',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Safe Procrastination',
      leftPoints: [
        'Tweaking button shades nobody noticed',
        'Reorganizing templates for the fourth time',
        'Starting a second side project early',
      ],
      rightTitle: 'Daily Distribution',
      rightPoints: [
        'Publishing one honest post or breakdown',
        'Following up with two warm leads',
        'Testing live forms and checkout links',
      ],
      bottomTakeaway: 'Building creates potential. Showing up turns potential into income.',
    },
    caption:
      'Placement: Drop right above "The cure is embarrassingly simple." Alt text: Side-by-side matrix contrasting Safe Procrastination against Daily Distribution actions.',
    postingNote: 'Very punchy mid-article visual break.',
  },
  {
    id: 'sv-sub-08',
    format: 'substack-inline',
    defaultTheme: 'obsidian',
    pillar: 'Business',
    title: 'How to Catch 9 PM Buyers While Asleep',
    eyebrow: 'THE AFTER-HOURS LEAK',
    headline: 'Fix Slow Replies Without Staying Up Late',
    highlight: 'Without Staying Up Late',
    subtitle: 'Buyers research after dinner and book whoever replies cleanly.',
    linkedArticleTitle: 'Why Good Businesses Still Lose Sales After 8 PM',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '9:14 PM',
          title: 'Instant Confirmation',
          detail: 'Auto-email confirms their message landed safely.',
        },
        {
          step: '9:15 PM',
          title: 'Clear Next Step',
          detail: 'Share a booking calendar or WhatsApp link.',
        },
        {
          step: '8:30 AM',
          title: 'Clean Phone Alert',
          detail: 'Follow up warmly before urgency cools off.',
        },
      ],
      bottomTakeaway: 'Respecting a buyer\'s timing wins deals before price talks start.',
    },
    caption:
      'Placement: Insert right after "You do not need to stay awake at 2 AM answering messages." Alt text: 3-step evening lead capture flow showing Instant Confirmation, Clear Next Step, and Clean Phone Alert.',
    postingNote: 'Obsidian theme fits the evening 9 PM narrative naturally.',
  },
  {
    id: 'sv-sub-09',
    format: 'substack-inline',
    defaultTheme: 'emerald',
    pillar: 'Business',
    title: 'Storefront + Roads Working Together',
    eyebrow: 'WEB + MARKETING ALIGNMENT',
    headline: 'Four Pieces That Turn Clicks Into Calls',
    highlight: 'Clicks Into Calls',
    subtitle: 'Pretty sites without traffic earn nothing. Ads to slow sites burn cash.',
    linkedArticleTitle: 'Why Having a Pretty Website Without Marketing Is Like Opening a Shop in the Desert',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'TRAFFIC',
          title: 'One Clear Ad Promise',
          detail: 'Speak to one specific buyer problem.',
        },
        {
          label: 'PAGE',
          title: 'Matching Landing Hero',
          detail: 'Opens in under 2 seconds on mobile.',
          highlight: true,
        },
        {
          label: 'TRACKING',
          title: 'Verified Conversion Data',
          detail: 'Know which campaign brings real leads.',
        },
        {
          label: 'SEARCH',
          title: 'Indexed Helpful Guides',
          detail: 'Compound organic trust every month.',
        },
      ],
      bottomTakeaway: 'Point your storefront and your traffic in the exact same direction.',
    },
    caption:
      'Placement: Drop right after "A website is your storefront. Digital marketing, SEO, and content are the roads." Alt text: 2x2 framework connecting Traffic, Matching Landing Hero, Verified Conversion Data, and Indexed Helpful Guides.',
    postingNote: 'Clean editorial diagram connecting web engineering and marketing.',
  },
  {
    id: 'sv-sub-10',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'Personal Motivation',
    title: 'The Quiet Compounding Season',
    eyebrow: 'LONG GAME',
    headline: 'Standards Are Built Without Applause',
    highlight: 'Without Applause',
    linkedArticleTitle: 'Building Quietly When Nobody Is Clapping Yet',
    data: {
      layout: 'quote-card',
      quote: 'Everybody films the finish line and edits out the eighteen quiet months where standards, skill, and composure were actually built.',
      subtext: 'Stay steady, protect your focus, and let honest reps compound.',
      authorLine: 'Marvellous Adepoju',
    },
    caption:
      'Placement: Drop between paragraphs 3 and 4 to give the essay breathing room. Alt text: Editorial quote card reminding builders that real standards are built during quiet months without applause.',
    postingNote: 'Subtle Warm Paper card matches the calm tone of this personal essay.',
  },
  {
    id: 'sv-sub-11',
    format: 'substack-inline',
    defaultTheme: 'crimson',
    pillar: 'Personal Motivation',
    title: 'The 10-Minute Starting Line',
    eyebrow: 'CONSISTENCY > MOOD',
    headline: 'How to Start When Motivation Disappears',
    highlight: 'Motivation Disappears',
    subtitle: 'Shrink the starting line until it feels too easy to skip.',
    linkedArticleTitle: 'Why I Stopped Waiting to Feel Motivated Before Starting',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Shrink the Goal',
          detail: 'Commit to just 10 honest minutes.',
        },
        {
          step: '02',
          title: 'Cross the Friction Wall',
          detail: 'Open the file and finish one tiny piece.',
        },
        {
          step: '03',
          title: 'Repeat 6/10 Days',
          detail: 'Steady weeks outrun rare all-nighters.',
        },
      ],
      bottomTakeaway: 'Stop asking your Monday morning mood for permission to begin.',
    },
    caption:
      'Placement: Place right above the closing paragraph. Alt text: 3-step visual showing Shrink the Goal, Cross the Friction Wall, and Repeat 6/10 Days.',
    postingNote: 'Bold crimson accent makes the 10-minute rule stick visually.',
  },
  {
    id: 'sv-sub-12',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'Personal Motivation',
    title: 'Hype Performance vs. Honest Work',
    eyebrow: 'CAREER RESET',
    headline: 'Impressing Strangers vs. Serving Clients',
    highlight: 'Serving Clients',
    subtitle: 'Useful work feels calmer and pays better than internet theater.',
    linkedArticleTitle: 'Leaving Shiny-Object Hype Behind for Useful, Honest Work',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Performing Online',
      leftPoints: [
        'Chasing flashy titles for applause',
        'Comparing daily to overnight hype stories',
        'Treating useful paid work as "too small"',
      ],
      rightTitle: 'Honest Craft',
      rightPoints: [
        'Solving practical headaches cleanly',
        'Getting paid fairly and keeping promises',
        'Sleeping well with work you respect',
      ],
      bottomTakeaway: 'Serve real people well and ignore the imaginary crowd.',
    },
    caption:
      'Placement: Drop right after "Stepping back from that performance is one of the healthiest resets." Alt text: Comparison card contrasting Performing Online with Honest Craft.',
    postingNote: 'Warm Paper keeps the reflection grounded and unhurried.',
  },
  {
    id: 'sv-sub-13',
    format: 'substack-inline',
    defaultTheme: 'navy',
    pillar: 'Branding & Business',
    title: 'What Customers Actually Remember About You',
    eyebrow: 'THE REAL BRAND',
    headline: 'Four Touchpoints That Shape Word of Mouth',
    highlight: 'Word of Mouth',
    subtitle: 'Your logo is just the signature at the bottom of the experience.',
    linkedArticleTitle: 'Nobody Remembers Your Logo. They Remember How You Made Them Feel.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'REPLY SPEED',
          title: 'Fast First Answer',
          detail: 'Under an hour signals real professionalism.',
          highlight: true,
        },
        {
          label: 'HOMEPAGE',
          title: '5-Second Clarity',
          detail: 'Strangers know what you sell right away.',
        },
        {
          label: 'TRANSPARENCY',
          title: 'Clear Prices & Steps',
          detail: 'Zero guessing games before paying.',
        },
        {
          label: 'AFTERCARE',
          title: 'Human Check-In',
          detail: 'Follow up once after delivery.',
        },
      ],
      bottomTakeaway: 'Keep the logo clean. Spend your energy on the feeling.',
    },
    caption:
      'Placement: Insert right after "Here is how I think about it." Alt text: 2x2 grid showing Fast First Answer, 5-Second Clarity, Clear Prices and Steps, and Human Check-In.',
    postingNote: 'Clean visual anchor for a widely relatable branding piece.',
  },
  {
    id: 'sv-sub-14',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'Life & Focus',
    title: 'The First Two Hours Boundary',
    eyebrow: 'PROTECT YOUR BEST ENERGY',
    headline: 'How the Two-Hour Morning Rule Works',
    highlight: 'Two-Hour Morning Rule',
    subtitle: 'Stop absorbing 40 strangers\' emotions before starting your day.',
    linkedArticleTitle: 'The Two-Hour Rule That Quietly Fixed My Days',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Zero Feeds First',
          detail: 'No social apps, news, or group chats.',
        },
        {
          step: '02',
          title: 'Water & Movement',
          detail: 'Wake up calmly before touching a screen.',
        },
        {
          step: '03',
          title: 'One Main Task',
          detail: 'Finish the work that pays your bills.',
        },
      ],
      bottomTakeaway: 'Let the world wait two hours. It has always been fine with that.',
    },
    caption:
      'Placement: Drop right before "Some honest notes after trying it." Alt text: 3-step morning flow: Zero Feeds First, Water and Movement, One Main Task.',
    postingNote: 'Simple and printable; readers love saving morning boundary visuals.',
  },
  {
    id: 'sv-sub-15',
    format: 'substack-inline',
    defaultTheme: 'obsidian',
    pillar: 'AI & Everyday Tech',
    title: 'Keep Your Human Voice When Using AI',
    eyebrow: 'ANTI-ROBOT ROUTINE',
    headline: 'Three Steps to Edit Out AI Stiffness',
    highlight: 'Edit Out AI Stiffness',
    subtitle: 'Bring the lived stories. Let the tool handle cleanup.',
    linkedArticleTitle: 'How to Use ChatGPT Without Sounding Like ChatGPT',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Write Ugly First',
          detail: 'Start with 3 real sentences of your own.',
        },
        {
          step: '02',
          title: 'Cut Line One',
          detail: 'Delete the polite robotic throat-clearing intro.',
        },
        {
          step: '03',
          title: 'Add Real Proof',
          detail: 'Drop in one real name, number, or moment.',
        },
      ],
      bottomTakeaway: 'Use AI to think faster. Never let it speak for you untouched.',
    },
    caption:
      'Placement: Insert right after the numbered 5-habit list to summarize the routine visually. Alt text: 3-step AI editing loop: Write Ugly First, Cut Line One, and Add Real Proof.',
    postingNote: 'Obsidian theme contrasts sharply on white Substack reading backgrounds.',
  },
  {
    id: 'sv-sub-16',
    format: 'substack-inline',
    defaultTheme: 'crimson',
    pillar: 'Builder Reality',
    title: 'Translating "Just One Small Change"',
    eyebrow: 'CLIENT-TO-BUILDER TRANSLATOR',
    headline: 'What Looks Tiny vs. What It Touches',
    highlight: 'What It Touches',
    subtitle: 'Good projects run smoothly when both sides see the full picture.',
    linkedArticleTitle: 'What Clients Mean When They Say "Just a Small Change"',
    data: {
      layout: 'matrix-split',
      leftTitle: 'The 5-Word Request',
      leftPoints: [
        '"Move this button to the top"',
        '"Add a quick user login"',
        '"Send a quick notification"',
      ],
      rightTitle: 'Hidden Scope Behind It',
      rightPoints: [
        'Mobile, tablet, and desktop layout shifts',
        'Permissions, resets, and error handling',
        'Triggers, wording, and failed delivery checks',
      ],
      bottomTakeaway: 'Describe the goal first, group changes, and ask what it affects.',
    },
    caption:
      'Placement: Drop right above "So what actually helps?" Alt text: Translation table showing how short change requests connect to deeper layout, login, and notification work.',
    postingNote: 'Builders and clients both love sharing this polite translation chart.',
  },
  {
    id: 'sv-sub-17',
    format: 'substack-inline',
    defaultTheme: 'emerald',
    pillar: 'Money & Clients',
    title: 'The Hidden Cost of Vague Discounted Work',
    eyebrow: 'SCOPE & PRICING REALITY',
    headline: 'Vague Discounts vs. Clear Fair Scope',
    highlight: 'Clear Fair Scope',
    subtitle: 'Unclear cheap projects carry the heaviest stress and lowest return.',
    linkedArticleTitle: 'Why Cheap Clients Are Usually the Most Expensive Ones',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Vague Discount Scope',
      leftPoints: [
        'Endless late-night revision loops',
        'No written boundary on deliverables',
        'Tight budgets trigger constant friction',
      ],
      rightTitle: 'Clear Value Scope',
      rightPoints: [
        'Written deliverables agreed upfront',
        'Focused build hours with calm pacing',
        'Clear boundaries protect work quality',
      ],
      bottomTakeaway: 'Define deliverables clearly upfront so both sides stay calm.',
    },
    caption:
      'Placement: Insert right after the pricing math section. Alt text: Side-by-side matrix comparing vague discounted scope against clear, well-bounded project scope.',
    postingNote: 'Emerald fits scope and pricing clarity cleanly.',
  },
  {
    id: 'sv-sub-18',
    format: 'substack-inline',
    defaultTheme: 'obsidian',
    pillar: 'AI & Everyday Tech',
    title: 'Four Quiet Ways to Reclaim Phone Privacy',
    eyebrow: 'HOW AD TRACKING WORKS',
    headline: 'Manage Your Habits, Not Paranoia',
    highlight: 'Not Paranoia',
    subtitle: 'Ads follow clicks, locations, and patterns more than microphones.',
    linkedArticleTitle: 'Your Phone Is Not Spying on You. Your Habits Are Just Predictable.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'STEP 01',
          title: 'Audit Permissions',
          detail: 'Trim mic and location access in settings.',
          highlight: true,
        },
        {
          label: 'STEP 02',
          title: 'Reset Your Ad ID',
          detail: 'Limit cross-app tracking on iOS or Android.',
        },
        {
          label: 'STEP 03',
          title: 'Split Browsers',
          detail: 'Shop in a separate browser from daily work.',
        },
        {
          label: 'STEP 04',
          title: 'Question Free Apps',
          detail: 'Always ask how a free app earns money.',
        },
      ],
      bottomTakeaway: 'Once you see how tracking works, it becomes easy to manage.',
    },
    caption:
      'Placement: Place right above the final paragraph as a quick action summary. Alt text: 2x2 privacy checklist covering Audit Permissions, Reset Your Ad ID, Split Browsers, and Question Free Apps.',
    postingNote: 'Super practical utility visual readers bookmark.',
  },
  {
    id: 'sv-sub-19',
    format: 'substack-inline',
    defaultTheme: 'navy',
    pillar: 'Life & Focus',
    title: 'You Are Not Behind. You Are Early.',
    eyebrow: 'YOUNG BUILDER NOTE',
    headline: 'Let Finished Work Speak Louder Than Age',
    highlight: 'Finished Work',
    linkedArticleTitle: 'Being Young and Building Something: What Nobody Warns You About',
    data: {
      layout: 'quote-card',
      quote: 'When expectations start low and your work shows up clean, honest, and right on time, trust compounds faster than you expect.',
      subtext: 'Compare yourself to last month, protect your sleep, and keep shipping.',
      authorLine: 'Marvellous Adepoju',
    },
    caption:
      'Placement: Drop right after item 3 ("Learning in public is awkward and worth it"). Alt text: Navy editorial quote card about turning low age expectations into fast trust through clean, on-time delivery.',
    postingNote: 'Warm, grounded quote card tailored to ambitious young readers.',
  },
  {
    id: 'sv-sub-20',
    format: 'substack-inline',
    defaultTheme: 'warm-paper',
    pillar: 'Branding & Business',
    title: 'The 2-Minute Out-Loud Copy Test',
    eyebrow: 'WRITE LIKE YOU TALK',
    headline: 'Fix Stiff Website Copy in Three Steps',
    highlight: 'Three Steps',
    subtitle: 'Wherever your tongue stumbles is where your reader checks out.',
    linkedArticleTitle: 'Write Like You Talk: A Simple Test for Any Website or Post',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Read It Aloud',
          detail: 'Speak your headline out to an empty room.',
        },
        {
          step: '02',
          title: 'Catch the Stumble',
          detail: 'Replace stiff words with normal everyday speech.',
        },
        {
          step: '03',
          title: 'Add One Specific',
          detail: 'Include a real number, place, or example.',
        },
      ],
      bottomTakeaway: 'Clear writing shows you actually understand your own work.',
    },
    caption:
      'Placement: Drop right above the closing two lines. Alt text: 3-step editing diagram: Read It Aloud, Catch the Stumble, and Add One Specific.',
    postingNote: 'Warm Paper finish matches the notebook/voice-notes essay mood.',
  },

  // =========================================================================
  // PART 2: 20 STANDALONE SINGLE-IMAGE POSTS (LINKEDIN / X / IG, 1080x1350)
  // =========================================================================
  {
    id: 'sv-li-01',
    format: 'linkedin-single',
    defaultTheme: 'navy',
    pillar: 'Speed & Conversions',
    title: 'The 5-Minute Mobile Website Leak Check',
    eyebrow: 'SAVE THIS CHECKLIST',
    headline: '5 Quiet Leaks Costing Your Website Leads',
    highlight: 'Costing Your Website Leads',
    subtitle: 'Test your own site on mobile data tonight.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: 'SPEED',
          title: 'Opens in Under 3 Seconds on 4G',
          detail: 'Turn off Wi-Fi first. Blank screens kill cold clicks.',
        },
        {
          tag: 'HERO',
          title: 'Offer + Button Fit First Phone Screen',
          detail: 'Zero scrolling needed to know what you sell.',
        },
        {
          tag: 'FORM',
          title: 'Test Inquiry Actually Hits Your Inbox',
          detail: 'Broken mail keys drop warm leads silently.',
        },
        {
          tag: 'TRUST',
          title: 'Real Proof Sits Above the Fold',
          detail: 'Use real client work instead of generic stock photos.',
        },
        {
          tag: 'REPLY',
          title: 'Instant Confirmation Within 30 Seconds',
          detail: 'Tell buyers clearly when and how you will respond.',
        },
      ],
      bottomTakeaway: 'Run the full free 15-point check at marveldevelops.com/checklist',
    },
    caption: `Most business owners only check their website on fast office Wi-Fi, so they never see why mobile visitors quietly bounce.

Turn off Wi-Fi and run these 5 checks on your own phone tonight. Broken mail keys, slow banners, and buried buttons quietly drop warm inquiries while the desktop site looks totally fine.

Save this graphic for your next check, or comment "CHECKLIST" and I will DM you the free interactive 15-point website checker I built.`,
    postingNote: '4:5 portrait PNG. Post natively on LinkedIn, X, and Instagram Carousel/Single. Put marveldevelops.com/checklist in first comment.',
  },
  {
    id: 'sv-li-02',
    format: 'linkedin-single',
    defaultTheme: 'obsidian',
    pillar: 'Operations Systems',
    title: 'WhatsApp Chaos vs. Self-Serve Ops Portal',
    eyebrow: 'OLD WAY VS. NEW WAY',
    headline: 'Running Orders in Chat vs. One Clean Portal',
    highlight: 'One Clean Portal',
    subtitle: 'Real shift from the Fraogo Operations Platform build.',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Running on WhatsApp',
      leftPoints: [
        '40+ daily "where is my order?" calls',
        'Zooming into blurry transfer screenshots',
        'Hand-editing Word invoices every evening',
        'Zero single view of active orders',
      ],
      rightTitle: 'Clean Ops Portal',
      rightPoints: [
        'Self-serve live tracking timeline page',
        '85% drop in status phone interruptions',
        '1-click branded PDF invoices emailed fast',
        '15+ staff hours reclaimed every week',
      ],
      bottomTakeaway: 'Use WhatsApp to close deals. Use a simple system to run operations.',
    },
    caption: `WhatsApp is incredible for chatting with buyers and closing a sale. It turns into a daily headache the moment you try to track 50 active orders inside it.

When I built the operations platform for Fraogo, we pulled tracking, automated email updates, and 1-click PDF invoicing out of chat threads. Status calls dropped by roughly 85% and the team got back 15+ hours every week.

Which part of your daily operations still lives inside scattered WhatsApp chats?`,
    postingNote: 'High-contrast Obsidian split card. Real verified Fraogo metrics.',
  },
  {
    id: 'sv-li-03',
    format: 'linkedin-single',
    defaultTheme: 'emerald',
    pillar: 'Automation & AI',
    title: 'The 15-Second Automated Lead Pipeline',
    eyebrow: '$10/MO N8N BLUEPRINT',
    headline: 'Stop Replying to Warm Leads 8 Hours Late',
    highlight: '8 Hours Late',
    subtitle: 'Four simple nodes with zero Zapier per-task bills.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Form Submitted',
          detail: 'Website webhook captures name, need, and contact.',
        },
        {
          step: '02',
          title: 'Logged to Sheet',
          detail: 'Row added cleanly with date and source.',
        },
        {
          step: '03',
          title: 'Instant Auto-Reply',
          detail: 'Branded email confirms receipt in seconds.',
        },
        {
          step: '04',
          title: 'Phone Alert Sent',
          detail: '2-line WhatsApp or Slack ping hits your phone.',
        },
      ],
      bottomTakeaway: 'Speed of reply closes more deals than clever sales scripts.',
    },
    caption: `Half of "we need more leads" problems are really "we reply to leads 8 hours after they asked" problems.

Here is a simple 4-step self-hosted n8n workflow you can run for a few dollars a month (zero per-task Zapier fees). Every inquiry gets logged, confirmed politely, and pinged straight to your phone in under 30 seconds.

Comment "FLOW" if you want me to send over the plain-English setup notes.`,
    postingNote: '4-step vertical portrait diagram. Save-heavy format on LinkedIn and X.',
  },
  {
    id: 'sv-li-04',
    format: 'linkedin-single',
    defaultTheme: 'warm-paper',
    pillar: 'Buyer Psychology',
    title: 'What High-Ticket Buyers Check at 11 PM',
    eyebrow: 'SILENT BUYER CHECKLIST',
    headline: 'How Strangers Judge You Before Calling',
    highlight: 'Before Calling',
    subtitle: 'Serious buyers inspect your front door long before they text.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: '01. CLARITY',
          title: 'Plain Service Summary',
          detail: 'Do they state exactly who they help?',
          highlight: true,
        },
        {
          label: '02. PROOF',
          title: 'Real Shipped Work',
          detail: 'Can I see real screenshots and results?',
        },
        {
          label: '03. FRICTION',
          title: 'Clean Mobile Flow',
          detail: 'Does the page load fast without popups?',
        },
        {
          label: '04. NEXT STEP',
          title: 'Obvious Booking Path',
          detail: 'Is contacting them effortless and safe?',
        },
      ],
      bottomTakeaway: 'Your website is the quiet first meeting you never attend.',
    },
    caption: `When a serious client in Lagos, London, or Toronto hears your name from a referral, they do not call immediately. They Google you at 11 PM on their phone.

Within 15 seconds, their brain checks these 4 boxes to decide whether you look safe to wire money to. If two of them feel clunky, they quietly close the tab and message the next name on their list.

Save this and test your own site through a stranger's eyes tonight.`,
    postingNote: 'Warm Paper editorial look stands out in dark/blue LinkedIn feeds.',
  },
  {
    id: 'sv-li-05',
    format: 'linkedin-single',
    defaultTheme: 'crimson',
    pillar: 'Ads & Landing Pages',
    title: '5 Leaks Burning Your Paid Ad Budget',
    eyebrow: 'FIX BEFORE RUNNING ADS',
    headline: 'Why Good Ads Still Bring Zero Inquiries',
    highlight: 'Zero Inquiries',
    subtitle: 'Paid clicks only amplify whatever page sits behind the link.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: 'MISMATCH',
          title: 'Ad Points to a General Homepage',
          detail: 'Send clicks to one focused page matching the ad.',
        },
        {
          tag: 'SLOW LOAD',
          title: 'Heavy Banners Stall Mobile 4G',
          detail: 'Every extra second silently drops paid visitors.',
        },
        {
          tag: 'CLUTTER',
          title: 'Popups Ambush Visitors Immediately',
          detail: 'Remove newsletter popups and 9-link menus.',
        },
        {
          tag: 'BLIND DATA',
          title: 'No Verified Pixel or Button Tracking',
          detail: 'Track actual WhatsApp and booking clicks properly.',
        },
        {
          tag: 'NO PROOF',
          title: 'Zero Reviews Near the Main Button',
          detail: 'Place real proof right where hesitation happens.',
        },
      ],
      bottomTakeaway: 'Fix the landing page before raising your daily ad spend.',
    },
    caption: `Clicked five paid Instagram ads from service businesses this week. Four dumped me onto a slow general homepage with a popup covering the screen and zero mention of the offer I just tapped.

Before blaming Meta or hiring a new media buyer, check these 5 landing page leaks first. Fixing the page often doubles lead quality from the exact same ad budget.

Comment "FIX" if you want a quick second pair of eyes on your campaign link.`,
    postingNote: 'Bold Crimson palette works brilliantly for "warning/audit" graphics.',
  },
  {
    id: 'sv-li-06',
    format: 'linkedin-single',
    defaultTheme: 'warm-paper',
    pillar: 'Copywriting & Clarity',
    title: 'Corporate Riddles vs. Plain-English Headlines',
    eyebrow: 'HOMEPAGE COPY REWRITE',
    headline: 'Say What You Sell in the First Five Seconds',
    highlight: 'First Five Seconds',
    subtitle: 'Clever slogans make visitors squint. Plain facts get quotes.',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Vague Slogans (Skip)',
      leftPoints: [
        '"Empowering tomorrow with modern ideas"',
        '"Tailored excellence for your journey"',
        '"Learn More" on the primary button',
        '3 paragraphs before naming the service',
      ],
      rightTitle: 'Plain Clarity (Wins)',
      rightPoints: [
        '"Lagos & UK procurement with live tracking"',
        '"Sub-1-sec websites for growing service firms"',
        '"Book Free 15-Min Call" on the button',
        'Service, location, and proof on screen one',
      ],
      bottomTakeaway: 'If a competitor in another industry could use your headline, rewrite it.',
    },
    caption: `Read the very top line of your website out loud to a friend outside your industry. If they ask "okay, so what do you actually sell?", your headline is costing you quiet money.

Plain English feels almost too simple to business owners, yet it outperforms vague corporate poetry every single time.

Drop your current homepage headline below if you want a free plain-English rewrite.`,
    postingNote: 'Encourages direct replies in the comments without feeling pushy.',
  },
  {
    id: 'sv-li-07',
    format: 'linkedin-single',
    defaultTheme: 'navy',
    pillar: 'Automation & Sales',
    title: 'The 4-Step No-Show Killer Flow',
    eyebrow: 'BOOKING AUTOMATION',
    headline: 'A 4-Step Flow to Stop Booking No-Shows',
    highlight: 'Stop Booking No-Shows',
    subtitle: 'Simple confirmation loop for inspections, clinics, and calls.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: '3-Question Pre-Check',
          detail: 'Filter casual window-shoppers before locking slots.',
        },
        {
          step: '02',
          title: 'Instant Calendar + Pin',
          detail: 'Send date, time, and map pin automatically.',
        },
        {
          step: '03',
          title: '2-Hour WhatsApp Check',
          detail: 'Quick ping asks them to confirm or reschedule.',
        },
        {
          step: '04',
          title: 'Confirmed Meetings Only',
          detail: 'Team only drives or dials for confirmed buyers.',
        },
      ],
      bottomTakeaway: 'Good automation removes awkward human forgetfulness from sales.',
    },
    caption: `Nothing drains a service or real estate team faster than sitting in traffic for an inspection only to hear "sorry, I totally forgot we planned for today."

Adding three simple automated steps (3 intake questions, an instant map-pin calendar invite, and a 2-hour WhatsApp confirmation ping) stops most avoidable no-shows before anyone leaves the office.

Save this blueprint if your team runs booked calls or in-person visits.`,
    postingNote: 'Clean vertical navy booking workflow diagram.',
  },
  {
    id: 'sv-li-08',
    format: 'linkedin-single',
    defaultTheme: 'obsidian',
    pillar: 'AI Search & GEO',
    title: 'Plain-English AI Search (GEO) Starter Kit',
    eyebrow: 'SHOW UP IN CHATGPT & GOOGLE',
    headline: '4 Basics That Help AI Recommend You',
    highlight: 'AI Recommend You',
    subtitle: 'Skip scary acronyms. Focus on facts machines can quote.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: '01. ENTITY',
          title: 'Consistent Name, Links & Bio Everywhere',
          detail: 'Match your website, LinkedIn, X, and Google profile.',
        },
        {
          tag: '02. FAQS',
          title: 'Plain FAQ Section + FAQPage Schema',
          detail: 'Answer real buyer questions directly on your homepage.',
        },
        {
          tag: '03. GUIDES',
          title: 'Publish Real Guides on Your Own Domain',
          detail: 'Stop trapping all your expertise inside 24-hour stories.',
        },
        {
          tag: '04. ACCESS',
          title: 'Welcome Search Crawlers + Add llms.txt',
          detail: 'Keep your site fast, clean, and easy to index.',
        },
      ],
      bottomTakeaway: 'Clarity has always worked for humans. Now AI search rewards it too.',
    },
    caption: `Marketers love making AI search sound like rocket science with acronyms like GEO and AEO.

In reality, ChatGPT, Perplexity, and Google AI Overviews all look for the same four basics on your website. If your site gives clear, structured answers instead of vague slogans, both humans and AI know when to pick you.

Save this 4-step checklist for your next website update.`,
    postingNote: 'Directly reflects Marvel Develops real GEO implementation (llms.txt + FAQPage JSON-LD).',
  },
  {
    id: 'sv-li-09',
    format: 'linkedin-single',
    defaultTheme: 'emerald',
    pillar: 'WhatsApp & Sales',
    title: 'Bloated WordPress vs. Lean Mobile Storefront',
    eyebrow: 'REAL REBUILD BREAKDOWN',
    headline: 'Upgrading Luxury Fashion for Diaspora Buyers',
    highlight: 'Diaspora Buyers',
    subtitle: 'From the Faadey Couture storefront rebuild.',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Old Setup (Before)',
      leftPoints: [
        '10,000+ redundant WordPress files',
        'Slow load times on overseas mobile',
        'Messy DM screenshots asking "how much?"',
        'Staff needed a developer to upload photos',
      ],
      rightTitle: 'Lean Rebuild (After)',
      rightPoints: [
        'Sub-1-second static mobile lookbook',
        'Tap-to-zoom craftsmanship showcase',
        '1-tap WhatsApp order pre-fills style name',
        '10-second smartphone uploads for staff',
      ],
      bottomTakeaway: 'Respect a busy buyer\'s time and closing gets noticeably easier.',
    },
    caption: `When a diaspora customer in the UK, US, or Canada wants bespoke fashion, they will not wait 8 seconds for a bloated site or send five screenshots just to ask for one style.

For Faadey Couture, I stripped out 10,000+ heavy WordPress files and built a sub-1-second mobile lookbook with 1-tap pre-filled WhatsApp ordering and 10-second phone uploads for staff.

Fast, zero-bloat web engineering still beats complicated plugins every day.`,
    postingNote: 'Real verified Faadey Couture case study card.',
  },
  {
    id: 'sv-li-10',
    format: 'linkedin-single',
    defaultTheme: 'crimson',
    pillar: 'Automation & AI',
    title: 'What to Automate vs. What to Keep Human',
    eyebrow: 'SMART AUTOMATION MATRIX',
    headline: 'Automate Admin. Keep Relationships Human.',
    highlight: 'Keep Relationships Human',
    subtitle: 'Good systems free your hands for high-trust conversations.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'AUTOMATE NOW',
          title: 'Lead Logging & Alerts',
          detail: 'Form to Sheet to WhatsApp ping in seconds.',
          highlight: true,
        },
        {
          label: 'AUTOMATE NOW',
          title: 'Invoices & Reminders',
          detail: '1-click PDFs and 2-hour booking checks.',
        },
        {
          label: 'KEEP HUMAN',
          title: 'Discovery & Scoping',
          detail: 'Listen closely before proposing a fix.',
        },
        {
          label: 'KEEP HUMAN',
          title: 'Sensitive Apologies',
          detail: 'Never let a bot handle an upset client.',
        },
      ],
      bottomTakeaway: 'Let software handle copy-pasting so you can show up warmly.',
    },
    caption: `The worst way to use AI and automation is turning your whole customer experience into a cold, frustrating robot loop.

The best way is automating the repetitive admin you hate (logging leads, firing confirmation emails, generating PDF invoices, sending reminders) so you actually have the time and calm energy to show up personally on calls and key messages.

Save this 2x2 before buying your next automation tool.`,
    postingNote: 'Balanced, trustworthy perspective that appeals to business owners.',
  },
  {
    id: 'sv-li-11',
    format: 'linkedin-single',
    defaultTheme: 'warm-paper',
    pillar: 'WhatsApp & Sales',
    title: '1-Tap Pre-Filled WhatsApp Ordering',
    eyebrow: 'WHATSAPP CONVERSION UPGRADE',
    headline: 'Kill the "How Much Is This?" DM Loop',
    highlight: '"How Much Is This?"',
    subtitle: 'Four clean steps from mobile browse to qualified chat.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Browse Fast Catalog',
          detail: 'Customer filters categories cleanly on mobile.',
        },
        {
          step: '02',
          title: 'Tap Exact Item',
          detail: 'One clear "Order on WhatsApp" button per product.',
        },
        {
          step: '03',
          title: 'Auto-Filled Message',
          detail: 'Chat opens with exact style name already typed.',
        },
        {
          step: '04',
          title: 'Faster Close',
          detail: 'Zero blurry screenshots or 20-minute guessing.',
        },
      ],
      bottomTakeaway: 'Remove typing friction and warm mobile buyers reply twice as fast.',
    },
    caption: `If you close sales on WhatsApp, watch how much time gets wasted when a buyer screenshots an Instagram post, sends it over, asks "available?", and you spend 15 minutes figuring out which design they mean.

Wiring your storefront button to pre-fill the exact item title straight into WhatsApp takes one simple build and makes ordering feel effortless on a phone.

Save this flow if your business sells high-ticket items through WhatsApp.`,
    postingNote: 'Super actionable visual for retail, fashion, and local service owners.',
  },
  {
    id: 'sv-li-12',
    format: 'linkedin-single',
    defaultTheme: 'navy',
    pillar: 'Operations Systems',
    title: '5 Signs You Outgrew Manual Spreadsheets',
    eyebrow: 'OPERATIONS DIAGNOSTIC',
    headline: 'When Copy-Pasting Starts Costing Real Money',
    highlight: 'Costing Real Money',
    subtitle: 'Spreadsheets are awesome early on until volume cracks them.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: '01',
          title: 'Two Staff Edit the Same Sheet & Overwrite Data',
          detail: 'Nobody is 100% sure which version is current.',
        },
        {
          tag: '02',
          title: 'Invoices Wait 3 Days Because Formatting Hurts',
          detail: 'Slow billing quietly drags down monthly cashflow.',
        },
        {
          tag: '03',
          title: 'Customers Call Daily Just to Ask Order Status',
          detail: 'Interruptions break focus for the whole team.',
        },
        {
          tag: '04',
          title: 'Warm Inquiries Sit Unanswered Overnight',
          detail: 'Leads cool off inside unread email threads.',
        },
        {
          tag: '05',
          title: 'Every New Client Adds Stress Instead of Margin',
          detail: 'Growth should feel calmer, not chaotic.',
        },
      ],
      bottomTakeaway: 'Check your exact score in 2 mins at marveldevelops.com/checklist',
    },
    caption: `Spreadsheets and WhatsApp are the best tools on earth when you are getting your first 10 customers. Never over-engineer on day one.

Once you start hitting 3 or more of these 5 friction signs, though, manual copy-pasting quietly costs more in lost hours and missed follow-ups than a simple custom system would.

How many of these 5 showed up in your week lately?`,
    postingNote: 'Balanced, honest diagnostic (no forced premature software pitch).',
  },
  {
    id: 'sv-li-13',
    format: 'linkedin-single',
    defaultTheme: 'obsidian',
    pillar: 'Branding & Trust',
    title: 'Improvised Links vs. Credible Remote Presence',
    eyebrow: 'WINNING GLOBAL CLIENTS',
    headline: 'Small Trust Signals That Close Remote Deals',
    highlight: 'Close Remote Deals',
    subtitle: 'When clients cannot shake your hand, details speak loudly.',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Quiet Red Flags',
      leftPoints: [
        'Free Gmail sending high-ticket quotes',
        'Plain Google Form for serious intake',
        'Bio link leading to a slow or broken page',
        'Inconsistent names across LinkedIn & web',
      ],
      rightTitle: 'Instant Green Flags',
      rightPoints: [
        'Clean domain email (you@yourbrand.com)',
        'Fast branded inquiry & booking page',
        'Clear proof with real shipped work',
        'Consistent bio, voice, and links everywhere',
      ],
      bottomTakeaway: 'Trust online is built from ten tiny details working together.',
    },
    caption: `If you sell services to clients in the UK, US, Canada, or Europe remotely, remember they cannot walk into your office to size you up.

They rely completely on small trust signals: your email address, how fast your site opens on mobile, how clean your booking flow feels, and whether your work matches your claims.

Clean up these 4 basics and selling remotely gets dramatically easier.`,
    postingNote: 'Resonates heavily with remote Nigerian & global founders, consultants, and studios.',
  },
  {
    id: 'sv-li-14',
    format: 'linkedin-single',
    defaultTheme: 'emerald',
    pillar: 'Software Scoping',
    title: 'Four Scope Traps That Stall Projects',
    eyebrow: 'SHIP ON TIME',
    headline: 'Why Web & App Builds Drag On for Months',
    highlight: 'Drag On for Months',
    subtitle: 'Avoid these 4 traps before writing a single line of code.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'TRAP 01',
          title: 'Feature Soup on V1',
          detail: 'Building 15 extras before fixing 1 core pain.',
          highlight: true,
        },
        {
          label: 'TRAP 02',
          title: 'Missing Copy & Photos',
          detail: 'Waiting 4 weeks for basic text and images.',
        },
        {
          label: 'TRAP 03',
          title: 'No Single Decision Maker',
          detail: 'Five opinions revising the same button.',
        },
        {
          label: 'TRAP 04',
          title: 'Skipping Mobile Tests',
          detail: 'Approving desktop screens nobody checks on phones.',
        },
      ],
      bottomTakeaway: 'Ship the lean core in weeks, then upgrade from real user feedback.',
    },
    caption: `Most delayed websites and software builds do not stall because coding is impossible. They stall because of one of these 4 avoidable scoping traps before work even begins.

Fix the ONE core bottleneck cleanly, lock copy and photos early, name one final approver, and test on a real phone first.

Save this 2x2 before kicking off your next web or app project.`,
    postingNote: 'Positions Marvellous as a seasoned, zero-drama builder.',
  },
  {
    id: 'sv-li-15',
    format: 'linkedin-single',
    defaultTheme: 'crimson',
    pillar: 'Copywriting & Clarity',
    title: 'The 4-Step Out-Loud Editing Test',
    eyebrow: 'ZERO ROBOT COPY',
    headline: 'Make Any Post or Webpage Sound Human Again',
    highlight: 'Sound Human Again',
    subtitle: 'Takes 2 minutes and fixes stiff writing immediately.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Read It Out Loud',
          detail: 'Listen for words you never say in conversation.',
        },
        {
          step: '02',
          title: 'Cut Line One',
          detail: 'Delete polite warmup lines and start at the point.',
        },
        {
          step: '03',
          title: 'Swap Vague Nouns',
          detail: 'Replace slogans with one real scene or number.',
        },
        {
          step: '04',
          title: 'Trim by 25%',
          detail: 'Shorter plain sentences hit twice as hard.',
        },
      ],
      bottomTakeaway: 'Sounding like a clear, normal human is a massive edge right now.',
    },
    caption: `You can spot untouched AI copy or stiff brochure writing in under two seconds. Nobody at dinner starts a sentence with "We provide comprehensive tailored solutions."

Run your next homepage headline, newsletter, or LinkedIn post through these 4 fast steps before hitting publish. Your ears catch fake phrasing much faster than your eyes ever will.

Save this card for your next writing session.`,
    postingNote: 'Cross-posts smoothly to LinkedIn, X, Threads, and Substack Notes.',
  },
  {
    id: 'sv-li-16',
    format: 'linkedin-single',
    defaultTheme: 'warm-paper',
    pillar: 'Websites & Launches',
    title: 'The 5-Point Pre-Launch Website Sanity Check',
    eyebrow: 'BEFORE YOU ANNOUNCE',
    headline: '5 Things to Test Before Sharing Your New Link',
    highlight: 'Before Sharing',
    subtitle: 'Takes 5 minutes and prevents embarrassing launch-day leaks.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: 'FORMS',
          title: 'Submit Every Form Live on Mobile Data',
          detail: 'Verify the email actually lands outside spam.',
        },
        {
          tag: 'SHARE CARD',
          title: 'Paste Link in WhatsApp & LinkedIn Preview',
          detail: 'Check that your title and OG image render cleanly.',
        },
        {
          tag: '404 PAGE',
          title: 'Type a Wrong URL on Purpose',
          detail: 'Make sure lost visitors see a helpful way back.',
        },
        {
          tag: 'REDIRECTS',
          title: 'Check Old Links & www vs. Non-www',
          detail: 'Prevent dead links from older posts or bios.',
        },
        {
          tag: 'SPEED',
          title: 'Run PageSpeed Mobile Check Once',
          detail: 'Catch giant unoptimized images before traffic arrives.',
        },
      ],
      bottomTakeaway: 'Clean launches earn trust quietly from minute one.',
    },
    caption: `Nothing kills launch-day momentum faster than posting your brand-new website link everywhere only to discover a broken preview card on WhatsApp or a contact form sending emails to nowhere.

Run this quick 5-point sanity check right before you announce any new site or landing page.

Save this checklist so you never skip a pre-launch check again.`,
    postingNote: 'Practical developer-grade checklist written in plain English for founders.',
  },
  {
    id: 'sv-li-17',
    format: 'linkedin-single',
    defaultTheme: 'navy',
    pillar: 'Life & Focus',
    title: 'Fake Busywork vs. Quiet Real Progress',
    eyebrow: 'ANTI-BURNOUT CHECK',
    headline: 'Why Exhausting Weeks Still Feel Stuck',
    highlight: 'Still Feel Stuck',
    subtitle: 'Motion feels good. Output actually moves your life forward.',
    data: {
      layout: 'matrix-split',
      leftTitle: 'Fake Productivity',
      leftPoints: [
        'Color-coding apps instead of shipping',
        'Checking feeds before touching real work',
        'Bookmarking 40 tips and applying zero',
        'Polishing colors nobody ever notices',
      ],
      rightTitle: 'Quiet Progress',
      rightPoints: [
        '90 focused minutes before opening social apps',
        'Finishing 2 hard tasks on a paper card',
        'Shipping one visible improvement daily',
        'Sleeping 7 hours so tomorrow feels sharp',
      ],
      bottomTakeaway: 'Two finished hard tasks beat ten hours of busy noise.',
    },
    caption: `You can stay busy from 8 AM to 8 PM answering pings, tweaking tiny layouts, and saving advice threads, and still finish Friday wondering why nothing meaningful moved.

Whenever my week starts feeling noisy, I compare my day against this simple split and cut half the fluff.

Which habit on the left sneaks into your week most often?`,
    postingNote: 'High-engagement smart-human post that breaks up pure tech/business visuals.',
  },
  {
    id: 'sv-li-18',
    format: 'linkedin-single',
    defaultTheme: 'obsidian',
    pillar: 'Software Scoping',
    title: 'Custom Web App vs. Simple Webpage',
    eyebrow: 'SAVE YOUR BUDGET',
    headline: 'Do You Actually Need Custom Software Yet?',
    highlight: 'Custom Software Yet?',
    subtitle: 'Match the tool to your actual stage, not ego.',
    data: {
      layout: 'quadrant-2x2',
      cells: [
        {
          label: 'STAGE 1',
          title: 'Just Validating an Offer',
          detail: 'One fast landing page + WhatsApp or form.',
        },
        {
          label: 'STAGE 2',
          title: 'Getting Steady Leads',
          detail: 'Add $10/mo n8n lead alerts & auto-replies.',
        },
        {
          label: 'STAGE 3',
          title: '30+ Orders / Week',
          detail: 'Build self-serve tracking & 1-click invoicing.',
          highlight: true,
        },
        {
          label: 'STAGE 4',
          title: 'Multi-Team Operations',
          detail: 'Custom portals with roles and vendor workflows.',
        },
      ],
      bottomTakeaway: 'Never buy Stage 4 software to solve a Stage 1 validation problem.',
    },
    caption: `Honest developer opinion: most early businesses do not need a custom app yet. Before spending serious money on code, check whether customers will even fill out a fast 1-page form.

Match what you build to the stage your business is actually sitting in today. Start lean, fix the real bottleneck in front of you, and expand once real volume demands it.

Save this 4-stage map before scoping your next tech investment.`,
    postingNote: 'Builds massive trust because you actively help buyers avoid wasting money.',
  },
  {
    id: 'sv-li-19',
    format: 'linkedin-single',
    defaultTheme: 'emerald',
    pillar: 'Operations & Cashflow',
    title: 'The 60-Second Same-Day Invoicing Loop',
    eyebrow: 'GET PAID FASTER',
    headline: 'How Fast Billing Protects Your Cashflow',
    highlight: 'Protects Your Cashflow',
    subtitle: 'Send invoices while client excitement is still high.',
    data: {
      layout: 'napkin-flow',
      steps: [
        {
          step: '01',
          title: 'Client Says Yes',
          detail: 'Lock exact scope in 3 plain bullet points.',
        },
        {
          step: '02',
          title: 'Generate PDF in 60s',
          detail: 'Use a saved template or 1-click portal builder.',
        },
        {
          step: '03',
          title: 'Email Same Hour',
          detail: 'Attach clean PDF with clear payment instructions.',
        },
        {
          step: '04',
          title: 'Gentle Auto-Reminder',
          detail: 'Polite follow-up triggers if unpaid after 48 hours.',
        },
      ],
      bottomTakeaway: 'Delaying an invoice by 3 days often delays payment by 2 weeks.',
    },
    caption: `One simple invoicing habit that prevents awkward two-week payment delays: the moment scope is agreed on Tuesday morning, send the clean PDF invoice that exact same hour while the decision is still fresh.

When billing feels slow and manual, it gets pushed to Friday, priorities pile up, and suddenly you are chasing payment two weeks later.

Make paying effortless and watch how much faster invoices clear.`,
    postingNote: 'Clear operational cashflow visual for founders and freelancers.',
  },
  {
    id: 'sv-li-20',
    format: 'linkedin-single',
    defaultTheme: 'crimson',
    pillar: 'Client Trust',
    title: '4 Quiet Habits That Make Clients Rehire You',
    eyebrow: 'REPEAT BUSINESS PLAYBOOK',
    headline: 'How to Stand Out Without Loud Marketing',
    highlight: 'Without Loud Marketing',
    subtitle: 'Most repeat contracts come from basic reliability done well.',
    data: {
      layout: 'cheatsheet',
      items: [
        {
          tag: '01',
          title: 'Update Clients Before They Ask "How Far?"',
          detail: 'Send a 3-line progress note + screenshot every milestone.',
        },
        {
          tag: '02',
          title: 'Explain Tradeoffs in Plain English',
          detail: 'Skip jargon so owners feel calm and informed.',
        },
        {
          tag: '03',
          title: 'Flag Delays Early With a Clean Plan',
          detail: 'Honesty builds trust. Silence destroys it fast.',
        },
        {
          tag: '04',
          title: 'Check In 14 Days After Launch',
          detail: 'Make sure real users love what shipped.',
        },
      ],
      bottomTakeaway: 'Reliable execution turns one project into years of referrals.',
    },
    caption: `Everyone talks about clever cold outreach and landing new clients, yet the calmest revenue in any service business comes from past clients coming back and introducing you to their friends.

You rarely need flashy tricks to earn repeat work. Practice these 4 boring habits consistently and clients remember your name immediately whenever a friend asks for a recommendation.

Which one of these 4 do you appreciate most when hiring someone?`,
    postingNote: 'Warm, high-trust closing card for the 20-piece LinkedIn/Social visual set.',
  },
]
