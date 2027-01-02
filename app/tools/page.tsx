import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowUpRight, Sparkles, FileText, Globe, UserCheck, BarChart3, Film } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Business & Creator Tools — Marvel Develops',
  description:
    'Five free, fast web tools built by Marvellous Adepoju: Coded LinkedIn GIF & Motion Studio, LinkedIn Wrapped generator, Free Invoice & Receipt PDF builder, Live Website SEO & AI-Search Grader, and AI LinkedIn Profile Optimizer.',
  alternates: { canonical: '/tools' },
}

const TOOLS = [
  {
    badge: 'New · 30 Templates + Logos',
    title: 'Coded LinkedIn GIF & Motion Studio',
    description:
      'Generate crisp, looping < 5 MB LinkedIn moving images with 42 real official brand logos (Gemini, Antigravity, ChatGPT, Claude, Google, Bing, X, LinkedIn) or convert short videos to GIF.',
    href: '/tools/motion-studio',
    cta: 'Open Motion Studio',
    highlight: true,
    Icon: Film,
  },
  {
    badge: 'Trending · Viral Card',
    title: 'LinkedIn Wrapped Generator',
    description:
      'Upload your LinkedIn analytics export (.xlsx or .csv) or enter your numbers, add your photo, pick a custom theme, and download a crisp shareable Wrapped card with your exact date range.',
    href: '/wrapped',
    cta: 'Create My Wrapped',
    highlight: false,
    Icon: BarChart3,
  },
  {
    badge: 'No Login · Instant PDF',
    title: 'Free Invoice & Receipt PDF Studio',
    description:
      'Create clean client invoices and receipts in Naira (₦), USD ($), GBP (£), or EUR (€) with live preview, optional logo upload, tax/discount math, and 1-click PDF print/download.',
    href: '/tools/invoice-generator',
    cta: 'Build an Invoice',
    highlight: false,
    Icon: FileText,
  },
  {
    badge: 'Live Technical Audit',
    title: 'Website SEO & AI-Search Grader',
    description:
      'Paste any live website URL to check speed, Google SEO tags, WhatsApp/LinkedIn preview cards, Schema markup, and ChatGPT/Perplexity readiness (llms.txt) in seconds.',
    href: '/tools/website-grader',
    cta: 'Grade a Website',
    highlight: false,
    Icon: Globe,
  },
  {
    badge: 'AI-Powered · Zero Scraping',
    title: 'AI LinkedIn Profile Optimizer',
    description:
      'Upload your 2-click LinkedIn "Save to PDF" profile or paste your Headline & About bio to get a /100 score, buyer-clarity fixes, and sharper headline + bio rewrites.',
    href: '/tools/linkedin-optimizer',
    cta: 'Optimize My Profile',
    highlight: false,
    Icon: UserCheck,
  },
]

export default function FreeToolsHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)] space-y-12">
          {/* Hero */}
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-royal-blue/25 bg-royal-blue/10 px-3.5 py-1 font-mono text-xs font-semibold text-royal-blue">
              <Sparkles className="h-3.5 w-3.5" />
              Free Tools by Marvellous Adepoju
            </span>
            <h1 className="font-display text-4xl font-black tracking-tight text-navy-deep sm:text-5xl">
              Practical free tools built to save you hours.
            </h1>
            <p className="font-sans text-base leading-relaxed text-text-mid sm:text-lg">
              No account creation, no bloated paywalls. Use any tool below right in your browser—and
              if you ever want a custom website, client portal, or AI automation built for your
              business, I am one message away.
            </p>
          </div>

          {/* 5-Tool Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {TOOLS.map(({ badge, title, description, href, cta, highlight, Icon }) => (
              <article
                key={href}
                className={`group flex flex-col justify-between gap-6 rounded-3xl border p-7 sm:p-8 transition-all hover:-translate-y-0.5 ${
                  highlight
                    ? 'border-royal-blue/35 bg-navy-deep text-white shadow-xl'
                    : 'border-border bg-white text-text-dark shadow-sm hover:border-royal-blue/40'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-bold ${
                        highlight
                          ? 'bg-gold/20 text-gold border border-gold/30'
                          : 'bg-royal-blue-soft text-royal-blue'
                      }`}
                    >
                      {badge}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                        highlight
                          ? 'bg-white/10 text-gold'
                          : 'bg-gray-white text-royal-blue'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h2
                    className={`font-display text-2xl font-extrabold tracking-tight ${
                      highlight ? 'text-white' : 'text-navy-deep'
                    }`}
                  >
                    {title}
                  </h2>

                  <p
                    className={`font-sans text-sm sm:text-base leading-relaxed ${
                      highlight ? 'text-white/75' : 'text-text-mid'
                    }`}
                  >
                    {description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={href}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-sans text-sm font-bold transition-all ${
                      highlight
                        ? 'bg-gold text-navy-deep hover:bg-gold-light'
                        : 'bg-navy-deep text-white hover:bg-royal-blue'
                    }`}
                  >
                    {cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Personal CTA */}
          <div className="rounded-3xl border border-border bg-white p-7 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl font-extrabold text-navy-deep">
                Need a custom tool, website, or workflow built for your business?
              </h2>
              <p className="font-sans text-sm sm:text-base text-text-mid">
                I build fast conversion websites, custom client portals, and automated n8n/AI
                workflows directly with business owners—no agency middlemen.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-royal-blue px-6 py-3.5 font-sans text-sm font-bold text-white transition-colors hover:bg-royal-blue-dark"
            >
              Work With Marvellous
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
