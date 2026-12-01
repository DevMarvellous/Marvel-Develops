'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  Video,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Bell,
  Users,
} from 'lucide-react'
import { featuredEvent } from '@/lib/events-config'
import { trackConversion } from '@/lib/analytics'

export function EventRegistrationClient() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [roleOrBusiness, setRoleOrBusiness] = useState('')
  const [topicQuestion, setTopicQuestion] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const isWaitlist = featuredEvent.mode === 'waitlist'
  const vipWhatsappUrl = `https://wa.me/2349030891731?text=${encodeURIComponent(
    featuredEvent.vipReminderWhatsappText
  )}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim()) return
    setStatus('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessName: roleOrBusiness.trim() || 'Event Attendee',
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          industry: isWaitlist ? 'Live Event Waitlist (/events)' : 'Live Event Registration (/events)',
          service: featuredEvent.title,
          message: topicQuestion.trim()
            ? `Event signup for "${featuredEvent.title}". Question/Topic requested: ${topicQuestion.trim()}`
            : `Event signup for "${featuredEvent.title}" via marveldevelops.com/events.`,
          honeypot,
        }),
      })

      if (!res.ok) throw new Error('Registration failed')
      trackConversion('Lead', {
        source: isWaitlist ? 'events_waitlist' : 'events_registration',
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="space-y-16">
      {/* Hero + Registration Split */}
      <section className="relative overflow-hidden rounded-3xl bg-navy-deep p-6 text-white shadow-xl sm:p-10 lg:p-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)' }}
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              {featuredEvent.eyebrow}
            </div>

            <h1 className="mt-5 font-display text-[clamp(28px,4.5vw,46px)] font-black leading-[1.1] tracking-tight text-white">
              {featuredEvent.title}
            </h1>

            <p className="mt-4 font-sans text-base leading-relaxed text-white/80 sm:text-lg">
              {featuredEvent.subtitle}
            </p>

            {/* Event Meta Pills */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Calendar className="h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">Date</p>
                  <p className="font-sans text-sm font-semibold text-white">{featuredEvent.dateLabel}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Clock className="h-4 w-4 shrink-0 text-royal-blue-soft" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">Duration</p>
                  <p className="font-sans text-sm font-semibold text-white">{featuredEvent.timeLabel}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Video className="h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">Format</p>
                  <p className="font-sans text-sm font-semibold text-white">{featuredEvent.platform}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Users className="h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">Access</p>
                  <p className="font-sans text-sm font-semibold text-white">{featuredEvent.priceLabel}</p>
                </div>
              </div>
            </div>

            {/* Host Badge */}
            <div className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-6">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold/50">
                <Image src="/founder.jpg" alt="Marvellous Adepoju" fill className="object-cover" />
              </div>
              <div>
                <p className="font-sans text-sm font-bold text-white">
                  Hosted live by Marvellous Adepoju
                </p>
                <p className="font-sans text-xs text-white/65">
                  Software Developer, System Architect &amp; Founder · Marvel Develops
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white p-6 text-navy-deep shadow-xl sm:p-7">
              {status === 'success' ? (
                <div className="py-4 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-navy-deep">
                    {isWaitlist ? "You're on the Priority List!" : 'Your Seat Is Reserved!'}
                  </h2>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted">
                    We&apos;ve saved your spot under{' '}
                    <strong className="text-navy-deep">{email}</strong>. You&apos;ll be the first to
                    get the join link and session notes.
                  </p>

                  <div className="mt-6 space-y-3">
                    <a
                      href={vipWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversion('Contact', { source: 'events_whatsapp_reminder' })}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-sans text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1fb857]"
                    >
                      <Bell className="h-4 w-4" />
                      Get 1-Tap WhatsApp Reminder
                    </a>
                    <Link
                      href="/checklist"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-[#F8FAFC] px-5 py-2.5 font-sans text-xs font-semibold text-navy-deep hover:border-royal-blue"
                    >
                      Grab Free 15-Point Audit Checklist While You Wait
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal-blue">
                    {isWaitlist ? 'Early Priority Waitlist' : 'Free Live Registration'}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-navy-deep sm:text-2xl">
                    {isWaitlist ? 'Get Notified First When the Date Drops' : 'Reserve Your Free Seat'}
                  </h2>
                  <p className="mt-1 font-sans text-xs text-text-muted">
                    {featuredEvent.seatsLabel}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-border bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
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
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-border bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                        WhatsApp Number (for 1-hour reminder)
                      </label>
                      <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl border border-border bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                        Your Business / Role (optional)
                      </label>
                      <input
                        type="text"
                        value={roleOrBusiness}
                        onChange={(e) => setRoleOrBusiness(e.target.value)}
                        placeholder="e.g. Logistics Founder, Realtor, Creator"
                        className="w-full rounded-xl border border-border bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-sans text-xs font-semibold text-navy-deep">
                        What do you want me to demo live? (optional)
                      </label>
                      <input
                        type="text"
                        value={topicQuestion}
                        onChange={(e) => setTopicQuestion(e.target.value)}
                        placeholder="e.g. WhatsApp order automation, invoicing..."
                        className="w-full rounded-xl border border-border bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-sm focus:border-royal-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    {status === 'error' && (
                      <p className="font-sans text-xs text-rose-600">
                        Something went wrong — please try again in a moment.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-5 py-3.5 font-sans text-sm font-bold text-white shadow-md transition-colors hover:bg-royal-blue-dark disabled:opacity-60"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving your spot...
                        </>
                      ) : (
                        <>
                          <span>{isWaitlist ? 'Join Priority Waitlist (Free)' : 'Reserve My Free Seat'}</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 pt-1 font-sans text-[11px] text-text-muted">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>100% free session. Zero spam, unsubscribe anytime.</span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Live */}
      <section>
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-royal-blue">
            Session Agenda
          </p>
          <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-navy-deep sm:text-3xl">
            What we&apos;ll cover live (zero fluff, real screens).
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredEvent.topics.map((topic, idx) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-royal-blue/10 font-mono text-sm font-bold text-royal-blue">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy-deep">{topic.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who Should Attend + Direct Links */}
      <section className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
              Who Should Join
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep sm:text-3xl">
              Built for action-takers who want practical results.
            </h2>
            <ul className="mt-5 space-y-3.5">
              {featuredEvent.whoIsThisFor.map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-sm text-text-dark sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-royal-blue/15 bg-[#F8FAFC] p-6 lg:col-span-5">
            <p className="font-display text-lg font-bold text-navy-deep">
              Don&apos;t want to wait for the live workshop?
            </p>
            <p className="mt-2 font-sans text-sm text-text-muted">
              If you already have a software or automation bottleneck you want fixed this month, you
              can book a free 15-minute consultation or try our interactive audit right now.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/start"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-deep px-5 py-2.5 font-sans text-xs font-bold text-white transition-colors hover:bg-royal-blue"
              >
                Book a Free 15-Min Call
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 font-sans text-xs font-semibold text-navy-deep hover:border-royal-blue"
              >
                Read Our 10 Business Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
