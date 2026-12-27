import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sendAdminNotification, scheduleCustomerFollowUp } from '@/lib/server/email'
import { getClientIp, isRateLimited } from '@/lib/server/rate-limit'
import { getVisitorLocation, syncLeadToGoogleSheet } from '@/lib/server/sheets-sync'

// Sanitize inputs by stripping dangerous HTML tags to prevent HTML injection into email templates
function sanitizeText(input: string | undefined): string {
  if (!input) return ''
  return input
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/[<>]/g, '') // strip dangling brackets
    .trim()
}

const contactSchema = z.object({
  fullName: z.string().min(1).max(200),
  businessName: z.string().max(200).optional(),
  email: z.string().email(),
  whatsapp: z.string().min(1).max(40),
  industry: z.string().max(100).optional(),
  service: z.string().max(100).optional(),
  message: z.string().min(1).max(5000),
  honeypot: z.string().optional(),
})

export async function POST(request: Request) {
  const ip = getClientIp(request)

  // Anti-Spam Rate Limiter: Max 5 form submissions per 10 minutes per IP
  if (
    isRateLimited(ip, {
      windowMs: 10 * 60 * 1000,
      maxRequests: 5,
      bucket: 'contact-form-rate-limit',
    })
  ) {
    return NextResponse.json(
      { ok: false, error: 'Too many messages sent. Please wait a few minutes before trying again.' },
      { status: 429 }
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid submission data' }, { status: 400 })
  }

  const data = parsed.data

  // Honeypot — silently drop automated bot spam
  if (data.honeypot) {
    return NextResponse.json({ ok: true })
  }

  try {
    const emailData = {
      source: 'contact_form' as const,
      fullName: sanitizeText(data.fullName),
      businessName: sanitizeText(data.businessName),
      email: data.email.toLowerCase().trim(),
      whatsapp: sanitizeText(data.whatsapp),
      industry: sanitizeText(data.industry),
      service: sanitizeText(data.service),
      message: sanitizeText(data.message),
    }

    await Promise.all([
      sendAdminNotification(emailData),
      scheduleCustomerFollowUp(emailData),
      syncLeadToGoogleSheet({
        brand: 'Marvel Develops',
        name: emailData.fullName,
        email: emailData.email,
        source: `Contact Form (${emailData.service || 'General'})`,
        location: getVisitorLocation(request),
        note: `${emailData.businessName ? `Business: ${emailData.businessName} | ` : ''}WhatsApp: ${emailData.whatsapp} | ${emailData.message}`,
      }),
    ])

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Contact route error:', error)
    return NextResponse.json({ ok: false, error: 'Failed to send message. Please reach out directly on WhatsApp.' }, { status: 500 })
  }
}
