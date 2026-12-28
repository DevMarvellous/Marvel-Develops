'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Loader2 } from 'lucide-react'
import type { Message } from '@/lib/types'

const ASSISTANT_NAME = 'Marvel AI'
const OPENING_MESSAGE = `Hey! I'm Marvellous's AI assistant at Marvel Develops. I can walk you through what Marvellous builds, how he works, or help you figure out what your project needs. What's on your mind?`

const CONTACT_LINK = 'https://wa.me/marvel_develops'

const MAX_MESSAGES = 20

interface AssistantChatProps {
  /** Which page the visitor is on — used to direct the AI's context.
   *  Defaults to 'main' (main site). Pass 'academy' on the Academy page. */
  pageContext?: 'main' | 'agency' | 'academy'
}

export function AssistantChat({ pageContext = 'main' }: AssistantChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Add opening message when chat opens for first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'assistant', content: OPENING_MESSAGE }])
    }
  }, [isOpen, messages.length])

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    // Check rate limit
    if (messageCount >= MAX_MESSAGES) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `I've hit my limit for now! Chat with Marvellous directly: ${CONTACT_LINK}`
      }])
      return
    }

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)
    setMessageCount(prev => prev + 1)

    try {
      // Lazy-load the fetch wrapper so it's not in the initial page bundle.
      // The actual AI SDK now lives only in the server route, never shipped to the browser.
      const { sendChatMessage } = await import('@/lib/chat-client')
      const response = await sendChatMessage(messages, userMessage, pageContext)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Oops, I'm having trouble connecting. Chat with Marvellous directly: ${CONTACT_LINK}`
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={`fixed right-6 z-50 transition-all duration-300 ${pageContext === 'academy' ? 'bottom-24 lg:bottom-6' : 'bottom-6'}`}>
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
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{ transformOrigin: 'bottom right' }}
            className="absolute bottom-20 right-0 flex h-[70vh] w-[90vw] max-w-[340px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl lg:h-[480px]"
          >

            {/* Header */}
            <div className="flex items-center gap-3 bg-gold px-4 py-3 shadow-sm">
              <div className="h-11 w-11 overflow-hidden rounded-full border border-navy/20 bg-navy/10 shrink-0">
                <img
                  src="/marvel-ai-pixel.jpg"
                  alt="Marvel AI"
                  className="h-full w-full scale-[1.14] object-cover object-[50%_20%]"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <div>
                <p className="font-sans text-[15px] font-bold text-navy">Ask AI</p>
                <p className="font-sans text-xs text-navy/70">Marvel Develops Assistant</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto p-1 text-navy/50 transition-colors hover:text-navy"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                        message.role === 'user'
                          ? 'bg-royal-blue text-white'
                          : 'border border-gold/20 bg-gray-white text-text-dark shadow-sm'
                      }`}
                    >
                      <p className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed">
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
                                className="underline decoration-gold/50 underline-offset-2 hover:text-royal-blue transition-colors break-all"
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

                {/* Typing indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-1 rounded-2xl bg-gray-white px-4 py-3">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted" style={{ animationDelay: '0ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Input */}
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask a question..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-border bg-gray-white px-4 py-2.5 font-sans text-[14px] text-text-dark placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-blue text-white transition-colors hover:bg-royal-blue-dark disabled:opacity-50"
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="h-5 w-5" />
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
