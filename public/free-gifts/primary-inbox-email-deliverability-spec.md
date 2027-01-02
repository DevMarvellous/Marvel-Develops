# Primary-Inbox Email Deliverability & Paced Batch-Sender Spec

> **By Marvellous Adepoju — Marvel Develops** (`https://marveldevelops.com`)  
> Extracted directly from a live sending setup that reached **Primary Inbox** and hit **~19% replies** on real cold/semi-cold Gmail lists — zero HTML blasts, zero bloated marketing SaaS.

---

## 1. Subdomain Isolation Architecture

Never send outbound campaigns directly from your main inbox domain (`you@yourdomain.com`). Split reputation across two identities:

| Role | Address / Record | Purpose |
|---|---|---|
| **Outbound Sending Domain** | `you@mail.yourdomain.com` | Sends via Resend / Brevo / SES; absorbs campaign reputation risk |
| **Root Mailbox (`Reply-To`)** | `you@yourdomain.com` | Receives real human replies in Hostinger / Google Workspace / Zoho |

If outbound volume ever trips a filter on `mail.yourdomain.com`, your core client mailbox stays isolated and clean.

---

## 2. Required DNS Authentication Records (`SPF`, `DKIM`, `DMARC`)

Configure these inside your DNS provider (Cloudflare, Namecheap, Hostinger) for the **sending subdomain**:

```dns
; 1. SPF (authorizes your sender — include only providers you actually send from)
mail.yourdomain.com.    TXT   "v=spf1 include:amazonses.com ~all"

; 2. DKIM (provider-specific CNAME or TXT keys copied directly from Resend/Brevo)
resend._domainkey.mail.yourdomain.com.  TXT  "p=MIGfMA0GCSqGSIb3DQEBAQUAA4..."

; 3. DMARC (start with p=none for monitoring, tighten to p=quarantine once verified)
_dmarc.yourdomain.com.  TXT   "v=DMARC1; p=none; rua=mailto:you@yourdomain.com; fo=1"
```

Verify alignment on [mail-tester.com](https://www.mail-tester.com) — target **9/10 or 10/10** before sending any batch.

---

## 3. Why Gmail Routes Emails Into "Promotions" (And How to Stay in Primary)

Gmail's tab classifier scores **content + MIME structure + sender engagement**, not just SPF/DKIM:

1. **HTML templates & tracking pixels:** Multi-column tables, hero images, colored CTA buttons, and open-tracking pixels push messages straight to Promotions. Send **`text` only** (zero `html` body).
2. **Links in Email #1:** Even 1–2 links in a first-touch email sharply raise Promotions classification. Ask a **1-line reply question** instead — replies signal Gmail to trust every follow-up in Primary.
3. **Promo vocabulary & unsubscribe footers:** Words like *"FREE"*, *"commercial"*, *"ads"*, *"training"*, *"limited offer"*, or formal *"P.S. reply 'no' and I won't email you again"* lines match automated marketing templates. Write short, conversational sentences like a normal email to one person.
4. **Sender Display Name:** Use a real person (`"Marvellous <marvel@mail.yourdomain.com>"`), never `noreply@` or `newsletter@`.

### Exact Plain-Text Payload (Resend REST API)

```json
{
  "from": "FirstName <you@mail.yourdomain.com>",
  "to": ["recipient@gmail.com"],
  "reply_to": "you@yourdomain.com",
  "subject": "Quick question, Sarah",
  "text": "Hi Sarah,\n\nI came across your contact via LinkedIn — quick question...\n\nFirstName"
}
```

*(For Brevo SMTP via Nodemailer, omit `html` entirely and pass only `text`, `from`, `to`, `replyTo`, and `subject`.)*

---

## 4. Zero-Dependency Node.js Paced Batch Sender (With Idempotency Log)

Sends **35–40 plain-text emails/day**, adds **15–25s random jitter** between requests, skips anyone already logged in `sent-log.json`, and supports `--dry-run` before sending a single email.

```js
// send-batch.mjs (Node 18+ built-in fetch, zero npm install)
// Dry run:  node send-batch.mjs --limit 36
// Live:     node send-batch.mjs --limit 36 --send

import fs from 'node:fs'

const API_KEY = process.env.RESEND_API_KEY
const FROM = 'FirstName <you@mail.yourdomain.com>'
const REPLY_TO = 'you@yourdomain.com'
const CONTACTS_FILE = './contacts.json' // [{ "name": "Jane Doe", "email": "jane@gmail.com" }]
const LOG_FILE = './sent-log.json'
const EXCLUDE = new Set(['skip@example.com'])

const args = process.argv.slice(2)
const limit = Number(args[args.indexOf('--limit') + 1] || 36)
const isLive = args.includes('--send')

const contacts = JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf8').replace(/^\uFEFF/, ''))
const sent = fs.existsSync(LOG_FILE)
  ? new Set(JSON.parse(fs.readFileSync(LOG_FILE, 'utf8')).map((e) => e.toLowerCase()))
  : new Set()

const queue = contacts
  .filter((c) => c.email && !EXCLUDE.has(c.email.toLowerCase()) && !sent.has(c.email.toLowerCase()))
  .slice(0, limit)

const firstName = (full) => {
  const word = (full || '').trim().split(/\s+/)[0] || 'there'
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

for (let i = 0; i < queue.length; i++) {
  const c = queue[i]
  const name = firstName(c.name)
  const payload = {
    from: FROM,
    to: [c.email],
    reply_to: REPLY_TO,
    subject: `Quick question, ${name}`,
    text: `Hi ${name},\n\nHope your week is going well.\n\nQuick one — which of these are you focusing on right now?\n\n1. Option A\n2. Option B\n\nJust reply 1 or 2 and I'll send the details.\n\nFirstName`,
  }

  if (!isLive) {
    console.log(`[DRY RUN ${i + 1}/${queue.length}] -> ${c.email} | Subject: ${payload.subject}`)
    continue
  }

  if (!API_KEY) throw new Error('Set RESEND_API_KEY in environment before --send')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (res.ok) {
    sent.add(c.email.toLowerCase())
    fs.writeFileSync(LOG_FILE, JSON.stringify([...sent], null, 2))
    console.log(`[${i + 1}/${queue.length}] SENT -> ${c.email}`)
  } else {
    console.error(`[${i + 1}/${queue.length}] FAIL ${res.status} -> ${c.email}: ${await res.text()}`)
  }

  if (i < queue.length - 1) {
    await sleep(15_000 + Math.floor(Math.random() * 10_000)) // 15–25s random pacing
  }
}
```

### Operational Safety Rules
- Strip UTF-8 BOM (`.replace(/^\uFEFF/, '')`) when reading JSON exported from Windows PowerShell.
- Always run a single test send to a **fresh Gmail inbox** that has never received mail from your sending domain before running Batch 1.
- Never commit `contacts.json` or `sent-log.json` to Git.
