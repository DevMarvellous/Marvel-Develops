import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sendAdminNotification, sendLeadMagnetEmail } from '@/lib/server/email'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { getVisitorLocation, syncLeadToGoogleSheet } from '@/lib/server/sheets-sync'

const leadMagnetSchema = z.object({
  fullName: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Invalid email address'),
  businessName: z.string().max(200).optional(),
  honeypot: z.string().optional(),
})

export async function POST(request: Request) {
  const ip = getClientIp(request)
  if (
    isRateLimited(ip, {
      bucket: 'lead-magnet-guard',
      maxRequests: 5,
      windowMs: 10 * 60 * 1000,
    })
  ) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const parsed = leadMagnetSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }

  const data = parsed.data

  if (data.honeypot) {
    return NextResponse.json({ ok: true })
  }

  const sanitizedFullName = sanitizeText(data.fullName)
  const sanitizedBusinessName = data.businessName ? sanitizeText(data.businessName) : 'Not specified'

  try {
    const adminData = {
      source: 'lead_magnet' as const,
      fullName: sanitizedFullName,
      businessName: sanitizedBusinessName,
      email: data.email.toLowerCase().trim(),
      whatsapp: null,
      industry: 'Blog Lead Capture',
      service: '2026 Business Systems & Automation Audit Checklist',
      message: `Downloaded "The 2026 Business Systems & Automation Audit Checklist" from the Marvel Develops blog.`,
    }

    await Promise.all([
      sendAdminNotification(adminData),
      sendLeadMagnetEmail({ fullName: sanitizedFullName, email: data.email.toLowerCase().trim() }),
      syncLeadToGoogleSheet({
        brand: 'Marvel Develops',
        name: sanitizedFullName,
        email: data.email.toLowerCase().trim(),
        source: '15-Point Operations Audit Checklist',
        location: getVisitorLocation(request),
        note: `Business: ${sanitizedBusinessName}`,
      }),
    ])


    return NextResponse.json({
      ok: true,
      downloadUrl: '/checklist',
    })
  } catch (error) {
    console.error('Lead magnet route error:', error)
    return NextResponse.json({ ok: false, error: 'Something went wrong' }, { status: 500 })
  }
}
