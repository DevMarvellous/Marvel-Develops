'use client'

import Link from 'next/link'
import { Sparkles, ArrowRight, Megaphone } from 'lucide-react'

interface NewsAdSlotProps {
  format?: 'leaderboard' | 'inline' | 'sidebar'
  className?: string
}

export function NewsAdSlot({ format = 'leaderboard', className = '' }: NewsAdSlotProps) {
  // If user sets up Google AdSense in the future, script injection can happen here.
  // In the meantime, this acts as a high-converting sponsor placement card.

  if (format === 'sidebar') {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-navy-deep via-navy to-navy-deep p-6 text-white shadow-md ${className}`}
      >
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
          <Megaphone className="h-3.5 w-3.5" />
          <span>Sponsored Partner</span>
        </div>

        <h4 className="mt-3 font-display text-lg font-bold leading-snug">
          Reach 50,000+ African Tech Founders &amp; Business Leaders
        </h4>

        <p className="mt-2 font-sans text-xs leading-relaxed text-white/70">
          Promote your software, API, fintech service, or conference directly to active decision-makers.
        </p>

        <a
          href="https://wa.me/marvel_develops?text=Hi%20Marvellous%2C%20I%27d%20like%20to%20inquire%20about%20booking%20a%20sponsor%20slot%20on%20Marvel%20Develops%20News."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 font-sans text-xs font-bold text-navy-deep transition-transform hover:scale-105"
        >
          <span>Book a Sponsor Slot</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    )
  }

  return (
    <div
      className={`relative my-8 overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-royal-blue/5 via-gold/5 to-royal-blue/5 p-4 sm:p-5 text-center shadow-xs ${className}`}
    >
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
            <Sparkles className="h-5 w-5 text-gold" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-text-muted">
                Ad / Sponsor Space
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                Open for Booking
              </span>
            </div>
            <p className="font-display text-sm font-bold text-navy-deep sm:text-base">
              Advertise Your Tech Product, Fintech Service, or Job Opening Here
            </p>
          </div>
        </div>

        <a
          href="https://wa.me/marvel_develops?text=Hi%20Marvellous%2C%20I%27d%20like%20to%20book%20a%20promotional%20banner%20on%20Marvel%20Develops%20News."
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-navy-deep px-5 py-2 font-sans text-xs font-semibold text-white transition-all hover:bg-royal-blue"
        >
          Promote Your Brand &rarr;
        </a>
      </div>
    </div>
  )
}
