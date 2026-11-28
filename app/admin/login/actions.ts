'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  generateAdminSessionToken,
  verifyPasswordConstantTime,
} from '@/lib/server/admin-auth'
import { isRateLimited } from '@/lib/server/rate-limit'

export async function login(formData: FormData) {
  const headerStore = await headers()
  const forwardedFor = headerStore.get('x-forwarded-for')
  const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : 'unknown'

  // 1. Anti-Brute Force Protection: Max 5 failed attempts per 15 minutes
  if (
    isRateLimited(clientIp, {
      windowMs: 15 * 60 * 1000,
      maxRequests: 5,
      bucket: 'admin-login-guard',
    })
  ) {
    redirect(
      '/admin/login?error=' +
        encodeURIComponent('Too many login attempts. Please wait 15 minutes before trying again.')
    )
  }

  const password = String(formData.get('password') ?? '')
  const adminPassword = process.env.ADMIN_PASSWORD

  // 2. Constant-time verification prevents timing attack enumeration
  if (!adminPassword || !verifyPasswordConstantTime(password, adminPassword)) {
    redirect('/admin/login?error=' + encodeURIComponent('Incorrect password'))
  }

  // 3. Cryptographic HMAC session signature — raw password is NEVER stored in the cookie
  const sessionSignature = generateAdminSessionToken(adminPassword)

  const cookieStore = await cookies()
  cookieStore.set('admin-session', sessionSignature, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })

  redirect('/admin')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('admin-session')
  redirect('/admin/login')
}
