'use client'

import { useState } from 'react'
import { Check, Copy, ExternalLink, Gift, GraduationCap, Wrench } from 'lucide-react'
import { MARVEL_FREE_GIFTS } from '@/lib/free-gifts-data'
import {
  ACADEMY_WHATSAPP_GROUP_URL,
  ACADEMY_AI_VIDEO_GROUP_URL,
} from '@/lib/academy-config'

const BASE_URL = 'https://marveldevelops.com'

interface DirectoryItem {
  label: string
  badge: string
  description: string
  url: string
  secondaryUrl?: string
  secondaryLabel?: string
}

const TOOLS_AND_PAGES: DirectoryItem[] = [
  {
    label: 'LinkedIn Moving Image & GIF Studio',
    badge: 'NEW · GIF',
    description: 'Create coded looping LinkedIn GIFs (< 5 MB) & convert short videos to GIF.',
    url: `${BASE_URL}/tools/motion-studio`,
  },
  {
    label: 'LinkedIn Wrapped',
    badge: 'VIRAL TOOL',
    description: 'Generates HD image + animated video card from LinkedIn stats (captures emails).',
    url: `${BASE_URL}/wrapped`,
  },
  {
    label: 'LinkedIn Profile Optimizer',
    badge: 'FREE TOOL',
    description: 'Audits and rewrites LinkedIn headlines, About sections, and positioning.',
    url: `${BASE_URL}/tools/linkedin-optimizer`,
  },
  {
    label: 'Website SEO & AI-Search Grader',
    badge: 'FREE TOOL',
    description: 'Instant SEO, speed, and AI-search readiness score for any website.',
    url: `${BASE_URL}/tools/website-grader`,
  },
  {
    label: 'Invoice & Receipt PDF Studio',
    badge: 'FREE TOOL',
    description: 'Zero-login invoice & receipt PDF builder for freelancers and small businesses.',
    url: `${BASE_URL}/tools/invoice-generator`,
  },
  {
    label: '15-Point Operations Audit Checklist',
    badge: 'LEAD MAGNET',
    description: 'Interactive business audit with live score + printable PDF report.',
    url: `${BASE_URL}/checklist`,
  },
  {
    label: 'AI Project Scope Planner',
    badge: 'AI TOOL',
    description: 'Interactive project estimator powered by Gemini/Groq.',
    url: `${BASE_URL}/plan`,
  },
  {
    label: 'Personal AI Twin (/ai)',
    badge: 'AI CHAT',
    description: 'Dedicated full-screen AI twin answering questions about Marvellous & his work.',
    url: `${BASE_URL}/ai`,
  },
  {
    label: 'Bio Links Hub (/links)',
    badge: 'SOCIAL BIO',
    description: 'Clean standalone link-in-bio page for X, IG, TikTok, and LinkedIn.',
    url: `${BASE_URL}/links`,
  },
  {
    label: 'Dedicated Ad Landing Page (/start)',
    badge: 'META ADS',
    description: 'Distraction-free mobile-first landing page for paid ad traffic.',
    url: `${BASE_URL}/start`,
  },
]

const COURSE_LINKS: DirectoryItem[] = [
  {
    label: 'Student 2-Week Practical Courses (/learn)',
    badge: '₦8k–₦12k',
    description: 'Web Dev (₦10k), AI Automation (₦10k), AI Videos (₦8k), All-3 Pass (₦22k).',
    url: `${BASE_URL}/learn`,
  },
  {
    label: 'Web Dev & AI Automation Syllabus PDF',
    badge: 'PDF',
    description: 'Single-page branded curriculum PDF ready to drop in WhatsApp.',
    url: `${BASE_URL}/courses/web-dev-ai-automation-curriculum.pdf`,
  },
  {
    label: 'AI Video Generation Syllabus PDF',
    badge: 'PDF',
    description: 'Single-page branded AI Video curriculum PDF ready to drop in WhatsApp.',
    url: `${BASE_URL}/courses/ai-video-generation-curriculum.pdf`,
  },
  {
    label: 'WhatsApp Group 1 — Web Dev & AI Automation',
    badge: 'GROUP 1',
    description: 'Free intro class & course registration group for Track 01 & Track 02.',
    url: ACADEMY_WHATSAPP_GROUP_URL,
  },
  {
    label: 'WhatsApp Group 2 — AI Video Generation',
    badge: 'GROUP 2',
    description: 'Free intro class & course registration group for Track 03 (AI Videos).',
    url: ACADEMY_AI_VIDEO_GROUP_URL,
  },
  {
    label: 'Flagship Professional Academy (/academy)',
    badge: '₦95,000',
    description: 'Full 8-week professional program page (separate from student /learn page).',
    url: `${BASE_URL}/academy`,
  },
]

