'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Plus,
  Trash2,
  Printer,
  Copy,
  Check,
  Save,
  FolderOpen,
  RotateCcw,
  FileText,
  Sparkles,
} from 'lucide-react'

type DocType = 'INVOICE' | 'QUOTE' | 'RECEIPT'
type DocStatus = 'UNPAID' | 'DEPOSIT DUE' | 'PAID' | 'DRAFT' | 'ESTIMATE'
type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR'

interface LineItem {
  id: string
  title: string
  description: string
  qty: number
  unitPrice: number
}

interface SenderSettings {
  brandName: string
  ownerName: string
  tagline: string
  email: string
  phone: string
  website: string
  location: string
  localBankDetails: string
  foreignBankDetails: string
  paymentLink: string
  defaultTerms: string
}

interface InvoiceRecord {
  id: string
  savedAt: string
  docType: DocType
  status: DocStatus
  docNumber: string
  issueDate: string
  dueDate: string
  currency: CurrencyCode
  projectTitle: string
  clientName: string
  clientCompany: string
  clientEmail: string
  clientAddress: string
  items: LineItem[]
  discountPercent: number
  taxPercent: number
  depositPercent: number
  useDepositSplit: boolean
  notes: string
  terms: string
  sender: SenderSettings
}

const SETTINGS_KEY = 'marvel_invoice_sender_defaults_v1'
const HISTORY_KEY = 'marvel_invoice_history_v1'

const DEFAULT_SENDER: SenderSettings = {
  brandName: 'Marvel Develops',
  ownerName: 'Marvellous Adepoju',
  tagline: 'Software Engineering · Conversion Websites · SEO & AI Automation',
  email: 'marvel@marveldevelops.com',
  phone: '+234 903 089 1731',
  website: 'https://marveldevelops.com',
  location: 'Nigeria · Remote Worldwide',
  localBankDetails:
    'Bank Name: [Add Your Bank]\nAccount Name: Marvellous Adepoju\nAccount Number: [Add 10-Digit NUBAN]',
  foreignBankDetails:
    'Provider: [Grey / Payoneer / Wise]\nAccount Name: Marvellous Adepoju\nAccount / IBAN / Routing: [Add Details]',
  paymentLink: '',
  defaultTerms:
    '50% upfront deposit secures your build slot and starts work; remaining 50% is due upon final approval before handover. Includes 2 focused revision rounds. Client receives 100% ownership of all source code, domains, and assets upon final payment.',
}

const SERVICE_PRESETS: {
  label: string
  title: string
  description: string
  ngn: number
  usd: number
}[] = [
  {
    label: 'Business Website',
    title: 'Custom Conversion Website (Next.js)',
    description:
      'Mobile-first design, sub-second speed, contact/WhatsApp lead flow, Google SEO & AI search basics',
    ngn: 250000,
    usd: 650,
  },
  {
    label: 'Ad Landing Page',
    title: 'Dedicated Campaign Landing Page (/start)',
    description:
      'High-converting mobile landing page built for paid ads with Meta Pixel & GA4 event tracking',
    ngn: 120000,
    usd: 300,
  },
  {
    label: 'SEO & AI Search',
    title: 'Technical SEO & AI Search (GEO) Setup',
    description:
      'Service page optimization, JSON-LD schema, llms.txt, Search Console, Bing IndexNow & speed audit',
    ngn: 100000,
    usd: 280,
  },
  {
    label: 'Workflow Automation',
    title: 'Business Workflow Automation (n8n / Email)',
    description:
      'Automated lead capture, CRM sheet logging, instant alerts & automated client confirmation emails',
    ngn: 150000,
    usd: 400,
  },
  {
    label: 'Website AI Chatbot',
    title: 'Custom Website AI Assistant (Gemini)',
    description:
      'Grounded Q&A assistant trained on your real services/FAQ with rate limiting & lead handoff',
    ngn: 150000,
    usd: 400,
  },
  {
    label: 'Custom Web App',
    title: 'Custom Business Portal / Dashboard',
    description:
      'Tailored internal web tool or client portal built with secure authentication & clean mobile UX',
    ngn: 450000,
    usd: 1200,
  },
]

const CURRENCY_META: Record<CurrencyCode, { symbol: string; locale: string; decimals: number }> = {
  NGN: { symbol: '₦', locale: 'en-NG', decimals: 0 },
  USD: { symbol: '$', locale: 'en-US', decimals: 2 },
  GBP: { symbol: '£', locale: 'en-GB', decimals: 2 },
  EUR: { symbol: '€', locale: 'de-DE', decimals: 2 },
}

