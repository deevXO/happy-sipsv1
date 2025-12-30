"use client"

import { cn } from "@/lib/utils"
import { Search, Moon, Sun, UtensilsCrossed, Phone, ArrowRight, X, Sparkles } from "lucide-react"
import type React from "react"
import { useState, useMemo, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MenuCard } from "@/components/menu-card"
import { menuData, menuCategories, type MenuItem } from "@/lib/menu-data"
import { useTheme } from "next-themes"
import { PWAInstall } from "@/components/pwa-install"
import { WelcomeScreen } from "@/components/welcome-screen"

// Cache menu data in localStorage for offline access
if (typeof window !== "undefined") {
  try {
    localStorage.setItem("menuData", JSON.stringify(menuData))
    localStorage.setItem("menuCategories", JSON.stringify(menuCategories))
  } catch (error) {
    console.warn("Failed to cache menu data:", error)
  }
}

const getItemId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-")

const Marquee = ({ text }: { text: string }) => {
  const marqueeContent = (
    <>
      {[...Array(10)].map((_, i) => (
        <span key={i} className="mx-6 inline-flex items-center gap-2 whitespace-nowrap">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground/60" />
          {text}
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground/60" />
        </span>
      ))}
    </>
  )

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-primary via-primary to-primary/95 py-2.5 text-[11px] font-black uppercase tracking-wider text-primary-foreground shadow-sm">
      <div className="marquee-scroll flex whitespace-nowrap">
        {marqueeContent}
        {marqueeContent}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-primary to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-primary to-transparent" />
    </div>
  )
}

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [activeCategory, setActiveCategory] = useState("all")
  const [isCategorySticky, setIsCategorySticky] = useState(false)
  const { theme, setTheme } = useTheme()
  const searchRef = useRef<HTMLDivElement>(null)
  const categoryBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowAutocomplete(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (categoryBarRef.current) {
        setIsCategorySticky(window.scrollY > 400)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId)
    if (categoryId === "all") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
      return
    }
    
    // Wait for DOM update, then scroll
    setTimeout(() => {
      const element = document.getElementById(categoryId.toLowerCase().replace(/\s+/g, "-"))
      if (element) {
        const categoryBarHeight = categoryBarRef.current?.offsetHeight || 0
        const headerHeight = 64 // Header height
        const totalOffset = headerHeight + categoryBarHeight + 20 // Extra spacing for better visibility
        
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - totalOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }, 100)
  }

  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return []
    const lowerQuery = searchQuery.toLowerCase()
    return menuData
      .filter(
        (item) => item.name.toLowerCase().includes(lowerQuery) || item.category.toLowerCase().includes(lowerQuery),
      )
      .slice(0, 6)
  }, [searchQuery])

  const groupedMenu = useMemo(() => {
    const filtered = menuData.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = activeCategory === "all" || item.category === activeCategory
      return matchesSearch && matchesCategory
    })

    const groups: Record<string, typeof menuData> = {}
    menuCategories.forEach((cat) => {
      const items = filtered.filter((item) => item.category === cat)
      if (items.length > 0) groups[cat] = items
    })
    return groups
  }, [searchQuery, activeCategory])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 pb-20 sm:pb-0">
      <WelcomeScreen />
      <PWAInstall />
      <Marquee text="Free Delivery up to 3 KM for orders above ₹250 • Call: 9354865035" />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tighter sm:text-2xl">
              Happy <span className="text-primary">Sips</span> Menu
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button className="hidden h-10 gap-2 rounded-full px-5 font-semibold sm:flex">
              <Phone className="h-4 w-4" />
              9315557416
            </Button>
          </div>
        </div>
      </header>

      <div
        ref={categoryBarRef}
        className={cn(
          "z-40 w-full bg-background/95 backdrop-blur-md transition-all duration-300 border-b",
          isCategorySticky ? "fixed top-16" : "relative",
        )}
      >
        <div className="container mx-auto flex items-center gap-2 overflow-x-auto px-4 py-3 no-scrollbar lg:px-8">
          <Button
            variant={activeCategory === "all" ? "default" : "secondary"}
            size="sm"
            onClick={() => scrollToCategory("all")}
            className="rounded-full whitespace-nowrap h-8 px-4 text-[10px] font-black uppercase tracking-widest"
          >
            All Items
          </Button>
          {menuCategories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "secondary"}
              size="sm"
              onClick={() => scrollToCategory(cat)}
              className="rounded-full whitespace-nowrap h-8 px-4 text-[10px] font-black uppercase tracking-widest"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 lg:px-8">
        {/* Search and Autocomplete Section */}
        <div className="mb-16 flex flex-col items-center justify-center text-center">
          <div className="mb-8 flex flex-col items-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="h-8 w-8" />
            </div>
            <h2 className="max-w-xl text-3xl font-black uppercase tracking-tight sm:text-5xl">
              Find your <span className="text-primary">Happy</span> Meal
            </h2>
            <p className="mt-4 text-muted-foreground">Search our full menu or browse by category line-wise below.</p>
          </div>

          <div ref={searchRef} className="relative w-full max-w-2xl px-2">
            <div className="group relative flex items-center">
              <Search className="absolute left-6 h-6 w-6 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                placeholder="Search for Momos, Noodles, Burgers..."
                className="h-16 w-full rounded-2xl border-2 pl-16 pr-14 text-xl shadow-lg transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowAutocomplete(true)
                }}
                onFocus={() => setShowAutocomplete(true)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-6 rounded-full p-1 transition-colors hover:bg-muted"
                  aria-label="Clear search"
                  title="Clear search"
                >
                  <X className="h-6 w-6" />
                </button>
              )}
            </div>

            {showAutocomplete && suggestions.length > 0 && (
              <div className="absolute top-full z-40 mt-4 w-full overflow-hidden rounded-3xl border bg-popover/95 p-3 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4">
                <div className="mb-2 px-4 pt-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Quick Suggestions
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {suggestions.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSearchQuery(item.name)
                        setShowAutocomplete(false)
                        setActiveCategory(item.category)

                        // Scroll to item card
                        const element = document.getElementById(getItemId(item.name))
                        if (element) {
                          const headerOffset = 145
                          const y = element.getBoundingClientRect().top + window.pageYOffset - headerOffset
                          window.scrollTo({ top: y, behavior: "smooth" })
                        }
                      }}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-left transition-all hover:bg-primary hover:text-primary-foreground group/item"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted group-hover/item:bg-white/20">
                          <UtensilsCrossed className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-[10px] opacity-80 uppercase tracking-tighter">{item.category}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover/item:opacity-100" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Line-wise Categories */}
        <div className="flex flex-col gap-20">
          {Object.entries(groupedMenu).map(([category, items]) => (
            <section
              key={category}
              id={category.toLowerCase().replace(/\s+/g, "-")}
              className="animate-in fade-in slide-in-from-bottom-8 duration-700 scroll-mt-32"
            >
              <div className="mb-8 flex items-end justify-between border-b pb-4 pt-2">
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">Category</p>
                  <h3 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">{category}</h3>
                </div>
                <div className="mb-1 rounded-lg px-4 py-1.5 text-xs font-black uppercase tracking-wider">
                  {items.length} {items.length === 1 ? "Dish" : "Dishes"}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {items.map((item, index) => {
                  // Zomato-style: First item larger, then regular grid
                  const isFirstLarge = index === 0 && items.length > 4
                  return (
                    <div key={`${item.name}-${index}`} id={getItemId(item.name)}>
                      <MenuCard
                        item={item}
                        className={cn(
                          isFirstLarge && "sm:col-span-2 lg:col-span-2 xl:col-span-2 2xl:col-span-2"
                        )}
                      />
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        {Object.keys(groupedMenu).length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold">No items found</h3>
            <p className="mt-1 text-muted-foreground">Try searching for something else or change the category.</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation for Mobile PWA Feel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/90 p-2 backdrop-blur-lg sm:hidden">
        <div className="flex items-center justify-around">
          <Button
            variant="ghost"
            size="icon"
            className="flex flex-col gap-1 h-auto py-2"
            onClick={() => {
              const searchElement = document.querySelector('input[placeholder*="Search"]') as HTMLElement
              if (searchElement) {
                searchElement.scrollIntoView({ behavior: "smooth", block: "center" })
                setTimeout(() => searchElement.focus(), 500)
              }
            }}
          >
            <Search className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase">Search</span>
          </Button>
          <Button variant="ghost" size="icon" className="flex flex-col gap-1 h-auto py-2 text-primary">
            <UtensilsCrossed className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase">Menu</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="flex flex-col gap-1 h-auto py-2"
            onClick={() => window.open("tel:9315557416")}
          >
            <Phone className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase">Call</span>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t bg-card py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="h-6 w-6 text-primary" />
                <span className="text-2xl font-black uppercase tracking-tighter">Happy Sips</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Fresh ingredients, Happy Sips. The best juice bar in town.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 md:items-end">
              <div className="flex flex-col items-center gap-3 md:items-end">
                <div className="flex flex-col items-center gap-1 md:items-end">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Free Delivery</p>
                  <p className="text-sm font-semibold text-foreground">Up to 3 KM for orders above ₹250</p>
                </div>
                <div className="flex flex-col items-center gap-1 md:items-end">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Call Us</p>
                  <a 
                    href="tel:9354865035" 
                    className="text-lg font-black text-primary hover:underline transition-colors"
                  >
                    9354865035
                  </a>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center md:text-right">© 2025 Happy Sips Juice Bar. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Badge({
  children,
  className,
  variant = "default",
}: { children: React.ReactNode; className?: string; variant?: "default" | "secondary" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default" && "bg-primary text-primary-foreground",
        variant === "secondary" && "bg-secondary text-secondary-foreground",
        className,
      )}
    >
      {children}
    </span>
  )
}
