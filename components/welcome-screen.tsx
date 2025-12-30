"use client"

import { useEffect, useState } from "react"
import { Sparkles, UtensilsCrossed, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function WelcomeScreen() {
  const [showWelcome, setShowWelcome] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    // Check if user has seen welcome screen before
    const hasSeenWelcome = typeof window !== "undefined" ? localStorage.getItem("hasSeenWelcome") : "true"

    if (!hasSeenWelcome) {
      // Show welcome screen after a small delay
      const timer = setTimeout(() => {
        setShowWelcome(true)
      }, 250)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setShowWelcome(false)
      if (typeof window !== "undefined") {
        localStorage.setItem("hasSeenWelcome", "true")
      }
    }, 260)
  }

  if (!showWelcome) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl",
        "welcome-overlay",
        isClosing && "welcome-overlay-leave",
      )}
    >
      <div
        className={cn(
          "relative mx-4 w-full max-w-md rounded-3xl border bg-card p-8 shadow-2xl",
          "welcome-card",
          isClosing && "welcome-card-leave",
        )}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full"
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="flex flex-col items-center text-center">
          {/* Icon */}
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 shadow-inner">
            <UtensilsCrossed className="h-10 w-10 text-primary" />
          </div>

          {/* Title */}
          <h2 className="mb-3 text-3xl font-black uppercase tracking-tighter">
            Welcome to <span className="text-primary">Happy Sips</span>
          </h2>

          {/* Description */}
          <p className="mb-6 text-muted-foreground leading-relaxed">
            Discover our delicious menu with fresh ingredients, amazing flavors, and quick delivery. 
            Browse through our wide selection of burgers, momos, noodles, shakes, and more!
          </p>

          {/* Features */}
          <div className="mb-8 grid w-full grid-cols-1 gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">Free Delivery</p>
                <p className="text-xs text-muted-foreground">Up to 3 KM for orders above ₹250</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <UtensilsCrossed className="h-4 w-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">Fresh & Tasty</p>
                <p className="text-xs text-muted-foreground">Made with premium ingredients</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={handleClose}
            className="w-full rounded-full bg-primary px-8 py-6 text-base font-bold uppercase tracking-wider hover:bg-primary/90"
            size="lg"
          >
            Explore Menu
          </Button>
        </div>
      </div>
    </div>
  )
}

