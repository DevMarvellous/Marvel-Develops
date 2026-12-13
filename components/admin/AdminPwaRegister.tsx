'use client'

import { useEffect, useState } from 'react'
import { Download, Smartphone } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export function AdminPwaRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return
    navigator.serviceWorker
      .register('/admin-sw.js', { scope: '/admin' })
      .catch(() => {
        // Non-blocking: Safari iOS standalone mode works via manifest even if SW fails
      })
  }, [])

  return null
}

export function AdminInstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isStandalone, setIsStandalone] = useState(false)
  const [showIosTip, setShowIosTip] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      Boolean((window.navigator as any).standalone)
    setIsStandalone(standalone)

    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setIsStandalone(true)
      setDeferredPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (isStandalone) return null

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const choice = await deferredPrompt.userChoice
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null)
      }
      return
    }
    setShowIosTip((prev) => !prev)
  }

  return (
    <div className="relative flex flex-col items-end">
      <button
        type="button"
        onClick={handleInstall}
        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-2 font-sans text-xs font-bold text-gold transition-colors hover:bg-gold hover:text-navy-deep sm:px-4"
      >
        {deferredPrompt ? <Download className="h-3.5 w-3.5" /> : <Smartphone className="h-3.5 w-3.5" />}
        Install Vault App
      </button>
      {showIosTip && !deferredPrompt && (
        <p className="mt-2 max-w-[260px] rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-right font-sans text-[11px] leading-relaxed text-white/90">
          On iPhone Safari: tap <strong>Share</strong> &rarr; <strong>Add to Home Screen</strong>.
          On Android/Desktop Chrome: open the browser menu &rarr; <strong>Install app</strong>.
        </p>
      )}
    </div>
  )
}
