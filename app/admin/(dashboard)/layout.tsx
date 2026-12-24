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
    <div className="min-h-screen overflow-x-clip bg-gray-white">
      <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-3 sm:px-6 sm:py-3.5">
          <Link
            href="/admin"
            className="order-1 min-w-0 truncate font-display text-base font-black text-navy-deep sm:text-lg"
          >
            Marvel Develops Admin
          </Link>

          <form action={logout} className="order-2 shrink-0 sm:order-3">
            <button
              type="submit"
              className="rounded-full border border-border bg-[#F8FAFC] px-3 py-1 font-sans text-xs font-semibold text-text-mid transition-colors hover:border-royal-blue hover:text-royal-blue sm:border-transparent sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm"
            >
              Sign out
            </button>
          </form>

          <nav className="order-3 flex w-full items-center gap-2 border-t border-border/60 pt-2.5 sm:order-2 sm:w-auto sm:border-t-0 sm:pt-0">
            <Link
              href="/admin"
              className="flex-1 rounded-full px-3 py-1.5 text-center font-sans text-xs font-semibold text-text-mid transition-colors hover:bg-slate-100 hover:text-navy-deep sm:flex-initial sm:text-sm"
            >
              Overview
            </Link>
            <Link
              href="/admin/content"
              className="flex-1 rounded-full bg-royal-blue/10 px-3.5 py-1.5 text-center font-sans text-xs font-bold text-royal-blue transition-colors hover:bg-royal-blue hover:text-white sm:flex-initial sm:text-sm"
            >
              📱 Content Vault
            </Link>
            <Link
              href="/admin/invoices"
              className="flex-1 rounded-full border border-border bg-[#F8FAFC] px-3.5 py-1.5 text-center font-sans text-xs font-bold text-navy-deep transition-colors hover:border-royal-blue hover:text-royal-blue sm:flex-initial sm:text-sm"
            >
              🧾 Invoices &amp; PDF
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-full px-3 py-4 sm:px-6 sm:py-8">{children}</main>
    </div>
  )
}
