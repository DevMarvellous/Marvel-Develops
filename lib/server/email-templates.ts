import { ACADEMY_PRICING, ACADEMY_WHATSAPP_GROUP_URL, formatNaira } from '@/lib/academy-config'

export type SubmissionSource = 'contact_form' | 'ai_planner' | 'academy_register' | 'lead_magnet'

export interface EmailSubmissionData {
  source: SubmissionSource
  fullName: string
  businessName?: string | null
  email: string
  whatsapp?: string | null
  industry?: string | null
  service?: string | null
  message: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const sourceLabel = (source: SubmissionSource) =>
  source === 'ai_planner'
    ? 'AI Project Planner'
    : source === 'academy_register'
    ? 'Academy Registration'
    : source === 'lead_magnet'
    ? 'Lead Magnet (2026 Audit Checklist)'
    : 'Contact Form'

export function adminNotificationEmail(data: EmailSubmissionData): { subject: string; html: string } {
  const rows: Array<[string, string | null | undefined]> = [
    ['Source', sourceLabel(data.source)],
    ['Name', data.fullName],
    ['Business', data.businessName],
    ['Email', data.email],
    ['WhatsApp', data.whatsapp],
    ['Industry', data.industry],
    ['Service', data.service],
  ]

  const rowsHtml = rows
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => {
      let displayValue = escapeHtml(String(value))
      if (label === 'WhatsApp' && value) {
        const cleanNumber = String(value).replace(/[^0-9]/g, '')
        displayValue = `<a href="https://wa.me/${cleanNumber}" style="color:#4F46E5;">${escapeHtml(String(value))}</a>`
      }
      return `<tr><td style="padding:6px 12px;color:#64748B;font-size:13px;">${escapeHtml(label)}</td><td style="padding:6px 12px;font-size:14px;color:#0F172A;">${displayValue}</td></tr>`
    })
    .join('')

  return {
    subject: `New ${sourceLabel(data.source)} lead — ${data.fullName}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
        <h2 style="color:#0F172A;">New lead from ${escapeHtml(sourceLabel(data.source))}</h2>
        <table style="border-collapse:collapse;width:100%;margin-bottom:16px;">${rowsHtml}</table>
        <p style="color:#64748B;font-size:13px;margin-bottom:4px;">Message</p>
        <p style="font-size:14px;color:#0F172A;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `,
  }
}

