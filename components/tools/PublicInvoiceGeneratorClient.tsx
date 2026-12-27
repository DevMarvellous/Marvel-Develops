'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Plus,
  Trash2,
  Printer,
  Upload,
  Copy,
  Check,
  Lock,
  Sparkles,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react'

type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR'
type DocKind = 'INVOICE' | 'RECEIPT'
type PaymentStatus = 'Unpaid' | '50% Deposit Paid' | 'Paid in Full'

interface LineItem {
  id: string
  description: string
  qty: number
  rate: number
}

const CURRENCIES: Record<CurrencyCode, { symbol: string; locale: string; label: string }> = {
  NGN: { symbol: '₦', locale: 'en-NG', label: 'NGN (₦)' },
  USD: { symbol: '$', locale: 'en-US', label: 'USD ($)' },
  GBP: { symbol: '£', locale: 'en-GB', label: 'GBP (£)' },
  EUR: { symbol: '€', locale: 'de-DE', label: 'EUR (€)' },
}

const ACCENTS = [
  { id: 'indigo', name: 'Indigo', hex: '#4F46E5' },
  { id: 'obsidian', name: 'Obsidian', hex: '#0F172A' },
  { id: 'emerald', name: 'Emerald', hex: '#059669' },
  { id: 'amber', name: 'Amber', hex: '#D97706' },
  { id: 'purple', name: 'Purple', hex: '#7C3AED' },
]

const PAYMENT_CHASER_SCRIPTS = [
  {
    title: '1. Friendly Pre-Due Reminder (2 Days Before Due Date)',
    channel: 'WhatsApp / Email',
    body: 'Hi [Client Name], hope your week is going smoothly! Just a quick heads-up that Invoice #[Number] ([Amount]) is due on [Due Date]. Let me know if you need the transfer details resent. Thanks!',
  },
  {
    title: '2. Clean Due-Date Check-In (Day Of)',
    channel: 'WhatsApp / Email',
    body: 'Hi [Client Name], quick reminder that Invoice #[Number] for [Amount] is due today. I attached the PDF again for convenience—once settled, just drop a quick confirmation here so I can issue your receipt right away.',
  },
  {
    title: '3. Polite 3-Day Overdue Follow-Up',
    channel: 'Email',
    body: 'Hi [Client Name], following up on Invoice #[Number] ([Amount]), which was due on [Due Date]. Totally understand things get busy—could you let me know what day this week works to clear it so I can update my books?',
  },
  {
    title: '4. Firm 7-Day Milestone Pause Notice',
    channel: 'Email',
    body: 'Hi [Client Name], checking in on Invoice #[Number] ([Amount], now 7 days past due). To keep our delivery schedule fair for all active projects, I pause next-phase work until overdue balances clear. Happy to resume the moment transfer lands!',
  },
  {
    title: '5. Warm Receipt & Review Ask (Right After Payment)',
    channel: 'WhatsApp / Email',
    body: 'Payment received—thank you, [Client Name]! Your official receipt for [Amount] is attached. It was great working on [Project] with you—if you know anyone else needing help with [Service], I always appreciate introductions.',
  },
]

const SENDER_STORAGE_KEY = 'md_public_invoice_sender_v1'

