'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Lock,
  Copy,
  Check,
  Loader2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import type { GraderCheck } from '@/app/api/tools/website-grader/route'

interface GraderResult {
  url: string
  domain: string
  score: number
  grade: string
  responseMs: number
  summaryTitle: string
  summaryDescription: string
  checks: GraderCheck[]
  generatedLlmsTxt: string
  generatedSchemaJsonLd: string
}

export function WebsiteGraderClient() {
  const [urlInput, setUrlInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<GraderResult | null>(null)

  // Partial email gate for custom llms.txt + JSON-LD + Top Fixes
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [unlockError, setUnlockError] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const runScan = async (targetUrl?: string) => {
    const query = (targetUrl ?? urlInput).trim()
    if (!query) {
      setError('Enter a website URL (e.g. yourbusiness.com).')
      return
    }
    setUrlInput(query)
    setError(null)
    setLoading(true)
    setUnlocked(false)

    try {
      const res = await fetch('/api/tools/website-grader', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: query }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(json.error || 'Could not scan that website.')
        setResult(null)
      } else {
        setResult(json as GraderResult)
      }
    } catch {
      setError('Network error—please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!result) return
    setUnlockError(null)
    if (!leadEmail.trim()) {
      setUnlockError('Please enter your email address.')
      return
    }
    setUnlocking(true)
    try {
      const failedLabels = result.checks
        .filter((c) => c.status !== 'pass')
        .map((c) => `${c.label} (${c.status})`)
        .join(', ')

      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim() || 'Website Owner',
          email: leadEmail.trim(),
          tool: 'Website SEO & AI-Search Grader',
          note: `Scanned URL: ${result.url}\nScore: ${result.score}/100 (${result.grade})\nIssues: ${failedLabels || 'None'}`,
          honeypot,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setUnlockError(json.error || 'Could not unlock right now.')
      } else {
        setUnlocked(true)
      }
    } catch {
      setUnlockError('Network error—please try again.')
    } finally {
      setUnlocking(false)
    }
  }

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-10">
      {/* URL Scan Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          runScan()
        }}
        className="rounded-3xl border border-border bg-white p-5 sm:p-7 shadow-sm space-y-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://yourbusiness.com"
              className="w-full rounded-2xl border-2 border-border bg-gray-white py-3.5 pl-12 pr-4 font-sans text-base text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-royal-blue px-7 py-3.5 font-sans text-base font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-dark disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Scanning...
              </>
            ) : (
              'Grade Website'
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-text-mid">
          <span>Try an example:</span>
          <button
            type="button"
            onClick={() => runScan('https://marveldevelops.com')}
            className="rounded-full border border-border bg-gray-white px-3 py-1 font-mono font-semibold text-navy-deep hover:border-royal-blue hover:text-royal-blue"
          >
            marveldevelops.com
          </button>
          <button
            type="button"
            onClick={() => runScan('https://brandsor.xyz')}
            className="rounded-full border border-border bg-gray-white px-3 py-1 font-mono font-semibold text-navy-deep hover:border-royal-blue hover:text-royal-blue"
          >
            brandsor.xyz
          </button>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </form>

      {/* Live Scan Results */}
      {result && (
        <div className="space-y-8">
          {/* Score Overview Card */}
          <div className="rounded-3xl bg-navy-deep p-7 sm:p-9 text-white grid gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-4 flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-3xl border-2 border-gold/50 bg-white/10">
                <span className="font-display text-4xl font-black tabular-nums text-white">
                  {result.score}
                </span>
                <span className="font-mono text-[11px] text-white/65">/ 100</span>
              </div>
              <div className="space-y-1">
                <span
                  className={`inline-block rounded-full px-3 py-1 font-mono text-xs font-bold ${
                    result.score >= 85
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : result.score >= 60
                      ? 'bg-gold/25 text-gold'
                      : 'bg-red-500/25 text-red-300'
                  }`}
                >
                  {result.grade}
                </span>
                <p className="font-mono text-xs text-white/60">{result.responseMs}ms TTFB</p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-1.5">
              <p className="font-mono text-xs text-gold">{result.domain}</p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {result.summaryTitle}
              </h2>
              <p className="font-sans text-sm text-white/75 line-clamp-2">
                {result.summaryDescription}
              </p>
            </div>
          </div>

          {/* 10 Live Technical Checks */}
          <div className="grid gap-4 md:grid-cols-2">
            {result.checks.map((c) => {
              const Icon =
                c.status === 'pass'
                  ? CheckCircle2
                  : c.status === 'warn'
                  ? AlertTriangle
                  : XCircle
              const colorClass =
                c.status === 'pass'
                  ? 'text-emerald-600'
                  : c.status === 'warn'
                  ? 'text-amber-600'
                  : 'text-red-600'

              return (
                <div
                  key={c.id}
                  className="rounded-2xl border border-border bg-white p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Icon className={`h-5 w-5 shrink-0 ${colorClass}`} />
                      <h3 className="font-display text-base font-bold text-navy-deep">{c.label}</h3>
                    </div>
                    <span className="font-mono text-xs font-bold text-text-mid shrink-0">
                      {c.points}/{c.maxPoints}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-text-mid leading-relaxed">{c.detail}</p>
                  {c.status !== 'pass' && (
                    <p className="rounded-xl bg-gray-white px-3 py-2 font-sans text-xs text-navy-deep">
                      <strong>Fix:</strong> {c.fix}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {/* Partial Email Gate: Custom Copy-Paste llms.txt & Schema JSON-LD */}
          <div className="rounded-3xl border border-border bg-white p-7 sm:p-9 shadow-sm space-y-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue-soft px-3 py-1 font-mono text-xs font-bold text-royal-blue">
                <Sparkles className="h-3.5 w-3.5" />
                Customized for {result.domain}
              </span>
              <h2 className="font-display text-2xl font-black text-navy-deep">
                Unlock Your Ready-to-Paste <code>llms.txt</code> &amp; Schema JSON-LD
              </h2>
              <p className="font-sans text-sm text-text-mid">
                Enter your email to instantly unlock copy-paste AI-search files pre-filled for{' '}
                <strong>{result.domain}</strong> right here on screen.
              </p>
            </div>

            {unlocked ? (
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-2xl border border-border bg-gray-white p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-navy-deep">
                      public/llms.txt
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('llms', result.generatedLlmsTxt)}
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-border px-3 py-1 text-xs font-bold text-navy-deep"
                    >
                      {copiedKey === 'llms' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedKey === 'llms' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-xl bg-navy-deep p-3.5 font-mono text-xs text-slate-200 leading-relaxed">
                    {result.generatedLlmsTxt}
                  </pre>
                </div>

                <div className="rounded-2xl border border-border bg-gray-white p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-navy-deep">
                      Schema.org JSON-LD
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('schema', result.generatedSchemaJsonLd)}
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-border px-3 py-1 text-xs font-bold text-navy-deep"
                    >
                      {copiedKey === 'schema' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedKey === 'schema' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-xl bg-navy-deep p-3.5 font-mono text-xs text-slate-200 leading-relaxed">
                    {result.generatedSchemaJsonLd}
                  </pre>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleUnlock}
                className="rounded-2xl bg-navy-deep p-6 text-white flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  name="hp_grade"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="First Name"
                  className="sm:w-44 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Your Email *"
                  className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={unlocking}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-sm font-bold text-navy-deep hover:bg-gold-light disabled:opacity-60"
                >
                  <Lock className="h-4 w-4" />
                  {unlocking ? 'Unlocking...' : 'Unlock Starter Files'}
                </button>
                {unlockError && <p className="text-xs text-red-400">{unlockError}</p>}
              </form>
            )}

            <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-sans text-sm text-text-mid">
                Want me to fix these issues or rebuild your site for sub-second speed and AI search?
              </p>
              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center gap-1.5 font-sans text-sm font-bold text-royal-blue hover:underline"
              >
                Book a Quick Chat With Marvellous
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