function formatCurrency(amount: number, currency: CurrencyCode): string {
  const safe = Number.isFinite(amount) ? amount : 0
  const meta = CURRENCY_META[currency]
  const formatted = safe.toLocaleString(meta.locale, {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  })
  return `${meta.symbol}${formatted}`
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function todayIso(offsetDays = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

function formatReadableDate(iso: string): string {
  if (!iso) return '—'
  const d = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

function makeItemId(): string {
  return `md-li-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

export function AdminInvoiceBuilder() {
  const [sender, setSender] = useState<SenderSettings>(DEFAULT_SENDER)
  const [docType, setDocType] = useState<DocType>('INVOICE')
  const [status, setStatus] = useState<DocStatus>('DEPOSIT DUE')
  const [docNumber, setDocNumber] = useState('MD-2026-001')
  const [issueDate, setIssueDate] = useState(() => todayIso(0))
  const [dueDate, setDueDate] = useState(() => todayIso(7))
  const [currency, setCurrency] = useState<CurrencyCode>('NGN')
  const [projectTitle, setProjectTitle] = useState('Business Website & SEO Build')

  const [clientName, setClientName] = useState('')
  const [clientCompany, setClientCompany] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [clientAddress, setClientAddress] = useState('')

  const [items, setItems] = useState<LineItem[]>([
    {
      id: 'init-1',
      title: SERVICE_PRESETS[0].title,
      description: SERVICE_PRESETS[0].description,
      qty: 1,
      unitPrice: SERVICE_PRESETS[0].ngn,
    },
  ])

  const [discountPercent, setDiscountPercent] = useState<number>(0)
  const [taxPercent, setTaxPercent] = useState<number>(0)
  const [useDepositSplit, setUseDepositSplit] = useState<boolean>(true)
  const [depositPercent, setDepositPercent] = useState<number>(50)
  const [notes, setNotes] = useState(
    'Thank you for working with Marvel Develops. Reply on WhatsApp or email anytime if you have questions.'
  )
  const [terms, setTerms] = useState(DEFAULT_SENDER.defaultTerms)

  const [savedHistory, setSavedHistory] = useState<InvoiceRecord[]>([])
  const [showSenderEditor, setShowSenderEditor] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)

  useEffect(() => {
    try {
      const savedSender = localStorage.getItem(SETTINGS_KEY)
      if (savedSender) {
        const parsed = JSON.parse(savedSender) as Partial<SenderSettings>
        setSender((prev) => ({ ...prev, ...parsed }))
        if (parsed.defaultTerms) setTerms(parsed.defaultTerms)
      }
      const savedHist = localStorage.getItem(HISTORY_KEY)
      if (savedHist) {
        const list = JSON.parse(savedHist) as InvoiceRecord[]
        setSavedHistory(list)
        if (list.length > 0) {
          setDocNumber(`MD-${new Date().getFullYear()}-${String(list.length + 1).padStart(3, '0')}`)
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [])

  const flashToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2600)
  }

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.unitPrice),
      0
    )
    const discountAmt = subtotal * (Math.min(100, Math.max(0, discountPercent)) / 100)
    const afterDiscount = Math.max(0, subtotal - discountAmt)
    const taxAmt = afterDiscount * (Math.min(100, Math.max(0, taxPercent)) / 100)
    const grandTotal = afterDiscount + taxAmt
    const depositRatio = useDepositSplit ? Math.min(100, Math.max(0, depositPercent)) / 100 : 1
    const amountDueNow = grandTotal * depositRatio
    const balanceLater = Math.max(0, grandTotal - amountDueNow)
    return { subtotal, discountAmt, taxAmt, grandTotal, amountDueNow, balanceLater }
  }, [items, discountPercent, taxPercent, useDepositSplit, depositPercent])

  const handleSaveSenderDefaults = () => {
    try {
      const nextSender = { ...sender, defaultTerms: terms }
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSender))
      setSender(nextSender)
      flashToast('Saved your Marvel Develops sender & bank details as defaults.')
    } catch {
      flashToast('Could not save to browser storage.')
    }
  }

  const handleAddBlankItem = () => {
    setItems((prev) => [
      ...prev,
      { id: makeItemId(), title: '', description: '', qty: 1, unitPrice: 0 },
    ])
  }

  const handleAddPreset = (preset: (typeof SERVICE_PRESETS)[number]) => {
    const price = currency === 'NGN' ? preset.ngn : preset.usd
    setItems((prev) => [
      ...prev,
      {
        id: makeItemId(),
        title: preset.title,
        description: preset.description,
        qty: 1,
        unitPrice: price,
      },
    ])
  }

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)))
  }

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev))
  }

  const handleSaveToHistory = () => {
    const record: InvoiceRecord = {
      id: `md-inv-${Date.now()}`,
      savedAt: new Date().toISOString(),
      docType,
      status,
      docNumber,
      issueDate,
      dueDate,
      currency,
      projectTitle,
      clientName,
      clientCompany,
      clientEmail,
      clientAddress,
      items,
      discountPercent,
      taxPercent,
      depositPercent,
      useDepositSplit,
      notes,
      terms,
      sender,
    }
    const next = [record, ...savedHistory.filter((r) => r.docNumber !== docNumber)].slice(0, 40)
    setSavedHistory(next)
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      flashToast(`Saved ${docNumber} to local history.`)
    } catch {
      flashToast('Saved in session (browser storage full).')
    }
  }

  const handleLoadRecord = (rec: InvoiceRecord) => {
    setDocType(rec.docType)
    setStatus(rec.status)
    setDocNumber(rec.docNumber)
    setIssueDate(rec.issueDate)
    setDueDate(rec.dueDate)
    setCurrency(rec.currency)
    setProjectTitle(rec.projectTitle)
    setClientName(rec.clientName)
    setClientCompany(rec.clientCompany)
    setClientEmail(rec.clientEmail)
    setClientAddress(rec.clientAddress)
    setItems(rec.items.length > 0 ? rec.items : items)
    setDiscountPercent(rec.discountPercent)
    setTaxPercent(rec.taxPercent)
    setDepositPercent(rec.depositPercent)
    setUseDepositSplit(rec.useDepositSplit)
    setNotes(rec.notes)
    setTerms(rec.terms)
    setSender(rec.sender)
    setShowHistory(false)
    flashToast(`Loaded ${rec.docNumber}.`)
  }

  const handleDeleteRecord = (id: string) => {
    const next = savedHistory.filter((r) => r.id !== id)
    setSavedHistory(next)
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  const handleNewBlank = () => {
    const nextNum = `MD-${new Date().getFullYear()}-${String(savedHistory.length + 1).padStart(3, '0')}`
    setDocNumber(nextNum)
    setIssueDate(todayIso(0))
    setDueDate(todayIso(7))
    setClientName('')
    setClientCompany('')
    setClientEmail('')
    setClientAddress('')
    setStatus(docType === 'QUOTE' ? 'ESTIMATE' : 'DEPOSIT DUE')
    flashToast(`Started fresh document ${nextNum}.`)
  }

  const plainSummaryText = useMemo(() => {
    const lines = items
      .filter((i) => i.title.trim())
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title}${i.qty > 1 ? ` (x${i.qty})` : ''} — ${formatCurrency(
            i.qty * i.unitPrice,
            currency
          )}`
      )
      .join('\n')

    const paymentBlock =
      currency === 'NGN' ? sender.localBankDetails : sender.foreignBankDetails

    return `${sender.brandName.toUpperCase()} — ${docType} #${docNumber}
Project: ${projectTitle || 'Software & Web Project'}
Client: ${clientName || '[Client Name]'}${clientCompany ? ` (${clientCompany})` : ''}
Issued: ${formatReadableDate(issueDate)} | Due: ${formatReadableDate(dueDate)}

Items:
${lines || '• [Add services]'}

Total: ${formatCurrency(totals.grandTotal, currency)}${
      useDepositSplit && depositPercent < 100
        ? `\nDue Now (${depositPercent}% Deposit): ${formatCurrency(totals.amountDueNow, currency)}\nBalance on Delivery (${100 - depositPercent}%): ${formatCurrency(totals.balanceLater, currency)}`
        : ''
    }

Payment Details:
${paymentBlock}${sender.paymentLink ? `\nOnline Payment Link: ${sender.paymentLink}` : ''}

Contact: ${sender.ownerName} | ${sender.email} | ${sender.phone}`
  }, [
    sender,
    docType,
    docNumber,
    projectTitle,
    clientName,
    clientCompany,
    issueDate,
    dueDate,
    items,
    currency,
    totals,
    useDepositSplit,
    depositPercent,
  ])

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(plainSummaryText)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = plainSummaryText
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedSummary(true)
    setTimeout(() => setCopiedSummary(false), 2000)
  }

  const handlePrintPdf = () => {
    const win = window.open('', '_blank')
    if (!win) {
      flashToast('Pop-up blocked — allow pop-ups for this site to save PDF.')
      return
    }

    const rowsHtml = items
      .map((item) => {
        const lineTotal = Math.max(0, item.qty) * Math.max(0, item.unitPrice)
        return `
        <tr>
          <td style="padding:14px 12px 14px 0;border-bottom:1px solid #E2E8F0;vertical-align:top;">
            <div style="font-weight:700;font-size:13.5px;color:#0A0F1E;">${escapeHtml(item.title || 'Project Deliverable')}</div>
            ${
              item.description.trim()
                ? `<div style="margin-top:4px;font-size:12px;line-height:1.5;color:#475569;">${escapeHtml(item.description)}</div>`
                : ''
            }
          </td>
          <td style="padding:14px 8px;border-bottom:1px solid #E2E8F0;text-align:right;font-family:ui-monospace,monospace;font-size:12.5px;color:#334155;vertical-align:top;">${item.qty}</td>
          <td style="padding:14px 8px;border-bottom:1px solid #E2E8F0;text-align:right;font-family:ui-monospace,monospace;font-size:12.5px;color:#334155;vertical-align:top;">${escapeHtml(formatCurrency(item.unitPrice, currency))}</td>
          <td style="padding:14px 0 14px 8px;border-bottom:1px solid #E2E8F0;text-align:right;font-family:ui-monospace,monospace;font-weight:700;font-size:13px;color:#0A0F1E;vertical-align:top;">${escapeHtml(formatCurrency(lineTotal, currency))}</td>
        </tr>`
      })
      .join('')

    const activePaymentDetails =
      currency === 'NGN' ? sender.localBankDetails : sender.foreignBankDetails

    const statusBadgeBg =
      status === 'PAID'
        ? '#ECFDF5;color:#047857;border-color:#A7F3D0'
        : status === 'DEPOSIT DUE' || status === 'UNPAID'
        ? '#EFF6FF;color:#1D4ED8;border-color:#BFDBFE'
        : '#F1F5F9;color:#334155;border-color:#CBD5E1'

    win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(sender.brandName)} ${escapeHtml(docType)} ${escapeHtml(docNumber)}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
      color: #0A0F1E;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet { max-width: 780px; margin: 0 auto; padding: 6px 0; }
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding-bottom: 22px; border-bottom: 2px solid #0A0F1E; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .monogram { width: 38px; height: 38px; border-radius: 10px; background: #0A0F1E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 16px; letter-spacing: -0.04em; }
    .brand-name { font-size: 21px; font-weight: 800; letter-spacing: -0.03em; color: #0A0F1E; }
    .brand-sub { font-size: 11.5px; color: #475569; margin-top: 3px; }
    .doc-meta { text-align: right; }
    .doc-type { font-size: 26px; font-weight: 900; letter-spacing: -0.03em; color: #1A56DB; line-height: 1; }
    .doc-num { margin-top: 6px; font-family: ui-monospace, monospace; font-size: 13px; font-weight: 700; color: #334155; }
    .badge { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 999px; border: 1px solid; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; letter-spacing: 0.04em; background:${statusBadgeBg}; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 22px; }
    .box-label { font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748B; margin-bottom: 6px; }
    .party-name { font-size: 15px; font-weight: 700; color: #0A0F1E; }
    .party-line { font-size: 12.5px; color: #334155; line-height: 1.55; margin-top: 2px; }
    .meta-strip { margin-top: 20px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; }
    .meta-k { font-family: ui-monospace, monospace; font-size: 10px; text-transform: uppercase; color: #64748B; letter-spacing: 0.06em; }
    .meta-v { font-size: 13px; font-weight: 700; color: #0A0F1E; margin-top: 3px; }
    table { width: 100%; border-collapse: collapse; margin-top: 22px; }
    th { text-align: left; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748B; padding: 10px 8px 10px 0; border-bottom: 1.5px solid #0A0F1E; }
    th.r { text-align: right; }
    .summary-wrap { display: flex; justify-content: flex-end; margin-top: 18px; }
    .summary { width: 320px; }
    .sum-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; color: #334155; }
    .sum-row.total { border-top: 2px solid #0A0F1E; margin-top: 6px; padding-top: 10px; font-size: 16px; font-weight: 800; color: #0A0F1E; }
    .due-box { margin-top: 10px; background: #0A0F1E; color: #FFFFFF; border-radius: 10px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; }
    .due-label { font-size: 11px; font-family: ui-monospace, monospace; color: #93C5FD; font-weight: 700; }
    .due-amt { font-size: 18px; font-weight: 800; font-family: ui-monospace, monospace; color: #FFFFFF; }
    .balance-note { margin-top: 6px; text-align: right; font-size: 11.5px; color: #475569; }
    .pay-terms { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; gap: 18px; padding-top: 18px; border-top: 1px solid #E2E8F0; }
    .panel { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 14px; }
    .pre { white-space: pre-wrap; font-size: 12px; line-height: 1.6; color: #1E293B; font-family: inherit; }
    .footer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #E2E8F0; display: flex; justify-content: space-between; font-size: 11px; color: #64748B; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <div class="brand">
        <div class="monogram">MD</div>
        <div>
          <div class="brand-name">${escapeHtml(sender.brandName)}</div>
          <div class="brand-sub">${escapeHtml(sender.tagline)}</div>
        </div>
      </div>
      <div class="doc-meta">
        <div class="doc-type">${escapeHtml(docType)}</div>
        <div class="doc-num">#${escapeHtml(docNumber)}</div>
        <div class="badge">${escapeHtml(status)}</div>
      </div>
    </div>

    <div class="grid2">
      <div>
        <div class="box-label">From</div>
        <div class="party-name">${escapeHtml(sender.ownerName)} (${escapeHtml(sender.brandName)})</div>
        <div class="party-line">${escapeHtml(sender.email)} · ${escapeHtml(sender.phone)}</div>
        <div class="party-line">${escapeHtml(sender.website)} · ${escapeHtml(sender.location)}</div>
      </div>
      <div>
        <div class="box-label">Billed To</div>
        <div class="party-name">${escapeHtml(clientName || 'Client Name')}</div>
        ${clientCompany ? `<div class="party-line" style="font-weight:600;">${escapeHtml(clientCompany)}</div>` : ''}
        ${clientEmail ? `<div class="party-line">${escapeHtml(clientEmail)}</div>` : ''}
        ${clientAddress ? `<div class="party-line">${escapeHtml(clientAddress)}</div>` : ''}
      </div>
    </div>

    <div class="meta-strip">
      <div>
        <div class="meta-k">Project / Scope</div>
        <div class="meta-v">${escapeHtml(projectTitle || 'Engineering Engagement')}</div>
      </div>
      <div>
        <div class="meta-k">Issue Date</div>
        <div class="meta-v">${escapeHtml(formatReadableDate(issueDate))}</div>
      </div>
      <div>
        <div class="meta-k">${docType === 'QUOTE' ? 'Valid Until' : 'Payment Due'}</div>
        <div class="meta-v">${escapeHtml(formatReadableDate(dueDate))}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:54%;">Deliverable / Description</th>
          <th class="r" style="width:10%;">Qty</th>
          <th class="r" style="width:18%;">Rate</th>
          <th class="r" style="width:18%;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="summary-wrap">
      <div class="summary">
        <div class="sum-row"><span>Subtotal</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.subtotal, currency))}</span></div>
        ${
          discountPercent > 0
            ? `<div class="sum-row"><span>Discount (${discountPercent}%)</span><span style="font-family:ui-monospace,monospace;color:#047857;">-${escapeHtml(formatCurrency(totals.discountAmt, currency))}</span></div>`
            : ''
        }
        ${
          taxPercent > 0
            ? `<div class="sum-row"><span>Tax / VAT (${taxPercent}%)</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.taxAmt, currency))}</span></div>`
            : ''
        }
        <div class="sum-row total"><span>Total (${currency})</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.grandTotal, currency))}</span></div>
        ${
          useDepositSplit && depositPercent < 100
            ? `<div class="due-box">
                <span class="due-label">DUE NOW (${depositPercent}% DEPOSIT)</span>
                <span class="due-amt">${escapeHtml(formatCurrency(totals.amountDueNow, currency))}</span>
              </div>
              <div class="balance-note">Remaining ${100 - depositPercent}% balance on final delivery: <strong>${escapeHtml(formatCurrency(totals.balanceLater, currency))}</strong></div>`
            : `<div class="due-box">
                <span class="due-label">${status === 'PAID' ? 'TOTAL PAID' : 'AMOUNT DUE'}</span>
                <span class="due-amt">${escapeHtml(formatCurrency(totals.grandTotal, currency))}</span>
              </div>`
        }
      </div>
    </div>

    <div class="pay-terms">
      <div class="panel">
        <div class="box-label">Payment Instructions (${currency})</div>
        <div class="pre">${escapeHtml(activePaymentDetails)}</div>
        ${
          sender.paymentLink.trim()
            ? `<div style="margin-top:8px;font-size:11.5px;color:#0A0F1E;"><strong>Pay Online:</strong> ${escapeHtml(sender.paymentLink)}</div>`
            : ''
        }
      </div>
      <div class="panel">
        <div class="box-label">Terms &amp; Notes</div>
        <div class="pre">${escapeHtml(terms)}</div>
        ${
          notes.trim()
            ? `<div style="margin-top:8px;font-size:11.5px;color:#475569;">${escapeHtml(notes)}</div>`
            : ''
        }
      </div>
    </div>

    <div class="footer">
      <span>${escapeHtml(sender.ownerName)} · ${escapeHtml(sender.brandName)}</span>
      <span>${escapeHtml(sender.email)} · ${escapeHtml(sender.website)}</span>
    </div>
  </div>
  <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`)
    win.document.close()
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-navy-deep p-5 text-white shadow-lg sm:rounded-3xl sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-royal-blue/25 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-200">
              <FileText className="h-3.5 w-3.5" />
              Personal Brand Billing · NGN / USD / GBP / EUR
            </span>
            <h1 className="mt-2.5 font-display text-2xl font-black tracking-tight sm:text-3xl">
              Marvel Develops Invoice &amp; Quote Studio
            </h1>
            <p className="mt-1 max-w-xl font-sans text-xs text-white/75 sm:text-sm">
              Customize every line, currency, and payment account. Save your bank/Grey defaults once and export print-ready A4 PDFs or WhatsApp summaries in seconds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-sans text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Saved ({savedHistory.length})
            </button>
            <button
              type="button"
              onClick={handleSaveToHistory}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-sans text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <Save className="h-3.5 w-3.5" />
              Save Draft
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-bold transition-colors ${
                copiedSummary
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-navy-deep hover:bg-slate-100'
              }`}
            >
              {copiedSummary ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedSummary ? 'Copied!' : 'Copy Summary'}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-5 py-2 font-sans text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-600"
            >
              <Printer className="h-4 w-4" />
              Print / Save A4 PDF
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 font-sans text-xs font-semibold text-emerald-800">
          {toast}
        </div>
      )}

      {/* Saved Local History */}
      {showHistory && (
        <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:rounded-3xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-navy-deep">
              Saved Local Invoices &amp; Quotes ({savedHistory.length})
            </h2>
            <button
              type="button"
              onClick={handleNewBlank}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[#F8FAFC] px-3.5 py-1.5 font-sans text-xs font-bold text-navy-deep hover:border-royal-blue hover:text-royal-blue"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Blank Number
            </button>
          </div>

          {savedHistory.length === 0 ? (
            <p className="font-sans text-xs text-text-muted">
              No saved invoices yet. Fill out a quote or invoice and click &ldquo;Save Draft&rdquo; to keep a local copy here.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {savedHistory.map((rec) => {
                const sub = rec.items.reduce((s, i) => s + i.qty * i.unitPrice, 0)
                return (
                  <div
                    key={rec.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-royal-blue">
                          {rec.docNumber}
                        </span>
                        <span className="rounded-full bg-navy-deep/10 px-2 py-0.5 font-mono text-[10px] font-bold text-navy-deep">
                          {rec.docType} · {rec.status}
                        </span>
                      </div>
                      <p className="mt-1.5 truncate font-display text-sm font-bold text-navy-deep">
                        {rec.clientCompany || rec.clientName || rec.projectTitle}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-text-muted">
                        {formatCurrency(sub, rec.currency)} · {formatReadableDate(rec.issueDate)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadRecord(rec)}
                        className="flex-1 rounded-full bg-navy-deep py-1.5 font-sans text-xs font-bold text-white hover:bg-royal-blue"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRecord(rec.id)}
                        aria-label="Delete saved record"
                        className="rounded-full border border-border bg-white p-1.5 text-text-mid hover:border-red-500 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Split: Left Editor | Right Live A4 Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        <div className="space-y-5 xl:col-span-6">
          {/* 1. Document Settings */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:rounded-3xl space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-text-muted">
                  Document Type
                </label>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-[#F8FAFC] p-1">
                  {(['INVOICE', 'QUOTE', 'RECEIPT'] as const).map((dt) => (
                    <button
                      key={dt}
                      type="button"
                      onClick={() => {
                        setDocType(dt)
                        if (dt === 'QUOTE') setStatus('ESTIMATE')
                        if (dt === 'RECEIPT') setStatus('PAID')
                        if (dt === 'INVOICE' && (status === 'ESTIMATE' || status === 'PAID')) {
                          setStatus('DEPOSIT DUE')
                        }
                      }}
                      className={`min-h-[36px] rounded-lg font-sans text-[11px] font-bold transition-colors ${
                        docType === dt
                          ? 'bg-royal-blue text-white'
                          : 'text-text-mid hover:text-navy-deep'
                      }`}
                    >
                      {dt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-text-muted">
                  Currency
                </label>
                <div className="grid grid-cols-4 gap-1 rounded-xl border border-border bg-[#F8FAFC] p-1">
                  {(['NGN', 'USD', 'GBP', 'EUR'] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`min-h-[36px] rounded-lg font-sans text-xs font-bold transition-colors ${
                        currency === cur
                          ? 'bg-navy-deep text-white'
                          : 'text-text-mid hover:text-navy-deep'
                      }`}
                    >
                      {CURRENCY_META[cur].symbol} {cur}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Invoice #</label>
                <input
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-mono text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Issue Date</label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Project Title</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Website Build & SEO"
                  className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Status Badge</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as DocStatus)}
                  className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm font-semibold text-navy-deep focus:border-royal-blue focus:outline-none"
                >
                  <option value="DEPOSIT DUE">50% DEPOSIT DUE</option>
                  <option value="UNPAID">UNPAID</option>
                  <option value="PAID">PAID</option>
                  <option value="ESTIMATE">ESTIMATE</option>
                  <option value="DRAFT">DRAFT</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2. Client Info */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:rounded-3xl space-y-3">
            <h2 className="font-display text-sm font-bold text-navy-deep">Client Details</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Name"
                className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
              />
              <input
                type="text"
                value={clientCompany}
                onChange={(e) => setClientCompany(e.target.value)}
                placeholder="Company / Brand Name"
                className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
              />
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Client Email"
                className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
              />
              <input
                type="text"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                placeholder="City / Country (optional)"
                className="w-full min-h-[40px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-sm text-navy-deep focus:border-royal-blue focus:outline-none"
              />
            </div>
          </div>

          {/* 3. Line Items & Presets */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-navy-deep">
                Line Items &amp; Deliverables
              </h2>
              <button
                type="button"
                onClick={handleAddBlankItem}
                className="inline-flex items-center gap-1 rounded-full bg-royal-blue/10 px-3 py-1.5 font-sans text-xs font-bold text-royal-blue hover:bg-royal-blue hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Custom Row
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-text-muted">
                <Sparkles className="h-3 w-3 text-royal-blue" />
                Quick Add:
              </span>
              {SERVICE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleAddPreset(preset)}
                  className="rounded-full border border-border bg-[#F8FAFC] px-2.5 py-1 font-sans text-[11px] font-semibold text-navy-deep hover:border-royal-blue hover:text-royal-blue"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="space-y-2.5 rounded-2xl border border-border bg-[#F8FAFC] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-text-muted">
                      Item #{idx + 1}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 font-sans text-xs text-text-mid hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, { title: e.target.value })}
                    placeholder="Service / Deliverable title"
                    className="w-full min-h-[38px] rounded-xl border border-border bg-white px-3 font-sans text-sm font-semibold text-navy-deep"
                  />
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    placeholder="Short scope detail"
                    className="w-full min-h-[36px] rounded-xl border border-border bg-white px-3 font-sans text-xs text-text-mid"
                  />
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] text-text-muted">Qty</label>
                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, { qty: Number(e.target.value) || 0 })}
                        className="w-full min-h-[38px] rounded-xl border border-border bg-white px-2.5 font-mono text-sm text-navy-deep"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="mb-1 block font-mono text-[10px] text-text-muted">
                        Unit Price ({CURRENCY_META[currency].symbol})
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                        }
                        className="w-full min-h-[38px] rounded-xl border border-border bg-white px-2.5 font-mono text-sm text-navy-deep"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-border/70 pt-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block font-mono text-[11px] text-text-muted">Discount %</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value) || 0)}
                  className="w-full min-h-[38px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-mono text-sm text-navy-deep"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[11px] text-text-muted">Tax / VAT %</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(Number(e.target.value) || 0)}
                  className="w-full min-h-[38px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-mono text-sm text-navy-deep"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block font-mono text-[11px] text-text-muted">
                  Upfront Deposit Split
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setUseDepositSplit((v) => !v)}
                    className={`min-h-[38px] rounded-xl border px-3 font-sans text-xs font-bold transition-colors ${
                      useDepositSplit
                        ? 'border-royal-blue bg-royal-blue/10 text-royal-blue'
                        : 'border-border bg-[#F8FAFC] text-text-mid'
                    }`}
                  >
                    {useDepositSplit ? 'Split ON' : 'Full 100%'}
                  </button>
                  {useDepositSplit && (
                    <input
                      type="number"
                      min="10"
                      max="90"
                      value={depositPercent}
                      onChange={(e) => setDepositPercent(Number(e.target.value) || 50)}
                      className="w-20 min-h-[38px] rounded-xl border border-border bg-[#F8FAFC] px-2.5 font-mono text-sm text-navy-deep"
                    />
                  )}
                  {useDepositSplit && <span className="font-sans text-xs text-text-muted">% now</span>}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Payment Details & Terms */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs sm:rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-navy-deep">
                Payment Details, Sender &amp; Terms
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSenderEditor((v) => !v)}
                  className="rounded-full border border-border px-3 py-1 font-sans text-xs font-semibold text-text-mid hover:border-navy-deep hover:text-navy-deep"
                >
                  {showSenderEditor ? 'Hide Sender Info' : 'Edit Sender Info'}
                </button>
                <button
                  type="button"
                  onClick={handleSaveSenderDefaults}
                  className="inline-flex items-center gap-1 rounded-full bg-navy-deep px-3 py-1 font-sans text-xs font-bold text-white hover:bg-royal-blue"
                >
                  <Save className="h-3 w-3" />
                  Save Defaults
                </button>
              </div>
            </div>

            {showSenderEditor && (
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-[#F8FAFC] p-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={sender.brandName}
                  onChange={(e) => setSender({ ...sender, brandName: e.target.value })}
                  placeholder="Brand Name"
                  className="min-h-[38px] rounded-xl border border-border bg-white px-3 text-sm text-navy-deep"
                />
                <input
                  type="text"
                  value={sender.ownerName}
                  onChange={(e) => setSender({ ...sender, ownerName: e.target.value })}
                  placeholder="Your Name"
                  className="min-h-[38px] rounded-xl border border-border bg-white px-3 text-sm text-navy-deep"
                />
                <input
                  type="email"
                  value={sender.email}
                  onChange={(e) => setSender({ ...sender, email: e.target.value })}
                  placeholder="Email"
                  className="min-h-[38px] rounded-xl border border-border bg-white px-3 text-sm text-navy-deep"
                />
                <input
                  type="text"
                  value={sender.phone}
                  onChange={(e) => setSender({ ...sender, phone: e.target.value })}
                  placeholder="WhatsApp / Phone"
                  className="min-h-[38px] rounded-xl border border-border bg-white px-3 text-sm text-navy-deep"
                />
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">
                  NGN Bank Transfer Details
                </label>
                <textarea
                  rows={3}
                  value={sender.localBankDetails}
                  onChange={(e) => setSender({ ...sender, localBankDetails: e.target.value })}
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] p-3 font-sans text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">
                  USD / GBP / EUR Account Details
                </label>
                <textarea
                  rows={3}
                  value={sender.foreignBankDetails}
                  onChange={(e) => setSender({ ...sender, foreignBankDetails: e.target.value })}
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] p-3 font-sans text-xs text-navy-deep"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-text-muted">
                Optional Online Payment Link (Paystack / Selar / Stripe)
              </label>
              <input
                type="url"
                value={sender.paymentLink}
                onChange={(e) => setSender({ ...sender, paymentLink: e.target.value })}
                placeholder="https://paystack.shop/pay/..."
                className="w-full min-h-[38px] rounded-xl border border-border bg-[#F8FAFC] px-3 font-sans text-xs text-navy-deep"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Payment Terms</label>
                <textarea
                  rows={3}
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] p-3 font-sans text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-text-muted">Client Note</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] p-3 font-sans text-xs text-navy-deep"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE A4 PRINT PREVIEW */}
        <div className="space-y-3 xl:col-span-6 xl:sticky xl:top-24">
          <div className="flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-muted">
              <FileText className="h-3.5 w-3.5 text-royal-blue" />
              Live A4 Print Preview ({currency})
            </span>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="font-sans text-xs font-bold text-royal-blue hover:underline"
            >
              Open Full Print / PDF →
            </button>
          </div>

          <div className="space-y-6 rounded-2xl border border-border bg-white p-6 shadow-md sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-navy-deep pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-deep font-display text-sm font-black text-white">
                  MD
                </div>
                <div>
                  <div className="font-display text-xl font-black tracking-tight text-navy-deep">
                    {sender.brandName}
                  </div>
                  <div className="font-sans text-[11px] text-text-muted">{sender.tagline}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-display text-2xl font-black leading-none tracking-tight text-royal-blue">
                  {docType}
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-text-mid">#{docNumber}</div>
                <span className="mt-1.5 inline-block rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-navy-deep">
                  {status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  From
                </p>
                <p className="mt-1 font-bold text-sm text-navy-deep">
                  {sender.ownerName} ({sender.brandName})
                </p>
                <p className="text-text-mid">
                  {sender.email} · {sender.phone}
                </p>
                <p className="text-text-mid">{sender.website.replace(/^https?:\/\//, '')}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  Billed To
                </p>
                <p className="mt-1 font-bold text-sm text-navy-deep">
                  {clientName || 'Client Name'}
                </p>
                {clientCompany && <p className="font-semibold text-navy-deep/80">{clientCompany}</p>}
                {clientEmail && <p className="text-text-mid">{clientEmail}</p>}
                {clientAddress && <p className="text-text-mid">{clientAddress}</p>}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-[#F8FAFC] p-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase text-text-muted">Project</p>
                <p className="mt-0.5 truncate font-bold text-navy-deep">{projectTitle || '—'}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-text-muted">Issued</p>
                <p className="mt-0.5 font-bold text-navy-deep">{formatReadableDate(issueDate)}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-text-muted">Due</p>
                <p className="mt-0.5 font-bold text-navy-deep">{formatReadableDate(dueDate)}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-navy-deep font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    <th className="py-2 pr-2">Deliverable</th>
                    <th className="px-2 py-2 text-right">Qty</th>
                    <th className="py-2 pl-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-2">
                        <p className="font-bold text-navy-deep">{item.title || 'Deliverable'}</p>
                        {item.description && (
                          <p className="mt-0.5 text-[11px] text-text-muted">{item.description}</p>
                        )}
                      </td>
                      <td className="px-2 py-3 text-right align-top font-mono text-text-mid">
                        {item.qty}
                      </td>
                      <td className="whitespace-nowrap py-3 pl-2 text-right align-top font-mono font-bold text-navy-deep">
                        {formatCurrency(item.qty * item.unitPrice, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <div className="w-full space-y-1.5 text-xs sm:w-72">
                <div className="flex justify-between text-text-mid">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatCurrency(totals.subtotal, currency)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({discountPercent}%)</span>
                    <span className="font-mono">-{formatCurrency(totals.discountAmt, currency)}</span>
                  </div>
                )}
                {taxPercent > 0 && (
                  <div className="flex justify-between text-text-mid">
                    <span>Tax / VAT ({taxPercent}%)</span>
                    <span className="font-mono">{formatCurrency(totals.taxAmt, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t-2 border-navy-deep pt-2 text-sm font-extrabold text-navy-deep">
                  <span>Total ({currency})</span>
                  <span className="font-mono">{formatCurrency(totals.grandTotal, currency)}</span>
                </div>

                {useDepositSplit && depositPercent < 100 ? (
                  <>
                    <div className="mt-2 flex items-center justify-between rounded-xl bg-navy-deep px-3.5 py-2.5 text-white">
                      <span className="font-mono text-[10px] font-bold text-blue-300">
                        DUE NOW ({depositPercent}%)
                      </span>
                      <span className="font-mono text-base font-extrabold">
                        {formatCurrency(totals.amountDueNow, currency)}
                      </span>
                    </div>
                    <p className="text-right text-[11px] text-text-muted">
                      Balance on delivery ({100 - depositPercent}%):{' '}
                      <strong className="text-navy-deep">
                        {formatCurrency(totals.balanceLater, currency)}
                      </strong>
                    </p>
                  </>
                ) : (
                  <div className="mt-2 flex items-center justify-between rounded-xl bg-navy-deep px-3.5 py-2.5 text-white">
                    <span className="font-mono text-[10px] font-bold text-blue-300">
                      {status === 'PAID' ? 'TOTAL PAID' : 'AMOUNT DUE'}
                    </span>
                    <span className="font-mono text-base font-extrabold">
                      {formatCurrency(totals.grandTotal, currency)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 text-[11px] sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-[#F8FAFC] p-3">
                <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  Payment Instructions ({currency})
                </p>
                <p className="whitespace-pre-wrap leading-relaxed text-navy-deep/90">
                  {currency === 'NGN' ? sender.localBankDetails : sender.foreignBankDetails}
                </p>
                {sender.paymentLink && (
                  <p className="mt-1.5 break-all font-semibold text-royal-blue">
                    Pay Online: {sender.paymentLink}
                  </p>
                )}
              </div>
              <div className="rounded-xl border border-border bg-[#F8FAFC] p-3">
                <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  Terms &amp; Notes
                </p>
                <p className="whitespace-pre-wrap leading-relaxed text-navy-deep/90">{terms}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
