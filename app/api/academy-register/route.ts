import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { academyRegistrationEmail, academyConfirmationEmail } from '@/lib/server/email-templates'
import { sendTransactionalEmail } from '@/lib/server/email'

const academySchema = z.object({
  fullName: z.string().min(1).max(200),
  phone: z.string().min(1).max(40),
  email: z.string().email(),
  registeringFor: z.string().min(1).max(100),
  message: z.string().max(2000).optional(),
  honeypot: z.string().optional(),
})

export async function POST(request: Request) {
  const ip = getClientIp(request)
  if (
    isRateLimited(ip, {
      bucket: 'academy-register-guard',
      maxRequests: 5,
      windowMs: 15 * 60 * 1000,
    })
  ) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const parsed = academySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 })
  }

  const data = parsed.data

  // Honeypot — silently discard bot submissions
  if (data.honeypot) {
    return NextResponse.json({ ok: true })
  }

  const cleanData = {
    fullName: sanitizeText(data.fullName),
    phone: sanitizeText(data.phone),
    email: sanitizeText(data.email),
    registeringFor: sanitizeText(data.registeringFor),
    message: sanitizeText(data.message),
  }

  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'marvel@marveldevelops.com'

  try {
    const adminTemplate = academyRegistrationEmail(cleanData)
    const applicantTemplate = academyConfirmationEmail(cleanData)

    await Promise.all([
      sendTransactionalEmail({
        to: adminEmail,
        subject: adminTemplate.subject,
        html: adminTemplate.html,
        fromName: 'Marvel Develops Academy',
        replyTo: cleanData.email,
      }),
      sendTransactionalEmail({
        to: cleanData.email,
        subject: applicantTemplate.subject,
        html: applicantTemplate.html,
        fromName: 'Marvel Develops Academy',
        replyTo: adminEmail,
      }),
    ])

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Academy registration email failed:', err)
    return NextResponse.json({ ok: false, error: 'Failed to send confirmation' }, { status: 500 })
  }
}
