 'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Video,
  MessageCircle,
  Sparkles,
  Clock,
  ShieldCheck,
  Users,
  FileDown,
  Wallet,
} from 'lucide-react'
import { ACADEMY_WHATSAPP_GROUP_URL, ACADEMY_AI_VIDEO_GROUP_URL } from '@/lib/academy-config'

interface Track {
  id: 'web' | 'ai' | 'video' | 'bundle'
  badge: string
  title: string
  tagline: string
  earlyBird: string
  regular: string
  deviceNote: string
  groupUrl: string
  groupLabel: string
  icon: typeof Code2
  outcomes: string[]
}

const TRACKS: Track[] = [
  {
    id: 'web',
    badge: 'Track 01 · 2 Weeks',
    title: 'Web Development',
    tagline: 'Build & launch 2 real websites you can showcase on LinkedIn and pitch to clients.',
    earlyBird: '₦10,000',
    regular: '₦12,000',
    deviceNote: 'Laptop recommended',
    groupUrl: ACADEMY_WHATSAPP_GROUP_URL,
    groupLabel: 'Join Free Intro Class Group',
    icon: Code2,
    outcomes: [
      'Build a fast, mobile-first portfolio & client landing page from scratch',
      'Use modern AI coding workflows to ship 3x faster without getting stuck',
      'Deploy live to a real URL with GitHub & Vercel so clients can test your work',
      'Walk away with 2 live projects ready to pin to your LinkedIn Featured section',
    ],
  },
  {
    id: 'ai',
    badge: 'Track 02 · 2 Weeks',
    title: 'AI Automation & Chatbots',
    tagline: 'Build practical AI assistants and automated workflows that save businesses hours.',
    earlyBird: '₦10,000',
    regular: '₦12,000',
    deviceNote: 'Laptop or strong phone',
    groupUrl: ACADEMY_WHATSAPP_GROUP_URL,
    groupLabel: 'Join Free Intro Class Group',
    icon: Cpu,
    outcomes: [
      'Build a custom AI website chatbot trained on real business info',
      'Automate lead capture into Google Sheets & instant email replies (no monthly Zapier bill)',
      'Learn how to package and pitch simple automations to small businesses',
      'Walk away with 2 working live demos you can screen-record for LinkedIn',
    ],
  },
  {
    id: 'video',
    badge: 'Track 03 · 2 Weeks',
    title: 'AI Commercial Videos',
    tagline: 'Create scroll-stopping product & brand video ads using modern AI tools.',
    earlyBird: '₦8,000',
    regular: '₦10,000',
    deviceNote: 'Works on phone or laptop',
    groupUrl: ACADEMY_AI_VIDEO_GROUP_URL,
    groupLabel: 'Join Free AI Video Intro Group',
    icon: Video,
    outcomes: [
      'Direct cinematic AI product shots and short-form commercial video clips',
      'Keep brand colors, lighting, and character consistency across scenes',
      'Edit, pace, and add clean hooks/captions for Instagram Reels, TikTok & LinkedIn',
      'Walk away with 3 finished commercial ad samples for your portfolio',
    ],
  },
]

const FAQS = [
  {
    q: 'Do I need coding experience before joining?',
    a: 'No. Every track starts from the practical fundamentals and focuses on building real outputs step by step — zero confusing textbook theory.',
  },
  {
    q: 'Can I join with just my smartphone?',
    a: 'Track 03 (AI Commercial Videos) works fully on a smartphone or laptop. Track 02 (AI Automation) works best on a laptop, and Track 01 (Web Development) requires a laptop.',
  },
  {
    q: 'How does the Early Bird pricing work?',
    a: 'Students who lock in their slot within 48 hours of the free live practical session pay ₦10,000 (instead of ₦12,000) for Web Development or AI Automation, and ₦8,000 (instead of ₦10,000) for AI Commercial Videos. Want all 3 tracks? The All-Access Pass is ₦22,000 (saves ₦12,000).',
  },
  {
    q: 'Will classes clash with my school lectures?',
    a: 'No. Live sessions run in the evenings / weekends (WAT), and every session is recorded so you can rewatch anytime at your own pace.',
  },
]

