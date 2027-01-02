import { getBlogScheduleConfig } from '@/lib/blog-scheduler'
import { getAllPostsForAdmin } from '@/lib/blog'
import { getAllIndexableUrls, getIndexNowKeyLocation } from '@/lib/server/indexnow'
import { AdminBlogQueueManager } from '@/components/admin/AdminBlogQueueManager'
import { AdminMediaUploader } from '@/components/admin/AdminMediaUploader'
import { AdminIndexNowCard } from '@/components/admin/AdminIndexNowCard'
import { AdminSystemHealthCard } from '@/components/admin/AdminSystemHealthCard'
import { AdminLaunchActionChecklist } from '@/components/admin/AdminLaunchActionChecklist'
import { AdminDirectoryHub } from '@/components/admin/AdminDirectoryHub'
import { GEMINI_DEFAULT_MODEL } from '@/lib/server/gemini'
import { GROQ_DEFAULT_MODEL, isGroqConfigured } from '@/lib/server/groq'
import { getEmailConfigStatus } from '@/lib/server/email'
import { Mail, Sparkles } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const config = getBlogScheduleConfig()
  const posts = getAllPostsForAdmin()
  const indexableUrls = getAllIndexableUrls()
  const keyLocation = getIndexNowKeyLocation()
  const initialHealth = {
    groq: {
      configured: isGroqConfigured(),
      model: GROQ_DEFAULT_MODEL,
    },
    gemini: {
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      model: GEMINI_DEFAULT_MODEL,
    },
    email: getEmailConfigStatus(),
    metaPixelConfigured: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()),
  }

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
            Marvel Develops Command Center
          </h1>
          <p className="mt-1 font-sans text-sm text-text-muted">
            All your free gifts, live tools, course links, AI/email health, IndexNow, and blog queue in one place.
          </p>
        </div>

        {/* Lead Notification Info Badge */}
        <div className="rounded-xl border border-border bg-white p-3.5 shadow-sm text-xs font-sans text-text-mid flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-blue-soft text-royal-blue shrink-0">
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold text-navy-deep">Leads Routed Directly</div>
            <div className="text-text-muted">marvel@marveldevelops.com</div>
          </div>
        </div>
      </div>

      {/* All Live Free Gifts, Interactive Tools & Course Links (1-Click Copy & Open) */}
      <AdminDirectoryHub />

      {/* Current Execution Checklist */}
      <AdminLaunchActionChecklist />

      {/* Live AI, Email & Pixel Health Check */}
      <AdminSystemHealthCard initialHealth={initialHealth} />

      {/* Bing / IndexNow Instant Search Engine Trigger */}
      <AdminIndexNowCard keyLocation={keyLocation} urlCount={indexableUrls.length} />

      {/* Media & Cover Image Uploader */}
      <AdminMediaUploader />

      {/* Main Blog Queue & Publishing Manager */}
      <AdminBlogQueueManager initialConfig={config} posts={posts} />
    </div>
  )
}

