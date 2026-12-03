import type { ReactNode } from 'react'
import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { logout } from '../login/actions'
import { verifyAdminSession } from '@/lib/server/admin-auth'

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin-session')

  // Securely verify HMAC signature — fails closed if missing, invalid, or tampered
  if (!session || !verifyAdminSession(session.value)) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-white">
      <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href="/admin" className="font-display text-base font-black text-navy-deep sm:text-lg">
              Marvel Develops Admin
            </Link>
            <nav className="flex items-center gap-1.5 sm:gap-2">
              <Link
                href="/admin"
                className="rounded-full px-3 py-1.5 font-sans text-xs font-semibold text-text-mid transition-colors hover:bg-slate-100 hover:text-navy-deep sm:text-sm"
              >
                Overview
              </Link>
              <Link
                href="/admin/content"
                className="rounded-full bg-royal-blue/10 px-3.5 py-1.5 font-sans text-xs font-bold text-royal-blue transition-colors hover:bg-royal-blue hover:text-white sm:text-sm"
              >
                📱 Content Vault
              </Link>
            </nav>
          </div>
          <form action={logout}>
            <button type="submit" className="font-sans text-xs font-semibold text-text-mid hover:text-royal-blue sm:text-sm">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  )
}
