import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowUpRight,
  Sparkles,
  Wrench,
  Gift,
  Briefcase,
  MessageCircle,
  Mail,
  Globe,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Links — Marvellous Adepoju | Marvel Develops',
  description:
    'Quick links to Marvellous Adepoju (Marvel Develops): Ask Marvel AI, Free Web Tools, Free Playbooks, Brandsor Studio, and direct contact.',
  alternates: { canonical: '/links' },
}

const primaryLinks = [
  {
    title: 'Ask Marvel AI',
    subtitle: 'Chat with my personal AI about my work, tools & story',
    href: '/ai',
    icon: Sparkles,
    highlight: true,
    external: false,
  },
  {
    title: 'LinkedIn Wrapped Generator',
    subtitle: 'Turn your LinkedIn export into a shareable card & video',
    href: '/wrapped',
    icon: Wrench,
    highlight: false,
    external: false,
  },
  {
    title: 'Free Web Tools Hub',
    subtitle: 'Invoice PDF Studio, Website SEO Grader & LinkedIn Optimizer',
    href: '/tools',
    icon: Wrench,
    highlight: false,
    external: false,
  },
  {
    title: 'Free Playbooks & Downloads',
    subtitle: 'Antigravity Playbook PDF, AI Chatbot Guide & n8n Workflows',
    href: '/free',
    icon: Gift,
    highlight: false,
    external: false,
  },
  {
    title: 'Work With Me (Websites & Automations)',
    subtitle: 'Book a project chat or request a quote directly',
    href: '/#contact',
    icon: Briefcase,
    highlight: false,
    external: false,
  },
  {
    title: 'Brandsor Studio',
    subtitle: 'Commercial AI video ads, branding, websites & paid ads',
    href: 'https://brandsor.xyz',
    icon: Globe,
    highlight: false,
    external: true,
  },
]

const socialLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/marvel_develops' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marveldevelops' },
  { label: 'X', href: 'https://x.com/marveldevelops_' },
  { label: 'Instagram', href: 'https://instagram.com/marvel.develops' },
  { label: 'Substack', href: 'https://marveldevelops.substack.com' },
  { label: 'YouTube', href: 'https://youtube.com/@marveldevelops' },
  { label: 'TikTok', href: 'https://tiktok.com/@marveldevelops' },
  { label: 'GitHub', href: 'https://github.com/DevMarvellous' },
]

export default function MarvelLinksPage() {
  return (
    <main className="min-h-screen bg-navy-deep text-white px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md space-y-7">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-gold shadow-[0_0_32px_rgba(79,70,229,0.45)]">
            <Image
              src="/founder-suit.jpg"
              alt="Marvellous Adepoju"
              fill
              sizes="96px"
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-black tracking-tight text-white">
              Marvellous Adepoju
            </h1>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
              Marvel Develops · Founder of Brandsor
            </p>
            <p className="font-sans text-sm text-white/75 max-w-xs mx-auto pt-1">
              Websites, apps &amp; AI systems built to grow your business.
            </p>
          </div>
        </div>

        {/* Link Stack */}
        <div className="space-y-3">
          {primaryLinks.map((item) => {
            const Icon = item.icon
            const cardClasses = item.highlight
              ? 'group flex items-center justify-between gap-3 rounded-2xl border border-gold/60 bg-royal-blue px-4 py-4 text-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.7)] transition-transform hover:-translate-y-0.5'
              : 'group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5 text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/[0.1]'

            const inner = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      item.highlight
                        ? 'bg-white/15 text-gold'
                        : 'bg-white/10 text-gold'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="font-sans text-sm font-bold text-white leading-snug">
                      {item.title}
                    </p>
                    <p className="font-sans text-xs text-white/70 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
              </>
            )

            return item.external ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.title} href={item.href} className={cardClasses}>
                {inner}
              </Link>
            )
          })}
        </div>

        {/* Direct Contact Strip */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="https://wa.me/marvel_develops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2.5 font-sans text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href="mailto:marvel@marveldevelops.com"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 font-sans text-xs font-bold text-white/90 hover:bg-white/10"
          >
            <Mail className="h-4 w-4 text-gold" />
            Email Me
          </a>
        </div>

        {/* Social Pills */}
        <div className="pt-2 flex flex-wrap justify-center gap-2">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 font-sans text-xs font-semibold text-white/80 transition-colors hover:border-gold/60 hover:text-gold"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Home Link */}
        <div className="pt-2 text-center">
          <Link
            href="/"
            className="font-mono text-xs text-white/50 hover:text-white transition-colors"
          >
            marveldevelops.com
          </Link>
        </div>
      </div>
    </main>
  )
}
