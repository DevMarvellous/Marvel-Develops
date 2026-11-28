import { defaultAuthor, type Author } from './author'
export { defaultAuthor, type Author }

// ============================================================================
// BLOG & INSIGHTS DATA — powers /blog and /blog/[slug]
//
// Structured as zero-database, statically generated, high-converting content
// tailored for LinkedIn distribution, B2B founders, and enterprise clients.
// ============================================================================

export interface TableOfContentsItem {
  id: string
  title: string
  level?: number
}

export interface MetricHighlight {
  label: string
  value: string
  description?: string
}

export interface ContentSection {
  id: string
  heading?: string
  subheading?: string
  paragraphs: string[]
  quote?: {
    text: string
    author?: string
    role?: string
  }
  callout?: {
    title: string
    text: string
    type?: 'tip' | 'warning' | 'insight'
  }
  codeBlock?: {
    language: string
    filename?: string
    code: string
  }
  bulletPoints?: string[]
  metrics?: MetricHighlight[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: 'Case Breakdown' | 'Strategy' | 'Tech for Business' | 'AI & Automation'
  publishedAt: string
  readTime: string
  coverImage?: string
  featured?: boolean
  published: boolean
  tags: string[]
  author: Author
  metaDescription: string
  toc: TableOfContentsItem[]
  sections: ContentSection[]
  relatedCaseStudySlug?: string
}



export const blogCategories = [
  'All',
  'Case Breakdown',
  'Strategy',
  'Tech for Business',
  'AI & Automation',
] as const

export type BlogCategory = (typeof blogCategories)[number]

const baseBlogPosts: BlogPost[] = [
  {
    slug: 'how-we-engineered-11-area-operations-platform-logistics',
    title: 'How a Custom Web Portal Cut 15+ Hours of Weekly Manual Work for a Logistics Firm',
    excerpt:
      'How we replaced messy WhatsApp order updates and manual paper invoices with a custom operations portal — cutting customer inquiry calls by 85% and automating tracking in real time.',
    category: 'Case Breakdown',
    publishedAt: '2026-08-10',
    readTime: '5 min read',
    featured: true,
    published: true,
    coverImage: '/blog/cover-operations-platform.jpg',
    tags: ['Case Study', 'Business Automation', 'Logistics', 'Web App', 'Operations'],
    author: defaultAuthor,
    metaDescription:
      'Learn how Marvel Develops built Fraogo: a custom business operations portal with self-service tracking, one-click invoicing, and automated customer updates.',
    relatedCaseStudySlug: 'fraogo-operations-platform',
    toc: [
      { id: 'the-problem-manual-chaos', title: 'The Problem: WhatsApp & Spreadsheet Overload' },
      { id: 'what-we-built', title: 'What We Built: The 3 Core Tools' },
      { id: 'automating-customer-updates', title: 'Automating Customer Status Emails' },
      { id: 'real-business-results', title: 'The Real Business Results' },
    ],
    sections: [
      {
        id: 'the-problem-manual-chaos',
        heading: 'The Problem: When WhatsApp & Spreadsheets Break',
        paragraphs: [
          'Fraogo is a fast-growing logistics and supply company managing international cargo, local deliveries, and bulk goods. As their client list grew, their daily operations became overwhelming.',
          'Every time a customer wanted an update on their shipment, they had to call or send a WhatsApp message. Staff members spent half their day checking spreadsheets, typing replies, and manually drafting invoices one by one.',
        ],
        quote: {
          text: 'If your staff spends hours every day answering "Where is my order?", you don’t need more staff — you need a system that updates customers automatically.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
        callout: {
          title: 'The Hidden Cost of Manual Work',
          text: 'When customer orders are scattered across WhatsApp chats and spreadsheets, tracking down one order history can take 15 minutes of back-and-forth messaging.',
          type: 'warning',
        },
      },
      {
        id: 'what-we-built',
        heading: 'What We Built: A Single Simple System',
        paragraphs: [
          'Instead of paying for expensive monthly software that does not fit the business, we built a custom web portal designed specifically for how Fraogo operates:',
        ],
        bulletPoints: [
          '**Self-Service Customer Tracking**: Customers simply enter their tracking code on the website to see live progress stages without needing to call.',
          '**One-Click Invoicing**: Staff can generate clean, branded PDF receipts and invoices in seconds, sent directly to the customer’s email.',
          '**All-in-One Admin Dashboard**: Dispatchers can update shipment statuses, review new service bookings, and assign drivers from one clean screen.',
        ],
        metrics: [
          { label: 'Time Saved', value: '15+ Hrs/Wk', description: 'Freed up from manual messaging' },
          { label: 'Status Calls', value: '-85%', description: 'Customers check tracking online' },
          { label: 'Invoice Speed', value: '< 1 Min', description: 'Generated with one click' },
        ],
      },
      {
        id: 'automating-customer-updates',
        heading: 'Automating Customer Status Emails',
        paragraphs: [
          'Whenever an admin changes an order status (e.g. from "In Transit" to "Arrived at Warehouse"), the system automatically sends a professional email update to the customer with their tracking link.',
          'This keeps customers happy, builds trust, and allows the business to handle 5x more orders with the exact same team.',
        ],
        callout: {
          title: 'Why Custom Fits Better Than Generic Tools',
          text: 'Generic software often forces you to pay monthly per employee and includes hundreds of confusing buttons you never use. Custom software gives you only what your business needs.',
          type: 'insight',
        },
      },
      {
        id: 'real-business-results',
        heading: 'The Takeaway for Business Owners',
        paragraphs: [
          'Within the first month of launching the portal, customer phone calls dropped drastically, invoices went out on time, and the owners had complete visibility over their daily orders.',
          'Good software is not an expense — it is an investment that saves your team time, prevents lost orders, and lets you grow without hiring extra administrative staff.',
        ],
      },
    ],
  },
  {
    slug: 'custom-software-vs-off-the-shelf-saas',
    title: 'Custom Software vs Expensive Subscriptions: When Should a Business Build Their Own?',
    excerpt:
      'Why paying monthly for 5 different software tools can drain your business budget, and when it makes sense to build your own custom system that you own forever.',
    category: 'Strategy',
    publishedAt: '2026-08-04',
    readTime: '5 min read',
    featured: false,
    published: true,
    coverImage: '/blog/cover-custom-vs-saas.jpg',
    tags: ['Cost Savings', 'Business Growth', 'Custom Software', 'ROI'],
    author: defaultAuthor,
    metaDescription:
      'Compare the cost and efficiency of paying monthly software subscriptions versus building a tailored web application your business owns 100%.',
    toc: [
      { id: 'the-subscription-trap', title: 'The Monthly Subscription Trap' },
      { id: 'when-to-use-existing-tools', title: 'When You SHOULD Use Existing Tools' },
      { id: 'signs-you-need-custom', title: '3 Signs It Is Time to Build Custom' },
      { id: 'the-smart-way-to-start', title: 'The Smart, Affordable Way to Start' },
    ],
    sections: [
      {
        id: 'the-subscription-trap',
        heading: 'The Monthly Subscription Trap',
        paragraphs: [
          'Many businesses start by signing up for multiple monthly tools: one tool for forms, one for customer records, one for invoicing, and one for task tracking.',
          'Before long, you are paying heavy monthly subscription fees for tools that do not talk to each other. Your staff spends hours copying and pasting data between tabs, and when you hire new team members, your software bill goes up again.',
        ],
        quote: {
          text: 'Off-the-shelf software forces your business to change how it works. Custom software is built around how your business already makes money.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
      },
      {
        id: 'when-to-use-existing-tools',
        heading: 'When You SHOULD Use Existing Tools',
        paragraphs: [
          'Building custom software is not always necessary. If a simple existing tool solves your problem cheaply and without friction, use it:',
        ],
        bulletPoints: [
          '**Standard Business Email**: Google Workspace or Microsoft 365.',
          '**Video Meetings**: Zoom or Google Meet.',
          '**Simple Spreadsheets**: When order volume is under 10 items a week and easy to track manually.',
        ],
      },
      {
        id: 'signs-you-need-custom',
        heading: '3 Signs It Is Time to Build Your Own System',
        paragraphs: [
          'Here is how you know your business has outgrown generic templates and needs a custom tool:',
        ],
        bulletPoints: [
          '**1. You are paying per user**: Every time you hire a staff member or agent, your software subscription bill increases.',
          '**2. Data is getting lost**: Orders, customer info, or inventory numbers are scattered across different apps, causing missed deliveries or billing errors.',
          '**3. You have a unique business process**: The way you fulfill orders or serve customers is your unique edge, and no generic tool matches your workflow.',
        ],
        metrics: [
          { label: 'Software Ownership', value: '100%', description: 'You own your code & database' },
          { label: 'Per-User Fees', value: '$0', description: 'Add unlimited staff without extra costs' },
          { label: 'All-In-One Hub', value: '1 Portal', description: 'Replaces 4-5 disconnected tools' },
        ],
      },
      {
        id: 'the-smart-way-to-start',
        heading: 'The Smart Way to Start: Fix One Problem First',
        paragraphs: [
          'You don’t have to build a giant, complicated system all at once.',
          'The smartest approach is to identify your single biggest headache (e.g. order tracking, lead intake, or client invoicing), build a simple custom tool to solve it in a few weeks, and expand as your business grows.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-scope-and-ship-saas-mvp-in-6-weeks',
    title: 'How to Launch a Software MVP in 6 Weeks: A Practical Guide for Founders',
    excerpt:
      'How business owners and startup founders can build and launch a simple, high-quality version of their software idea in 6 weeks to start getting paying users fast.',
    category: 'Tech for Business',
    publishedAt: '2026-07-28',
    readTime: '6 min read',
    featured: false,
    published: true,
    coverImage: '/blog/cover-saas-mvp-6-weeks.jpg',
    tags: ['SaaS', 'MVP', 'Startup', 'Web App', 'Product Launch'],
    author: defaultAuthor,
    metaDescription:
      'A practical step-by-step roadmap for launching your software MVP in 6 weeks without wasting money or getting stuck in endless development.',
    toc: [
      { id: 'why-most-projects-get-delayed', title: 'Why Most Software Projects Get Delayed' },
      { id: 'the-6-week-plan', title: 'The 6-Week Launch Roadmap' },
      { id: 'how-to-pick-core-features', title: 'How to Pick Only What Matters' },
      { id: 'launch-ready-checklist', title: 'The Launch-Ready Checklist' },
    ],
    sections: [
      {
        id: 'why-most-projects-get-delayed',
        heading: 'Why Most Software Projects Get Delayed for Months',
        paragraphs: [
          'The biggest reason software projects take forever is trying to build 50 features before launching to real users.',
          'Founders spend months perfecting small details before anyone has paid for the product. By the time the software is finished, they have spent too much money and lost precious momentum.',
        ],
        quote: {
          text: 'An MVP is not an unfinished product. It is the simplest working version that solves one real problem for paying customers.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
      },
      {
        id: 'the-6-week-plan',
        heading: 'The 6-Week Launch Roadmap',
        paragraphs: [
          'When we build MVPs at Marvel Develops, we focus strictly on what is needed to launch and collect payments:',
        ],
        bulletPoints: [
          '**Weeks 1–2: Database & Core Logic** — Setting up secure user logins and the core calculation or workflow engine.',
          '**Weeks 3–4: User Interface & Main Action** — Designing a clean, mobile-friendly interface where users complete their primary task.',
          '**Week 5: Payments & Automated Emails** — Connecting payment processing (Stripe / Paystack) and automatic welcome emails.',
          '**Week 6: Testing & Public Launch** — Testing on phones and desktops, connecting the live domain, and launching.',
        ],
        metrics: [
          { label: 'Target Launch', value: '6 Weeks', description: 'From idea to live production' },
          { label: 'Core Features', value: 'Top 3', description: 'Focus only on what users pay for' },
          { label: 'Mobile Ready', value: '100%', description: 'Works smoothly on all devices' },
        ],
      },
      {
        id: 'how-to-pick-core-features',
        heading: 'How to Pick Only What Matters for Version 1',
        paragraphs: [
          'To launch quickly, ask one simple question for every proposed button or feature:',
          '*"If we launch without this, can the customer still get value and pay us?"*',
          'If the answer is yes, save it for Version 2. Launching fast gives you real feedback from actual customers.',
        ],
        callout: {
          title: 'What to Leave Out for Launch Day',
          text: 'Skip complex multi-tier dashboards, dark mode toggles, or endless social login buttons. A clean login and a straightforward checkout is all you need on Day 1.',
          type: 'tip',
        },
      },
      {
        id: 'launch-ready-checklist',
        heading: 'The Launch-Ready Checklist',
        paragraphs: [
          'Before opening to customers, make sure you have these essentials in place: secure payment checkout, automatic customer confirmation emails, simple mobile layout, and a clear contact method (like WhatsApp or email) so early customers can reach you directly.',
        ],
      },
    ],
  },
  {
    slug: '5-manual-business-tasks-to-automate-with-n8n',
    title: '5 Boring Business Tasks You Should Automate This Month (Without Writing Code)',
    excerpt:
      'How connecting simple forms, spreadsheets, customer WhatsApp alerts, and invoice generators saves business teams 10+ hours every week.',
    category: 'AI & Automation',
    publishedAt: '2026-08-22',
    readTime: '5 min read',
    featured: false,
    published: true,
    coverImage: '/blog/cover-n8n-automation.jpg',
    tags: ['Automation', 'n8n', 'Productivity', 'Small Business', 'Workflows'],
    author: defaultAuthor,
    metaDescription:
      'Discover 5 repetitive manual business tasks you can automate using n8n and webhooks to eliminate errors and free up hours of team time each week.',
    relatedCaseStudySlug: 'automated-business-workflows-n8n',
    toc: [
      { id: 'the-manual-admin-tax', title: 'The Hidden Tax of Manual Admin' },
      { id: '5-tasks-to-automate', title: '5 Tasks to Automate Right Now' },
      { id: 'how-n8n-works', title: 'How Modern Automation Works in Simple Terms' },
      { id: 'the-roi-of-automation', title: 'How to Start Without Getting Overwhelmed' },
    ],
    sections: [
      {
        id: 'the-manual-admin-tax',
        heading: 'The Hidden Tax of Manual Admin Work',
        paragraphs: [
          'In almost every business, there is a mountain of "copy-paste work" happening behind the scenes.',
          'A customer submits an inquiry on your website, so someone types it into a spreadsheet. A payment arrives, so someone manually creates a PDF invoice and emails it. An order status changes, so someone drafts a WhatsApp message. None of this requires critical thinking, but it consumes hours every single day.',
        ],
        quote: {
          text: 'If a task follows the exact same pattern every time, your human team should not be doing it. Computers do not get tired, and they do not make typos.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
        callout: {
          title: 'The Real Cost of "Cheap" Manual Labor',
          text: 'Paying staff to copy data between apps seems cheap until an order gets lost, an invoice has the wrong price, or a lead waits 4 hours for a reply and buys from your competitor.',
          type: 'warning',
        },
      },
      {
        id: '5-tasks-to-automate',
        heading: '5 High-Impact Tasks You Can Automate This Month',
        paragraphs: [
          'Here are five common bottlenecks we automate for growing businesses:',
        ],
        bulletPoints: [
          '**1. Instant Lead Alerts & CRM Sync**: When someone fills out your contact form, their details instantly populate your Google Sheet or CRM, and your team gets an instant alert on Slack or WhatsApp with a 1-tap call button.',
          '**2. Automatic Branded Invoices**: The moment a sale or order is confirmed, an automated system generates a branded PDF invoice and emails it to the customer with zero staff intervention.',
          '**3. Order Tracking Updates**: When an admin marks an order as dispatched, the customer automatically receives an SMS or WhatsApp notification with their live tracking link.',
          '**4. Payment Reminders**: Gentle, polite payment reminders sent automatically 48 hours before an invoice is due, and on the due date.',
          '**5. Weekly Executive Summaries**: An automated report delivered every Monday morning summarizing new leads, revenue collected, and pending orders directly to your phone.',
        ],
        metrics: [
          { label: 'Weekly Hours Saved', value: '10–15 hrs', description: 'Eliminated from data entry' },
          { label: 'Lead Response Time', value: '< 30 sec', description: 'From form submission to alert' },
          { label: 'Human Error Rate', value: '0%', description: 'No missed fields or typos' },
        ],
      },
      {
        id: 'how-n8n-works',
        heading: 'How Modern Automation Works in Simple Terms',
        paragraphs: [
          'You do not need to rewrite your entire technology setup. We use **n8n**, a modern workflow automation engine that acts like digital glue between the tools you already use.',
          'Think of it like an electric circuit: when an "event" happens in one app (e.g. a new form submission), it triggers a series of instant actions across all your other tools automatically. Best of all, you own and control the workflows completely.',
        ],
        callout: {
          title: 'Why We Prefer n8n Over Zapier',
          text: 'Zapier charges higher fees every time your transaction volume increases. With self-hosted n8n, you can run hundreds of thousands of automated tasks without escalating monthly costs.',
          type: 'insight',
        },
      },
      {
        id: 'the-roi-of-automation',
        heading: 'How to Start Without Getting Overwhelmed',
        paragraphs: [
          'The biggest mistake businesses make with automation is trying to automate everything at once.',
          'Start by picking the single most annoying, repetitive task your team does every day. Automate that one workflow first, see the hours saved immediately, and then expand step-by-step.',
        ],
      },
    ],
  },
  {
    slug: 'why-businesses-lose-customers-on-whatsapp',
    title: 'Why Running Your Entire Business on WhatsApp Breaks Down As You Grow',
    excerpt:
      'WhatsApp is great for quick chats, but terrible for tracking orders, payments, and client records. Here is why high-growth businesses switch to simple customer portals.',
    category: 'Strategy',
    publishedAt: '2026-08-18',
    readTime: '6 min read',
    featured: false,
    published: true,
    coverImage: '/blog/cover-whatsapp-bottlenecks.jpg',
    tags: ['Client Experience', 'Portals', 'Business Growth', 'WhatsApp', 'Operations'],
    author: defaultAuthor,
    metaDescription:
      'Learn why growing businesses outgrow WhatsApp for order management and why a lightweight customer portal saves time and wins client trust.',
    relatedCaseStudySlug: 'faadey-couture-fashion-platform',
    toc: [
      { id: 'the-whatsapp-comfort-zone', title: 'The WhatsApp Comfort Zone' },
      { id: 'where-deals-get-lost', title: 'Where Deals Get Lost in Chat Inboxes' },
      { id: 'the-simple-portal-solution', title: 'What a Simple Customer Portal Looks Like' },
      { id: 'how-clients-perceive-you', title: 'Upgrading Your Business Image' },
    ],
    sections: [
      {
        id: 'the-whatsapp-comfort-zone',
        heading: 'The WhatsApp Comfort Zone',
        paragraphs: [
          'In markets across Nigeria, the UK, and the US, WhatsApp is where deals happen. It is fast, familiar, and everyone has it installed on their phone.',
          'When you are handling 5 customers a week, WhatsApp feels like the easiest way to run your business. But the moment your order volume scales to 20, 50, or 100 clients, WhatsApp turns into an operational nightmare.',
        ],
        quote: {
          text: 'A messaging app is built for conversations, not for business operations. When customer history lives in chat bubbles, your business is only one lost phone away from chaos.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
      },
      {
        id: 'where-deals-get-lost',
        heading: 'Where Deals Get Lost in Chat Inboxes',
        paragraphs: [
          'If you rely solely on WhatsApp DMs to manage your clients, these problems will sound painfully familiar:',
        ],
        bulletPoints: [
          '**1. Buried Receipts & Proof of Payment**: Customers send screenshots of bank transfers that get lost among hundreds of other incoming chats. Staff have to scroll endlessly to verify if someone actually paid.',
          '**2. The Constant "Where is My Order?" Question**: Because customers have no way to check their own status, they send messages daily asking for updates. Your team spends hours typing repetitive responses.',
          '**3. Lost Customer History**: If an employee leaves or changes phones, customer preferences, past orders, and contact details vanish with them.',
          '**4. Missed Inquiries During Off-Hours**: High-value prospects reach out at night or over the weekend. By Monday morning, their message is pushed down the inbox and they have hired someone else.',
        ],
        callout: {
          title: 'The Trust Penalty',
          text: 'High-ticket international clients in the diaspora are hesitant to wire money based solely on a WhatsApp chat. A professional web portal signals that you are a legitimate, established enterprise.',
          type: 'warning',
        },
      },
      {
        id: 'the-simple-portal-solution',
        heading: 'What a Simple Customer Portal Actually Looks Like',
        paragraphs: [
          'You do not need an enterprise software suite that takes 6 months to build. A clean, modern client portal can be as simple as three elements:',
        ],
        bulletPoints: [
          '**1. Self-Serve Tracking**: A simple page where clients enter their order code or phone number to see live stages (e.g. "Order Received" → "In Production" → "Dispatched").',
          '**2. Clean Digital Invoicing**: An official link or branded PDF confirming items, prices, and payment receipt.',
          '**3. WhatsApp Still Works Alongside It**: The portal does not replace personal customer relationships—it enhances them. Automated notifications can still ping the customer on WhatsApp whenever their portal status updates.',
        ],
        metrics: [
          { label: 'Customer Inquiries', value: '-80%', description: 'Clients check their own progress' },
          { label: 'Payment Verification', value: 'Instant', description: 'Recorded directly in the system' },
          { label: 'Client Trust', value: '10x', description: 'Professional branded experience' },
        ],
      },
      {
        id: 'how-clients-perceive-you',
        heading: 'Upgrading Your Business Image',
        paragraphs: [
          'When you give clients a dedicated link with their name, project timeline, and formal invoices, you immediately stand out from every competitor relying on chaotic chat screenshots.',
          'It allows you to charge premium prices with confidence, because your customer experience looks and feels like a top-tier business.',
        ],
      },
    ],
  },
  {
    slug: 'how-much-does-custom-software-cost',
    title: 'How Much Does Custom Software Actually Cost in 2026? An Honest Breakdown',
    excerpt:
      'A straightforward guide for non-technical business owners on what custom web apps and portals really cost, how developers price projects, and how to avoid overpaying.',
    category: 'Tech for Business',
    publishedAt: '2026-08-15',
    readTime: '7 min read',
    featured: false,
    published: true,
    coverImage: '/blog/cover-software-costs-2026.jpg',
    tags: ['Software Cost', 'Pricing', 'ROI', 'Founders', 'Web App'],
    author: defaultAuthor,
    metaDescription:
      'Understand the true cost of building custom business software in 2026. Learn the difference between agency quotes, freelancer pricing, and lean MVPs.',
    toc: [
      { id: 'why-quotes-vary', title: 'Why Software Quotes Range From $1,000 to $50,000' },
      { id: 'the-3-tiers-of-software', title: 'The 3 Main Tiers of Custom Software' },
      { id: 'where-agencies-overcharge', title: 'Where Traditional Agencies Overcharge' },
      { id: 'how-to-calculate-roi', title: 'How to Know if Software is Worth It' },
    ],
    sections: [
      {
        id: 'why-quotes-vary',
        heading: 'Why Software Quotes Range From $1,000 to $50,000',
        paragraphs: [
          'If you have ever reached out to multiple software agencies with the same project idea, you have probably received wildly different price estimates.',
          'One freelancer promises to build it for $800 in a weekend. An agency asks for $35,000 and 6 months. A third company quotes $8,000. It is completely confusing for non-technical founders and business owners who just want to know what a fair price is.',
        ],
        quote: {
          text: 'Software is not priced by lines of code. It is priced by complexity, reliability, and how much financial risk the system handles for your business.',
          author: 'Marvellous Adepoju',
          role: 'Founder, Marvel Develops',
        },
      },
      {
        id: 'the-3-tiers-of-software',
        heading: 'The 3 Main Tiers of Custom Software in 2026',
        paragraphs: [
          'To understand pricing, break your project into one of these three categories:',
        ],
        bulletPoints: [
          '**Tier 1: Lightweight Internal Tools & Automations ($800 – $2,500)** — Workflow automations (n8n), simple order tracking forms, automated PDF generators, or single-purpose client portals. Typically built and launched in 2 to 3 weeks.',
          '**Tier 2: Full Business Operations Platform or SaaS MVP ($3,000 – $8,000)** — Multi-role management portals (customer + staff + admin), secure database architecture, custom billing, role-based access, and automated emails. Ships in 4 to 6 weeks.',
          '**Tier 3: Complex Enterprise Systems ($15,000+)** — High-concurrency platforms, real-time AI agents, multi-tenant billing suites, and extensive third-party legacy integrations. Requires months of dedicated engineering.',
        ],
        metrics: [
          { label: 'MVP Build Time', value: '4–6 Wks', description: 'Focused on core paid features' },
          { label: 'Agency Bloat Cut', value: '50–70%', description: 'No redundant account managers' },
          { label: 'Ownership', value: '100%', description: 'You own all code & data' },
        ],
      },
      {
        id: 'where-agencies-overcharge',
        heading: 'Where Traditional Agencies Overcharge',
        paragraphs: [
          'Traditional agencies charge high prices because of heavy overhead: account executives, project managers, junior developer training, and expensive office leases.',
          'When you work with a lean, specialized engineering team, you get senior-level architecture without paying for an agency corporate payroll. Modern tools like Next.js and Tailwind allow experienced developers to ship in weeks what used to take 6 months.',
        ],
        callout: {
          title: 'Watch Out for the "Hourly Billing" Trap',
          text: 'Never agree to open-ended hourly billing for your initial product build. Demand a clear, fixed-scope milestone agreement with defined deliverables before writing any checks.',
          type: 'tip',
        },
      },
      {
        id: 'how-to-calculate-roi',
        heading: 'How to Know if the Investment Makes Financial Sense',
        paragraphs: [
          'Before spending money on software, run this simple calculation:',
          'If custom software saves your team 15 hours a week at $20/hour, that is $1,200 saved every month ($14,400 per year). If it also prevents 3 lost customer orders a month, the system pays for itself in less than 90 days.',
          'Good software is not an expense—it is a permanent asset that generates returns for years.',
        ],
      },
    ],
  },
]

import { additionalBlogArticles } from './blog-articles-catalog'
import { blogCatalogBatch2 } from './blog-catalog-batch2'
import { blogCatalogBatch3 } from './blog-catalog-batch3'
import { blogCatalogBatch4 } from './blog-catalog-batch4'
import { getBlogScheduleConfig, evaluatePostQueueStatus } from './blog-scheduler'

export const allStoredBlogPosts: BlogPost[] = [
  ...baseBlogPosts,
  ...additionalBlogArticles,
  ...blogCatalogBatch2,
  ...blogCatalogBatch3,
  ...blogCatalogBatch4,
]

export const blogPosts = allStoredBlogPosts

// ============================================================================
// HELPER FUNCTIONS & QUEUE RESOLUTION
// ============================================================================

export interface QueuePostMeta extends BlogPost {
  isLive: boolean
  scheduledDate: string
  queuePosition: number
}

/**
 * Returns all articles currently live on the public site according to
 * the queue schedule and admin publish-all settings.
 */
export function getAllPosts(): BlogPost[] {
  const config = getBlogScheduleConfig()

  return allStoredBlogPosts
    .map((post, index) => {
      const status = evaluatePostQueueStatus(post.slug, index, config)
      return {
        ...post,
        published: status.isLive,
        publishedAt: status.scheduledDate,
      }
    })
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

/**
 * Returns all articles in the store with their live/scheduled queue status
 * for display and management inside the /admin panel.
 */
export function getAllPostsForAdmin(): QueuePostMeta[] {
  const config = getBlogScheduleConfig()

  return allStoredBlogPosts.map((post, index) => {
    const status = evaluatePostQueueStatus(post.slug, index, config)
    return {
      ...post,
      isLive: status.isLive,
      scheduledDate: status.scheduledDate,
      queuePosition: status.queuePosition,
    }
  })
}

export function getFeaturedPost(): BlogPost | undefined {
  const published = getAllPosts()
  return published.find((p) => p.featured) || published[0]
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const published = getAllPosts()
  return published.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug: string, limit = 2): BlogPost[] {
  const current = getPostBySlug(currentSlug)
  if (!current) return []

  const others = getAllPosts().filter((p) => p.slug !== currentSlug)

  // Prioritize matching category or tags
  const matching = others.filter(
    (p) =>
      p.category === current.category ||
      p.tags.some((tag) => current.tags.includes(tag))
  )

  if (matching.length >= limit) {
    return matching.slice(0, limit)
  }

  // Backfill with other recent posts
  const remaining = others.filter((p) => !matching.includes(p))
  return [...matching, ...remaining].slice(0, limit)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((p) => p.category)))
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  getAllPosts().forEach((p) => p.tags.forEach((t) => tags.add(t)))
  return Array.from(tags)
}

