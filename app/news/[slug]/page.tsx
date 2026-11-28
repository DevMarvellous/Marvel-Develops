import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Flame,
  CheckCircle2,
  Share2,
  Radio,
} from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import {
  getAllNewsStories,
  getNewsStoryBySlug,
  getRelatedNewsStories,
} from '@/lib/server/news-store'
import { NewsAdSlot } from '@/components/news/NewsAdSlot'
import { NewsCard } from '@/components/news/NewsCard'
import { ShareBar } from '@/components/blog/ShareBar'

export function generateStaticParams() {
  const news = getAllNewsStories()
  return news.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getNewsStoryBySlug(slug)

  if (!article) {
    return { title: 'News — Marvel Develops' }
  }

  const url = `https://marveldevelops.com/news/${article.slug}`


  return {
    title: `${article.title} — Marvel Develops News`,
    description: article.headlineSummary,
    alternates: {
      canonical: `/news/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | Marvel Develops News`,
      description: article.headlineSummary,
      url,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      tags: article.tags,
      images: [
        {
          url: `https://marveldevelops.com${article.coverImage}`,
          width: 1200,
          height: 675,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | Marvel Develops News`,
      description: article.headlineSummary,
      images: [`https://marveldevelops.com${article.coverImage}`],
    },
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getNewsStoryBySlug(slug)

  if (!article) {
    notFound()
  }

  const related = getRelatedNewsStories(article.slug, 3)
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {

    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  // Schema.org NewsArticle markup for Google News
  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.headlineSummary,
    image: [`https://marveldevelops.com${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.role,
      url: 'https://marveldevelops.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Marvel Develops News',
      logo: {
        '@type': 'ImageObject',
        url: 'https://marveldevelops.com/brand-logo.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://marveldevelops.com/news/${article.slug}`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsSchema) }}
      />

      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC] pb-24 pt-32 lg:pt-40">
        <div className="mx-auto max-w-4xl px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
          {/* Back Link */}
          <Link
            href="/news"
            className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-muted hover:text-royal-blue transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All News</span>
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {article.breaking && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  <Flame className="h-3 w-3" />
                  Breaking News
                </span>
              )}
              <span className="rounded-full bg-navy-deep px-3 py-1 font-mono text-xs font-semibold text-white">
                {article.category}
              </span>
            </div>

            <h1 className="font-display text-[clamp(28px,4.5vw,46px)] font-black leading-[1.12] tracking-tight text-navy-deep">
              {article.title}
            </h1>

            <p className="mt-4 font-sans text-lg leading-relaxed text-text-muted">
              {article.headlineSummary}
            </p>

            {/* Author & Timestamp Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-full bg-navy">
                  <Image src={article.author.avatar} alt={article.author.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="font-sans font-bold text-navy-deep">{article.author.name}</div>
                  <div className="font-sans text-text-muted">{article.author.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 font-mono text-text-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-navy-deep shadow-md mb-8">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Quick Takeaways Box */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="mb-10 rounded-2xl border border-royal-blue/20 bg-royal-blue-soft/50 p-6 sm:p-7 shadow-xs">
              <div className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-royal-blue mb-3">
                <Radio className="h-4 w-4" />
                <span>The Quick Take</span>
              </div>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 font-sans text-sm text-navy-deep">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Article Story Content */}
          <article className="rounded-3xl border border-border bg-white p-6 sm:p-10 shadow-sm">
            <div className="space-y-6 font-sans text-base leading-relaxed text-text-dark/95 md:text-lg">
              {article.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* In-Article Sponsor Ad Banner */}
            <div className="mt-10 border-t border-border pt-6">
              <NewsAdSlot format="inline" />
            </div>

            {/* Social Share Bar */}
            <div className="mt-8 border-t border-border pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <span className="font-display text-sm font-bold text-navy-deep flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-royal-blue" />
                  Share this story:
                </span>
                <ShareBar title={article.title} slug={`../news/${article.slug}`} />
              </div>
            </div>
          </article>

          {/* Related News Stories */}
          {related.length > 0 && (
            <section className="mt-16 border-t border-border pt-12">
              <h3 className="font-display text-2xl font-bold text-navy-deep mb-6">
                More Tech &amp; Industry News
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <NewsCard key={item.slug} article={item} variant="standard" />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
