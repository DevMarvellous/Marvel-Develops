import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { sendTransactionalEmail } from '@/lib/server/email'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    if (isRateLimited(ip, { bucket: 'tools-lead', maxRequests: 15, windowMs: 15 * 60 * 1000 })) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      )
    }

    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>

    // Silent honeypot drop for bots
    if (typeof body.honeypot === 'string' && body.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, saved: false })
    }

    const email = sanitizeText(typeof body.email === 'string' ? body.email : '').toLowerCase()
    const name = sanitizeText(typeof body.name === 'string' ? body.name : '') || 'Friend'
    const tool = sanitizeText(typeof body.tool === 'string' ? body.tool : '') || 'Free Tool'
    const note = sanitizeText(typeof body.note === 'string' ? body.note : '').slice(0, 1200)

    if (!email || !EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim()
    const audienceId = process.env.RESEND_AUDIENCE_ID?.trim()
    let addedToResendContacts = false

    // 1. Add directly to Resend Contacts Audience (free forever, zero database needed)
    if (resendApiKey && audienceId) {
      try {
        const resend = new Resend(resendApiKey)
        const parts = name.split(/\s+/)
        const firstName = parts[0] || name
        const lastName = parts.slice(1).join(' ')
        await resend.contacts.create({
          email,
          firstName,
          lastName: lastName || undefined,
          unsubscribed: false,
          audienceId,
        })
        addedToResendContacts = true
      } catch (err) {
        console.warn('Resend contacts create skipped (non-fatal):', err)
      }
    }

    // 2. Non-blocking notification to Marvellous so every warm tool lead arrives in inbox
    const adminTo = (process.env.ADMIN_NOTIFICATION_EMAIL || 'marvel@marveldevelops.com').trim()
    try {
      await sendTransactionalEmail({
        to: adminTo,
        replyTo: email,
        subject: `[Marvel Develops Tool Lead] ${tool} — ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0F172A;">
            <h2 style="margin:0 0 12px;">New Free Tool Signup</h2>
            <p style="margin:0 0 6px;"><strong>Tool:</strong> ${tool}</p>
            <p style="margin:0 0 6px;"><strong>Name:</strong> ${name}</p>
            <p style="margin:0 0 12px;"><strong>Email:</strong> ${email}</p>
            ${note ? `<pre style="white-space:pre-wrap;background:#F4F4F6;border:1px solid #E5E7EB;padding:14px;border-radius:10px;font-family:sans-serif;font-size:13px;line-height:1.5;">${note}</pre>` : ''}
            <p style="margin-top:14px;font-size:12px;color:#64748B;">Resend Audience sync: ${addedToResendContacts ? 'Saved' : 'Not configured yet (set RESEND_AUDIENCE_ID in Vercel)'}</p>
          </div>
        `,
      })
    } catch (err) {
      // Never block the user's on-screen unlock if SMTP/Resend env vars aren't configured yet
      console.warn('Tool lead admin notify skipped (non-fatal):', err)
    }

    return NextResponse.json({ ok: true, saved: addedToResendContacts })
  } catch (err) {
    console.error('tools/lead error:', err)
    return NextResponse.json({ error: 'Could not save right now. Please try again.' }, { status: 500 })
  }
}
