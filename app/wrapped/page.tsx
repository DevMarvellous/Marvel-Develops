import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { LinkedInWrappedClient } from '@/components/tools/LinkedInWrappedClient'

export const metadata: Metadata = {
  title: 'LinkedIn Wrapped — Free Moving Card Generator | Marvel Develops',
  description:
    'Upload your LinkedIn analytics export (.xlsx or .csv) for any date range, add your photo, pick your color, and download a glowing LinkedIn Wrapped poster or moving card—100% free and private in your browser.',
  alternates: { canonical: '/wrapped' },
  openGraph: {
    title: 'LinkedIn Wrapped — Free Moving Card Generator | Marvel Develops',
    description:
      'Turn your LinkedIn stats into a shareable 1080×1350 Wrapped poster or moving card in seconds. Runs 100% locally in your browser.',
    url: 'https://marveldevelops.com/wrapped',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'LinkedIn Wrapped Generator' }],
  },
}

export default function LinkedInWrappedPage() {
  return (
    <div
      className="min-h-screen text-[#111111]"
      style={{
        backgroundColor: '#FBFAF8',
        backgroundImage: 'radial-gradient(70% 520px at 50% 0px, #F1EBFF, transparent)',
      }}
    >
      {/* Instrument Serif italic for the signature editorial "Wrapped" wordmark */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
      />

      <div className="mx-auto max-w-[1160px] px-6 pt-7 pb-16">
        {/* Ultra-Minimal Creator Header */}
        <header className="mb-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <Image
              src="/founder.jpg"
              alt="Marvellous Adepoju"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-black/10"
            />
            <span className="font-sans text-[15px] font-bold tracking-tight text-[#111111] group-hover:text-[#6D28D9] transition-colors">
              Marvellous Adepoju
            </span>
          </Link>

          <Link
            href="/tools"
            className="font-sans text-sm font-semibold text-[#4A4845] hover:text-[#6D28D9] transition-colors"
          >
            All Free Tools
          </Link>
        </header>

        {/* Hero Title Block */}
        <div className="mb-10 space-y-4">
          <div className="inline-flex items-center rounded-lg border border-[#D9D0F5] bg-[#F1EBFF] px-3 py-2 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
            &gt;_ YOUR 2026
          </div>

          <h1
            className="font-sans font-black tracking-[-0.045em] leading-[1.02] text-[#111111]"
            style={{ fontSize: 'clamp(2.7rem, 6vw, 4.25rem)' }}
          >
            LinkedIn{' '}
            <span
              className="font-normal italic text-[#6D28D9]"
              style={{
                fontFamily: '"Instrument Serif", Georgia, serif',
                fontSize: '1.16em',
                letterSpacing: '-0.01em',
              }}
            >
              Wrapped
            </span>
          </h1>

          <p className="max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-[#4A4845]">
            Drop your LinkedIn analytics export for any date range, add your photo, pick your
            color, and download a shareable poster or moving card in seconds.
          </p>
        </div>

        <LinkedInWrappedClient />

        {/* Clean Minimal Footer */}
        <footer className="mt-16 border-t border-[#E7E4DF] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] text-[#4A4845]">
          <p>
            Free tool by{' '}
            <Link href="/" className="font-semibold text-[#111111] hover:text-[#6D28D9]">
              Marvel Develops
            </Link>{' '}
            · Not affiliated with LinkedIn.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://marveldevelops.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6D28D9]"
            >
              Newsletter
            </a>
            <Link href="/privacy" className="hover:text-[#6D28D9]">
              Privacy
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
