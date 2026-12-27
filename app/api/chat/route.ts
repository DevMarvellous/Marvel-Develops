import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sendMessage } from '@/lib/server/gemini'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import type { Message } from '@/lib/types'

const chatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(2500, 'Message content too long'),
})

const chatRequestSchema = z.object({
  message: z.string().min(1, 'Message is required').max(1500, 'Message cannot exceed 1,500 characters'),
  history: z.array(chatMessageSchema).max(25, 'History exceeds limit').optional().default([]),
  pageContext: z.enum(['main', 'agency', 'academy', 'personal']).optional().default('main'),
})

export async function POST(request: Request) {
  const ip = getClientIp(request)

  // Rate limit: 20 requests per 2 minutes to prevent API cost/quota exhaustion
  if (
    isRateLimited(ip, {
      bucket: 'chat-gemini-guard',
      maxRequests: 20,
      windowMs: 2 * 60 * 1000,
    })
  ) {
    return NextResponse.json(
      { error: 'You are sending messages too quickly. Please wait a minute and try again.' },
      { status: 429 }
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = chatRequestSchema.safeParse(body)

  if (!parsed.success) {
    const errorMsg = parsed.error.issues[0]?.message || 'Invalid chat payload'
    return NextResponse.json({ error: errorMsg }, { status: 400 })
  }

  const { message, history, pageContext } = parsed.data
  const sanitizedMessage = sanitizeText(message)

  try {
    const reply = await sendMessage(history as Message[], sanitizedMessage, pageContext)
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat route error:', error)
    return NextResponse.json({ error: 'Failed to get a response' }, { status: 500 })
  }
}


