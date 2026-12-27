# How to Add a Zero-Cost AI Chatbot / Agent to Any Website or App (Groq + Gemini Fallback)
> Extracted directly from the live production code running on **Marvel Develops** (`https://marveldevelops.com`) — zero paid SaaS chatbot widgets, zero credit card required.

---

## Why This Architecture Beats Paid Chatbot Widgets
Most website chatbot tools charge \$50–\$200/month and lock you into bloated scripts. With **Groq** (primary — ultra-fast free tier, no card) + **Google Gemini** (automatic fallback if Groq hits rate limits) + a **20-line IP rate limiter**, your website gets a fast, custom-trained AI agent for **\$0/month**.

---

## Step 1: Zero-Dependency Groq Client (`lib/server/groq.ts`)
Never hardcode API keys in frontend code—always keep them in server-only environment variables (`GROQ_API_KEY`, no `NEXT_PUBLIC_` prefix):

```ts
export async function callGroqChat(systemPrompt: string, userMessage: string) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      temperature: 0.45,
      max_tokens: 600,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    }),
  })
  if (!res.ok) throw new Error(`Groq HTTP ${res.status}`)
  const data = await res.json()
  return data.choices?.[0]?.message?.content?.trim() || ''
}
```

---

## Step 2: Automatic Fallback to Google Gemini
Wrap your Groq call in a `try/catch` so visitors never see an error if one free provider rate-limits:

```ts
import { GoogleGenAI } from '@google/genai'

export async function askWebsiteAgent(systemPrompt: string, userMessage: string) {
  if (process.env.GROQ_API_KEY) {
    try {
      return await callGroqChat(systemPrompt, userMessage)
    } catch (err) {
      console.warn('Groq failed, falling back to Gemini:', err)
    }
  }
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  const out = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: userMessage,
    config: { systemInstruction: systemPrompt },
  })
  return out.text || ''
}
```

---

## Step 3: 4 Mandatory Production Guardrails
1. **IP Rate Limiting:** Cap each IP to `20 requests / 2 minutes` so bots can't drain your free quota.
2. **Input Sanitization & Length Cap:** Strip `< >` HTML tags and cap visitor messages at `1,500 chars`.
3. **Strict System Prompt Boundaries:** Tell the agent explicitly what you sell, what NOT to quote (e.g., never guess fixed pricing), max 3 sentences per reply, and always give your direct WhatsApp/Email link for serious buyers.
4. **Manual Open Only:** Never auto-pop the chatbot over mobile content—let visitors tap the button when ready.

---

Want a custom AI chatbot, lead-qualification agent, or WhatsApp automation built for your business?
- Website: https://marveldevelops.com
- X: https://x.com/marveldevelops_
- Email: marvel@marveldevelops.com
