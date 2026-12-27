import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import { GEMINI_DEFAULT_MODEL } from '@/lib/server/gemini'
import { callGroqChat, isGroqConfigured } from '@/lib/server/groq'

export interface LinkedInOptimizerResult {
  overallScore: number
  verdict: string
  subScores: {
    headlineHook: { score: number; reason: string }
    buyerClarity: { score: number; reason: string }
    keywordSeo: { score: number; reason: string }
    callToAction: { score: number; reason: string }
  }
  quickWins: string[]
  headlineRewrites: { angle: string; text: string }[]
  aboutRewrite: string
  featuredIdeas: string[]
}

const MAX_PDF_BASE64_LEN = 2_800_000 // ~2 MB binary PDF

const OPTIMIZER_SYSTEM_PROMPT = `You are a direct-response B2B LinkedIn profile strategist advising founders, consultants, and professionals.
Evaluate the submitted LinkedIn profile (either pasted text or attached LinkedIn Save-to-PDF export) against what makes busy buyers click, trust, and send a DM.

STRICT WRITING RULES:
- Plain, human, grounded English. Zero corporate buzzwords or AI tells.
- NEVER use phrases like "It's not X, it's Y", "unlock", "elevate", "visionary", "synergy", "passionate about", "game-changer", or "results-driven".
- Be specific, honest, and concise.

Return ONLY valid JSON matching this exact shape:
{
  "overallScore": 72,
  "verdict": "Short 1-sentence summary of what works and the biggest conversion leak.",
  "subScores": {
    "headlineHook": { "score": 68, "reason": "1-sentence explanation." },
    "buyerClarity": { "score": 70, "reason": "1-sentence explanation." },
    "keywordSeo": { "score": 75, "reason": "1-sentence explanation." },
    "callToAction": { "score": 60, "reason": "1-sentence explanation." }
  },
  "quickWins": ["Fix 1", "Fix 2", "Fix 3"],
  "headlineRewrites": [
    { "angle": "Outcome-First", "text": "Rewritten headline under 210 chars" },
    { "angle": "Authority & Proof", "text": "Rewritten headline under 210 chars" },
    { "angle": "Short & Punchy", "text": "Rewritten headline under 150 chars" }
  ],
  "aboutRewrite": "Clean, scannable multi-paragraph LinkedIn About section (120-200 words) with clear opening hook, what they do, proof bullets, and direct CTA.",
  "featuredIdeas": ["Featured Card Idea 1", "Featured Card Idea 2", "Featured Card Idea 3"]
}`

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    if (isRateLimited(ip, { bucket: 'linkedin-optimizer', maxRequests: 10, windowMs: 15 * 60 * 1000 })) {
      return NextResponse.json(
        { error: 'Rate limit reached. Please wait a few minutes before optimizing again.' },
        { status: 429 }
      )
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim()
    const hasGroq = isGroqConfigured()
    if (!apiKey && !hasGroq) {
      return NextResponse.json(
        { error: 'AI optimizer is temporarily offline (missing API key configuration).' },
        { status: 503 }
      )
    }

    const body = (await request.json().catch(() => ({}))) as {
      headline?: unknown
      about?: unknown
      targetAudience?: unknown
      goal?: unknown
      pdfBase64?: unknown
    }

    const headline = sanitizeText(typeof body.headline === 'string' ? body.headline : '').slice(0, 400)
    const about = sanitizeText(typeof body.about === 'string' ? body.about : '').slice(0, 3500)
    const targetAudience =
      sanitizeText(typeof body.targetAudience === 'string' ? body.targetAudience : '').slice(0, 300) ||
      'Decision-makers and ideal clients'
    const goal =
      sanitizeText(typeof body.goal === 'string' ? body.goal : '').slice(0, 120) ||
      'Win inbound clients'

    const pdfBase64 = typeof body.pdfBase64 === 'string' ? body.pdfBase64.trim() : ''
    if (pdfBase64 && pdfBase64.length > MAX_PDF_BASE64_LEN) {
      return NextResponse.json(
        { error: 'PDF file is too large (max 2 MB). Export your profile directly via LinkedIn Save to PDF.' },
        { status: 400 }
      )
    }

    if (!pdfBase64 && !headline && !about) {
      return NextResponse.json(
        { error: 'Please paste your Headline / About section, or upload your LinkedIn Save-to-PDF export.' },
        { status: 400 }
      )
    }

    // 1. For pasted text: try Groq first (ultra-fast, reliable JSON mode)
    if (!pdfBase64 && hasGroq) {
      try {
        const userPrompt = `Analyze this LinkedIn profile:\n\nCurrent Headline:\n${
          headline || '(Not provided)'
        }\n\nCurrent About Section:\n${
          about || '(Not provided)'
        }\n\nTarget Audience: ${targetAudience}\nPrimary Goal: ${goal}`

        const groqRaw = await callGroqChat({
          messages: [
            { role: 'system', content: OPTIMIZER_SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.45,
          jsonMode: true,
          maxTokens: 1600,
        })
        const cleaned = groqRaw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
        const parsed = JSON.parse(cleaned) as LinkedInOptimizerResult
        return NextResponse.json(parsed)
      } catch (groqErr) {
        console.warn('Groq optimizer failed, falling back to Gemini:', groqErr)
        if (!apiKey) {
          throw groqErr
        }
      }
    }

    // 2. PDF uploads (or fallback when Groq fails): use Google Gemini natively
    if (!apiKey) {
      return NextResponse.json(
        { error: 'PDF analysis requires GEMINI_API_KEY. Try pasting your Headline & About text instead!' },
        { status: 503 }
      )
    }

    const ai = new GoogleGenAI({ apiKey })

    const parts: Array<
      { text: string } | { inlineData: { mimeType: string; data: string } }
    > = []

    if (pdfBase64) {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: pdfBase64,
        },
      })
      parts.push({
        text: `Analyze this uploaded LinkedIn Save-to-PDF profile.\nTarget Audience: ${targetAudience}\nPrimary Goal: ${goal}${
          headline ? `\nAdditional Headline note: ${headline}` : ''
        }`,
      })
    } else {
      parts.push({
        text: `Analyze this LinkedIn profile:\n\nCurrent Headline:\n${headline || '(Not provided)'}\n\nCurrent About Section:\n${
          about || '(Not provided)'
        }\n\nTarget Audience: ${targetAudience}\nPrimary Goal: ${goal}`,
      })
    }

    const response = await ai.models.generateContent({
      model: GEMINI_DEFAULT_MODEL || 'gemini-2.5-flash',
      contents: [{ role: 'user', parts }],
      config: {
        systemInstruction: OPTIMIZER_SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        temperature: 0.45,
      },
    })

    const rawText = (response.text || '').trim()
    const jsonString = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
    const parsed = JSON.parse(jsonString) as LinkedInOptimizerResult

    return NextResponse.json(parsed)
  } catch (err) {
    console.error('linkedin-optimizer error:', err)
    return NextResponse.json(
      { error: 'Could not analyze that profile right now. Try pasting your Headline & About text.' },
      { status: 500 }
    )
  }
}
