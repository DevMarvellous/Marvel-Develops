import { getBlogScheduleConfig } from '@/lib/blog-scheduler'
import { getAllPostsForAdmin } from '@/lib/blog'
import { getAllNewsStories, getCustomNews } from '@/lib/server/news-store'
import { getAllIndexableUrls, getIndexNowKeyLocation } from '@/lib/server/indexnow'
import { AdminBlogQueueManager } from '@/components/admin/AdminBlogQueueManager'
import { AdminNewsManager } from '@/components/admin/AdminNewsManager'
import { AdminMediaUploader } from '@/components/admin/AdminMediaUploader'
import { AdminIndexNowCard } from '@/components/admin/AdminIndexNowCard'
import { Mail, Sparkles } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const config = getBlogScheduleConfig()
  const posts = getAllPostsForAdmin()
  const allNews = getAllNewsStories()
  const customNews = getCustomNews()
  const indexableUrls = getAllIndexableUrls()
  const keyLocation = getIndexNowKeyLocation()

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-royal-blue/20 bg-royal-blue/10 px-3 py-1 font-mono text-xs font-semibold text-royal-blue">
            <Sparkles className="h-3.5 w-3.5 text-royal-blue" />
            Marvel Develops Operations &amp; Content Engine
          </span>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-navy-deep">
            Content Publishing &amp; Queue Store
          </h1>
          <p className="mt-1 font-sans text-sm text-text-muted">
            Manage your scheduled article stack, instant publish triggers, breaking news, media uploads, and client leads.
          </p>
        </div>

        {/* Lead Notification Info Badge */}
        <div className="rounded-xl border border-border bg-white p-3.5 shadow-sm text-xs font-sans text-text-mid flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-blue-soft text-royal-blue shrink-0">
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold text-navy-deep">Leads Routed Directly</div>
            <div className="text-text-muted">marveldevelops@gmail.com</div>
          </div>
        </div>
      </div>

      {/* Bing / IndexNow Instant Search Engine Trigger */}
      <AdminIndexNowCard keyLocation={keyLocation} urlCount={indexableUrls.length} />

      {/* Media & Cover Image Uploader */}
      <AdminMediaUploader />

      {/* Breaking Newsroom Desk */}
      <AdminNewsManager allArticles={allNews} customArticles={customNews} />

      {/* Main Blog Queue & Publishing Manager */}
      <AdminBlogQueueManager initialConfig={config} posts={posts} />
    </div>
  )
}

