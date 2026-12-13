import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Briefcase, ClipboardCheck, MessageSquare } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AssistantChat } from '@/components/chatbot/AssistantChat'

export const metadata: Metadata = {
  title: 'Page Not Found — Marvel Develops',
  description: "This page doesn't exist or moved somewhere better. Explore Marvel Develops case studies, free operations audit, or get in touch.",
  robots: {
    index: false,
    follow: true,
  },
}

const recoveryLinks = [
  {
    href: '/work',
    label: 'Case Studies',
    description: 'Explore live websites, client portals, and automated workflows built for real businesses.',
    icon: Briefcase,
  },
  {
    href: '/checklist',
    label: 'Free 2-Min Audit',
    description: 'Take the 15-point interactive checklist to spot manual bottlenecks in your operations.',
    icon: ClipboardCheck,
  },
  {
    href: '/#contact',
    label: 'Book / Contact',
    description: 'Start a conversation about your website, portal, or automation project.',
    icon: MessageSquare,
  },
]

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep text-white">
      <Navbar />

      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden border-b border-white/10 bg-navy-deep px-[var(--container-pad-mobile)] pb-20 pt-32 lg:px-[var(--container-pad-desktop)] lg:pb-28 lg:pt-40">
        {/* Background grid & brand glows */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-55" />
        <div
          className="pointer-events-none absolute -right-[140px] -top-[140px] h-[480px] w-[480px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(79,70,229,0.34) 0%, transparent 65%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[420px] w-[420px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)',
          }}
        />
        <div className="grain-overlay" />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-gold backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Error 404 &middot; Page Not Found
          </div>

          {/* Big subtle 404 numeral + headline */}
          <div className="relative mb-5 flex flex-col items-center">
            <p
              aria-hidden="true"
              className="select-none font-display text-[clamp(92px,18vw,176px)] font-black leading-[0.88] tracking-tighter text-white/[0.08]"
            >
              404
            </p>
            <h1 className="-mt-6 max-w-3xl font-display text-[clamp(28px,4.8vw,48px)] font-bold leading-[1.12] tracking-tight text-white sm:-mt-9">
              This page doesn&apos;t exist &mdash;{' '}
              <span className="text-gradient">or moved somewhere better.</span>
            </h1>
          </div>

          <p className="mb-9 max-w-xl font-sans text-base leading-relaxed text-white/70 sm:text-lg">
            The link you followed may be outdated or mistyped. Jump straight back to the main site or pick one of the popular destinations below.
          </p>

          {/* Primary action buttons */}
          <div className="mb-14 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-8 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-royal-blue-dark hover:shadow-[var(--shadow-hover)] sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
            <Link
              href="/#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 font-sans text-base font-semibold text-white backdrop-blur transition-all duration-200 hover:border-gold/50 hover:bg-white/10 sm:w-auto"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>

          {/* Direct recovery cards */}
          <div className="grid w-full gap-4 text-left sm:grid-cols-3">
            {recoveryLinks.map(({ href, label, description, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-royal-blue/20 text-gold transition-colors group-hover:border-gold/40 group-hover:bg-royal-blue/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mb-2 font-display text-lg font-bold text-white transition-colors group-hover:text-gold">
                    {label}
                  </h2>
                  <p className="font-sans text-sm leading-relaxed text-white/65">
                    {description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-gold">
                  Open
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <AssistantChat />
    </div>
  )
}
