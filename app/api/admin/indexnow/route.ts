import { NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/server/admin-auth'
import { submitUrlsToIndexNow } from '@/lib/server/indexnow'

export async function POST(request: Request) {
  try {
    await requireAdminAuth()
  } catch {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const customUrls = Array.isArray(body?.urls)
    ? body.urls.filter((u: unknown): u is string => typeof u === 'string' && u.startsWith('https://marveldevelops.com'))
    : undefined

  const result = await submitUrlsToIndexNow(customUrls)

  return NextResponse.json(result, { status: result.ok ? 200 : 502 })
}
