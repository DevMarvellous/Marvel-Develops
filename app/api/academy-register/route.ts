import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { academyRegistrationEmail, academyConfirmationEmail } from '@/lib/server/email-templates'
import { Resend } from 'resend'
import nodemailer from 'nodemailer'

const academySchema = z.object({
  fullName: z.string().min(1).max(200),
  phone: z.string().min(1).max(40),
  email: z.string().email(),
  registeringFor: z.string().min(1).max(100),
  message: z.string().max(2000).optional(),
  honeypot: z.string().optional(),
})

const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

function getSmtpTransport() {
  const user = process.env.BREVO_SMTP_USER
  const pass = process.env.BREVO_SMTP_KEY
  if (!user || !pass) return null
  return nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: { user, pass },
  })
}

async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (resend) {
    try {
      const fromEmail = process.env.EMAIL_FROM || 'Marvel Develops Academy <onboarding@resend.dev>'
      return await resend.emails.send({ from: fromEmail, to, subject, html })
    } catch (e) {
      console.warn('Resend failed for academy, trying SMTP fallback...', e)
    }
  }

  const smtp = getSmtpTransport()
  if (smtp) {
    return await smtp.sendMail({
      from: 'Marvel Develops Academy <marveldevelops@gmail.com>',
      to,
      subject,
      html,
    })
  }

  console.warn('No email service configured for academy registration:', { to, subject })
}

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

  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'marveldevelops@gmail.com'

  try {
    const adminTemplate = academyRegistrationEmail(cleanData)
    const applicantTemplate = academyConfirmationEmail(cleanData)

    await Promise.all([
      sendEmail({ to: adminEmail, subject: adminTemplate.subject, html: adminTemplate.html }),
      sendEmail({ to: cleanData.email, subject: applicantTemplate.subject, html: applicantTemplate.html }),
    ])

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Academy registration email failed:', err)
    return NextResponse.json({ ok: false, error: 'Failed to send confirmation' }, { status: 500 })
  }
}
