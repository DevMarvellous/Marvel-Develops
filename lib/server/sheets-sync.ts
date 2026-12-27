export function getVisitorLocation(request: Request): string {
  const country =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    ''
  const rawCity = request.headers.get('x-vercel-ip-city') || ''
  let city = ''
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity)
    } catch {
      city = rawCity
    }
  }
  const region = request.headers.get('x-vercel-ip-country-region') || ''
  const parts = [city, region, country].filter((p) => p && p !== 'unknown')
  return parts.length > 0 ? parts.join(', ') : 'Unknown (local or VPN)'
}

export async function syncLeadToGoogleSheet(payload: {
  brand?: string
  name: string
  email: string
  source: string
  location: string
  note?: string
}): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL?.trim()
  if (!webhookUrl) return false

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        brand: payload.brand || 'Marvel Develops',
        timestamp: new Date().toISOString(),
        name: payload.name,
        email: payload.email,
        source: payload.source,
        location: payload.location,
        note: payload.note || '',
      }),
    })
    return res.ok
  } catch (err) {
    console.warn('Google Sheets webhook sync skipped (non-fatal):', err)
    return false
  }
}
