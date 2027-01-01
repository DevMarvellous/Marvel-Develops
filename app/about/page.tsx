import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { Monitor, Smartphone, BarChart3, ClipboardList, ArrowRight, Award, ExternalLink } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FounderIntro } from '@/components/about/FounderIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'

export const metadata: Metadata = {
  title: 'About — Marvellous Adepoju | Marvel Develops',
  description: 'Marvellous Adepoju (Marvel Develops) — Software Developer & Architect building custom web apps, client portals, and automations for businesses.',
  keywords: 'Marvellous Adepoju, DevMarvellous, Marvel Develops, full stack software developer, system architect, custom web application development, n8n automation expert, Nigeria',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'Marvellous Adepoju — Marvel Develops',
    description: 'Marvellous Adepoju (Marvel Develops) — Software Developer & Architect building custom web apps, client portals, and automations for businesses.',
    url: 'https://marveldevelops.com/about',
  },
}

const bio = [
  "I'm Marvellous Adepoju — software developer, system architect behind Marvel Develops, and dual-trained in Computer Engineering and Business Administration.",
  "Most software projects fail not because of bad code, but because of a disconnect between technology and actual business operations. My background bridges both worlds: designing high-throughput web applications, internal business management platforms, and automated operations that directly protect margins and scale revenue.",
  "At Marvel Develops, I don't build bloated software or push unnecessary monthly database bills. I personally engineer, oversee, and deploy bespoke systems tailored to how your business actually runs — delivering speed, security, and measurable ROI from day one."
]

const focusAreas = [
  { icon: Monitor, label: 'High-Converting Web Systems', description: 'Fast, modern websites and applications built to convert.' },
  { icon: Smartphone, label: 'Mobile Applications', description: 'Custom iOS and Android apps made for great user experience.' },
  { icon: ClipboardList, label: 'Automations & Systems', description: 'Cutting manual work with automated workflow tools.' },
  { icon: BarChart3, label: 'AI Consulting & Integration', description: 'Integrating custom AI workflows directly into business tools.' },
]

const credentials = [
  {
    title: 'Google Analytics Certification (2026)',
    issuer: 'Google Skillshop',
    validity: 'Valid Dec 2026 – Dec 2027',
    summary: 'Verified proficiency in Google Analytics 4 setup, conversion tracking, attribution modeling, and data-driven reporting.',
    verifyUrl: 'https://www.credential.net/f7c9d6f8-2777-4ef1-a6df-2d36e6b2bfb4',
  },
  {
    title: 'Inbound Marketing Certified',
    issuer: 'HubSpot Academy',
    validity: 'Verified Credential',
    summary: 'Certified in inbound funnel architecture, lead capture strategy, buyer-journey mapping, and conversion optimization.',
    verifyUrl: 'https://app-eu1.hubspot.com/academy/achievements/z4cyfphj/en/1/marvellous-adepoju/inbound-marketing-certified',
  },
  {
    title: 'AI for Business Professionals',
    issuer: 'HP LIFE',
    validity: 'Verified Credential',
    summary: 'Practical application of artificial intelligence tools, workflow automation, and business productivity systems.',
    verifyUrl: 'https://www.life-global.org/certificate/2771cdee-4ccc-40ae-9ffe-c008ecd83472',
  },
]

