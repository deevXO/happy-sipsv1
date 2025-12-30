"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users } from "lucide-react"
import type { MenuItem } from "@/lib/menu-data"
import { cn } from "@/lib/utils"

interface MenuCardProps {
  item: MenuItem
  className?: string
}

export function MenuCard({ item, className }: MenuCardProps) {
  const isSpecial = item.name.toLowerCase().includes("special")

  return (
    <Card
      className={cn(
        "group overflow-hidden border border-border/50 bg-card shadow-md transition-all duration-300 hover:shadow-xl hover:border-primary/20",
        isSpecial && "ring-2 ring-primary/30",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted/30">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // Fallback to placeholder if image fails to load
            e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute bottom-3 right-3">
          <Badge 
            variant={isSpecial ? "default" : "secondary"} 
            className="font-bold text-sm px-3 py-1 shadow-lg backdrop-blur-sm"
          >
            ₹{item.price}
          </Badge>
        </div>
        {isSpecial && (
          <div className="absolute top-3 left-3">
            <Badge variant="default" className="text-[10px] uppercase tracking-wider font-black shadow-lg">
              ⭐ Special
            </Badge>
          </div>
        )}
      </div>
      <CardHeader className="p-4 pb-3">
        <CardTitle className="text-lg font-bold leading-tight tracking-tight text-foreground line-clamp-1">
          {item.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {item.description}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          <span className="font-medium">{item.servings}</span>
        </div>
      </CardContent>
    </Card>
  )
}
