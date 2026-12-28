'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Send, Loader2, ArrowUpRight, RotateCcw } from 'lucide-react'
import { ChatMessageContent } from '@/components/chatbot/ChatMessageContent'
import type { Message } from '@/lib/types'

const STARTER_PROMPTS = [
  'Who is Marvellous Adepoju?',
  'His background, age & story',
  'Tell me about Brandsor',
  'What free tools has he built?',
  'Share his socials & contacts',
  'How can I hire him for a project?',
]

const OPENING_MESSAGE =
  "Hey! I'm Marvel AI — Marvellous Adepoju's personal AI assistant. Ask me anything about Marvellous, Brandsor, his free tools, or how to work with him."

const MAX_MESSAGES = 25

export function PersonalAiChatClient() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: OPENING_MESSAGE },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const [usedPrompts, setUsedPrompts] = useState<string[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: OPENING_MESSAGE }])
    setMessageCount(0)
    setUsedPrompts([])
    setInput('')
  }

  const sendText = async (text: string, fromSuggestion?: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    if (fromSuggestion) {
      setUsedPrompts((prev) => (prev.includes(fromSuggestion) ? prev : [...prev, fromSuggestion]))
    }

    if (messageCount >= MAX_MESSAGES) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'We hit the chat limit for this session! Reach Marvellous directly at marvel@marveldevelops.com or https://wa.me/marvel_develops',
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
            'Oops, I had trouble connecting for a second. You can reach Marvellous directly at marvel@marveldevelops.com or https://wa.me/marvel_develops',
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

  const remainingPrompts = STARTER_PROMPTS.filter((p) => !usedPrompts.includes(p))

  return (
    <div className="mx-auto flex h-full w-full max-w-5xl flex-1 min-h-0 flex-col">
      {/* Unified App-Grade Chat Frame (Zero double-scroll, fills 100% of remaining viewport) */}
      <div className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-white shadow-[0_12px_40px_-14px_rgba(15,23,42,0.12)]">
        {/* Compact Responsive Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="relative h-12 w-12 sm:h-16 sm:w-16 shrink-0">
              <div className="h-full w-full overflow-hidden rounded-full border-2 border-royal-blue bg-royal-blue shadow-sm">
                <img
                  src="/marvel-ai-pixel.jpg"
                  alt="Marvellous Adepoju Pixel Avatar"
                  className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <span
                className="absolute bottom-0 right-0 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full border-2 border-white bg-emerald-500"
                title="Online"
              />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg sm:text-2xl font-black tracking-tight text-navy-deep leading-tight">
                Ask Marvel AI
              </h1>
              <p className="truncate font-sans text-xs sm:text-sm text-text-mid">
                Marvellous Adepoju · Founder of Brandsor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={resetChat}
                title="Start a new chat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-gray-white text-text-mid transition-colors hover:border-royal-blue hover:text-royal-blue"
                aria-label="Start new chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
            <Link
              href="/tools"
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-gray-white px-3.5 py-2 font-sans text-xs font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue"
            >
              Free Tools
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="https://brandsor.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-navy-deep px-3 py-1.5 sm:px-3.5 sm:py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-royal-blue"
            >
              Brandsor
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Messages Feed (overscroll-contain prevents page scroll-bleed on mobile) */}
        <div
          ref={scrollRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#F8FAFC] px-3.5 py-4 sm:px-6 sm:py-6 space-y-4 sm:space-y-5"
        >
          {messages.map((message, idx) => {
            const isUser = message.role === 'user'
            return (
              <div
                key={idx}
                className={`flex items-end gap-2.5 sm:gap-3 ${
                  isUser ? 'justify-end' : 'justify-start'
                }`}
              >
                {!isUser && (
                  <div className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border-2 border-royal-blue/25 bg-royal-blue shadow-sm">
                    <img
                      src="/marvel-ai-pixel.jpg"
                      alt="Marvel AI"
                      className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  </div>
                )}
                <div
                  className={`max-w-[86%] sm:max-w-[76%] rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 text-[14px] sm:text-[15px] ${
                    isUser
                      ? 'rounded-br-md bg-royal-blue text-white shadow-sm'
                      : 'rounded-bl-md border border-border/80 bg-white text-navy-deep shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]'
                  }`}
                >
                  <ChatMessageContent content={message.content} isUser={isUser} />
                </div>
              </div>
            )
          })}

          {isLoading && (
            <div className="flex items-end gap-2.5 sm:gap-3">
              <div className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border-2 border-royal-blue/25 bg-royal-blue shadow-sm">
                <img
                  src="/marvel-ai-pixel.jpg"
                  alt="Marvel AI"
                  className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border/80 bg-white px-4 py-3.5 shadow-sm">
                <span className="h-2 w-2 animate-bounce rounded-full bg-royal-blue/60" />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-royal-blue/60"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-royal-blue/60"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Persistent Unused Suggestion Chips (horizontal scroll on mobile, wrap on desktop) */}
        {remainingPrompts.length > 0 && (
          <div className="border-t border-border/70 bg-white px-3 py-2 sm:px-5 sm:py-2.5">
            <div className="flex gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
              {remainingPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendText(q, q)}
                  className="shrink-0 rounded-full border border-border bg-gray-white px-3.5 py-1.5 font-sans text-xs font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:bg-royal-blue/5 hover:text-royal-blue disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Thumb-Friendly Bottom Input Bar (16px font prevents iOS Safari zoom!) */}
        <form onSubmit={handleSubmit} className="border-t border-border bg-white p-3 sm:p-4">
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-[#F8FAFC] p-1.5 pl-3.5 focus-within:border-royal-blue focus-within:bg-white transition-colors">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Marvellous..."
              disabled={isLoading}
              className="flex-1 bg-transparent py-2 font-sans text-[16px] sm:text-sm text-navy-deep placeholder:text-text-muted focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-royal-blue text-white transition-colors hover:bg-royal-blue-dark disabled:opacity-45"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
              ) : (
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
