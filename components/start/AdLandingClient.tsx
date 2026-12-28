'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
  Zap,
  Clock,
  Layers,
} from 'lucide-react'
import { trackConversion } from '@/lib/analytics'

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/marvellousadepoju79/30min'

const WHATSAPP_URL =
  'https://wa.me/marvel_develops?text=Hi%20Marvellous%2C%20I%20saw%20your%20page%20and%20want%20to%20build%20a%20custom%20system%20or%20automate%20my%20business.'

const upgrades = [
  {
    icon: Layers,
    before: 'Chaotic WhatsApp DMs & Spreadsheets',
    after: 'Branded Client & Order Portal',
    detail:
      'Customers track orders, book appointments, or submit briefs on your own domain — cutting "Where is my order?" calls by up to 85%.',
  },
  {
    icon: Zap,
    before: 'Manual Invoicing & Forgotten Follow-Ups',
    after: 'Automated PDFs & Polite Reminders',
    detail:
      'Instant branded PDF invoices, automatic WhatsApp/email status pings, and CRM syncs running 24/7 with zero per-task Zapier fees.',
  },
  {
    icon: Clock,
    before: 'Slow Websites That Waste Ad Spend',
    after: 'Fast Conversion Site + Pixel + AI SEO',
    detail:
      'Sub-second Next.js landing pages built for Meta Ads, Google, Bing, and ChatGPT Search so every ad click converts at a higher rate.',
  },
]

const caseProof = [
  {
    name: 'Fraogo Logistics Portal',
    image: '/work/fraogo.png',
    result: '15+ hrs/week saved · 85% fewer inquiry calls',
    summary:
      'Replaced manual WhatsApp tracking and hand-typed invoices with a self-serve tracking portal and 1-click PDF invoicing.',
    slug: 'fraogo-operations-platform',
  },
  {
    name: 'Faadey Couture Storefront',
    image: '/work/faadey.png',
    result: 'Sub-1s global load · 1-tap WhatsApp order flow',
    summary:
      'Upgraded a luxury bespoke brand from slow WordPress + messy Instagram DMs to a fast UK/US diaspora lookbook with smartphone admin.',
    slug: 'faadey-couture-fashion-platform',
  },
]

