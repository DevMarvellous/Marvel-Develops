import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { services } from '@/lib/services'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return {}
  return {
    title: `${service.name} | Marvel Develops`,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Marvel Develops`,
      description: service.short,
      url: `https://marveldevelops.com/services/${service.slug}`,
    },
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.short,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Marvel Develops',
      url: 'https://marveldevelops.com',
    },
    url: `https://marveldevelops.com/services/${service.slug}`,
    areaServed: ['Worldwide'],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen bg-white pb-24 pt-32 lg:pt-40">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
          <Link href="/services" className="mb-10 inline-flex items-center gap-2 font-sans text-sm font-medium text-text-mid transition-colors hover:text-royal-blue">
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>

          <header className="max-w-4xl">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-gold">Service {service.number} · Marvel Develops</p>
            <h1 className="mb-6 font-display text-[clamp(36px,6vw,66px)] font-bold leading-[1.04] tracking-tight text-text-dark">{service.headline}</h1>
            <p className="max-w-3xl font-sans text-lg leading-relaxed text-text-mid lg:text-xl">{service.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/plan" className="inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 font-sans text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-blue-dark">Discuss your project <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/work" className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3.5 font-sans text-sm font-semibold text-text-dark transition-colors hover:border-royal-blue hover:text-royal-blue">See selected work</Link>
            </div>
          </header>

          <section className="mt-20 grid gap-10 border-t border-border pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">The problems</p>
              <h2 className="font-display text-2xl font-bold leading-tight text-text-dark lg:text-3xl">When this service makes sense.</h2>
            </div>
            <ul className="space-y-4">
              {service.problems.map((problem) => <li key={problem} className="flex gap-3 font-sans leading-relaxed text-text-mid"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal-blue" />{problem}</li>)}
            </ul>
          </section>

          <section className="mt-20 grid gap-10 rounded-[24px] bg-gray-white p-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:p-12">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">What you get</p>
              <h2 className="font-display text-2xl font-bold leading-tight text-text-dark lg:text-3xl">A clear scope. Work that has a purpose.</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-border bg-white p-4 font-sans text-sm leading-relaxed text-text-mid"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue" />{item}</li>)}
            </ul>
          </section>

          <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">How it works</p>
              <h2 className="font-display text-2xl font-bold leading-tight text-text-dark lg:text-3xl">Understand first. Build second.</h2>
            </div>
            <div>
              <p className="font-sans text-base leading-relaxed text-text-mid">{service.approach}</p>
              <div className="mt-7 rounded-2xl border border-border p-6">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">A good fit</p>
                <p className="font-sans leading-relaxed text-text-dark">{service.bestFor}</p>
              </div>
            </div>
          </section>

          <section className="mt-20 border-t border-border pt-14">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">Common questions</p>
            <h2 className="mb-8 font-display text-2xl font-bold text-text-dark lg:text-3xl">Before we get started.</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {service.faqs.map(([question, answer]) => (
                <article key={question} className="rounded-2xl border border-border p-6">
                  <h3 className="mb-2 font-display text-lg font-bold text-text-dark">{question}</h3>
                  <p className="font-sans text-sm leading-relaxed text-text-mid">{answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-[24px] bg-navy-deep px-7 py-10 text-white lg:px-12 lg:py-14">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">Next step</p>
            <h2 className="mb-4 max-w-2xl font-display text-2xl font-bold lg:text-3xl">Tell me what you need to get done.</h2>
            <p className="mb-7 max-w-2xl font-sans leading-relaxed text-white/70">Share the problem, the people involved and what a better outcome would look like. I’ll help you work out a sensible scope.</p>
            <Link href="/plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-navy-deep transition-colors hover:bg-gold">Start a project <ArrowRight className="h-4 w-4" /></Link>
          </section>

          <section className="mt-20">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">Explore more</p>
                <h2 className="font-display text-2xl font-bold text-text-dark">Other services</h2>
              </div>
              <Link href="/services" className="hidden items-center gap-2 font-sans text-sm font-semibold text-royal-blue sm:inline-flex">All services <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => <Link key={item.slug} href={`/services/${item.slug}`} className="group rounded-xl border border-border p-5 transition-colors hover:border-royal-blue"><h3 className="mb-2 font-display font-bold text-text-dark">{item.name}</h3><p className="font-sans text-sm leading-relaxed text-text-mid">{item.short}</p><span className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-royal-blue">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