export default function AboutPage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://marveldevelops.com/#marvellous',
    name: 'Marvellous Adepoju',
    alternateName: ['Marvel Develops', 'DevMarvellous'],
    jobTitle: 'Full-Stack Software Developer & System Architect',
    affiliation: {
      '@type': 'Organization',
      name: 'Brandsor',
      url: 'https://brandsor.xyz',
    },
    url: 'https://marveldevelops.com/about',
    image: 'https://marveldevelops.com/founder.jpg',
    description:
      'Marvellous Adepoju is an independent full-stack software developer and system architect operating under his personal brand Marvel Develops — building custom web apps, client portals, and AI/n8n automations for businesses worldwide.',
    knowsAbout: [
      'Full-Stack Web Development',
      'Next.js & React Applications',
      'TypeScript',
      'Node.js',
      'SaaS System Architecture',
      'n8n Workflow Automation',
      'Google Gemini AI Integrations',
      'Custom API Development',
    ],
    hasCredential: credentials.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.title,
      credentialCategory: 'certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: c.issuer,
      },
      url: c.verifyUrl,
    })),
    sameAs: [
      'https://github.com/DevMarvellous',
      'https://www.linkedin.com/in/marveldevelops',
      'https://x.com/marveldevelops_',
      'https://instagram.com/marvel.develops',
      'https://www.threads.net/@marvel.develops',
      'https://marveldevelops.substack.com',
      'https://facebook.com/marveldevelops',
      'https://youtube.com/@marveldevelops',
      'https://tiktok.com/@marveldevelops',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Script src="https://platform.linkedin.com/badges/js/profile.js" strategy="lazyOnload" />
      <Navbar />
      <main className="min-h-screen bg-white">
        <FounderIntro />

        {/* Bio */}
        <section className="px-[var(--container-pad-mobile)] py-20 lg:px-[var(--container-pad-desktop)] lg:py-28">
          <div className="mx-auto max-w-[var(--container-max)]">
            <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
              <div className="space-y-6">
                <SectionHeader label="Bio" headline="The short version." />
                <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-2xl border border-border bg-gray-white shadow-sm">
                  <Image
                    src="/founder-casual.jpg"
                    alt="Marvellous Adepoju — Independent Software Engineer & Tech Creator"
                    fill
                    sizes="(max-width: 1024px) 260px, 280px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-5 font-sans text-lg leading-relaxed text-text-mid">
                {bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {/* Official LinkedIn Badge Container */}
                <div className="pt-3">
                  <div
                    className="badge-base LI-profile-badge inline-block"
                    data-locale="en_US"
                    data-size="medium"
                    data-theme="light"
                    data-type="HORIZONTAL"
                    data-vanity="marveldevelops"
                    data-version="v1"
                  >
                    <a
                      className="badge-base__link LI-simple-link inline-flex items-center gap-2 rounded-full border border-border bg-royal-blue-soft px-5 py-2.5 font-sans text-sm font-semibold text-royal-blue transition-colors hover:bg-royal-blue/10"
                      href="https://www.linkedin.com/in/marveldevelops?trk=profile-badge"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Marvellous Adepoju on LinkedIn</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus areas */}
        <section className="bg-gray-white px-[var(--container-pad-mobile)] py-20 lg:px-[var(--container-pad-desktop)] lg:py-28">
          <div className="mx-auto max-w-[var(--container-max)]">
            <SectionHeader
              label="Focus"
              headline="What I focus on."
              centered
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {focusAreas.map(({ icon: Icon, label, description }) => (
                <div
                  key={label}
                  className="rounded-[var(--radius-card)] border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-royal-blue hover:shadow-[var(--shadow-hover)]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-royal-blue-soft">
                    <Icon className="h-5 w-5 text-royal-blue" />
                  </div>
                  <p className="mb-1.5 font-display text-base font-bold text-text-dark">{label}</p>
                  <p className="font-sans text-sm leading-relaxed text-text-mid">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Credentials */}
        <section className="px-[var(--container-pad-mobile)] py-20 lg:px-[var(--container-pad-desktop)] lg:py-24">
          <div className="mx-auto max-w-[var(--container-max)]">
            <SectionHeader
              label="Credentials"
              headline="Verified certifications."
              centered
            />
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {credentials.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-royal-blue hover:shadow-[var(--shadow-hover)]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-blue-soft text-royal-blue">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-border bg-gray-white px-3 py-1 font-mono text-[11px] font-semibold text-text-mid">
                        {cert.issuer}
                      </span>
                    </div>
                    <h3 className="mb-1.5 font-display text-lg font-bold text-text-dark">
                      {cert.title}
                    </h3>
                    <p className="mb-2.5 font-mono text-[11px] font-medium text-royal-blue">
                      {cert.validity}
                    </p>
                    <p className="font-sans text-sm leading-relaxed text-text-mid">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/70">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-royal-blue transition-colors hover:text-navy-deep"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-[var(--container-pad-mobile)] py-20 lg:px-[var(--container-pad-desktop)] lg:py-24">
          <div className="mx-auto max-w-[var(--container-max)] rounded-[28px] border border-border bg-royal-blue-soft p-10 text-center lg:p-16">
            <h2 className="mb-3 font-display text-2xl font-bold text-text-dark lg:text-3xl">
              Got a project in mind?
            </h2>
            <p className="mx-auto mb-8 max-w-md font-sans text-text-mid">
              Tell me what you&apos;re trying to solve, and I&apos;ll show you how I&apos;d approach it.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/plan"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 font-sans text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-blue-dark hover:shadow-[var(--shadow-hover)]"
              >
                Plan a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-royal-blue/30 bg-white px-7 py-3.5 font-sans text-base font-semibold text-royal-blue transition-all hover:bg-royal-blue-soft"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
