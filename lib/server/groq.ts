export interface GroqChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export const GROQ_DEFAULT_MODEL = (process.env.GROQ_MODEL || 'openai/gpt-oss-120b').trim()

export function isGroqConfigured(): boolean {
  return Boolean(process.env.GROQ_API_KEY?.trim())
}

/**
 * Lightweight zero-dependency Groq Chat Completions client.
 * Reads GROQ_API_KEY strictly from environment variables (never hardcoded).
 */
export async function callGroqChat({
  messages,
  model = GROQ_DEFAULT_MODEL,
  temperature = 0.5,
  jsonMode = false,
  maxTokens = 1200,
}: {
  messages: GroqChatMessage[]
  model?: string
  temperature?: number
  jsonMode?: boolean
  maxTokens?: number
}): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured')
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 18_000)

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
        ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
      }),
    })

    if (!res.ok) {
      const errText = await res.text().catch(() => '')
      throw new Error(`Groq HTTP ${res.status}: ${errText.slice(0, 220)}`)
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[]
    }
    const content = data.choices?.[0]?.message?.content?.trim() ?? ''
    if (!content) {
      throw new Error('Groq returned an empty response')
    }
    return content
  } finally {
    clearTimeout(timeout)
  }
}

export async function testGroqConnection(): Promise<{
  ok: boolean
  configured: boolean
  model: string
  message: string
}> {
  if (!isGroqConfigured()) {
    return {
      ok: false,
      configured: false,
      model: GROQ_DEFAULT_MODEL,
      message: 'GROQ_API_KEY is not set in environment variables (.env.local / Vercel).',
    }
  }
  try {
    const reply = await callGroqChat({
      messages: [{ role: 'user', content: 'Reply with OK' }],
      temperature: 0,
      maxTokens: 200,
    })
    return {
      ok: true,
      configured: true,
      model: GROQ_DEFAULT_MODEL,
      message: `Connected cleanly to Groq (${GROQ_DEFAULT_MODEL}) — reply: "${reply.slice(0, 40)}"`,
    }
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : String(err)
    return {
      ok: false,
      configured: true,
      model: GROQ_DEFAULT_MODEL,
      message: `Groq error: ${raw.slice(0, 220)}`,
    }
  }
}
