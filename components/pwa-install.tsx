"use client"

import { useState, useEffect } from "react"
import { Download, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PWAInstall() {
  const [showInstall, setShowInstall] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstall(true)
    }

    window.addEventListener("beforeinstallprompt", handler)

    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === "accepted") {
      setShowInstall(false)
    }
    setDeferredPrompt(null)
  }

  if (!showInstall) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-[100] w-[calc(100%-3rem)] max-w-sm -translate-x-1/2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative flex items-center justify-between gap-4 rounded-2xl bg-primary p-4 text-primary-foreground shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
            <Download className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold leading-none">Add to Home Screen</p>
            <p className="mt-1 text-xs opacity-80">Quick access to Happy Sips menu</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleInstall}
            variant="secondary"
            size="sm"
            className="h-8 bg-white text-primary hover:bg-white/90"
          >
            Install
          </Button>
          <Button
            onClick={() => setShowInstall(false)}
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
