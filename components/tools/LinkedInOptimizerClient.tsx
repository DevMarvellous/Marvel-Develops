'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Sparkles,
  Upload,
  FileText,
  Loader2,
  Lock,
  Copy,
  Check,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'
import type { LinkedInOptimizerResult } from '@/app/api/tools/linkedin-optimizer/route'

type InputMode = 'paste' | 'pdf'

export function LinkedInOptimizerClient() {
  const [mode, setMode] = useState<InputMode>('paste')
  const [headline, setHeadline] = useState('')
  const [about, setAbout] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [goal, setGoal] = useState('Win inbound clients')

  const [pdfFileName, setPdfFileName] = useState<string | null>(null)
  const [pdfBase64, setPdfBase64] = useState<string | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<LinkedInOptimizerResult | null>(null)

  // Partial email gate
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [unlockError, setUnlockError] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handlePdfSelect = (file: File | null) => {
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setError('PDF must be under 2 MB. Export directly via LinkedIn Profile -> More -> Save to PDF.')
      return
    }
    setError(null)
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : ''
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl
      setPdfBase64(base64)
      setPdfFileName(file.name)
    }
    reader.readAsDataURL(file)
  }

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (mode === 'pdf' && !pdfBase64) {
      setError('Please upload your LinkedIn Save-to-PDF file first.')
      return
    }
    if (mode === 'paste' && !headline.trim() && !about.trim()) {
      setError('Paste at least your current Headline or About section.')
      return
    }

    setLoading(true)
    setUnlocked(false)

    try {
      const res = await fetch('/api/tools/linkedin-optimizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          headline: mode === 'paste' ? headline : '',
          about: mode === 'paste' ? about : '',
          pdfBase64: mode === 'pdf' ? pdfBase64 : undefined,
          targetAudience,
          goal,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(json.error || 'Could not optimize profile right now.')
        setResult(null)
      } else {
        setResult(json as LinkedInOptimizerResult)
      }
    } catch {
      setError('Network error—please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setUnlockError(null)
    if (!leadEmail.trim()) {
      setUnlockError('Please enter your email address.')
      return
    }
    setUnlocking(true)
    try {
      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim() || 'LinkedIn Member',
          email: leadEmail.trim(),
          tool: 'AI LinkedIn Profile Optimizer',
          note: `Goal: ${goal} | Score: ${result?.overallScore ?? 'N/A'}/100 | Audience: ${targetAudience || 'General'}`,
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
      {/* Input Card */}
      <form
        onSubmit={handleAnalyze}
        className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-border bg-gray-white p-1">
            <button
              type="button"
              onClick={() => setMode('paste')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-bold transition-colors ${
                mode === 'paste' ? 'bg-navy-deep text-white' : 'text-text-mid hover:text-navy-deep'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Paste Headline &amp; About
            </button>
            <button
              type="button"
              onClick={() => setMode('pdf')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-bold transition-colors ${
                mode === 'pdf' ? 'bg-navy-deep text-white' : 'text-text-mid hover:text-navy-deep'
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              Upload LinkedIn PDF (2-Click Export)
            </button>
          </div>
        </div>

        {mode === 'paste' ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-navy-deep">Current Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Software Developer | Helping businesses build websites & AI automations"
                className="w-full rounded-2xl border border-border bg-gray-white px-4 py-3 text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-navy-deep">Current About Section</label>
              <textarea
                rows={5}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder="Paste your LinkedIn About bio here..."
                className="w-full rounded-2xl border border-border bg-gray-white px-4 py-3 text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-royal-blue/30 bg-royal-blue-soft/45 p-7 text-center hover:border-royal-blue">
              <Upload className="h-7 w-7 text-royal-blue" />
              <span className="font-sans text-sm font-bold text-navy-deep">
                {pdfFileName ? `Selected: ${pdfFileName}` : 'Upload LinkedIn "Save to PDF" File'}
              </span>
              <span className="font-sans text-xs text-text-mid">
                On LinkedIn: open your profile → click <strong>More</strong> (or Resources) →{' '}
                <strong>Save to PDF</strong> (max 2 MB)
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => handlePdfSelect(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-navy-deep">
              Who Do You Want to Attract?
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Small business owners, UK e-commerce founders, SaaS CEOs"
              className="w-full rounded-xl border border-border bg-gray-white px-3.5 py-2.5 text-sm text-navy-deep focus:border-royal-blue focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-navy-deep">Primary Goal</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-xl border border-border bg-gray-white px-3.5 py-2.5 text-sm font-semibold text-navy-deep focus:border-royal-blue focus:bg-white focus:outline-none"
            >
              <option value="Win inbound clients">Win inbound clients</option>
              <option value="Book sales calls & demos">Book sales calls &amp; demos</option>
              <option value="Land senior job offers">Land senior job offers</option>
              <option value="Grow personal brand authority">Grow personal brand authority</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 font-sans text-sm sm:text-base font-bold text-white shadow-sm hover:bg-royal-blue-dark disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Grading Profile...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Grade &amp; Optimize My Profile
            </>
          )}
        </button>
      </form>

      {/* AI Results */}
      {result && (
        <div className="space-y-8">
          {/* Score + Sub-Scores */}
          <div className="rounded-3xl bg-navy-deep p-7 sm:p-9 text-white space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-3xl border-2 border-gold/50 bg-white/10">
                <span className="font-display text-4xl font-black tabular-nums">
                  {result.overallScore}
                </span>
                <span className="font-mono text-[11px] text-white/65">/ 100</span>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-gold uppercase">
                  Profile Conversion Verdict
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {result.verdict}
                </p>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Headline Hook', data: result.subScores.headlineHook },
                { label: 'Buyer Clarity', data: result.subScores.buyerClarity },
                { label: 'Keyword SEO', data: result.subScores.keywordSeo },
                { label: 'Call-to-Action', data: result.subScores.callToAction },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/12 bg-white/5 p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-white/70">{s.label}</span>
                    <span className="font-mono text-sm font-bold text-gold">{s.data.score}/100</span>
                  </div>
                  <p className="font-sans text-xs text-white/80 leading-relaxed">{s.data.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ungated Preview: Top 3 Quick Wins + Headline #1 */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-extrabold text-navy-deep">
                Top 3 Quick Wins
              </h2>
              <ul className="space-y-3">
                {result.quickWins.map((win) => (
                  <li key={win} className="flex items-start gap-2.5 text-sm text-text-mid">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{win}</span>
                  </li>
                ))}
              </ul>
            </div>

            {result.headlineRewrites?.[0] && (
              <div className="rounded-3xl border border-royal-blue/25 bg-white p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-royal-blue-soft px-3 py-1 font-mono text-xs font-bold text-royal-blue">
                    Free Preview · {result.headlineRewrites[0].angle}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('h0', result.headlineRewrites[0].text)}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-bold text-navy-deep"
                  >
                    {copiedKey === 'h0' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === 'h0' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <h2 className="font-display text-lg font-extrabold text-navy-deep">
                  Rewritten Headline #1
                </h2>
                <p className="rounded-2xl bg-gray-white p-4 font-sans text-base font-semibold text-navy-deep leading-relaxed">
                  {result.headlineRewrites[0].text}
                </p>
              </div>
            )}
          </div>

          {/* Partial Email Gate: Headlines #2-3, Full About Rewrite & Featured Ideas */}
          <div className="rounded-3xl border border-border bg-white p-7 sm:p-9 shadow-sm space-y-6">
            {unlocked ? (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {result.headlineRewrites.slice(1).map((h, i) => (
                    <div
                      key={h.angle}
                      className="rounded-2xl border border-border bg-gray-white p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-royal-blue">
                          Option #{i + 2} · {h.angle}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(`h${i + 1}`, h.text)}
                          className="inline-flex items-center gap-1 rounded-full bg-white border border-border px-3 py-1 text-xs font-bold text-navy-deep"
                        >
                          {copiedKey === `h${i + 1}` ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedKey === `h${i + 1}` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="font-sans text-sm font-semibold text-navy-deep leading-relaxed">
                        {h.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-border bg-gray-white p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-extrabold text-navy-deep">
                      Full Rewritten About Section
                    </h3>
                    <button
                      type="button"
                      onClick={() => copyText('about', result.aboutRewrite)}
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-border px-3 py-1 text-xs font-bold text-navy-deep"
                    >
                      {copiedKey === 'about' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedKey === 'about' ? 'Copied' : 'Copy Bio'}
                    </button>
                  </div>
                  <p className="whitespace-pre-line font-sans text-sm text-navy-deep leading-relaxed">
                    {result.aboutRewrite}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-extrabold text-navy-deep">
                    3 High-Converting Featured Section Ideas
                  </h3>
                  <div className="grid gap-3 md:grid-cols-3">
                    {result.featuredIdeas.map((idea, idx) => (
                      <div
                        key={idea}
                        className="rounded-2xl border border-border bg-gray-white p-4 text-sm text-navy-deep"
                      >
                        <span className="font-mono text-xs font-bold text-royal-blue">
                          Card 0{idx + 1}
                        </span>
                        <p className="mt-1 leading-relaxed">{idea}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/30 px-3 py-1 font-mono text-xs font-bold text-amber-800">
                    <Lock className="h-3.5 w-3.5" />
                    Unlock Full Rewrite Pack
                  </span>
                  <h2 className="font-display text-2xl font-black text-navy-deep">
                    Get Headlines #2 &amp; #3, Your Full Rewritten About Bio &amp; Featured Ideas
                  </h2>
                  <p className="font-sans text-sm text-text-mid">
                    Enter your name and email to unlock your complete rewrite right here on screen—no
                    waiting.
                  </p>
                </div>

                <form
                  onSubmit={handleUnlock}
                  className="rounded-2xl bg-navy-deep p-6 text-white flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input
                    type="text"
                    name="hp_li"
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
                    {unlocking ? 'Unlocking...' : 'Unlock Full Rewrite'}
                  </button>
                  {unlockError && <p className="text-xs text-red-400">{unlockError}</p>}
                </form>
              </div>
            )}

            <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-sans text-sm text-text-mid">
                A sharp LinkedIn profile earns profile clicks—a fast conversion website turns those
                clicks into booked calls.
              </p>
              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center gap-1.5 font-sans text-sm font-bold text-royal-blue hover:underline"
              >
                Build Yours With Marvellous
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