const CURRICULUM = {
  web: {
    label: 'Web Development',
    pdfUrl: '/courses/web-dev-ai-automation-curriculum.pdf',
    pdfLabel: 'Download Web & AI Curriculum PDF',
    weeks: [
      {
        title: 'Week 1 · Foundations & Live Portfolio Site',
        sessions: [
          'Session 1 — Web Essentials: HTML, CSS, JS fundamentals + clean VS Code & GitHub setup',
          'Session 2 — Mobile-First Design: Typography, spacing & responsive layouts built for phones first',
          'Session 3 — Smart AI Coding & Launch: Debugging, reviewing code & deploying live on Vercel / GitHub Pages',
        ],
        project: 'Project #1: Your live personal portfolio site on a real URL with WhatsApp & email buttons.',
      },
      {
        title: 'Week 2 · Client Business Website & SEO',
        sessions: [
          'Session 4 — Business Landing Page: Hero, offer, proof gallery, FAQ & mobile WhatsApp CTA',
          'Session 5 — Speed & Basic SEO: Titles, meta descriptions, image optimization, OG cards & sitemap',
          'Session 6 — LinkedIn Showcase & Pitch: Pinning live work to LinkedIn Featured + pitching local businesses',
        ],
        project: 'Project #2: Complete small-business website + 60-second LinkedIn walkthrough clip.',
      },
    ],
  },
  ai: {
    label: 'AI Automation & Chatbots',
    pdfUrl: '/courses/web-dev-ai-automation-curriculum.pdf',
    pdfLabel: 'Download Web & AI Curriculum PDF',
    weeks: [
      {
        title: 'Week 1 · Zero-Cost Lead & Email Automation',
        sessions: [
          'Session 1 — Automation Thinking: Triggers, webhooks, APIs in plain English & safe API key setup',
          'Session 2 — Website-to-Google-Sheets CRM: Auto-logging leads with Google Apps Script (₦0/month)',
          'Session 3 — Instant Primary-Inbox Emails: Automatic confirmation emails via Brevo / Resend free tiers',
        ],
        project: 'System #1: Working lead-capture flow logging into Google Sheets & replying in under 5 seconds.',
      },
      {
        title: 'Week 2 · Custom AI Chatbots & Workflows',
        sessions: [
          'Session 4 — Free AI APIs & Prompt Control: Google Gemini & Groq free tiers with grounded business prompts',
          'Session 5 — Live Website Chatbot Widget: Embedding a floating assistant with clickable WhatsApp links',
          'Session 6 — Visual Workflows & Packaging: Intro to Make.com / n8n + demoing & pricing for local brands',
        ],
        project: 'System #2: Working custom AI chatbot live on a URL + 60-second LinkedIn demo clip.',
      },
    ],
  },
  video: {
    label: 'AI Video Generation',
    pdfUrl: '/courses/ai-video-generation-curriculum.pdf',
    pdfLabel: 'Download AI Video Curriculum PDF',
    weeks: [
      {
        title: 'Week 1 · Visual Direction & First Commercial Ad',
        sessions: [
          'Session 1 — 7-Part Prompt Formula: Subject, action, camera, lighting, style & fixing AI glitches',
          'Session 2 — Start-Frame First Workflow: Creating crisp studio frames before Image-to-Video animation',
          'Session 3 — Editing, Hooks & Sound Design: Cutting 3–4 clips into a 15s commercial with captions & SFX in CapCut/VN',
        ],
        project: 'Video #1: Finished 15-second realistic AI product commercial ad (9:16 vertical).',
      },
      {
        title: 'Week 2 · AI UGC, Motion Styles & Client Gigs',
        sessions: [
          'Session 4 — Character Consistency & AI UGC: Keeping faces & brand colors consistent across cuts',
          'Session 5 — 2D/3D & Long-Form Chaining: Kinetic text, product turntables & voiceover-first shot sheets',
          'Session 6 — Portfolio & Small-Brand Pitch: Packaging 3 samples for LinkedIn/IG + pitching vendors simply',
        ],
        project: 'Videos #2 & #3: Creator-style AI UGC ad + Motion/3D showcase reel ready to post.',
      },
    ],
  },
} as const

