import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { sendTransactionalEmail } from '@/lib/server/email'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getVisitorLocation(request: Request): string {
  const country =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    ''
  const rawCity = request.headers.get('x-vercel-ip-city') || ''
  let city = ''
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity)
    } catch {
      city = rawCity
    }
  }
  const region = request.headers.get('x-vercel-ip-country-region') || ''
  const parts = [city, region, country].filter((p) => p && p !== 'unknown')
  return parts.length > 0 ? parts.join(', ') : 'Unknown (local or VPN)'
}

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
    const visitorLocation = getVisitorLocation(request)

    // Optional Google Sheets Apps Script webhook sync (free permanent spreadsheet storage)
    const sheetsWebhook = process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL?.trim()
    if (sheetsWebhook) {
      try {
        await fetch(sheetsWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            brand: 'Marvel Develops',
            timestamp: new Date().toISOString(),
            name,
            email,
            source: tool,
            location: visitorLocation,
            note,
          }),
        })
      } catch (sheetErr) {
        console.warn('Google Sheets webhook sync skipped (non-fatal):', sheetErr)
      }
    }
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
            <p style="margin:0 0 6px;"><strong>Email:</strong> ${email}</p>
            <p style="margin:0 0 12px;"><strong>Location:</strong> ${visitorLocation}</p>
            ${note ? `<pre style="white-space:pre-wrap;background:#F4F4F6;border:1px solid #E5E7EB;padding:14px;border-radius:10px;font-family:sans-serif;font-size:13px;line-height:1.5;">${note}</pre>` : ''}
            <p style="margin-top:14px;font-size:12px;color:#64748B;">Resend Audience sync: ${addedToResendContacts ? 'Saved' : 'Not configured yet (set RESEND_AUDIENCE_ID in Vercel)'}</p>
          </div>
        `,
      })
    } catch (err) {
      // Never block the user's on-screen unlock if SMTP/Resend env vars aren't configured yet
      console.warn('Tool lead admin notify skipped (non-fatal):', err)
    }

    // 3. Clean, spam-safe scenario-aware confirmation email to the visitor (1 transactional reply)
    try {
      const lowerTool = tool.toLowerCase()
      let userSubject = `Here is your resource from Marvel Develops`
      let userIntro = `Thanks for trying <strong>${tool}</strong> on marveldevelops.com.`
      let userNext = `If you ever want help building a fast website, custom client portal, or AI automation for your business, just hit Reply—this goes straight to my personal inbox.`

      if (lowerTool.includes('free gift')) {
        userSubject = `Your free download from Marvel Develops (${tool.replace(/^Free Gift:\s*/i, '')})`
        userIntro = `Thanks for grabbing <strong>${tool.replace(/^Free Gift:\s*/i, '')}</strong>. You can revisit all free downloads anytime at <a href="https://marveldevelops.com/free" style="color:#4F46E5;">marveldevelops.com/free</a>.`
      } else if (lowerTool.includes('wrapped')) {
        userSubject = `Your LinkedIn Wrapped + next step — Marvellous Adepoju`
        userIntro = `Thanks for using my LinkedIn Wrapped generator! Whenever you're ready to tighten your headline and About bio so those views turn into clients, try my free <a href="https://marveldevelops.com/tools/linkedin-optimizer" style="color:#4F46E5;">AI LinkedIn Profile Optimizer</a>.`
      } else if (lowerTool.includes('website')) {
        userSubject = `Your Website SEO & AI-Search starter files — Marvel Develops`
        userIntro = `Thanks for scanning your site on marveldevelops.com! Your custom <code>llms.txt</code> and Schema starter files are unlocked on screen.`
        userNext = `Want me to look at your site and tell you the top 2 fixes I would tackle first? Just reply to this email with your URL.`
      } else if (lowerTool.includes('invoice')) {
        userSubject = `Your 5 Polite Payment-Chaser Scripts — Marvel Develops`
        userIntro = `Thanks for using the Free Invoice & Receipt PDF Studio! All 5 WhatsApp & email reminder scripts are unlocked on screen.`
        userNext = `If you ever get tired of sending invoices and chasing payments manually, reply here—I build automated invoicing systems and client portals.`
      }

      await sendTransactionalEmail({
        to: email,
        replyTo: adminTo,
        subject: userSubject,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0F172A;line-height:1.6;">
            <p style="margin:0 0 12px;">Hi ${name},</p>
            <p style="margin:0 0 12px;">${userIntro}</p>
            <p style="margin:0 0 16px;">${userNext}</p>
            <p style="margin:0;color:#475569;font-size:13px;">Best,<br/><strong>Marvellous Adepoju</strong><br/>Marvel Develops · <a href="https://marveldevelops.com" style="color:#4F46E5;">marveldevelops.com</a></p>
          </div>
        `,
      })
    } catch (confirmErr) {
      console.warn('Visitor auto-confirmation skipped (non-fatal):', confirmErr)
    }

    return NextResponse.json({ ok: true, saved: addedToResendContacts })
  } catch (err) {
    console.error('tools/lead error:', err)
    return NextResponse.json({ error: 'Could not save right now. Please try again.' }, { status: 500 })
  }
}
