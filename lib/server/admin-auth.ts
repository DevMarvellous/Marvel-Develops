import crypto from 'crypto'
import { cookies } from 'next/headers'

// Fallback salt if none provided in env, guarantees unique signature
const AUTH_SECRET = process.env.ADMIN_AUTH_SECRET || 'marvel-develops-secure-salt-2026'

/**
 * Generates an HMAC-SHA256 signature for the admin session.
 * The raw admin password is NEVER stored inside the cookie.
 */
export function generateAdminSessionToken(password: string): string {
  return crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(`admin-authenticated:${password}`)
    .digest('hex')
}

/**
 * Constant-time password verification to prevent timing attack side-channels.
 */
export function verifyPasswordConstantTime(provided: string, expected: string): boolean {
  if (!provided || !expected) return false

  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)

  // Lengths must match for timingSafeEqual, else pad safely
  if (providedBuffer.length !== expectedBuffer.length) {
    // Run dummy timingSafeEqual against self to prevent microsecond timing leaks
    crypto.timingSafeEqual(providedBuffer, providedBuffer)
    return false
  }

  return crypto.timingSafeEqual(providedBuffer, expectedBuffer)
}

/**
 * Validates whether the provided session cookie matches the current ADMIN_PASSWORD.
 */
export function verifyAdminSession(token: string | undefined): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword || !token) return false

  const expectedToken = generateAdminSessionToken(adminPassword)
  const tokenBuffer = Buffer.from(token)
  const expectedBuffer = Buffer.from(expectedToken)

  if (tokenBuffer.length !== expectedBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(tokenBuffer, expectedBuffer)
}

/**
 * Server Action and API Route security guard.
 * Call this at the start of any protected server action.
 * Throws an Error if unauthenticated, failing closed.
 */
export async function requireAdminAuth(): Promise<void> {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin-session')

  if (!session || !verifyAdminSession(session.value)) {
    throw new Error('Unauthorized: Admin authentication required')
  }
}
