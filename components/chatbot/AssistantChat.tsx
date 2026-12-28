'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Loader2, ArrowUpRight, RotateCcw } from 'lucide-react'
import { ChatMessageContent } from '@/components/chatbot/ChatMessageContent'
import type { Message } from '@/lib/types'

const ASSISTANT_NAME = 'Marvel AI'
const OPENING_MESSAGE =
  "Hey! I'm Marvel AI — Marvellous's assistant. Ask me about what he builds, his free tools, Brandsor, or how to start a project."

const CONTACT_LINK = 'https://wa.me/marvel_develops'
const MAX_MESSAGES = 20

const BUSINESS_PROMPTS = [
  'What does Marvellous build?',
  'Show me past work',
  'Explore free tools',
  'How do I hire him?',
]

interface AssistantChatProps {
  pageContext?: 'main' | 'agency' | 'academy'
}

export function AssistantChat({ pageContext = 'main' }: AssistantChatProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [usedPrompts, setUsedPrompts] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'assistant', content: OPENING_MESSAGE }])
    }
  }, [isOpen, messages.length])

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages, isLoading])

  // Hide the floating widget on the dedicated /ai full-screen chat page
  if (pathname === '/ai') {
    return null
  }

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: OPENING_MESSAGE }])
    setUsedPrompts([])
    setMessageCount(0)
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
          content: `I've hit my limit for now! Chat with Marvellous directly: ${CONTACT_LINK}`,
        },
      ])
      return
    }

    setInput('')
    const historySnapshot = messages
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }])
    setIsLoading(true)
    setMessageCount((prev) => prev + 1)

    try {
      const { sendChatMessage } = await import('@/lib/chat-client')
      const response = await sendChatMessage(historySnapshot, trimmed, pageContext)
      setMessages((prev) => [...prev, { role: 'assistant', content: response }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Oops, I'm having trouble connecting. Chat with Marvellous directly: ${CONTACT_LINK}`,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void sendText(input)
    }
  }

  const remainingPrompts = BUSINESS_PROMPTS.filter((p) => !usedPrompts.includes(p))

  return (
    <div
      className={`fixed right-5 z-50 transition-all duration-300 ${
        pageContext === 'academy' ? 'bottom-24 lg:bottom-6' : 'bottom-5'
      }`}
    >
      {/* Chat Button */}
      {isMounted && (
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-royal-blue bg-royal-blue text-white shadow-[0_6px_24px_rgba(79,70,229,0.45)] transition-transform hover:scale-105"
          whileTap={{ scale: 0.95 }}
          aria-label={isOpen ? 'Close chat' : `Open chat with ${ASSISTANT_NAME}`}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <img
              src="/marvel-ai-pixel.jpg"
              alt="Marvel AI"
              className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
              style={{ imageRendering: 'pixelated' }}
            />
          )}
        </motion.button>
      )}

      {/* Tooltip (desktop only) */}
      {!isOpen && (
        <div className="absolute bottom-full right-0 mb-2 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-2 font-sans text-[13px] text-white lg:block">
          Ask AI
          <div className="absolute right-5 top-full border-4 border-transparent border-t-navy" />
        </div>
      )}

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{ transformOrigin: 'bottom right' }}
            className="absolute bottom-20 right-0 flex h-[72dvh] max-h-[540px] w-[92vw] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-navy-deep px-4 py-3.5 text-white">
              <div className="relative h-11 w-11 shrink-0">
                <div className="h-full w-full overflow-hidden rounded-full border-2 border-gold/80 bg-royal-blue">
                  <img
                    src="/marvel-ai-pixel.jpg"
                    alt="Marvel AI"
                    className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-navy-deep bg-emerald-400" />
              </div>
              <div className="min-w-0">
                <p className="font-sans text-[15px] font-bold leading-tight text-white">Marvel AI</p>
                <p className="font-sans text-[11px] text-white/65">Business &amp; Project Assistant</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <Link
                  href="/ai"
                  onClick={() => setIsOpen(false)}
                  title="Open full personal AI page"
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-sans text-[11px] font-semibold text-gold transition-colors hover:bg-white/20"
                >
                  Full AI
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={resetChat}
                    className="rounded-full p-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                    aria-label="Reset chat"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={chatContainerRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#F8FAFC] p-4 space-y-3.5"
            >
              {messages.map((message, index) => {
                const isUser = message.role === 'user'
                return (
                  <div
                    key={index}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] ${
                        isUser
                          ? 'rounded-br-md bg-royal-blue text-white'
                          : 'rounded-bl-md border border-border/80 bg-white text-navy-deep shadow-sm'
                      }`}
                    >
                      <ChatMessageContent content={message.content} isUser={isUser} />
                    </div>
                  </div>
                )
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl border border-border/80 bg-white px-4 py-3 shadow-sm">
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

            {/* Unused Suggestion Chips */}
            {remainingPrompts.length > 0 && (
              <div className="border-t border-border/70 bg-white px-3 py-2">
                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {remainingPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendText(q, q)}
                      className="shrink-0 rounded-full border border-border bg-gray-white px-3 py-1 font-sans text-[11px] font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border bg-white p-3">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-[#F8FAFC] p-1 pl-3 focus-within:border-royal-blue focus-within:bg-white">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask a question..."
                  disabled={isLoading}
                  className="flex-1 bg-transparent py-1.5 font-sans text-[16px] sm:text-[14px] text-navy-deep placeholder:text-text-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => void sendText(input)}
                  disabled={!input.trim() || isLoading}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-royal-blue text-white transition-colors hover:bg-royal-blue-dark disabled:opacity-45"
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
