'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import Image from 'next/image'
import Link from 'next/link'
import { Shield, Infinity, Gauge, BadgeCheck, ArrowRight, type LucideIcon } from 'lucide-react'

type Reason = {
  icon: LucideIcon
  title: string
  description: string
  // Optional guarantee badge shown on the card.
  guarantee?: string
  animateFrom: { x?: number; y?: number; opacity: number }
}

const reasons: Reason[] = [
  {
    icon: Shield,
    title: 'Built directly by me, not outsourced.',
    description: 'You work directly with Marvellous from day one — no middlemen, no miscommunication, and no handing your project off to a random junior.',
    animateFrom: { x: -60, opacity: 0 },
  },
  {
    icon: Infinity,
    title: '30 Days of free support after launch.',
    description: 'I don\'t disappear the moment your site goes live. I stay with you for a full month to fix any rough edges and make sure your team runs smoothly.',
    guarantee: '30 Days post-launch support included',
    animateFrom: { y: 60, opacity: 0 },
  },
  {
    icon: Gauge,
    title: 'Built fast to grow with your business.',
    description: 'Clean, lightweight systems that load quickly on average phone data and stay reliable as your orders, staff, and traffic grow.',
    animateFrom: { x: 60, opacity: 0 },
  },
]

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section id="about" ref={sectionRef} className="bg-royal-blue-soft py-[var(--section-py-mobile)] lg:py-[var(--section-py-desktop)]">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
        <motion.div
          initial={{ opacity: 0, y: 48, filter: 'blur(4px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <SectionHeader
            number="03"
            label="Why Me"
            headline={<>Why business owners<br />work with me.</>}
          />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                initial={reason.animateFrom}
                animate={isInView ? { x: 0, y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease }}
                className="rounded-[20px] border border-border bg-white p-6 shadow-[var(--shadow-card)] lg:p-9"
              >
                <Icon className="mb-5 h-10 w-10 stroke-royal-blue stroke-[1.5]" />
                <h3 className="mb-3 font-display text-xl font-bold text-text-dark">
                  {reason.title}
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-text-mid">
                  {reason.description}
                </p>
                {reason.guarantee && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-gold" />
                    <span className="font-sans text-[13px] font-semibold text-text-dark">
                      {reason.guarantee}
                    </span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
        {/* Direct Founder Proof Card — puts a real human face on the homepage */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease, delay: 0.15 }}
          className="mt-8 flex flex-col items-center gap-6 rounded-[24px] border border-border bg-white p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-8 lg:gap-8"
        >
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-border bg-navy-deep sm:h-32 sm:w-32">
            <Image
              src="/founder.jpg"
              alt="Marvellous Adepoju — Software Developer & System Architect"
              fill
              sizes="128px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-royal-blue">
              No Middlemen &middot; Direct With The Builder
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-text-dark sm:text-2xl">
              You talk directly to Marvellous &mdash; the person actually building your system.
            </h3>
            <p className="mt-2 max-w-2xl font-sans text-[15px] leading-relaxed text-text-mid">
              No sales reps who disappear after you pay, and no passing your project to a random junior.
              I scope it with you, build it cleanly, and stay accountable after launch.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-gray-white px-5 py-2.5 font-sans text-sm font-semibold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue"
          >
            Meet Marvellous
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
