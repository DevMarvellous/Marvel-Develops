'use client'

import React from 'react'
import { ArrowUpRight } from 'lucide-react'

function formatPrettyLink(rawUrl: string): { label: string; isPill: boolean } {
  const clean = rawUrl.replace(/[.,!?;:)\]]+$/, '')
  const lower = clean.toLowerCase()

  if (lower.includes('wa.me/marvel_develops')) {
    return { label: 'WhatsApp · @marvel_develops', isPill: true }
  }
  if (lower.includes('linkedin.com/in/marveldevelops')) {
    return { label: 'LinkedIn · @marveldevelops', isPill: true }
  }
  if (lower.includes('x.com/marveldevelops_')) {
    return { label: 'X · @marveldevelops_', isPill: true }
  }
  if (lower.includes('instagram.com/marvel.develops')) {
    return { label: 'Instagram · @marvel.develops', isPill: true }
  }
  if (lower.includes('threads.net/@marvel.develops')) {
    return { label: 'Threads · @marvel.develops', isPill: true }
  }
  if (lower.includes('marveldevelops.substack.com')) {
    return { label: 'Substack · marveldevelops', isPill: true }
  }
  if (lower.includes('youtube.com/@marveldevelops')) {
    return { label: 'YouTube · @marveldevelops', isPill: true }
  }
  if (lower.includes('tiktok.com/@marveldevelops')) {
    return { label: 'TikTok · @marveldevelops', isPill: true }
  }
  if (lower.includes('facebook.com/marveldevelops')) {
    return { label: 'Facebook · @marveldevelops', isPill: true }
  }
  if (lower.includes('github.com/devmarvellous')) {
    return { label: 'GitHub · @DevMarvellous', isPill: true }
  }

  // Generic clean domain/path without https:// or www.
  const stripped = clean
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/$/, '')
  return { label: stripped, isPill: false }
}

function renderInline(line: string, isUser: boolean): React.ReactNode[] {
  // Match markdown links [label](url), bare https:// URLs, emails, or **bold** / *italic*
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\*\*[^*]+\*\*|\*[^*\n]+\*)/g

  const parts = line.split(tokenRegex)
  return parts.map((part, idx) => {
    if (!part) return null

    // 1. Markdown link: [Label](url)
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
    if (mdLink) {
      const label = mdLink[1].replace(/\*\*/g, '')
      const url = mdLink[2].replace(/[.,!?;:)\]]+$/, '')
      const pretty = formatPrettyLink(url)
      const displayLabel =
        label.toLowerCase().startsWith('http') ? pretty.label : label
      return (
        <a
          key={idx}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUser
              ? 'inline-flex items-center gap-1 underline decoration-white/60 underline-offset-2 font-semibold'
              : 'inline-flex items-center gap-1 rounded-full border border-royal-blue/20 bg-white px-2.5 py-0.5 text-[13px] font-semibold text-royal-blue shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-royal-blue hover:bg-royal-blue hover:text-white align-baseline my-0.5'
          }
        >
          <span>{displayLabel}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </a>
      )
    }

    // 2. Bare URL
    if (/^https?:\/\//i.test(part)) {
      const cleanUrl = part.replace(/[.,!?;:)\]]+$/, '')
      const trailing = part.slice(cleanUrl.length)
      const { label, isPill } = formatPrettyLink(cleanUrl)
      return (
        <span key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isUser
                ? 'inline-flex items-center gap-0.5 underline decoration-white/60 underline-offset-2 font-semibold break-all'
                : isPill
                  ? 'inline-flex items-center gap-1 rounded-full border border-royal-blue/20 bg-white px-2.5 py-0.5 text-[13px] font-semibold text-royal-blue shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-royal-blue hover:bg-royal-blue hover:text-white align-baseline my-0.5'
                  : 'inline-flex items-center gap-0.5 font-semibold text-royal-blue underline decoration-royal-blue/35 underline-offset-2 hover:text-navy-deep'
            }
          >
            <span>{label}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </a>
          {trailing}
        </span>
      )
    }

    // 3. Bare Email (explicitly labeled "Email · ..." so non-tech visitors recognize custom domains instantly)
    if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className={
            isUser
              ? 'underline decoration-white/60 underline-offset-2 font-semibold'
              : 'inline-flex items-center gap-1 rounded-full border border-royal-blue/20 bg-white px-2.5 py-0.5 text-[13px] font-semibold text-royal-blue shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-royal-blue hover:bg-royal-blue hover:text-white align-baseline my-0.5'
          }
        >
          <span>Email · {part}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </a>
      )
    }

    // 4. Bold **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }

    // 5. Italic *text*
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      )
    }

    // Strip any stray lonely markdown asterisks if the model emitted broken markdown
    return <React.Fragment key={idx}>{part.replace(/\*\*/g, '')}</React.Fragment>
  })
}

export function ChatMessageContent({
  content,
  isUser = false,
}: {
  content: string
  isUser?: boolean
}) {
  const lines = content.split(/\r?\n/)

  return (
    <div className="space-y-1.5 font-sans">
      {lines.map((rawLine, lineIdx) => {
        const trimmed = rawLine.trim()
        if (!trimmed) {
          return <div key={lineIdx} className="h-1" />
        }

        // Bullet line (- , * , • )
        const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/)
        if (bulletMatch) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-0.5">
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isUser ? 'bg-white/75' : 'bg-royal-blue/70'
                }`}
              />
              <div className="min-w-0 flex-1 leading-relaxed">
                {renderInline(bulletMatch[1], isUser)}
              </div>
            </div>
          )
        }

        // Numbered list line (1. , 2. )
        const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/)
        if (numMatch) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-0.5">
              <span
                className={`font-mono text-xs font-bold mt-0.5 shrink-0 ${
                  isUser ? 'text-white/80' : 'text-royal-blue'
                }`}
              >
                {numMatch[1]}
              </span>
              <div className="min-w-0 flex-1 leading-relaxed">
                {renderInline(numMatch[2], isUser)}
              </div>
            </div>
          )
        }

        return (
          <p key={lineIdx} className="leading-relaxed">
            {renderInline(trimmed, isUser)}
          </p>
        )
      })}
    </div>
  )
}
