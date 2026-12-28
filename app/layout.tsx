import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import { MetaPixel } from '@/components/analytics/MetaPixel'
import './globals.css'

// Brand fonts: Plus Jakarta Sans (display/headings — clean and easy to read),
// Inter (body/UI), JetBrains Mono (small eyebrow labels). Wired into the CSS
// variables consumed by --font-sans / --font-serif / --font-mono in globals.css.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jbmono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Marvellous Adepoju (Marvel Develops) — Websites, Client Portals & Automations',
  description: 'Marvellous Adepoju (Marvel Develops) builds fast business websites, custom client portals, web apps, and n8n/AI workflow automations for companies worldwide.',
  keywords: 'Marvellous Adepoju, Marvel Develops, DevMarvellous, custom business websites, client portal developer, n8n workflow automation, custom software developer Nigeria, Next.js full-stack developer, AI automation consultant, web application development',
  authors: [{ name: 'Marvellous Adepoju', url: 'https://marveldevelops.com/about' }],
  creator: 'Marvellous Adepoju',
  publisher: 'Marvel Develops',
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Marvellous Adepoju (Marvel Develops) — Websites, Client Portals & Automations',
    description: 'Marvellous Adepoju (Marvel Develops) builds fast business websites, custom client portals, web apps, and n8n/AI workflow automations for companies worldwide.',
    url: 'https://marveldevelops.com',
    siteName: 'Marvel Develops',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Marvellous Adepoju (Marvel Develops) — Websites, Client Portals & Automations',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@marveldevelops_',
    title: 'Marvellous Adepoju (Marvel Develops) — Websites, Client Portals & Automations',
    description: 'Marvellous Adepoju (Marvel Develops) builds fast business websites, custom client portals, web apps, and n8n/AI workflow automations for companies worldwide.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/brand-logo.svg?v=2', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=2' }
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
      ...(process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION
        ? { 'facebook-domain-verification': process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION }
        : {}),
    },
  },
  metadataBase: new URL('https://marveldevelops.com'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Unified @graph JSON-LD for Google Knowledge Graph, Bing & AI Search (GEO)
  const sameAsProfiles = [
    'https://github.com/DevMarvellous',
    'https://www.linkedin.com/in/marveldevelops',
    'https://x.com/marveldevelops_',
    'https://instagram.com/marvel.develops',
    'https://www.threads.net/@marvel.develops',
    'https://marveldevelops.substack.com',
    'https://facebook.com/marveldevelops',
    'https://youtube.com/@marveldevelops',
    'https://tiktok.com/@marveldevelops',
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://marveldevelops.com/#website',
        url: 'https://marveldevelops.com',
        name: 'Marvel Develops',
        alternateName: ['Marvellous Adepoju', 'DevMarvellous'],
        description: 'Official website of Marvellous Adepoju (Marvel Develops) — custom business websites, client portals, and AI workflow automations.',
        mainEntity: { '@id': 'https://marveldevelops.com/#marvellous' },
        publisher: { '@id': 'https://marveldevelops.com/#marvellous' },
      },
      {
        '@type': 'Person',
        '@id': 'https://marveldevelops.com/#marvellous',
        name: 'Marvellous Adepoju',
        alternateName: ['Marvel Develops', 'DevMarvellous'],
        jobTitle: 'Full-Stack Software Developer & System Architect',
        description:
          'Independent full-stack software developer and system architect operating under his personal brand Marvel Develops, building custom websites, client portals, and AI/n8n workflow automations for businesses worldwide.',
        url: 'https://marveldevelops.com/about',
        image: 'https://marveldevelops.com/founder.jpg',
        email: 'mailto:marvel@marveldevelops.com',
        telephone: '+2349030891731',
        affiliation: {
          '@type': 'Organization',
          name: 'Brandsor',
          url: 'https://brandsor.xyz',
        },
        knowsAbout: [
          'Full-Stack Web Development',
          'Next.js & React Applications',
          'Custom Client Portals',
          'n8n Workflow Automation',
          'Google Gemini AI Integrations',
          'Technical SEO & AI Search Optimization (GEO)',
        ],
        sameAs: sameAsProfiles,
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://marveldevelops.com/#brand',
        name: 'Marvel Develops',
        alternateName: ['Marvellous Adepoju', 'DevMarvellous'],
        image: 'https://marveldevelops.com/og-image.png',
        logo: 'https://marveldevelops.com/brand-logo.svg',
        description:
          'Personal software engineering, SEO & AI automation practice of Marvellous Adepoju — solo developer, not an agency.',
        url: 'https://marveldevelops.com',
        telephone: '+2349030891731',
        email: 'marvel@marveldevelops.com',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'NG',
        },
        areaServed: ['Worldwide', 'Nigeria', 'United Kingdom', 'United States', 'Canada'],
        founder: { '@id': 'https://marveldevelops.com/#marvellous' },
        sameAs: sameAsProfiles,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Software & Automation Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'High-Converting Business Websites & Web Apps',
                description: 'Fast, mobile-first business websites and Next.js web applications built to win paying clients.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Custom Client Portals & Operations Systems',
                description: 'Bespoke tracking, invoicing, and internal management portals that eliminate manual WhatsApp chaos.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AI & n8n Business Workflow Automation',
                description: 'Automated lead follow-up, instant notifications, invoicing, and custom AI assistants.',
              },
            },
          ],
        },
      },
    ],
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} bg-white overflow-x-hidden`}
    >
      <body className="font-sans antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <MetaPixel />
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
