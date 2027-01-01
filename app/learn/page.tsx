import type { Metadata } from 'next'
import { StudentBootcampClient } from '@/components/learn/StudentBootcampClient'

export const metadata: Metadata = {
  title: '2-Week Practical Tech & AI Courses — Marvel Develops',
  description:
    'Hands-on 2-week practical courses for students: Web Development (₦10k), AI Automation (₦10k), and AI Video Generation (₦8k Early Bird).',
  robots: {
    index: false,
    follow: true,
  },
}

export default function StudentLearnPage() {
  return <StudentBootcampClient />
}
