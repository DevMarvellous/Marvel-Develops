import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FreeGiftGateClient } from '@/components/free/FreeGiftGateClient'
import { MARVEL_FREE_GIFTS, getFreeGiftBySlug } from '@/lib/free-gifts-data'
import { ArrowLeft } from 'lucide-react'

export function generateStaticParams() {
  return MARVEL_FREE_GIFTS.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const gift = getFreeGiftBySlug(slug)
  if (!gift) return { title: 'Resource Not Found' }
  const ogTitle = `${gift.title} — Free Download`
  return {
    title: `${gift.title} (Free Download) — Marvel Develops`,
    description: gift.shortDescription,
    alternates: { canonical: `/free/${gift.slug}` },
    openGraph: {
      title: ogTitle,
      description: gift.shortDescription,
      url: `https://marveldevelops.com/free/${gift.slug}`,
      siteName: 'Marvel Develops',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: gift.shortDescription,
    },
  }
}

export default async function FreeGiftDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const gift = getFreeGiftBySlug(slug)
  if (!gift) notFound()

  return (
    <div className="min-h-screen flex flex-col bg-gray-white text-text-dark">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)] space-y-6">
          <Link
            href="/free"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-mid hover:text-royal-blue"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Free Downloads
          </Link>

          <FreeGiftGateClient gift={gift} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
