import { AcademyHero } from '@/components/academy/AcademyHero'
import { AcademyWhy } from '@/components/academy/AcademyWhy'
import { AcademyFormatAndSupport } from '@/components/academy/AcademyFormatAndSupport'
import { AcademyCurriculum } from '@/components/academy/AcademyCurriculum'
import { AcademyProjects } from '@/components/academy/AcademyProjects'
import { AcademyInstructor } from '@/components/academy/AcademyInstructor'
import { AcademyPricing } from '@/components/academy/AcademyPricing'
import { AcademyFAQ } from '@/components/academy/AcademyFAQ'
import { AcademyEnrollmentCTA } from '@/components/academy/AcademyEnrollmentCTA'
// Note: AcademyRegisterForm is preserved in components/academy/AcademyRegisterForm.tsx for future use.
import { AcademyFinalCTA } from '@/components/academy/AcademyFinalCTA'
import { MobileStickyCTA } from '@/components/academy/MobileStickyCTA'

export default function AcademyPage() {
  return (
    <>
      {/* 1 — Hero */}
      <AcademyHero />

      {/* 2 — Why This Training */}
      <AcademyWhy />

      {/* 3 — Format & Support */}
      <AcademyFormatAndSupport />

      {/* 4 — Full 8-Week Curriculum */}
      <AcademyCurriculum />

      {/* 5 — Real Projects Built By Marvel Develops */}
      <AcademyProjects />

      {/* 6 — Pricing & Payment Plan */}
      <AcademyPricing />

      {/* 7 — FAQ */}
      <AcademyFAQ />

      {/* 8 — About the Instructor */}
      <AcademyInstructor />

      {/* 9 — Direct Selar Enrollment & Course Consultant */}
      <AcademyEnrollmentCTA />

      {/* 10 — Final CTA */}
      <AcademyFinalCTA />

      <MobileStickyCTA />
    </>
  )
}
