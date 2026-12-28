'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Send, Loader2, ArrowUpRight, Sparkles } from 'lucide-react'
import type { Message } from '@/lib/types'

const STARTER_PROMPTS = [
  'Who is Marvellous Adepoju?',
  'Tell me about Brandsor',
  'What free tools has he built?',
  'How can I hire him for a project?',
]

const OPENING_MESSAGE =
  "Hey! I'm Marvel AI — Marvellous Adepoju's personal AI assistant. Ask me anything about who he is, his journey as a 17-year-old builder & founder of Brandsor, his free tools, or how to work with him."

const MAX_MESSAGES = 25

export function PersonalAiChatClient() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: OPENING_MESSAGE },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const sendText = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    if (messageCount >= MAX_MESSAGES) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'We hit the chat limit for this session! Reach Marvellous directly at marvel@marveldevelops.com or https://wa.me/2349030891731.',
        },
      ])
      return
    }

    setInput('')
    const currentHistory = messages
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }])
    setIsLoading(true)
    setMessageCount((c) => c + 1)

    try {
      const { sendChatMessage } = await import('@/lib/chat-client')
      const reply = await sendChatMessage(currentHistory, trimmed, 'personal')
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Oops, I had trouble connecting for a second. You can reach Marvellous directly at marvel@marveldevelops.com or https://wa.me/2349030891731.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void sendText(input)
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Identity Header Card */}
      <div className="mb-4 sm:mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl sm:rounded-3xl border border-border bg-white p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3.5 sm:gap-5">
          <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-full border-2 border-royal-blue bg-royal-blue shadow-md">
            <img
              src="/marvel-ai-pixel.jpg"
              alt="Marvellous Adepoju Pixel Avatar"
              className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-royal-blue/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-royal-blue">
              <Sparkles className="h-3 w-3" />
              Personal AI Twin
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-black tracking-tight text-navy-deep">
              Ask Marvel AI
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-mid">
              Marvellous Adepoju · Founder of Brandsor · Tech, AI &amp; Business Creator
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-gray-white px-4 py-2 font-sans text-xs font-semibold text-navy-deep hover:border-royal-blue hover:text-royal-blue"
          >
            Free Tools
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href="https://brandsor.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-navy-deep px-4 py-2 font-sans text-xs font-semibold text-white hover:bg-royal-blue"
          >
            Brandsor
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="flex h-[calc(100dvh-250px)] min-h-[460px] max-h-[760px] flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-white shadow-lg">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex items-end gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-royal-blue/30 bg-royal-blue shadow-sm">
                  <img
                    src="/marvel-ai-pixel.jpg"
                    alt="Marvel AI"
                    className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
              )}
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-royal-blue text-white'
                    : 'border border-border bg-gray-white text-navy-deep'
                }`}
              >
                <p className="whitespace-pre-wrap font-sans">
                  {message.content.split(/(https?:\/\/[^\s]+)/g).map((part, i) => {
                    if (!part.match(/^https?:\/\//)) return part
                    const cleanUrl = part.replace(/[.,!?;:)\]]+$/, '')
                    const trailing = part.slice(cleanUrl.length)
                    return (
                      <span key={i}>
                        <a
                          href={cleanUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-gold/70 underline-offset-2 hover:text-royal-blue break-all"
                        >
                          {cleanUrl}
                        </a>
                        {trailing}
                      </span>
                    )
                  })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-royal-blue/30 bg-royal-blue shadow-sm">
                <img
                  src="/marvel-ai-pixel.jpg"
                  alt="Marvel AI"
                  className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <div className="flex items-center gap-1 rounded-2xl border border-border bg-gray-white px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted" />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-text-muted"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-text-muted"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Starter Prompts */}
        {messages.length <= 2 && (
          <div className="border-t border-border/60 bg-gray-white/60 px-4 py-3">
            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendText(q)}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 font-sans text-xs font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="border-t border-border bg-white p-3.5 sm:p-4">
          <div className="flex items-center gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Marvellous, Brandsor, or his work..."
              disabled={isLoading}
              className="flex-1 rounded-xl border border-border bg-gray-white px-4 py-3 font-sans text-sm text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-blue text-white transition-colors hover:bg-royal-blue-dark disabled:opacity-50"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
