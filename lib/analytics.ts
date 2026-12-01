// Client-side conversion tracking helper for Meta Pixel (fbq) + Google Analytics (gtag).
// Safely no-ops if a pixel/tag is not configured yet — zero runtime errors or overhead.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

export type ConversionEvent = 'Lead' | 'Contact' | 'Schedule' | 'ViewContent'

export function trackConversion(
  event: ConversionEvent,
  params?: Record<string, string | number>
): void {
  if (typeof window === 'undefined') return

  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', event, params || {})
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', event.toLowerCase(), params || {})
    }
  } catch {
    // Never block user interactions if an ad blocker suppresses analytics
  }
}
