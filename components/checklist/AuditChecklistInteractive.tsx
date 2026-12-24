'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  CheckSquare,
  Square,
  Printer,
  Calendar,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from 'lucide-react'

interface AuditGroup {
  title: string
  subtitle: string
  items: { id: string; text: string; tip: string }[]
}

const auditGroups: AuditGroup[] = [
  {
    title: '1. Lead Capture & Response Speed',
    subtitle: 'Stop losing ready-to-buy prospects to slow replies.',
    items: [
      {
        id: 'lead-1',
        text: 'Website inquiries trigger an instant WhatsApp, Slack, or email alert in under 1 minute.',
        tip: 'Speed wins: replying within 5 minutes increases conversion rates dramatically.',
      },
      {
        id: 'lead-2',
        text: 'Every incoming inquiry is saved automatically into a central sheet or CRM (zero copy-pasting).',
        tip: 'Prevents hot leads from getting buried in WhatsApp or email threads.',
      },
      {
        id: 'lead-3',
        text: 'Prospects receive an automatic, branded confirmation message with clear next steps.',
        tip: 'Signals professionalism immediately, even at 11 PM on a Sunday.',
      },
      {
        id: 'lead-4',
        text: 'High-ticket prospects submit briefs on your own branded website instead of a generic Google Form.',
        tip: 'Eliminates forced Google logins and increases corporate trust.',
      },
    ],
  },
  {
    title: '2. Order Tracking & Client Experience',
    subtitle: 'Cut "Where is my order?" calls and manual status updates.',
    items: [
      {
        id: 'ops-1',
        text: 'Customers can check their order, project, or shipment status online without calling your staff.',
        tip: 'A simple tracking page eliminates up to 80% of repetitive support messages.',
      },
      {
        id: 'ops-2',
        text: 'Clients receive automatic email or WhatsApp updates whenever their order moves to a new stage.',
        tip: 'Builds trust effortlessly while freeing staff to handle more orders.',
      },
      {
        id: 'ops-3',
        text: 'Customer history, files, and order notes live in one shared dashboard — not inside one employee’s phone.',
        tip: 'Protects your business if a staff member goes on leave or moves on.',
      },
      {
        id: 'ops-4',
        text: 'Appointments or site inspections send automatic calendar invites plus a 2-hour confirmation check.',
        tip: 'Cuts no-shows and wasted travel time by up to 70%.',
      },
    ],
  },
  {
    title: '3. Invoicing & Cash Flow Protection',
    subtitle: 'Get paid faster without awkward follow-up calls.',
    items: [
      {
        id: 'pay-1',
        text: 'Branded PDF invoices are generated automatically when a sale or booking is confirmed.',
        tip: 'No more editing old Word templates and accidentally leaving another client’s name on them.',
      },
      {
        id: 'pay-2',
        text: 'Payment details or direct Paystack/Stripe links are embedded right inside every invoice.',
        tip: 'The fewer clicks it takes to pay you, the faster money hits your account.',
      },
      {
        id: 'pay-3',
        text: 'Polite automated payment reminders go out 48 hours before an invoice is due.',
        tip: 'Removes personal awkwardness and improves on-time settlement.',
      },
      {
        id: 'pay-4',
        text: 'Paid receipts are emailed automatically the moment payment is confirmed.',
        tip: 'Gives corporate finance teams clean records without manual back-and-forth.',
      },
    ],
  },
  {
    title: '4. Ownership, Cost & Founder Visibility',
    subtitle: 'Scale revenue without adding administrative overhead.',
    items: [
      {
        id: 'own-1',
        text: 'You receive an automated weekly summary of new leads, active orders, and revenue collected.',
        tip: 'Know the exact health of your business in 60 seconds every Monday morning.',
      },
      {
        id: 'own-2',
        text: 'You are not paying escalating per-employee monthly fees for 4+ disconnected tools.',
        tip: 'Custom portals let you add unlimited staff at $0 extra seat cost.',
      },
      {
        id: 'own-3',
        text: 'Your customer database is backed up automatically off-site every day.',
        tip: 'Zero risk of losing years of client records to a lost device or accidental deletion.',
      },
    ],
  },
]

