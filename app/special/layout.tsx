import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '10 Free Custom Softwares — Special Initiative | Marvel Develops',
  description:
    'Apply for the Marvel Develops 10 Free Softwares initiative — custom web apps or workflow automations built by Marvellous Adepoju in exchange for a video review.',
  alternates: {
    canonical: '/special',
  },
  openGraph: {
    title: '10 Free Custom Softwares | Marvel Develops',
    description:
      'Apply for the Marvel Develops 10 Free Softwares initiative — custom web apps or workflow automations built by Marvellous Adepoju in exchange for a video review.',
    url: 'https://marveldevelops.com/special',
    type: 'website',
  },
}

export default function SpecialLayout({ children }: { children: React.ReactNode }) {
  return children
}
