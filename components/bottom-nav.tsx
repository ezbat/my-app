"use client"

import { Button } from "@/components/ui/button"
import { Home, ShoppingBag, Sparkles, User, Shirt } from "lucide-react"

interface BottomNavProps {
  currentScreen: string
  onNavigate: (screen: "home" | "wardrobe" | "create" | "store" | "profile") => void
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home", icon: Home, label: "Ana Sayfa" },
    { id: "wardrobe", icon: Shirt, label: "Gardırop" },
    { id: "create", icon: Sparkles, label: "Kombin" },
    { id: "store", icon: ShoppingBag, label: "Mağaza" },
    { id: "profile", icon: User, label: "Profil" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentScreen === item.id
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={`flex-1 flex-col h-14 gap-1 ${isActive ? "text-primary" : "text-muted-foreground"}`}
              onClick={() => onNavigate(item.id as any)}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
