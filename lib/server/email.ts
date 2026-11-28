import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import {
  adminNotificationEmail,
  customerFollowUpEmail,
  leadMagnetDeliveryEmail,
  type EmailSubmissionData,
} from '@/lib/server/email-templates'

const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

const brevoUser = process.env.BREVO_SMTP_USER
const brevoPass = process.env.BREVO_SMTP_KEY

function getSmtpTransport() {
  if (!brevoUser || !brevoPass) return null
  return nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: { user: brevoUser, pass: brevoPass },
  })
}

const FROM_EMAIL = process.env.EMAIL_FROM || 'Marvel Develops <onboarding@resend.dev>'
const NOTIFICATION_TO = process.env.ADMIN_NOTIFICATION_EMAIL || 'marveldevelops@gmail.com'

async function sendMailHelper({ to, subject, html }: { to: string; subject: string; html: string }) {
  // 1. Prefer Resend if RESEND_API_KEY is configured
  if (resend) {
    try {
      const { data, error } = await resend.emails.send({
        from: FROM_EMAIL,
        to,
        subject,
        html,
      })
      if (error) {
        console.error('Resend delivery error:', error)
        throw error
      }
      return data
    } catch (err) {
      console.warn('Resend failed, checking SMTP fallback...', err)
    }
  }

  // 2. Fallback to Nodemailer / Brevo SMTP
  const smtp = getSmtpTransport()
  if (smtp) {
    return await smtp.sendMail({
      from: 'Marvel Develops <marveldevelops@gmail.com>',
      to,
      subject,
      html,
    })
  }

  console.warn('Neither RESEND_API_KEY nor BREVO credentials configured. Logging email:', { to, subject })
}

export async function sendAdminNotification(data: EmailSubmissionData): Promise<void> {
  const { subject, html } = adminNotificationEmail(data)
  await sendMailHelper({ to: NOTIFICATION_TO, subject, html })
}

export async function scheduleCustomerFollowUp(data: EmailSubmissionData): Promise<void> {
  const { subject, html } = customerFollowUpEmail(data)
  await sendMailHelper({ to: data.email, subject, html })
}

export async function sendLeadMagnetEmail(data: { fullName: string; email: string }): Promise<void> {
  const { subject, html } = leadMagnetDeliveryEmail(data)
  await sendMailHelper({ to: data.email, subject, html })
}
