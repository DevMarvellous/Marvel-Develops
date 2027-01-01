import type { Metadata } from 'next'
import { StudentBootcampClient } from '@/components/learn/StudentBootcampClient'

export const metadata: Metadata = {
  title: '2-Week Practical Tech & AI Bootcamp — Marvel Develops',
  description:
    'Hands-on 2-week practical cohorts for students: Web Development, AI Automation, and AI Commercial Videos. ₦10,000 Early Bird / ₦12,000 Regular.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function StudentLearnPage() {
  return <StudentBootcampClient />
}
