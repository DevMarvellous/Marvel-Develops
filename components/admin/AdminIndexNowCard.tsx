'use client'

import { useState } from 'react'
import { Globe, Send, CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react'

interface AdminIndexNowCardProps {
  keyLocation: string
  urlCount: number
}

export function AdminIndexNowCard({ keyLocation, urlCount }: AdminIndexNowCardProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handlePing = async () => {
    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/admin/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      })
      const data = await res.json()

      if (res.ok && data.ok) {
        setStatus('success')
        setMessage(data.message || `Submitted ${data.submittedCount} URLs to IndexNow.`)
      } else {
        setStatus('error')
        setMessage(data.message || data.error || 'Submission failed. Make sure the site is live with the key file deployed.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error while contacting IndexNow.')
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
            <Globe className="h-3.5 w-3.5" />
            Bing &amp; Search Engine SEO · IndexNow
          </div>
          <h2 className="font-display text-xl font-bold text-navy-deep">
            Instant Search Indexing (Bing, Copilot &amp; ChatGPT Search)
          </h2>
          <p className="font-sans text-sm text-text-muted">
            Notify Bing and IndexNow partners whenever you publish or update pages —{' '}
            <strong className="text-navy-deep">{urlCount} live URLs</strong> ready to ping.
          </p>
          <p className="break-all font-mono text-xs text-text-muted">
            Key verification file:{' '}
            <a
              href={keyLocation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-wrap items-center gap-1 break-all text-royal-blue hover:underline"
            >
              {keyLocation}
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </p>
        </div>

        <button
          type="button"
          onClick={handlePing}
          disabled={status === 'loading'}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-royal-blue px-5 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-all hover:bg-royal-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Pinging IndexNow...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Ping Bing / IndexNow Now
            </>
          )}
        </button>
      </div>

      {message && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 font-sans text-sm ${
            status === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {status === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          )}
          <span>{message}</span>
        </div>
      )}
    </section>
  )
}
