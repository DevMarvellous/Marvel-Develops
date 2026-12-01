// ============================================================================
// MARVEL DEVELOPS — EVENTS & LIVE WORKSHOPS CONFIG
//
// Flip `mode` from 'waitlist' to 'upcoming' whenever you lock a live event date.
// Zero redesign required — update the fields below and redeploy.
// ============================================================================

export interface FeaturedEventConfig {
  /** 'waitlist' = collecting early signups before date is locked | 'upcoming' = active dated event */
  mode: 'waitlist' | 'upcoming'
  eyebrow: string
  title: string
  subtitle: string
  dateLabel: string
  timeLabel: string
  platform: string
  priceLabel: string
  seatsLabel: string
  /** Optional registration confirmation link (e.g. WhatsApp Community or Calendar link) */
  vipReminderWhatsappText: string
  topics: {
    title: string
    description: string
  }[]
  whoIsThisFor: string[]
}

export const featuredEvent: FeaturedEventConfig = {
  mode: 'waitlist',
  eyebrow: 'Free Live Workshop · Coming Soon',
  title: 'How to Automate Your Business on WhatsApp, Invoicing & Custom Systems',
  subtitle:
    'A live, plain-English walkthrough with Marvellous Adepoju showing real business systems, AI workflows, and practical automations that save 10–15+ hours every week.',
  dateLabel: 'Next Session Announcing Soon',
  timeLabel: '45 Mins Live + 15 Mins Open Q&A',
  platform: 'Online (Zoom / YouTube Live)',
  priceLabel: '100% Free to Attend',
  seatsLabel: 'Priority access for waitlist members',
  vipReminderWhatsappText:
    'Hi Marvellous, I just joined the waitlist for your upcoming live workshop on marveldevelops.com/events! Please keep me posted when the date drops.',
  topics: [
    {
      title: 'Live WhatsApp & Lead Automation Demo',
      description:
        'Watch step-by-step how incoming website and WhatsApp leads get captured, logged, and answered in seconds without manual copy-pasting.',
    },
    {
      title: 'Inside Real Client Portals (Fraogo & Faadey)',
      description:
        'A transparent behind-the-scenes tour of real systems we built — how self-serve tracking and 1-click PDF invoicing cut support calls by up to 85%.',
    },
    {
      title: 'Live Business Bottleneck Q&A',
      description:
        'Bring your real business workflow problem. I will map out the simplest, most affordable way to automate or build it live on the call.',
    },
  ],
  whoIsThisFor: [
    'Business owners spending hours every day answering repetitive WhatsApp messages and typing manual invoices.',
    'Founders planning a website, client portal, or SaaS MVP who want to avoid wasting money on the wrong tools.',
    'Creators, marketers, and builders who want to see how real AI automations (n8n + modern web apps) work in production.',
  ],
}
