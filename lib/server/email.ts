import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import {
  adminNotificationEmail,
  customerFollowUpEmail,
  leadMagnetDeliveryEmail,
  type EmailSubmissionData,
} from '@/lib/server/email-templates'

const DEFAULT_FROM_ADDRESS = 'marvel@marveldevelops.com'
const DEFAULT_FROM_HEADER = `Marvel Develops <${DEFAULT_FROM_ADDRESS}>`
const DEFAULT_NOTIFICATION_EMAIL = 'marvel@marveldevelops.com'

export interface EmailConfigStatus {
  provider: 'resend' | 'brevo' | 'none'
  resendConfigured: boolean
  brevoConfigured: boolean
  fromEmail: string
  notificationTo: string
  usingSandboxFrom: boolean
}

function getNotificationTo(): string {
  return (process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_NOTIFICATION_EMAIL).trim()
}

function getConfiguredFromHeader(fromName?: string): string {
  const raw = (process.env.EMAIL_FROM || process.env.RESEND_FROM_EMAIL || '').trim()
  if (!raw) {
    return fromName ? `${fromName} <${DEFAULT_FROM_ADDRESS}>` : DEFAULT_FROM_HEADER
  }

  if (!fromName) return raw

  const bracketMatch = raw.match(/<([^>]+)>/)
  const emailOnly = bracketMatch ? bracketMatch[1].trim() : raw
  return `${fromName} <${emailOnly}>`
}

function getSmtpTransport() {
  const user = process.env.BREVO_SMTP_USER?.trim()
  const pass = process.env.BREVO_SMTP_KEY?.trim()
  if (!user || !pass) return null
  return nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: { user, pass },
  })
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const resendConfigured = Boolean(process.env.RESEND_API_KEY?.trim())
  const brevoConfigured = Boolean(
    process.env.BREVO_SMTP_USER?.trim() && process.env.BREVO_SMTP_KEY?.trim()
  )
  const fromEmail = getConfiguredFromHeader()
  const notificationTo = getNotificationTo()
  const provider: 'resend' | 'brevo' | 'none' = resendConfigured
    ? 'resend'
    : brevoConfigured
    ? 'brevo'
    : 'none'

  return {
    provider,
    resendConfigured,
    brevoConfigured,
    fromEmail,
    notificationTo,
    usingSandboxFrom: fromEmail.toLowerCase().includes('onboarding@resend.dev'),
  }
}

export async function sendTransactionalEmail({
  to,
  subject,
  html,
  fromName,
  replyTo,
}: {
  to: string
  subject: string
  html: string
  fromName?: string
  replyTo?: string
}): Promise<{ provider: 'resend' | 'brevo'; id?: string }> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const notificationTo = getNotificationTo()
  const resolvedReplyTo = replyTo || notificationTo
  const fromHeader = getConfiguredFromHeader(fromName)

  let resendErrorMsg: string | null = null

  // 1. Prefer Resend if RESEND_API_KEY is configured
  if (resendApiKey) {
    const resend = new Resend(resendApiKey)
    const { data, error } = await resend.emails.send({
      from: fromHeader,
      to,
      subject,
      html,
      replyTo: resolvedReplyTo,
    })

    if (!error && data?.id) {
      return { provider: 'resend', id: data.id }
    }

    resendErrorMsg = error
      ? `${error.name || 'ResendError'}: ${error.message}`
      : 'Resend returned no message ID'
    console.error('Resend delivery error:', resendErrorMsg)
  }

  // 2. Fallback to Nodemailer / Brevo SMTP if configured
  const smtp = getSmtpTransport()
  if (smtp) {
    try {
      const smtpFrom = `${fromName || 'Marvel Develops'} <${notificationTo}>`
      const info = await smtp.sendMail({
        from: smtpFrom,
        to,
        replyTo: resolvedReplyTo,
        subject,
        html,
      })
      return { provider: 'brevo', id: info.messageId }
    } catch (smtpErr: unknown) {
      const smtpMsg = smtpErr instanceof Error ? smtpErr.message : String(smtpErr)
      console.error('Brevo SMTP delivery error:', smtpMsg)
      throw new Error(
        resendErrorMsg
          ? `Email delivery failed. Resend: ${resendErrorMsg}. SMTP fallback: ${smtpMsg}`
          : `SMTP delivery failed: ${smtpMsg}`
      )
    }
  }

  if (resendErrorMsg) {
    throw new Error(`Resend delivery failed: ${resendErrorMsg}`)
  }

  throw new Error(
    'No working email provider configured. Add RESEND_API_KEY (recommended) or valid Brevo SMTP credentials.'
  )
}

export async function sendAdminNotification(data: EmailSubmissionData): Promise<void> {
  const { subject, html } = adminNotificationEmail(data)
  await sendTransactionalEmail({
    to: getNotificationTo(),
    subject,
    html,
    replyTo: data.email,
  })
}

export async function scheduleCustomerFollowUp(data: EmailSubmissionData): Promise<void> {
  const { subject, html } = customerFollowUpEmail(data)
  await sendTransactionalEmail({
    to: data.email,
    subject,
    html,
    replyTo: getNotificationTo(),
  })
}

export async function sendLeadMagnetEmail(data: { fullName: string; email: string }): Promise<void> {
  const { subject, html } = leadMagnetDeliveryEmail(data)
  await sendTransactionalEmail({
    to: data.email,
    subject,
    html,
    replyTo: getNotificationTo(),
  })
}

export async function sendTestHealthEmail(): Promise<{
  ok: boolean
  provider: string
  id?: string
  message: string
}> {
  const status = getEmailConfigStatus()
  if (status.provider === 'none') {
    return {
      ok: false,
      provider: 'none',
      message:
        'Neither RESEND_API_KEY nor Brevo SMTP credentials are set in environment variables (.env.local / Vercel).',
    }
  }

  const timestamp = new Date().toISOString()
  try {
    const result = await sendTransactionalEmail({
      to: status.notificationTo,
      subject: 'Marvel Develops Email Health Check — Working',
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#0F172A;">
          <h2 style="margin:0 0 8px;">Email Delivery Verified</h2>
          <p style="margin:0 0 12px;color:#334155;">Your Marvel Develops transactional email test succeeded cleanly.</p>
          <ul style="color:#475569;font-size:14px;line-height:1.6;">
            <li><strong>Provider:</strong> ${status.provider}</li>
            <li><strong>From:</strong> ${status.fromEmail.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</li>
            <li><strong>Sent at:</strong> ${timestamp}</li>
          </ul>
        </div>
      `,
    })
    return {
      ok: true,
      provider: result.provider,
      id: result.id,
      message: `Test email sent to ${status.notificationTo} via ${result.provider}${result.id ? ` (id: ${result.id})` : ''}.`,
    }
  } catch (error: unknown) {
    const raw = error instanceof Error ? error.message : String(error)
    return {
      ok: false,
      provider: status.provider,
      message: raw,
    }
  }
}
