import type { Metadata, Viewport } from 'next'
import { AdminPwaRegister } from '@/components/admin/AdminPwaRegister'

// Admin-only PWA metadata — public marveldevelops.com routes do NOT load this manifest or SW.
export const metadata: Metadata = {
  title: 'Marvel Vault — Admin',
  manifest: '/admin-manifest.webmanifest',
  robots: {
    index: false,
    follow: false,
  },
  appleWebApp: {
    capable: true,
    title: 'Marvel Vault',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/admin-icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/admin-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/admin-icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#070D20',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminPwaRegister />
      {children}
    </>
  )
}
