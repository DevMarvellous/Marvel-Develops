'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Download, Lock, Sparkles, ArrowUpRight } from 'lucide-react'
import type { FreeGiftItem } from '@/lib/free-gifts-data'

export function FreeGiftGateClient({ gift }: { gift: FreeGiftItem }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const triggerDownload = () => {
    const a = document.createElement('a')
    a.href = gift.downloadUrl
    a.download = gift.downloadFilename
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!email.trim()) {
      setError('Please enter your email address to unlock the download.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Subscriber',
          email: email.trim(),
          tool: `Free Gift: ${gift.title} (${gift.dmKeyword})`,
          note: `Downloaded ${gift.downloadFilename}`,
          honeypot,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(json.error || 'Could not unlock right now. Please try again.')
      } else {
        setUnlocked(true)
        triggerDownload()
      }
    } catch {
      setError('Network error—please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Left Preview of What's Inside */}
      <div className="lg:col-span-7 rounded-3xl border border-border bg-white p-7 sm:p-9 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue-soft px-3 py-1 font-mono text-xs font-bold text-royal-blue">
            <Sparkles className="h-3.5 w-3.5" />
            {gift.badge}
          </span>
          <span className="rounded-full border border-border bg-gray-white px-3 py-1 font-mono text-xs font-semibold text-text-mid">
            {gift.formatLabel} · {gift.readTime}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-navy-deep leading-tight">
            {gift.title}
          </h1>
          <p className="font-sans text-base text-text-mid leading-relaxed">
            {gift.shortDescription}
          </p>
        </div>

        <div className="border-t border-border pt-5 space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-text-muted">
            What You Get Inside
          </p>
          <ul className="space-y-3">
            {gift.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-navy-deep">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Instant Email-Gated Download Box */}
      <div className="lg:col-span-5 rounded-3xl bg-navy-deep p-7 sm:p-8 text-white shadow-xl space-y-5">
        {unlocked ? (
          <div className="space-y-5">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-black text-white">
                Unlocked—Your Download Started!
              </h2>
              <p className="font-sans text-sm text-white/75 leading-relaxed">
                If it didn&apos;t save automatically, tap the direct download button below.
              </p>
            </div>

            <a
              href={gift.downloadUrl}
              download={gift.downloadFilename}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-sans text-sm font-bold text-navy-deep hover:bg-gold-light"
            >
              <Download className="h-4 w-4" />
              Download {gift.downloadFilename}
            </a>

            <div className="border-t border-white/15 pt-4 space-y-2.5">
              <p className="font-sans text-xs text-white/75 leading-relaxed">{gift.ctaNote}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://x.com/marveldevelops_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-gold hover:text-white"
                >
                  Follow @marveldevelops_ on X
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://marveldevelops.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/85 hover:text-white"
                >
                  Weekly Substack
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/80 hover:text-white"
                >
                  Work With Marvellous
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-gold">
                <Lock className="h-3.5 w-3.5" />
                Free Instant On-Site Download
              </span>
              <h2 className="font-display text-2xl font-black text-white">
                Where should I send updates?
              </h2>
              <p className="font-sans text-xs sm:text-sm text-white/70">
                Enter your email below and your file downloads immediately right here—no spam,
                unsubscribe anytime.
              </p>
            </div>

            <input
              type="text"
              name="hp_gift"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="First Name"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Best Email *"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
              />
            </div>

            {error && <p className="text-xs font-medium text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-sans text-sm font-bold text-navy-deep shadow-sm hover:bg-gold-light disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {submitting ? 'Unlocking Download...' : 'Unlock & Download Free Now'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