export function StudentBootcampClient() {
  const [selectedId, setSelectedId] = useState<'web' | 'ai' | 'video' | 'bundle'>('web')
  const [curriculumTab, setCurriculumTab] = useState<'web' | 'ai' | 'video'>('web')

  const getWhatsAppEnrollUrl = (trackName: string, priceLabel: string) => {
    const msg = `Hi Marvellous! I want to register at the ${priceLabel} Early Bird price for the 2-Week ${trackName} Course. Please send payment details.`
    return `https://wa.me/marvel_develops?text=${encodeURIComponent(msg)}`
  }

  return (
    <div className="min-h-screen bg-white text-text-dark">
      {/* Minimal Distraction-Free Header */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <Link href="/" className="font-display text-lg font-extrabold tracking-tight text-navy-deep">
            Marvel Develops
          </Link>
          <a
            href={ACADEMY_WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue-soft px-4 py-2 font-sans text-xs font-semibold text-royal-blue transition-colors hover:bg-royal-blue hover:text-white sm:text-sm"
          >
            <Users className="h-3.5 w-3.5" />
            <span>Free Intro Class Group</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="px-5 pb-14 pt-12 sm:pt-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-royal-blue/20 bg-royal-blue-soft px-4 py-1.5 font-sans text-xs font-semibold text-royal-blue">
              <Sparkles className="h-3.5 w-3.5" />
              <span>2-Week Practical Courses · Live Classes + Recordings</span>
            </div>

            <h1 className="mx-auto mb-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-deep sm:text-5xl">
              Learn a real tech or AI skill — and build projects worth paying for.
            </h1>

            <p className="mx-auto mb-8 max-w-2xl font-sans text-base leading-relaxed text-text-mid sm:text-lg">
              Pick one hands-on 2-week course — <strong>Web Development</strong>,{' '}
              <strong>AI Automation</strong>, or <strong>AI Video Generation</strong> — and walk away
              with real portfolio projects you can show clients immediately.
            </p>

            {/* Price Pill + Dual CTA */}
            <div className="mb-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#tracks"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 font-sans text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-blue-dark sm:w-auto sm:text-base"
              >
                <span>Choose Your Course (From ₦8,000 Early Bird)</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ACADEMY_WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 font-sans text-sm font-semibold text-text-dark transition-colors hover:border-royal-blue hover:text-royal-blue sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>Join Free Intro Class First</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-xs font-medium text-text-mid">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-royal-blue" />
                Web &amp; AI Automation: ₦10k Early Bird · AI Videos: ₦8k Early Bird
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-royal-blue" />
                100% Practical · Zero Boring Slides
              </span>
            </div>
          </div>
        </section>

        {/* 3 Tracks Grid */}
        <section id="tracks" className="bg-gray-white px-5 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <h2 className="mb-2 font-display text-2xl font-extrabold text-navy-deep sm:text-3xl">
                Pick Your 2-Week Track
              </h2>
              <p className="font-sans text-sm text-text-mid sm:text-base">
                Focus on one high-demand skill first — or grab all 3 tracks together at a student discount.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {TRACKS.map((track) => {
                const Icon = track.icon
                const isSelected = selectedId === track.id
                return (
                  <div
                    key={track.id}
                    onClick={() => setSelectedId(track.id)}
                    className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-6 transition-all ${
                      isSelected
                        ? 'border-royal-blue ring-2 ring-royal-blue/15 shadow-lg'
                        : 'border-border hover:border-royal-blue/50 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-blue-soft text-royal-blue">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-gray-white px-3 py-1 font-mono text-[11px] font-semibold text-text-mid">
                          {track.badge}
                        </span>
                      </div>

                      <h3 className="mb-1.5 font-display text-xl font-bold text-navy-deep">
                        {track.title}
                      </h3>
                      <p className="mb-4 font-sans text-sm leading-relaxed text-text-mid">
                        {track.tagline}
                      </p>

                      {/* Pricing Box */}
                      <div className="mb-5 rounded-xl border border-border/80 bg-gray-white/70 p-3.5">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-2xl font-extrabold text-navy-deep">
                            {track.earlyBird}
                          </span>
                          <span className="font-sans text-xs font-medium text-text-mid line-through">
                            {track.regular}
                          </span>
                          <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-emerald-700">
                            Early Bird
                          </span>
                        </div>
                        <p className="mt-1 font-sans text-[11px] text-text-mid">
                          {track.deviceNote} · Live classes + recordings · $10 international
                        </p>
                      </div>

                      <ul className="mb-6 space-y-2.5">
                        {track.outcomes.map((item) => (
                          <li key={item} className="flex items-start gap-2 font-sans text-sm text-text-mid">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <a
                        href={getWhatsAppEnrollUrl(track.title, track.earlyBird)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal-blue px-4 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-royal-blue-dark"
                      >
                        <span>Lock {track.earlyBird} Slot on WhatsApp</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={track.groupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-gray-white/60 px-4 py-2.5 font-sans text-xs font-semibold text-text-dark transition-colors hover:border-royal-blue hover:text-royal-blue"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{track.groupLabel}</span>
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* All-3-Tracks Student Bundle */}
            <div className="mt-8 rounded-2xl border border-royal-blue/30 bg-navy-deep p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
              <div className="mb-5 sm:mb-0 sm:max-w-xl">
                <span className="mb-2 inline-block rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
                  ALL-ACCESS STUDENT PASS · SAVE ₦12,000
                </span>
                <h3 className="mb-1.5 font-display text-xl font-bold sm:text-2xl">
                  Want all 3 tracks (Web Dev + AI Automation + AI Videos)?
                </h3>
                <p className="font-sans text-sm text-white/80">
                  Get full access to all 3 practical cohorts, templates, and recordings for{' '}
                  <strong className="text-white">₦22,000</strong> instead of ₦34,000.
                </p>
              </div>
              <a
                href={getWhatsAppEnrollUrl('All 3 Tracks Bundle', '₦22,000')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-sans text-sm font-bold text-navy-deep transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <span>Grab All 3 for ₦22,000</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Full 2-Week Curriculum Breakdown + PDF Downloads */}
        <section id="curriculum" className="px-5 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <h2 className="mb-2 font-display text-2xl font-extrabold text-navy-deep sm:text-3xl">
                Full 2-Week Course Curriculum
              </h2>
              <p className="font-sans text-sm text-text-mid sm:text-base">
                See exactly what you&apos;ll learn and build in every session — or download the PDF syllabus.
              </p>
            </div>

            {/* Track Switcher Tabs */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
              {(['web', 'ai', 'video'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCurriculumTab(key)}
                  className={`rounded-full px-5 py-2.5 font-sans text-sm font-semibold transition-all ${
                    curriculumTab === key
                      ? 'bg-navy-deep text-white shadow-sm'
                      : 'border border-border bg-white text-text-mid hover:border-royal-blue hover:text-royal-blue'
                  }`}
                >
                  {CURRICULUM[key].label}
                </button>
              ))}
            </div>

            {/* Week 1 & Week 2 Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {CURRICULUM[curriculumTab].weeks.map((week) => (
                <div
                  key={week.title}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-gray-white/60 p-6"
                >
                  <div>
                    <h3 className="mb-4 font-display text-lg font-bold text-navy-deep">
                      {week.title}
                    </h3>
                    <ul className="mb-5 space-y-3">
                      {week.sessions.map((session) => (
                        <li key={session} className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-text-mid">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue" />
                          <span>{session}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-royal-blue/20 bg-royal-blue-soft/70 p-3.5 font-sans text-xs font-semibold text-navy-deep">
                    {week.project}
                  </div>
                </div>
              ))}
            </div>

            {/* Downloadable PDF Syllabus Buttons + Simple Payment Bar */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-navy-deep sm:text-base">
                    Easy Payment: Instant OPay / Bank Transfer (₦0 extra fee)
                  </p>
                  <p className="font-sans text-xs text-text-mid sm:text-sm">
                    Tap any track above to message Marvellous on WhatsApp for instant OPay / bank transfer details (or $10 international card link).
                  </p>
                </div>
              </div>
              <a
                href={CURRICULUM[curriculumTab].pdfUrl}
                download
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-navy-deep/20 bg-gray-white px-5 py-2.5 font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue sm:w-auto sm:text-sm"
              >
                <FileDown className="h-4 w-4" />
                <span>{CURRICULUM[curriculumTab].pdfLabel}</span>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-navy-deep sm:text-3xl">
              Quick Questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-white p-5"
                >
                  <h3 className="mb-1.5 font-display text-base font-bold text-navy-deep">
                    {faq.q}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-text-mid">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-gray-white px-5 py-8 text-center font-sans text-xs text-text-mid">
        <p>
          Taught live by <strong className="text-navy-deep">Marvellous Adepoju</strong> (Marvel Develops) ·{' '}
          <a
            href="https://wa.me/marvel_develops"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-royal-blue underline"
          >
            WhatsApp @marvel_develops
          </a>{' '}
          ·{' '}
          <a href="mailto:marvel@marveldevelops.com" className="font-semibold text-royal-blue underline">
            marvel@marveldevelops.com
          </a>
        </p>
      </footer>
    </div>
  )
}
