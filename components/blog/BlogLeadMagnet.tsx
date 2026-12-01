'use client'

import { useState } from 'react'
import { Sparkles, ArrowRight, CheckCircle2, Loader2, Download, ShieldCheck, FileText } from 'lucide-react'
import { trackConversion } from '@/lib/analytics'

interface BlogLeadMagnetProps {
  variant?: 'inline' | 'card'
}

export function BlogLeadMagnet({ variant = 'card' }: BlogLeadMagnetProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim()) return

    setStatus('loading')
    setErrorMessage('')

    try {
      const res = await fetch('/api/lead-magnet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          honeypot,
        }),
      })

      const json = await res.json()
      if (res.ok && json.ok) {
        trackConversion('Lead', { source: 'blog_audit_checklist' })
        setStatus('success')
      } else {
        setStatus('error')
        setErrorMessage(json.error || 'Unable to submit. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please try again.')
    }
  }

  return (
    <aside
      aria-label="Free Resource: 2026 Business Systems & Automation Audit Checklist"
      className={`relative overflow-hidden rounded-3xl border border-royal-blue/30 bg-gradient-to-br from-navy-deep via-navy to-navy-deep p-7 text-white shadow-xl md:p-10 ${
        variant === 'inline' ? 'my-12' : 'my-14'
      }`}
    >
      {/* Background glow ambient */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.3) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        {status === 'success' ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
              Your Checklist Is on Its Way!
            </h3>
            <p className="mx-auto mt-3 max-w-lg font-sans text-sm leading-relaxed text-text-white-muted md:text-base">
              We just sent a copy of <strong>The 2026 Business Systems &amp; Automation Audit Checklist</strong> directly to <span className="text-white font-semibold">{email}</span>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/checklist"
                className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-3 font-sans text-sm font-semibold text-white transition-all hover:bg-royal-blue-dark shadow-md"
              >
                <span>Open &amp; Print Your Audit Checklist</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://marveldevelops.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 font-sans text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                <span>Join Us on Substack</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                Free Resource for Business Owners
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-[32px] leading-tight">
                The 2026 Business Systems &amp; Automation Audit Checklist
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-text-white-muted md:text-base">
                Discover the exact tasks draining your team&apos;s hours each week and get our step-by-step roadmap to automate inquiries, invoices, and tracking in 30 days.
              </p>

              <ul className="mt-5 space-y-2.5 font-sans text-xs text-text-white-muted md:text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                  <span><strong>15-Point Operations Audit</strong>: Score your business&apos;s manual bottleneck areas</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                  <span><strong>6-Week Software MVP Scope Sheet</strong>: Know what to cut before paying developers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                  <span><strong>Zero-Code Blueprints</strong>: Connecting WhatsApp, forms &amp; Google Sheets</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-mono text-gold uppercase tracking-wider">
                  <FileText className="h-4 w-4 text-gold" />
                  <span>Instant Access + PDF</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_url_check">Leave empty</label>
                    <input
                      type="text"
                      id="website_url_check"
                      name="website_url_check"
                      tabIndex={-1}
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="lead-name" className="sr-only">Your Name</label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 font-sans text-sm text-white placeholder-white/50 transition-all focus:border-royal-blue focus:bg-white/15 focus:outline-none focus:ring-1 focus:ring-royal-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="lead-email" className="sr-only">Your Email Address</label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      placeholder="Your Work Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 font-sans text-sm text-white placeholder-white/50 transition-all focus:border-royal-blue focus:bg-white/15 focus:outline-none focus:ring-1 focus:ring-royal-blue"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="font-sans text-xs text-rose-400">{errorMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal-blue px-5 py-3.5 font-sans text-sm font-bold text-white transition-all hover:bg-royal-blue-dark active:scale-[0.99] disabled:opacity-70 shadow-lg"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Preparing Checklist...</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span>Get Free Audit Checklist</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-text-white-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>100% Free. Instant checklist access.</span>
                  </div>
                  <p className="pt-1 text-center font-sans text-xs text-text-white-muted">
                    Prefer weekly essays?{' '}
                    <a
                      href="https://marveldevelops.substack.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-gold underline-offset-2 hover:underline"
                    >
                      Read on Substack &rarr;
                    </a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
