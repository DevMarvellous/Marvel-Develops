import { NextResponse } from 'next/server'
import { requireAdminAuth } from '@/lib/server/admin-auth'
import { GEMINI_DEFAULT_MODEL, testGeminiConnection } from '@/lib/server/gemini'
import { getEmailConfigStatus, sendTestHealthEmail } from '@/lib/server/email'

export async function GET() {
  try {
    await requireAdminAuth()
  } catch {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json({
    ok: true,
    gemini: {
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      model: GEMINI_DEFAULT_MODEL,
    },
    email: getEmailConfigStatus(),
    metaPixelConfigured: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()),
  })
}

export async function POST(request: Request) {
  try {
    await requireAdminAuth()
  } catch {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const action = body?.action

  if (action === 'test-gemini') {
    const result = await testGeminiConnection()
    return NextResponse.json(result, { status: result.ok ? 200 : 502 })
  }

  if (action === 'test-email') {
    const result = await sendTestHealthEmail()
    return NextResponse.json(result, { status: result.ok ? 200 : 502 })
  }

  return NextResponse.json(
    { ok: false, message: 'Invalid action. Use "test-gemini" or "test-email".' },
    { status: 400 }
  )
}
