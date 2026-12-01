import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AuditChecklistInteractive } from '@/components/checklist/AuditChecklistInteractive'

export const metadata: Metadata = {
  title: '2026 Business Systems & Automation Audit Checklist | Marvel Develops',
  description:
    'Score your business across 15 practical operations checkpoints to spot manual bottlenecks in lead capture, order tracking, invoicing, and reporting.',
  alternates: {
    canonical: '/checklist',
  },
}

export default function ChecklistPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 lg:pt-36">
        <div className="mx-auto max-w-4xl px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
          <div className="mb-8 print:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-royal-blue hover:text-royal-blue-dark"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog Guides
            </Link>
          </div>

          <header className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-deep">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Free Interactive Audit + Printable PDF
            </div>
            <h1 className="font-display text-[clamp(28px,4.5vw,44px)] font-black leading-[1.12] tracking-tight text-navy-deep">
              The 2026 Business Systems &amp; Automation Audit Checklist
            </h1>
            <p className="mt-4 font-sans text-base leading-relaxed text-text-muted sm:text-lg">
              Tick every system your business already has running smoothly. Your score updates live — and you can save or print your results as a PDF anytime.
            </p>
          </header>

          <AuditChecklistInteractive />
        </div>
      </main>
      <Footer />
    </>
  )
}
