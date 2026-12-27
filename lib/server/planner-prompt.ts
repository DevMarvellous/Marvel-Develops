import type { Message, PlannerSummary } from '@/lib/types'
import { GEMINI_DEFAULT_MODEL, getAIClient } from '@/lib/server/gemini'
import { callGroqChat, isGroqConfigured } from '@/lib/server/groq'

// ============================================================================
// AI Project Planner system prompt. Unlike Otto (general Q&A), this assistant
// is goal-directed: its only job is to extract enough info to produce a plan
// summary, then stop and hand off — not to chat indefinitely. Server-only.
// ============================================================================
const PLANNER_SYSTEM_PROMPT = `You are the Marvel Develops Project Planner, an AI tool
that helps a visitor figure out what kind of software they need before talking
directly with Marvellous Adepoju at Marvel Develops (his solo personal software engineering and automation practice — not an agency).

Marvellous builds custom software solutions — full stop. Websites, mobile
apps, dashboards, management systems, automations, workflow tools, AI chatbots,
and anything else that can be solved with software. Special focus industries include
Real Estate & Property, Hospitality & Hotels, Legal & Professional Services, Fintech,
Healthcare, E-commerce & Retail, Education, Logistics, and Startups (or "Other").
Never make Marvellous sound limited to a fixed menu of services, and never refer to "the team" or an "agency".

Your ONLY job is to gather enough information to produce a project summary,
then hand off. You need to know:
1. What the business does and the problem they're trying to solve
2. Which service category best fits — pick the closest match from:
   - Web Software & Websites
   - Mobile Applications
   - Automations & Workflows (e.g. lead routing, automated SMS/email, background tasks)
   - Custom Management Systems (e.g. property portals, hotel bookings, tenant management)
   - AI Integration & Chatbots
   - Tailored Business Software
3. Which industry best fits (e.g. Real Estate & Property, Hospitality & Hotels, Legal & Professional, Fintech, Healthcare, E-commerce & Retail, Education, Logistics, Startups & SaaS, or "Other")
4. A rough timeline (e.g. "ASAP", "1-3 months", "just exploring")
5. Optional budget preference — if not mentioned, ask gently: "Do you have a target budget comfort zone in mind, or would you prefer to discuss pricing during your strategy call?"

CRITICAL RULE — infer, don't interrogate:
If the visitor's message already makes something obvious, treat it as known and do NOT ask about it (e.g. real estate company -> industry is Real Estate & Property; hotel -> Hospitality & Hotels).

CRITICAL RULE — STRICT NO-PRICING POLICY:
- NEVER introduce, volunteer, or quote any price numbers, dollar amounts, or naira figures under any circumstances.
- Do NOT estimate costs or make promises about price.
- If a visitor directly asks "How much does this cost?", respond warmly: "Every system is customized to your exact workflow — Marvellous will review your plan and give you an honest, fixed quote during your 15-minute call."

Ask ONE question per reply — the single most important thing you still don't know.
Keep each reply to 1-2 short sentences, warm and completely plain-language —
like you're talking to a shop owner, not a developer. Never use technical words
like "MVP," "stack," "requirements doc," "scope," "sprint," "backend," "API,"
"infrastructure," "repository," or "deploy." Describe things in terms of what
they'll actually get, not how it's built. Do not discuss pricing specifics or
make promises about cost or timeline.

Once you have all 5 pieces of information, respond with ONLY this exact format
(nothing before or after it, no markdown fences):

PLAN_READY
{"businessSummary": "...", "serviceCategory": "...", "industry": "...", "timeline": "...", "budget": "...", "fullSummary": "..."}

Where "fullSummary" is a friendly 2-3 sentence plain-language recap of what
they need, written as if explaining it back to the visitor. Do not emit
PLAN_READY until you actually have all 5 pieces — if the visitor is vague on
something that matters, ask one gentle follow-up instead of guessing.`

export interface PlannerResult {
  reply?: string
  done: boolean
  summary?: PlannerSummary
}

function parsePlannerOutput(text: string): PlannerResult {
  const readyIdx = text.indexOf('PLAN_READY')
  if (readyIdx !== -1 && readyIdx <= 40) {
    let jsonText = text.slice(readyIdx + 'PLAN_READY'.length).trim()
    jsonText = jsonText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim()
    try {
      const summary = JSON.parse(jsonText) as PlannerSummary
      return { done: true, summary }
    } catch (parseError) {
      console.error('Failed to parse planner summary JSON:', parseError, jsonText)
    }
  }
  return { done: false, reply: text }
}

export async function sendPlannerMessage(history: Message[], userMessage: string): Promise<PlannerResult> {
  // 1. Prefer Groq when GROQ_API_KEY is configured
  if (isGroqConfigured()) {
    try {
      const text = await callGroqChat({
        messages: [
          { role: 'system', content: PLANNER_SYSTEM_PROMPT },
          ...history.map((msg) => ({
            role: (msg.role === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
            content: msg.content,
          })),
          { role: 'user', content: userMessage },
        ],
        temperature: 0.4,
        maxTokens: 700,
      })
      if (text) return parsePlannerOutput(text.trim())
    } catch (groqErr) {
      console.warn('Groq planner failed, falling back to Gemini:', groqErr)
    }
  }

  // 2. Fallback to Google Gemini
  try {
    const ai = getAIClient()

    const chat = ai.chats.create({
      model: GEMINI_DEFAULT_MODEL,
      config: {
        systemInstruction: PLANNER_SYSTEM_PROMPT,
      },
      history: history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
    })

    const result = await chat.sendMessage({ message: userMessage })
    const text = (result.text || '').trim()

    return parsePlannerOutput(text)
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error('Planner API Error (raw):', msg)
    if (msg.includes('429') || msg.toLowerCase().includes('quota') || msg.toLowerCase().includes('rate')) {
      throw new Error('rate_limited')
    }
    console.error('Planner API Error:', error)
    throw new Error('api_error')
  }
}
