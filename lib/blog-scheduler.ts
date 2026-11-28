export interface BlogScheduleConfig {
  /** If true, every article in the queue is immediately published on the live site */
  publishAllAtOnce: boolean
  /** The anchor date when the queue sequence began (ISO string) */
  startDate: string
  /** Release cadence in days: 1 = release 1 new article from the stack every 24 hours */
  intervalDays: number
  /** Individual slug overrides: true = force live, false = keep in draft */
  overrides: Record<string, boolean>
}

const DEFAULT_CONFIG: BlogScheduleConfig = {
  publishAllAtOnce: false,
  startDate: '2026-11-01T00:00:00.000Z',
  intervalDays: 1,
  overrides: {},
}

export function getBlogScheduleConfig(): BlogScheduleConfig {
  if (typeof window !== 'undefined') {
    return DEFAULT_CONFIG
  }

  try {
    const fs = eval("require('fs')")
    const path = eval("require('path')")
    const configPath = path.join(process.cwd(), 'data', 'blog-schedule.json')
    if (fs.existsSync(configPath)) {
      const data = fs.readFileSync(configPath, 'utf-8')
      const parsed = JSON.parse(data)
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        overrides: parsed.overrides || {},
      }
    }
  } catch (err) {
    // Return default config if fs not available or error reading
  }
  return DEFAULT_CONFIG
}

export function saveBlogScheduleConfig(config: Partial<BlogScheduleConfig>): BlogScheduleConfig {
  const current = getBlogScheduleConfig()
  const updated: BlogScheduleConfig = {
    ...current,
    ...config,
    overrides: {
      ...current.overrides,
      ...(config.overrides || {}),
    },
  }

  try {
    if (typeof window === 'undefined') {
      const fs = eval("require('fs')")
      const path = eval("require('path')")
      const configPath = path.join(process.cwd(), 'data', 'blog-schedule.json')
      const dir = path.dirname(configPath)
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true })
      }
      fs.writeFileSync(configPath, JSON.stringify(updated, null, 2), 'utf-8')
    }
  } catch (err) {
    console.error('Error writing blog-schedule.json:', err)
  }

  return updated
}

/**
 * Calculates whether an article is live according to the queue stack,
 * and what date it was (or will be) released.
 */
export function evaluatePostQueueStatus(
  slug: string,
  indexInQueue: number,
  config: BlogScheduleConfig
): {
  isLive: boolean
  scheduledDate: string
  queuePosition: number
} {
  const startMs = new Date(config.startDate).getTime()
  const intervalMs = (config.intervalDays || 1) * 24 * 60 * 60 * 1000
  const postReleaseMs = startMs + indexInQueue * intervalMs
  const scheduledDate = new Date(postReleaseMs).toISOString().split('T')[0]

  // 1. Check individual override
  if (config.overrides && config.overrides[slug] !== undefined) {
    return {
      isLive: Boolean(config.overrides[slug]),
      scheduledDate,
      queuePosition: indexInQueue + 1,
    }
  }

  // 2. Check if admin published all at once
  if (config.publishAllAtOnce) {
    return {
      isLive: true,
      scheduledDate,
      queuePosition: indexInQueue + 1,
    }
  }

  // 3. Automated daily stack release:
  // How many stack slots have unlocked since startDate?
  const nowMs = Date.now()
  const daysElapsed = Math.floor((nowMs - startMs) / intervalMs)
  const allowedSlots = Math.max(1, daysElapsed + 1)

  const isLive = indexInQueue < allowedSlots

  return {
    isLive,
    scheduledDate,
    queuePosition: indexInQueue + 1,
  }
}