const totalItems = auditGroups.reduce((sum, g) => sum + g.items.length, 0)

export function AuditChecklistInteractive() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const score = Object.values(checked).filter(Boolean).length
  const percentage = Math.round((score / totalItems) * 100)

  const verdict =
    score <= 5
      ? {
          label: 'High Manual Drag — Quick Wins Available',
          color: 'text-amber-600 bg-amber-50 border-amber-200',
          advice:
            'Your team is likely losing 10–15+ hours a week to manual messaging, copy-pasting, and chasing updates. Automating just your top 2 bottlenecks will pay for itself immediately.',
        }
      : score <= 11
      ? {
          label: 'Growing Foundation — Ready for a Unified Portal',
          color: 'text-royal-blue bg-royal-blue/10 border-royal-blue/25',
          advice:
            'You have solid pieces in place, but disconnected tools are still creating friction. Connecting your workflows or launching a lightweight client portal is your highest-ROI next move.',
        }
      : {
          label: 'Strong Digital Operations — Ready to Scale',
          color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          advice:
            'Your operational foundation is ahead of 90% of businesses. Focus next on custom AI assistants, deeper analytics, or packaging your internal workflow into a scalable product.',
        }

  const calendlyUrl =
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    'https://calendly.com/marvellousadepoju79/30min'

  return (
    <div className="space-y-10">
      {/* Live Score Summary Bar */}
      <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 print:border-gray-300">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              Your Live Operations Score
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display text-4xl font-black text-navy-deep">
                {score} / {totalItems}
              </span>
              <span className="font-mono text-sm font-semibold text-royal-blue">
                ({percentage}% automated)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-navy-deep px-5 py-2.5 font-sans text-xs font-semibold text-white transition-colors hover:bg-royal-blue"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>
            {score > 0 && (
              <button
                type="button"
                onClick={() => setChecked({})}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 font-sans text-xs font-semibold text-text-muted transition-colors hover:text-navy-deep"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-royal-blue to-emerald-500 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className={`mt-5 rounded-2xl border p-4 ${verdict.color}`}>
          <p className="font-display text-sm font-bold">{verdict.label}</p>
          <p className="mt-1 font-sans text-sm opacity-90">{verdict.advice}</p>
        </div>
      </div>

      {/* Checklist Sections */}
      <div className="space-y-8">
        {auditGroups.map((group) => (
          <section
            key={group.title}
            className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-navy-deep sm:text-2xl">
              {group.title}
            </h2>
            <p className="mt-1 font-sans text-sm text-text-muted">{group.subtitle}</p>

            <div className="mt-5 space-y-3">
              {group.items.map((item) => {
                const isChecked = Boolean(checked[item.id])
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggle(item.id)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isChecked
                        ? 'border-emerald-200 bg-emerald-50/60'
                        : 'border-border/80 bg-[#F8FAFC] hover:border-royal-blue/40 hover:bg-white'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    )}
                    <div>
                      <p
                        className={`font-sans text-sm font-semibold leading-snug sm:text-base ${
                          isChecked ? 'text-emerald-900 line-through decoration-emerald-400/70' : 'text-navy-deep'
                        }`}
                      >
                        {item.text}
                      </p>
                      <p className="mt-1 font-sans text-xs text-text-muted">{item.tip}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Bonus: 6-Week MVP Scope Quick-Sheet */}
      <section className="rounded-3xl border border-royal-blue/20 bg-navy-deep p-6 text-white shadow-xl sm:p-10 print:hidden">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-gold">
          <Sparkles className="h-3.5 w-3.5" />
          Bonus: 6-Week Scope Rule
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
          Want help fixing your lowest-scoring areas?
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-text-white-muted sm:text-base">
          You don’t need to overhaul your entire business overnight. Pick the 2 or 3 unchecked items above costing you the most hours — I can map out a practical fix with you on a free 15-minute consultation.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-royal-blue-dark"
          >
            <Calendar className="h-4 w-4" />
            Book Free 15-Min Consultation
          </a>
          <Link
            href="/plan"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            Try the AI Project Planner
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
