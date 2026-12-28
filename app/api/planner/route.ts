import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sendPlannerMessage } from '@/lib/server/planner-prompt'
import { getClientIp, isRateLimited, sanitizeText } from '@/lib/server/rate-limit'
import type { Message } from '@/lib/types'

const plannerMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(3000, 'Message content too long'),
})

const plannerRequestSchema = z.object({
  message: z.string().min(1, 'Message is required').max(2000, 'Message cannot exceed 2,000 characters'),
  history: z.array(plannerMessageSchema).max(30, 'History exceeds limit').optional().default([]),
})

export async function POST(request: Request) {
  const ip = getClientIp(request)

  if (
    isRateLimited(ip, {
      bucket: 'planner-gemini-guard',
      maxRequests: 25,
      windowMs: 2 * 60 * 1000,
    })
  ) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const parsed = plannerRequestSchema.safeParse(body)

  if (!parsed.success) {
    const errorMsg = parsed.error.issues[0]?.message || 'Invalid planner payload'
    return NextResponse.json({ error: errorMsg }, { status: 400 })
  }

  const { message, history } = parsed.data
  const sanitizedMessage = sanitizeText(message)

  try {
    const result = await sendPlannerMessage(history as Message[], sanitizedMessage)
    return NextResponse.json(result)
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : ''
    if (msg === 'rate_limited') {
      return NextResponse.json(
        { done: false, reply: "I'm getting a lot of requests right now — give me a few seconds and try again." },
        { status: 200 }
      )
    }
    console.error('Planner route error:', error)
    return NextResponse.json(
      { done: false, reply: `Something went wrong on my end. You can reach Marvellous directly at wa.me/marvel_develops` },
      { status: 200 }
    )
  }
}

