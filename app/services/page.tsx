import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { services } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Services — Web Development, Software & Automation | Marvel Develops',
  description: 'Explore website development, mobile apps, custom business software, workflow automation, AI integrations and SEO services from Marvel Develops.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | Marvel Develops',
    description: 'Websites, software, automation and AI solutions built around real business needs.',
    url: 'https://marveldevelops.com/services',
  },
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24 pt-32 lg:pt-40">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
          <header className="mb-14 max-w-3xl lg:mb-20">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">What I build</p>
            <h1 className="mb-5 font-display text-[clamp(34px,5vw,58px)]] font-bold leading-[1.06] tracking-tight text-text-dark">
              Technology that solves actual business problems.
            </h1>
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-text-mid">
              From your first business website to a custom system that connects your operations, explore the ways I can help.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group rounded-[var(--radius-card)] border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-royal-blue hover:shadow-[var(--shadow-hover)] lg:p-9">
                <div className="mb-7 flex items-center justify-between">
                  <span className="font-mono text-xs text-gold">{service.number}</span>
                  <ArrowUpRight className="h-5 w-5 text-text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-royal-blue" />
                </div>
                <h2 className="mb-3 font-display text-2xl font-bold text-text-dark">{service.name}</h2>
                <p className="mb-7 max-w-xl font-sans leading-relaxed text-text-mid">{service.short}</p>
                <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-royal-blue">Explore service <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>

          <section className="mt-16 rounded-[24px] bg-navy-deep px-7 py-10 text-white lg:mt-24 lg:px-12 lg:py-14">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">Not sure where to start?</p>
            <h2 className="mb-4 max-w-2xl font-display text-2xl font-bold lg:text-3xl">Start with the problem, not the software.</h2>
            <p className="mb-7 max-w-2xl font-sans leading-relaxed text-white/70">Tell me what is slowing your business down or what you want to build. We can work out whether a website, an integration or a custom system makes the most sense.</p>
            <Link href="/plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-navy-deep transition-colors hover:bg-gold">Discuss a project <ArrowRight className="h-4 w-4" /></Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