function formatMoney(code: CurrencyCode, amount: number): string {
  const cfg = CURRENCIES[code]
  const safe = Number.isFinite(amount) ? amount : 0
  return `${cfg.symbol}${safe.toLocaleString(cfg.locale, {
    minimumFractionDigits: code === 'NGN' ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

export function PublicInvoiceGeneratorClient() {
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const nextWeekIso = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return d.toISOString().slice(0, 10)
  }, [])

  const [docKind, setDocKind] = useState<DocKind>('INVOICE')
  const [currency, setCurrency] = useState<CurrencyCode>('NGN')
  const [accentHex, setAccentHex] = useState('#4F46E5')
  const [status, setStatus] = useState<PaymentStatus>('Unpaid')

  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001')
  const [issueDate, setIssueDate] = useState(todayIso)
  const [dueDate, setDueDate] = useState(nextWeekIso)

  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const [senderName, setSenderName] = useState('Your Business Name')
  const [senderEmail, setSenderEmail] = useState('hello@yourbusiness.com')
  const [senderPhone, setSenderPhone] = useState('+234 800 000 0000')
  const [senderAddress, setSenderAddress] = useState('Lagos, Nigeria')
  const [saveSender, setSaveSender] = useState(true)

  const [clientName, setClientName] = useState('Client Full Name')
  const [clientCompany, setClientCompany] = useState('Client Company Ltd')
  const [clientEmail, setClientEmail] = useState('client@company.com')

  const [items, setItems] = useState<LineItem[]>([
    { id: '1', description: 'Website Design & Development Sprint', qty: 1, rate: 350000 },
    { id: '2', description: 'Technical SEO & Analytics Setup', qty: 1, rate: 75000 },
  ])

  const [taxRate, setTaxRate] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [amountPaid, setAmountPaid] = useState(0)

  const [paymentDetails, setPaymentDetails] = useState(
    'Bank Name: GTBank / Access Bank\nAccount Name: Your Business Name\nAccount Number: 0123456789'
  )
  const [notes, setNotes] = useState(
    'Thank you for your business. Standard terms: 50% deposit to start, balance upon final approval.'
  )

  // Bonus email gate state
  const [leadName, setLeadName] = useState('')
  const [leadEmail, setLeadEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [unlockError, setUnlockError] = useState<string | null>(null)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  // Hydrate saved sender info locally
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SENDER_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Record<string, string>
      if (parsed.senderName) setSenderName(parsed.senderName)
      if (parsed.senderEmail) setSenderEmail(parsed.senderEmail)
      if (parsed.senderPhone) setSenderPhone(parsed.senderPhone)
      if (parsed.senderAddress) setSenderAddress(parsed.senderAddress)
      if (parsed.paymentDetails) setPaymentDetails(parsed.paymentDetails)
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (!saveSender) return
    try {
      localStorage.setItem(
        SENDER_STORAGE_KEY,
        JSON.stringify({ senderName, senderEmail, senderPhone, senderAddress, paymentDetails })
      )
    } catch {
      // ignore
    }
  }, [saveSender, senderName, senderEmail, senderPhone, senderAddress, paymentDetails])

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + (Number(i.qty) || 0) * (Number(i.rate) || 0), 0),
    [items]
  )
  const taxAmount = useMemo(() => (subtotal * (Number(taxRate) || 0)) / 100, [subtotal, taxRate])
  const total = useMemo(
    () => Math.max(0, subtotal + taxAmount - (Number(discount) || 0)),
    [subtotal, taxAmount, discount]
  )
  const balanceDue = useMemo(
    () => (docKind === 'RECEIPT' ? 0 : Math.max(0, total - (Number(amountPaid) || 0))),
    [docKind, total, amountPaid]
  )

  const handleLogoUpload = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setLogoUrl(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const updateItem = (id: string, field: keyof Omit<LineItem, 'id'>, value: string | number) => {
    setItems((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)))
  }

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: String(Date.now()), description: 'Additional Deliverable', qty: 1, rate: 0 },
    ])
  }

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((row) => row.id !== id) : prev))
  }

  const handleReset = () => {
    setItems([{ id: '1', description: 'Project Service', qty: 1, rate: 0 }])
    setTaxRate(0)
    setDiscount(0)
    setAmountPaid(0)
  }

  const handleUnlockBonus = async (e: React.FormEvent) => {
    e.preventDefault()
    setUnlockError(null)
    if (!leadEmail.trim()) {
      setUnlockError('Enter your email to unlock the 5 payment-chaser scripts.')
      return
    }
    setUnlocking(true)
    try {
      const res = await fetch('/api/tools/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadName.trim() || senderName,
          email: leadEmail.trim(),
          tool: 'Free Invoice Generator',
          note: `Unlocked 5 Payment-Chaser Scripts (${currency})`,
          honeypot,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setUnlockError(json.error || 'Could not unlock right now.')
      } else {
        setUnlocked(true)
      }
    } catch {
      setUnlockError('Network error—please try again.')
    } finally {
      setUnlocking(false)
    }
  }

  const copyScript = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx((c) => (c === idx ? null : c)), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-12">
      {/* Print-only CSS ensures crisp A4 PDF with zero nav/editor clutter */}
      <style>{`
        @media print {
          header, footer, .no-print { display: none !important; }
          body, main { background: #ffffff !important; padding: 0 !important; margin: 0 !important; }
          .print-sheet {
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            padding: 18px !important;
            width: 100% !important;
            max-width: 100% !important;
          }
        }
      `}</style>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Editor Panel (Hidden on Print) */}
        <div className="no-print lg:col-span-5 space-y-5">
          {/* Mode, Currency & Accent */}
          <div className="rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-full bg-gray-white p-1 border border-border">
                {(['INVOICE', 'RECEIPT'] as DocKind[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => {
                      setDocKind(kind)
                      if (kind === 'RECEIPT') setStatus('Paid in Full')
                    }}
                    className={`rounded-full px-4 py-1.5 font-sans text-xs font-bold transition-colors ${
                      docKind === kind
                        ? 'bg-navy-deep text-white'
                        : 'text-text-mid hover:text-navy-deep'
                    }`}
                  >
                    {kind === 'INVOICE' ? 'Invoice' : 'Receipt'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted hover:text-navy-deep"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear Items
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm font-semibold text-navy-deep"
                >
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                    <option key={c} value={c}>
                      {CURRENCIES[c].label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-text-mid">Status Badge</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PaymentStatus)}
                  className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm font-semibold text-navy-deep"
                >
                  <option value="Unpaid">Unpaid</option>
                  <option value="50% Deposit Paid">50% Deposit Paid</option>
                  <option value="Paid in Full">Paid in Full</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-mid">Brand Accent:</span>
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    title={a.name}
                    onClick={() => setAccentHex(a.hex)}
                    className={`h-6 w-6 rounded-full border-2 transition-transform ${
                      accentHex === a.hex ? 'scale-110 border-navy-deep' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: a.hex }}
                  />
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-gray-white px-3 py-1.5 text-xs font-bold text-navy-deep hover:border-royal-blue">
                <Upload className="h-3.5 w-3.5 text-royal-blue" />
                {logoUrl ? 'Change Logo' : 'Add Logo'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleLogoUpload(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>

          {/* Sender & Client */}
          <div className="rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold text-navy-deep">From (Your Business)</h2>
              <label className="inline-flex items-center gap-1.5 text-xs text-text-mid cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveSender}
                  onChange={(e) => setSaveSender(e.target.checked)}
                />
                Remember details
              </label>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Business / Your Name"
                className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
              />
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="Email"
                className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
              />
              <input
                type="text"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
              />
              <input
                type="text"
                value={senderAddress}
                onChange={(e) => setSenderAddress(e.target.value)}
                placeholder="City, Country"
                className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
              />
            </div>

            <div className="border-t border-border pt-4 space-y-2.5">
              <h2 className="font-display text-base font-extrabold text-navy-deep">Bill To (Client)</h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Client Name"
                  className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
                />
                <input
                  type="text"
                  value={clientCompany}
                  onChange={(e) => setClientCompany(e.target.value)}
                  placeholder="Client Company"
                  className="rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
                />
              </div>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Client Email"
                className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-sm text-navy-deep"
              />
            </div>

            <div className="border-t border-border pt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Number</label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 font-mono text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Issued</label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 text-xs text-navy-deep"
                />
              </div>
            </div>
          </div>

          {/* Line Items & Math */}
          <div className="rounded-3xl border border-border bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold text-navy-deep">Line Items</h2>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-full bg-royal-blue-soft px-3 py-1 text-xs font-bold text-royal-blue hover:bg-royal-blue hover:text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Row
              </button>
            </div>

            <div className="space-y-2.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-border bg-gray-white p-3 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      placeholder="Service / Deliverable description"
                      className="flex-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-sm text-navy-deep"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove line item"
                      className="p-1.5 text-text-muted hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-text-mid">Qty</label>
                      <input
                        type="number"
                        min={0}
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value) || 0)}
                        className="w-full rounded-lg border border-border bg-white px-2.5 py-1.5 font-mono text-xs text-navy-deep"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-text-mid">
                        Rate ({CURRENCIES[currency].symbol})
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value) || 0)}
                        className="w-full rounded-lg border border-border bg-white px-2.5 py-1.5 font-mono text-xs text-navy-deep"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-border">
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Tax %</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 font-mono text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Discount</label>
                <input
                  type="number"
                  min={0}
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 font-mono text-xs text-navy-deep"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-text-mid mb-1">Deposit Paid</label>
                <input
                  type="number"
                  min={0}
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-border bg-gray-white px-2.5 py-2 font-mono text-xs text-navy-deep"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-border">
              <textarea
                rows={3}
                value={paymentDetails}
                onChange={(e) => setPaymentDetails(e.target.value)}
                placeholder="Bank transfer details or payment link..."
                className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-xs text-navy-deep"
              />
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes or payment terms..."
                className="w-full rounded-xl border border-border bg-gray-white px-3 py-2 text-xs text-navy-deep"
              />
            </div>
          </div>
        </div>

        {/* Right Live A4 Preview */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-sm">
            <span className="font-mono text-xs font-semibold text-text-mid">
              Live A4 Print Preview
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-5 py-2.5 font-sans text-sm font-bold text-white shadow-sm hover:bg-royal-blue-dark"
            >
              <Printer className="h-4 w-4" />
              Download / Print PDF
            </button>
          </div>

          {/* Printable Paper Sheet */}
          <div className="print-sheet rounded-3xl border border-border bg-white p-7 sm:p-10 shadow-lg space-y-8 text-[#0F172A]">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="space-y-2">
                {logoUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={logoUrl} alt="Business logo" className="h-12 w-auto object-contain mb-2" />
                )}
                <h2 className="font-display text-2xl font-black tracking-tight text-slate-900">
                  {senderName || 'Your Business'}
                </h2>
                <div className="text-xs text-slate-500 space-y-0.5">
                  {senderEmail && <p>{senderEmail}</p>}
                  {senderPhone && <p>{senderPhone}</p>}
                  {senderAddress && <p>{senderAddress}</p>}
                </div>
              </div>

              <div className="sm:text-right space-y-1.5">
                <span
                  className="inline-block rounded-full px-3 py-1 font-mono text-xs font-extrabold uppercase text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  {docKind}
                </span>
                <p className="font-mono text-sm font-bold text-slate-900">{invoiceNumber}</p>
                <p className="text-xs text-slate-500">Issued: {issueDate}</p>
                {docKind === 'INVOICE' && <p className="text-xs text-slate-500">Due: {dueDate}</p>}
                <span className="inline-block rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                  {status}
                </span>
              </div>
            </div>

            {/* Bill To */}
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Bill To
              </p>
              <p className="font-display text-lg font-bold text-slate-900">{clientName}</p>
              {clientCompany && <p className="text-sm text-slate-600">{clientCompany}</p>}
              {clientEmail && <p className="text-xs text-slate-500">{clientEmail}</p>}
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-[11px] font-mono uppercase text-slate-500">
                    <th className="py-2.5 pr-3">Description</th>
                    <th className="py-2.5 px-3 text-right">Qty</th>
                    <th className="py-2.5 px-3 text-right">Rate</th>
                    <th className="py-2.5 pl-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {items.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 pr-3 font-medium text-slate-900">
                        {row.description || '—'}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-slate-600">{row.qty}</td>
                      <td className="py-3 px-3 text-right font-mono text-slate-600">
                        {formatMoney(currency, row.rate)}
                      </td>
                      <td className="py-3 pl-3 text-right font-mono font-bold text-slate-900">
                        {formatMoney(currency, (Number(row.qty) || 0) * (Number(row.rate) || 0))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatMoney(currency, subtotal)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Tax ({taxRate}%)</span>
                    <span className="font-mono">{formatMoney(currency, taxAmount)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Discount</span>
                    <span className="font-mono">-{formatMoney(currency, discount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-slate-900 text-base">
                  <span>Total</span>
                  <span className="font-mono">{formatMoney(currency, total)}</span>
                </div>
                {amountPaid > 0 && docKind === 'INVOICE' && (
                  <div className="flex justify-between text-emerald-700 text-xs font-semibold">
                    <span>Amount Paid</span>
                    <span className="font-mono">-{formatMoney(currency, amountPaid)}</span>
                  </div>
                )}
                <div
                  className="flex justify-between rounded-xl px-3.5 py-2.5 font-bold text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  <span>{docKind === 'RECEIPT' ? 'Amount Received' : 'Balance Due'}</span>
                  <span className="font-mono">
                    {formatMoney(currency, docKind === 'RECEIPT' ? total : balanceDue)}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Details & Notes */}
            <div className="grid gap-4 sm:grid-cols-2 border-t border-slate-200 pt-5 text-xs">
              {paymentDetails && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase text-slate-400">
                    Payment Instructions
                  </p>
                  <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                    {paymentDetails}
                  </p>
                </div>
              )}
              {notes && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase text-slate-400">Notes</p>
                  <p className="whitespace-pre-line text-slate-600 leading-relaxed">{notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Email-Gated Bonus Pack (Hidden on Print) */}
      <section className="no-print rounded-3xl border border-border bg-white p-7 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/30 px-3 py-1 font-mono text-xs font-bold text-amber-800">
              <Sparkles className="h-3.5 w-3.5" />
              Free Bonus Templates · Instant On-Screen Unlock
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-navy-deep">
              5 Polite Payment-Chaser Scripts (WhatsApp &amp; Email)
            </h2>
            <p className="font-sans text-sm sm:text-base text-text-mid">
              Stop stressing over awkward follow-up messages when invoices go overdue. Enter your
              email below to unlock all 5 copy-paste scripts right here on the page.
            </p>
          </div>
        </div>

        {unlocked ? (
          <div className="grid gap-4 md:grid-cols-2">
            {PAYMENT_CHASER_SCRIPTS.map((script, idx) => (
              <div
                key={script.title}
                className="rounded-2xl border border-border bg-gray-white p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-royal-blue">
                      {script.channel}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyScript(idx, script.body)}
                      className="inline-flex items-center gap-1 rounded-full bg-white border border-border px-3 py-1 text-xs font-bold text-navy-deep hover:border-royal-blue"
                    >
                      {copiedIdx === idx ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-deep">{script.title}</h3>
                  <p className="font-sans text-sm text-text-mid leading-relaxed">{script.body}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <form
            onSubmit={handleUnlockBonus}
            className="rounded-2xl bg-navy-deep p-6 text-white flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              name="hp_inv"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <input
              type="text"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="First Name"
              className="sm:w-44 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
            />
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="Your Email *"
              className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              disabled={unlocking}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-sm font-bold text-navy-deep hover:bg-gold-light disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {unlocking ? 'Unlocking...' : 'Unlock 5 Scripts Now'}
            </button>
            {unlockError && <p className="text-xs text-red-400">{unlockError}</p>}
          </form>
        )}

        <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-sans text-sm text-text-mid">
            Tired of making invoices manually and chasing payments on WhatsApp? I build automated
            invoicing systems and client portals.
          </p>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-1.5 font-sans text-sm font-bold text-royal-blue hover:underline"
          >
            Talk to Marvellous
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