export function customerFollowUpEmail(data: EmailSubmissionData): { subject: string; html: string } {
  return {
    subject: `Thanks for reaching out, ${data.fullName.split(' ')[0]} — here's what happens next`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0F172A;">
        <p>Hi ${escapeHtml(data.fullName.split(' ')[0])},</p>
        <p>Thanks for telling us about your project — we've got it, and a real
        person from the Marvel Develops team will get back to you within 24 hours.</p>
        <p style="color:#64748B;font-size:13px;margin-bottom:4px;">What you told us:</p>
        <p style="font-size:14px;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
        <p>Want to talk sooner? Chat with us directly on WhatsApp:</p>
        <p>
          <a href="https://wa.me/2349030891731" style="color:#4F46E5;font-weight:600;">
            wa.me/2349030891731
          </a>
        </p>
        <p style="color:#64748B;font-size:13px;">— The Marvel Develops team</p>
      </div>
    `,
  }
}

// ============================================================================
// Academy registration admin notification
// ============================================================================

export interface AcademyRegistrationData {
  fullName: string
  phone: string
  email: string
  registeringFor: string
  message?: string | null
}

export function academyRegistrationEmail(
  data: AcademyRegistrationData
): { subject: string; html: string } {
  const rows: Array<[string, string | null | undefined]> = [
    ['Name', data.fullName],
    ['Phone / WhatsApp', data.phone],
    ['Email', data.email],
    ['Registering for', data.registeringFor],
  ]

  const rowsHtml = rows
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => {
      let displayValue = escapeHtml(String(value))
      if (label === 'Phone / WhatsApp' && value) {
        const cleanNumber = String(value).replace(/[^0-9]/g, '')
        displayValue = `<a href="https://wa.me/${cleanNumber}" style="color:#4F46E5;">${escapeHtml(String(value))}</a>`
      }
      return `<tr><td style="padding:6px 12px;color:#64748B;font-size:13px;">${escapeHtml(label)}</td><td style="padding:6px 12px;font-size:14px;color:#0F172A;">${displayValue}</td></tr>`
    })
    .join('')

  return {
    subject: `🎓 New Academy Registration — ${data.fullName}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
        <h2 style="color:#0F172A;">New Academy Registration</h2>
        <p style="color:#64748B;font-size:13px;margin-bottom:12px;">Someone has registered interest in Marvel Develops Academy (August 2026 cohort).</p>
        <table style="border-collapse:collapse;width:100%;margin-bottom:16px;">${rowsHtml}</table>
        ${data.message ? `<p style="color:#64748B;font-size:13px;margin-bottom:4px;">Message</p><p style="font-size:14px;color:#0F172A;white-space:pre-wrap;">${escapeHtml(data.message)}</p>` : ''}
        <hr style="border:none;border-top:1px solid #E5E7EB;margin:20px 0;" />
        <p style="color:#64748B;font-size:12px;">Reply to this email or WhatsApp the registrant to follow up.</p>
      </div>
    `,
  }
}

// ============================================================================
// Academy registration — confirmation email sent TO THE REGISTRANT
// ============================================================================

export function academyConfirmationEmail(
  data: AcademyRegistrationData
): { subject: string; html: string } {
  const firstName = escapeHtml(data.fullName.split(' ')[0])

  return {
    subject: `You're registered! Marvel Develops Academy — August 2026`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0F172A;">

        <!-- Header -->
        <div style="background:#0F172A;border-radius:16px 16px 0 0;padding:32px 32px 24px;text-align:center;">
          <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#F59E0B;font-weight:600;">Marvel Develops</p>
          <h1 style="margin:0;font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Academy</h1>
          <p style="margin:12px 0 0;font-size:13px;color:rgba(255,255,255,0.55);">August 17, 2026 &nbsp;&middot;&nbsp; Online &nbsp;&middot;&nbsp; 8 Weeks</p>
        </div>

        <!-- Body -->
        <div style="border:1px solid #E5E7EB;border-top:none;border-radius:0 0 16px 16px;padding:32px;">
          <p style="margin:0 0 16px;">Hi ${firstName},</p>
          <p style="margin:0 0 16px;line-height:1.6;">You're in — we've received your registration for <strong>Marvel Develops Academy (August 2026 cohort)</strong>. We'll be in touch shortly with everything you need to know before the programme starts.</p>

          <!-- What you signed up for -->
          <div style="background:#F4F4F6;border-radius:12px;padding:20px;margin:20px 0;">
            <p style="margin:0 0 12px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.1em;color:#9CA3AF;">Your registration details</p>
            <table style="border-collapse:collapse;width:100%;">
              <tr>
                <td style="padding:4px 0;font-size:13px;color:#64748B;width:130px;">Name</td>
                <td style="padding:4px 0;font-size:14px;color:#0F172A;font-weight:500;">${escapeHtml(data.fullName)}</td>
              </tr>
              <tr>
                <td style="padding:4px 0;font-size:13px;color:#64748B;">Phone</td>
                <td style="padding:4px 0;font-size:14px;color:#0F172A;font-weight:500;">${escapeHtml(data.phone)}</td>
              </tr>
              <tr>
                <td style="padding:4px 0;font-size:13px;color:#64748B;">Registering for</td>
                <td style="padding:4px 0;font-size:14px;color:#0F172A;font-weight:500;">${escapeHtml(data.registeringFor)}</td>
              </tr>
              <tr>
                <td style="padding:4px 0;font-size:13px;color:#64748B;">Start date</td>
                <td style="padding:4px 0;font-size:14px;color:#0F172A;font-weight:500;">Monday, August 17, 2026</td>
              </tr>
              <tr>
                <td style="padding:4px 0;font-size:13px;color:#64748B;">Format</td>
                <td style="padding:4px 0;font-size:14px;color:#0F172A;font-weight:500;">Online (Zoom / Google Meet)</td>
              </tr>
            </table>
          </div>

          <!-- Key details -->
          <p style="margin:0 0 8px;font-size:13px;color:#64748B;">A few quick things to know:</p>
          <ul style="margin:0 0 20px;padding-left:20px;">
            <li style="font-size:14px;line-height:1.7;color:#374151;">Total programme cost is <strong>${formatNaira(ACADEMY_PRICING.totalPrice)}</strong> &mdash; payable in 3 instalments (${formatNaira(ACADEMY_PRICING.installments[0].amount)} at enrollment, ${formatNaira(ACADEMY_PRICING.installments[1].amount)} at week 4, ${formatNaira(ACADEMY_PRICING.installments[2].amount)} at week 6).</li>
            <li style="font-size:14px;line-height:1.7;color:#374151;">You will receive a certificate of completion at the end.</li>
            <li style="font-size:14px;line-height:1.7;color:#374151;">Full refund available if you withdraw before the end of week 2.</li>
          </ul>

          <p style="margin:0 0 16px;line-height:1.6;">Join our official WhatsApp group for updates, or message us directly if you have any questions:</p>

          <!-- WhatsApp CTAs -->
          <div style="text-align:center;margin:24px 0;">
            <a href="${ACADEMY_WHATSAPP_GROUP_URL}" style="display:inline-block;background:#25D366;color:#ffffff;font-weight:700;font-size:15px;padding:14px 28px;border-radius:9999px;text-decoration:none;margin-bottom:10px;">Join WhatsApp Group</a>
            <br />
            <a href="https://wa.me/2349030891731?text=Hi%2C%20I%20just%20registered%20for%20Marvel%20Develops%20Academy" style="display:inline-block;background:#F1F5F9;color:#0F172A;font-weight:600;font-size:14px;padding:10px 24px;border-radius:9999px;text-decoration:none;margin-top:6px;">Message Direct on WhatsApp</a>
          </div>

          <p style="margin:24px 0 0;font-size:13px;color:#9CA3AF;">— The Marvel Develops team<br />marveldevelops.com/academy</p>
        </div>

      </div>
    `,
  }
}

// ============================================================================
// Lead Magnet Delivery Email
// ============================================================================

export function leadMagnetDeliveryEmail(data: { fullName: string; email: string }): {
  subject: string
  html: string
} {
  const firstName = data.fullName.split(' ')[0] || 'there'
  return {
    subject: `Your 2026 Business Systems & Automation Checklist — Marvel Develops`,
    html: `
      <div style="font-family:sans-serif;max-width:580px;margin:0 auto;color:#0F172A;line-height:1.6;">
        <div style="background:#0A0F1E;padding:24px;border-radius:12px;margin-bottom:24px;text-align:center;">
          <h1 style="color:#ffffff;font-size:22px;margin:0;font-weight:800;letter-spacing:-0.5px;">Marvel Develops</h1>
          <p style="color:#F59E0B;font-size:12px;margin:6px 0 0 0;font-family:monospace;text-transform:uppercase;letter-spacing:1px;">Business Systems &amp; Automation Audit</p>
        </div>

        <p>Hi ${escapeHtml(firstName)},</p>
        <p>Thank you for requesting <strong>The 2026 Business Systems &amp; Automation Audit Checklist</strong> (including the 6-Week Software MVP Scope Blueprint).</p>

        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:24px;margin:24px 0;text-align:center;">
          <h3 style="margin:0 0 8px 0;font-size:18px;color:#0F172A;">Your Automation Checklist is Ready</h3>
          <p style="margin:0 0 16px 0;color:#64748B;font-size:14px;">Instant access to our step-by-step audit, scope guide, and automation blueprints.</p>
          <a href="https://marveldevelops.com/checklist" style="display:inline-block;background:#2563EB;color:#ffffff;padding:12px 28px;border-radius:9999px;font-weight:700;text-decoration:none;font-size:14px;">
            Open Interactive Checklist &amp; PDF &rarr;
          </a>
        </div>

        <h4 style="margin:20px 0 8px;color:#0F172A;font-size:15px;">What to do with this checklist:</h4>
        <ol style="padding-left:20px;margin:0 0 20px;color:#334155;font-size:14px;">
          <li style="margin-bottom:6px;"><strong>Identify bottlenecks</strong>: Highlight the 2–3 daily tasks where your staff spends more than 1 hour (e.g. status inquiries, manual invoicing, copy-pasting data).</li>
          <li style="margin-bottom:6px;"><strong>Run the ROI calculation</strong>: Calculate how many payroll hours or lost leads can be saved every month.</li>
          <li style="margin-bottom:6px;"><strong>Automate the first task</strong>: Connect the easiest workflow first with webhooks or a simple portal.</li>
        </ol>

        <p style="font-size:14px;color:#475569;background:#EFF6FF;border-left:4px solid #2563EB;padding:12px 16px;border-radius:6px;">
          <strong>Need an expert second opinion?</strong> If you want Marvellous to personally review your current workflow and advise on what to automate first, reply directly to this email or chat on WhatsApp (<a href="https://wa.me/2349030891731" style="color:#2563EB;font-weight:600;">+234 903 089 1731</a>).
        </p>

        <p style="color:#64748B;font-size:13px;margin-top:24px;">— Marvellous Adepoju<br />Lead Architect, Marvel Develops<br />marveldevelops.com</p>
      </div>
    `,
  }
}
