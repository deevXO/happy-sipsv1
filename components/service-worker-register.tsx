"use client"

import { useEffect } from "react"

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      // Register service worker
      navigator.serviceWorker
        .register("/sw.js", {
          scope: "/",
        })
        .then((registration) => {
          console.log("✅ Service Worker registered:", registration.scope)

          // Check for updates every hour
          const updateInterval = setInterval(() => {
            registration.update().catch((error) => {
              console.warn("Service Worker update check failed:", error)
            })
          }, 60 * 60 * 1000)

          // Check for updates on page load
          registration.update().catch((error) => {
            console.warn("Service Worker update check failed:", error)
          })

          // Handle service worker updates
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  // New service worker available, reload to activate
                  console.log("New service worker available, reloading...")
                  window.location.reload()
                }
              })
            }
          })

          // Cleanup interval on unmount
          return () => clearInterval(updateInterval)
        })
        .catch((error) => {
          console.error("❌ Service Worker registration failed:", error)
        })

      // Handle service worker controller changes
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        window.location.reload()
      })
    } else {
      console.warn("Service Worker not supported in this browser")
    }
  }, [])

  return null
}