export function AdLandingClient() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [fullName, setFullName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('Custom Client Portal / Web App')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          businessName,
          email,
          whatsapp,
          industry: 'Ad Landing Page (/start)',
          service,
          message: message || 'Requested a free 15-minute consultation via /start landing page.',
          honeypot,
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      trackConversion('Lead', { source: 'ad_landing_start', service })
      setFormState('success')
    } catch {
      setFormState('error')
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-navy-deep">
      {/* Minimal Distraction-Free Header (Zero Exit Leaks for Paid Ad Traffic) */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/brand-logo.svg" alt="Marvel Develops" width={32} height={32} className="h-7 w-7" />
            <span className="font-display text-lg font-black tracking-tight text-royal-blue sm:text-xl">
              Marvel Develops
            </span>
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('Contact', { source: 'start_header_whatsapp' })}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-sans text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1fb857] sm:text-sm"
          >
            <span>WhatsApp Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero Section — 3-Second Mobile Hook */}
      <section className="relative overflow-hidden bg-navy-deep pb-16 pt-14 text-white sm:pb-20 sm:pt-20">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            For Business Owners &amp; Founders
          </div>

          <h1 className="font-display text-[clamp(30px,5.5vw,54px)] font-black leading-[1.08] tracking-tight text-white">
            Stop Losing Customers to{' '}
            <span className="text-gold">Manual WhatsApp Chats</span> &amp; Slow Websites.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/80 sm:text-lg">
            I build custom client portals, automated invoicing &amp; WhatsApp workflows, and fast
            conversion websites in <strong>2 to 6 weeks</strong> — so your team saves 10–15+ hours a
            week and closes more paying clients.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('Schedule', { source: 'start_hero_calendly' })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-sans text-sm font-bold text-navy-deep shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto sm:text-base"
            >
              <Calendar className="h-4 w-4 text-royal-blue" />
              Book Free 15-Min Consultation
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('Contact', { source: 'start_hero_whatsapp' })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-sans text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#1fb857] sm:w-auto sm:text-base"
            >
              Chat Directly on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-5 font-mono text-xs text-white/60">
            ⚡ Fixed Scope Upfront · 100% Code Ownership · Direct Work With Marvellous Adepoju
          </p>
        </div>
      </section>

      {/* Real Proof Strip */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-royal-blue">
            Real Systems Shipped
          </p>
          <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-navy-deep sm:text-3xl">
            Built for real businesses — not mockups.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {caseProof.map((item) => (
            <div
              key={item.slug}
              className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                  {item.result}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-navy-deep">{item.name}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before -> After Section */}
      <section className="border-y border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
              What I Fix
            </p>
            <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-navy-deep sm:text-3xl">
              Turn messy manual admin into a clean system you own.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {upgrades.map((u) => {
              const Icon = u.icon
              return (
                <div
                  key={u.after}
                  className="rounded-2xl border border-border bg-[#F8FAFC] p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[11px] font-semibold uppercase text-rose-500 line-through">
                    {u.before}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-deep">{u.after}</h3>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-text-muted">
                    {u.detail}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founder Trust + Fast Request Form */}
      <section id="request" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Founder Guarantee */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-royal-blue/20">
                <Image src="/founder.jpg" alt="Marvellous Adepoju" fill className="object-cover" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-navy-deep">Marvellous Adepoju</p>
                <p className="font-sans text-xs font-medium text-text-muted">
                  Software Developer &amp; Architect · Marvel Develops
                </p>
              </div>
            </div>

            <h2 className="mt-6 font-display text-2xl font-black leading-tight text-navy-deep sm:text-3xl">
              Tell me what’s slowing your business down — I’ll send you a clear plan.
            </h2>

            <ul className="mt-5 space-y-3 font-sans text-sm text-text-dark">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Direct 1-on-1 collaboration — no agency middlemen or junior handoffs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>Clear fixed-scope quote and realistic timeline before you spend a dime.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>100% ownership of your website, database, and automations forever.</span>
              </li>
            </ul>
          </div>

          {/* Qualification Form */}
          <div className="rounded-3xl border border-border bg-white p-6 shadow-md sm:p-8 lg:col-span-7">
            {formState === 'success' ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-deep">
                  Got it — I’ll reach out shortly!
                </h3>
                <p className="mx-auto mt-2 max-w-md font-sans text-sm text-text-muted">
                  Want to pick a time right now? Grab a free 15-minute slot on my calendar below.
                </p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('Schedule', { source: 'start_form_success_calendly' })}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-3 font-sans text-sm font-bold text-white hover:bg-royal-blue-dark"
                >
                  <Calendar className="h-4 w-4" />
                  Pick Your Free Call Time
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tunde Adebayo"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Swift Cargo Ltd"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                    What do you want to build or automate?
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                  >
                    <option>Custom Client Portal / Web App</option>
                    <option>WhatsApp &amp; Invoicing Automation (n8n)</option>
                    <option>High-Converting Website + SEO / Meta Pixel</option>
                    <option>Software MVP Launch (6 Weeks)</option>
                    <option>Not sure yet — help me plan it</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                    Quick summary of your bottleneck (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. We handle 50+ orders a week on WhatsApp and want automated tracking and invoices..."
                    className="w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-3 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                  />
                </div>

                {formState === 'error' && (
                  <p className="font-sans text-xs text-rose-600">
                    Something went wrong — please try again or tap WhatsApp above.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-6 py-3.5 font-sans text-sm font-bold text-white shadow-md transition-colors hover:bg-royal-blue-dark disabled:opacity-60"
                >
                  {formState === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Request Free 15-Min Consultation
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 font-sans text-xs text-text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Direct reply from Marvellous within 24 hours.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-white py-6 text-center font-sans text-xs text-text-muted">
        © {new Date().getFullYear()} Marvel Develops · Marvellous Adepoju ·{' '}
        <Link href="/privacy" className="underline hover:text-royal-blue">
          Privacy Policy
        </Link>
      </footer>
    </div>
  )
}
