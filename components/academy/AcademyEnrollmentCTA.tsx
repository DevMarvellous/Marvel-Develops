'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  ACADEMY_PRICING,
  formatNaira,
  ACADEMY_SELAR_URL,
  ACADEMY_CONSULTANT_WHATSAPP_URL,
  ACADEMY_WHATSAPP_GROUP_URL,
} from '@/lib/academy-config'
import {
  CreditCard,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Users,
} from 'lucide-react'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function AcademyEnrollmentCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 })

  return (
    <section
      ref={sectionRef}
      id="register"
      className="bg-royal-blue-soft py-[var(--section-py-mobile)] lg:py-[var(--section-py-desktop)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad-mobile)] lg:px-[var(--container-pad-desktop)]">
        <motion.div
          initial={{ opacity: 0, y: 48, filter: 'blur(4px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, ease }}
          className="mb-8 lg:mb-12 text-center"
        >
          <SectionHeader
            label="Enrollment & Instant Access"
            headline={<>Secure your spot in the next cohort.</>}
            subtext="Enroll securely via Selar for instant access, or chat directly with me on WhatsApp if you have questions."
            centered
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          className="mx-auto max-w-2xl"
        >
          <div className="overflow-hidden rounded-[24px] border border-border bg-white shadow-[var(--shadow-card)]">
            {/* Top Banner */}
            <div className="border-b border-border bg-navy-deep px-6 py-6 text-center text-white sm:px-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                <Sparkles className="h-3 w-3" />
                Now Enrolling — Limited Spots
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {formatNaira(ACADEMY_PRICING.totalPrice)}
                <span className="font-sans text-sm font-normal text-white/60"> / Full 8-Week Access</span>
              </h3>
              <p className="mt-1 font-sans text-xs text-white/60">
                Installment option available: {formatNaira(50000)} at enrollment + {formatNaira(45000)} at Week 4
              </p>
            </div>

            {/* Content & What is included */}
            <div className="p-6 sm:p-8 lg:p-9">
              <div className="grid gap-3.5 sm:grid-cols-2 mb-8">
                <div className="flex items-start gap-2.5 text-sm text-text-mid font-sans">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                  <span>Full 8-Week Live & Guided Curriculum</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-text-mid font-sans">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                  <span>Hands-On Capstone Project Deployment</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-text-mid font-sans">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                  <span>Direct 1-on-1 Code Reviews & Mentorship</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-text-mid font-sans">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                  <span>Private Cohort Community & Group Access</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3.5">
                {/* 1. Primary Button — Selar Purchase */}
                <a
                  href={ACADEMY_SELAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="academy-selar-buy-btn"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 font-sans text-base font-bold text-navy-deep shadow-[0_4px_20px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(245,158,11,0.4)] active:scale-[0.98]"
                >
                  <CreditCard className="h-5 w-5" />
                  <span>Enroll &amp; Pay via Selar</span>
                  <ExternalLink className="h-4 w-4 opacity-75 transition-transform group-hover:translate-x-0.5" />
                </a>

                {/* 2. Secondary Button — WhatsApp Consultant */}
                <a
                  href={ACADEMY_CONSULTANT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="academy-consultant-whatsapp-btn"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-royal-blue/30 bg-royal-blue/5 px-7 py-3.5 font-sans text-[15px] font-semibold text-royal-blue transition-all duration-200 hover:border-royal-blue hover:bg-royal-blue/10 active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 text-royal-blue" />
                  <span>Ask Marvellous on WhatsApp</span>
                </a>

                {/* 3. Community Group Link */}
                <div className="mt-2 text-center border-t border-border/70 pt-4">
                  <a
                    href={ACADEMY_WHATSAPP_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-text-muted transition-colors hover:text-royal-blue"
                  >
                    <Users className="h-3.5 w-3.5 text-text-muted" />
                    <span>Already enrolled? Join the official WhatsApp cohort community &rarr;</span>
                  </a>
                </div>
              </div>

              {/* Trust Footer */}
              <div className="mt-6 flex items-center justify-center gap-4 text-xs text-text-muted border-t border-border/60 pt-4">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Instant Payment Confirmation</span>
                </div>
                <span>&bull;</span>
                <span>Bank Transfer, Card &amp; USSD accepted</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
