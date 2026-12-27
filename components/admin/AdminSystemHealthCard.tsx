'use client'

import { useState } from 'react'
import {
  Activity,
  Bot,
  Mail,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Loader2,
  AlertTriangle,
} from 'lucide-react'
import type { EmailConfigStatus } from '@/lib/server/email'

export interface InitialSystemHealth {
  groq: {
    configured: boolean
    model: string
  }
  gemini: {
    configured: boolean
    model: string
  }
  email: EmailConfigStatus
  metaPixelConfigured: boolean
}

export function AdminSystemHealthCard({ initialHealth }: { initialHealth: InitialSystemHealth }) {
  const [testingGroq, setTestingGroq] = useState(false)
  const [testingGemini, setTestingGemini] = useState(false)
  const [testingEmail, setTestingEmail] = useState(false)
  const [groqResult, setGroqResult] = useState<{ ok: boolean; message: string } | null>(null)
  const [geminiResult, setGeminiResult] = useState<{ ok: boolean; message: string } | null>(null)
  const [emailResult, setEmailResult] = useState<{ ok: boolean; message: string } | null>(null)

  const handleTest = async (action: 'test-groq' | 'test-gemini' | 'test-email') => {
    const setBusy =
      action === 'test-groq'
        ? setTestingGroq
        : action === 'test-gemini'
        ? setTestingGemini
        : setTestingEmail
    const setResult =
      action === 'test-groq'
        ? setGroqResult
        : action === 'test-gemini'
        ? setGeminiResult
        : setEmailResult

    setBusy(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/health', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      const data = await res.json().catch(() => ({}))
      setResult({
        ok: Boolean(res.ok && data.ok),
        message: data.message || data.error || 'Health check failed.',
      })
    } catch {
      setResult({
        ok: false,
        message: 'Network error while reaching /api/admin/health.',
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-royal-blue/10 px-3 py-1 font-mono text-[11px] font-semibold text-royal-blue">
            <Activity className="h-3.5 w-3.5" />
            Live Diagnostics · AI, Email &amp; Ads
          </div>
          <h2 className="font-display text-xl font-bold text-navy-deep">
            System Health Check
          </h2>
          <p className="font-sans text-sm text-text-muted">
            Verify your Groq AI (Primary), Gemini (Fallback), Resend delivery, and Meta Pixel status in one click.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleTest('test-groq')}
            disabled={testingGroq}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-deep px-4 py-2.5 font-sans text-xs font-bold text-white shadow-xs transition-colors hover:bg-royal-blue disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            {testingGroq ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Testing Groq...
              </>
            ) : (
              <>
                <Bot className="h-4 w-4" />
                Test Groq AI
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTest('test-gemini')}
            disabled={testingGemini}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 font-sans text-xs font-bold text-navy-deep shadow-xs transition-colors hover:border-royal-blue hover:text-royal-blue disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            {testingGemini ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Testing Gemini...
              </>
            ) : (
              <>
                <Bot className="h-4 w-4" />
                Test Gemini
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTest('test-email')}
            disabled={testingEmail}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-royal-blue bg-royal-blue px-4 py-2.5 font-sans text-xs font-bold text-white shadow-xs transition-colors hover:bg-royal-blue-dark disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            {testingEmail ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Test...
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" />
                Send Test Email
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3 Status Tiles */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {/* AI Engine: Groq Primary + Gemini Fallback */}
        <div className="rounded-xl border border-border bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-deep">
              <Bot className="h-4 w-4 text-royal-blue" />
              AI Engine (Groq Primary)
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                initialHealth.groq.configured
                  ? 'bg-emerald-100 text-emerald-800'
                  : initialHealth.gemini.configured
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {initialHealth.groq.configured
                ? 'Groq Active'
                : initialHealth.gemini.configured
                ? 'Gemini Only'
                : 'Missing Keys'}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-text-mid">
            Primary: Groq ({initialHealth.groq.model})
          </p>
          <p className="mt-1 font-mono text-[11px] text-text-muted">
            Fallback: Gemini ({initialHealth.gemini.configured ? initialHealth.gemini.model : 'not set'})
          </p>
        </div>

        {/* Resend / Email */}
        <div className="rounded-xl border border-border bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-deep">
              <Mail className="h-4 w-4 text-royal-blue" />
              Email Delivery
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                initialHealth.email.resendConfigured
                  ? 'bg-emerald-100 text-emerald-800'
                  : initialHealth.email.brevoConfigured
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {initialHealth.email.resendConfigured
                ? 'Resend Active'
                : initialHealth.email.brevoConfigured
                ? 'Brevo Fallback'
                : 'Not Configured'}
            </span>
          </div>
          <p className="mt-2 break-all font-mono text-[11px] text-text-mid">
            From: {initialHealth.email.fromEmail}
          </p>
          <p className="mt-1 break-all font-mono text-[11px] text-text-muted">
            Admin Inbox: {initialHealth.email.notificationTo}
          </p>
          {initialHealth.email.usingSandboxFrom && (
            <p className="mt-2 inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 font-sans text-[11px] font-semibold text-amber-900">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              Sandbox sender cannot email visitors. Set EMAIL_FROM to marvel@marveldevelops.com.
            </p>
          )}
        </div>

        {/* Meta Pixel */}
        <div className="rounded-xl border border-border bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-deep">
              <BarChart3 className="h-4 w-4 text-royal-blue" />
              Meta Pixel (/start)
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                initialHealth.metaPixelConfigured
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {initialHealth.metaPixelConfigured ? 'Configured' : 'Optional (Not Set)'}
            </span>
          </div>
          <p className="mt-2 font-sans text-xs text-text-mid">
            Tracks PageView, Lead &amp; Contact once{' '}
            <code className="font-mono text-navy-deep">NEXT_PUBLIC_META_PIXEL_ID</code> is added.
          </p>
          <p className="mt-1 font-mono text-[11px] text-text-muted">
            Zero KB overhead while unset.
          </p>
        </div>
      </div>

      {/* Inline Diagnostic Outputs */}
      {(groqResult || geminiResult || emailResult) && (
        <div className="mt-4 space-y-2.5">
          {groqResult && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 font-sans text-sm ${
                groqResult.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {groqResult.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <div>
                <strong className="font-semibold">Groq Check: </strong>
                <span>{groqResult.message}</span>
              </div>
            </div>
          )}
          {geminiResult && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 font-sans text-sm ${
                geminiResult.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {geminiResult.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <div>
                <strong className="font-semibold">Gemini Check: </strong>
                <span>{geminiResult.message}</span>
              </div>
            </div>
          )}

          {emailResult && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 font-sans text-sm ${
                emailResult.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {emailResult.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <div>
                <strong className="font-semibold">Email Check: </strong>
                <span>{emailResult.message}</span>
              </div>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 rounded-xl border border-border/70 bg-[#F8FAFC] px-3.5 py-2.5 font-sans text-xs text-text-muted">
        <strong className="text-navy-deep">Vercel sync reminder:</strong> After testing locally with{' '}
        <code className="font-mono text-navy-deep">.env.local</code>, update{' '}
        <code className="font-mono text-navy-deep">GEMINI_API_KEY</code>,{' '}
        <code className="font-mono text-navy-deep">RESEND_API_KEY</code>, and{' '}
        <code className="font-mono text-navy-deep">EMAIL_FROM</code> inside{' '}
        <span className="font-medium text-navy-deep">Vercel → Settings → Environment Variables</span> and redeploy.
      </p>
    </section>
  )
}