export function AdminDirectoryHub() {
  const [tab, setTab] = useState<'gifts' | 'tools' | 'courses'>('gifts')
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedUrl(url)
      setTimeout(() => setCopiedUrl((prev) => (prev === url ? null : prev)), 1800)
    } catch {
      // ignore clipboard errors on restricted contexts
    }
  }

  const giftItems: DirectoryItem[] = MARVEL_FREE_GIFTS.map((g) => ({
    label: g.title,
    badge: `DM "${g.dmKeyword}"`,
    description: `${g.formatLabel} · ${g.shortDescription}`,
    url: `${BASE_URL}/free/${g.slug}`,
    secondaryUrl: `${BASE_URL}${g.downloadUrl}`,
    secondaryLabel: 'File',
  }))

  const activeItems =
    tab === 'gifts' ? giftItems : tab === 'tools' ? TOOLS_AND_PAGES : COURSE_LINKS

  return (
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-7 shadow-sm space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue/10 px-3 py-1 font-mono text-xs font-semibold text-royal-blue">
            <Gift className="h-3.5 w-3.5" />
            Live Links &amp; Assets Directory
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-black text-navy-deep">
            All Free Gifts, Tools &amp; Course Links
          </h2>
          <p className="mt-1 font-sans text-xs sm:text-sm text-text-muted">
            One-click copy or open any live gift, tool, syllabus PDF, or WhatsApp group.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-gray-white p-1 border border-border">
          <button
            type="button"
            onClick={() => setTab('gifts')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-sans text-xs font-bold transition ${
              tab === 'gifts'
                ? 'bg-navy-deep text-white shadow-sm'
                : 'text-text-mid hover:text-navy-deep'
            }`}
          >
            <Gift className="h-3.5 w-3.5" />
            Free Gifts ({giftItems.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('tools')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-sans text-xs font-bold transition ${
              tab === 'tools'
                ? 'bg-navy-deep text-white shadow-sm'
                : 'text-text-mid hover:text-navy-deep'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            Tools &amp; Pages ({TOOLS_AND_PAGES.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('courses')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-sans text-xs font-bold transition ${
              tab === 'courses'
                ? 'bg-navy-deep text-white shadow-sm'
                : 'text-text-mid hover:text-navy-deep'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Courses ({COURSE_LINKS.length})
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {activeItems.map((item) => {
          const isCopied = copiedUrl === item.url
          return (
            <div
              key={item.url}
              className="flex flex-col justify-between rounded-xl border border-border bg-gray-white/50 p-4 transition hover:border-royal-blue/50 hover:bg-white"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-royal-blue-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-royal-blue">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-navy-deep leading-snug">
                  {item.label}
                </h3>
                <p className="mt-1 line-clamp-2 font-sans text-xs text-text-muted leading-relaxed">
                  {item.description}
                </p>
                <p className="mt-2 truncate font-mono text-[11px] text-text-mid">
                  {item.url.replace(/^https?:\/\//, '')}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-border/70 pt-3">
                <button
                  type="button"
                  onClick={() => copyLink(item.url)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 font-sans text-xs font-semibold text-navy-deep transition hover:border-royal-blue hover:text-royal-blue"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-navy-deep px-3 py-1.5 font-sans text-xs font-semibold text-white transition hover:bg-royal-blue"
                >
                  <span>Open</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {item.secondaryUrl && (
                  <a
                    href={item.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Direct file download"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-2.5 py-1.5 font-sans text-xs font-semibold text-text-mid transition hover:border-royal-blue hover:text-royal-blue"
                  >
                    {item.secondaryLabel || 'File'}
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
