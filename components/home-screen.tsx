"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, ThumbsDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type Item = {
  id: number
  name: string
  category: string
  image?: string
}

type Outfit = {
  top: Item
  bottom: Item
  shoes: Item
}

export function HomeScreen() {
  const [outfit, setOutfit] = useState<Outfit | null>(null)

  const getBlacklist = () =>
    JSON.parse(localStorage.getItem("outfitBlacklist") || "[]")

  const saveBlacklist = (list: any[]) =>
    localStorage.setItem("outfitBlacklist", JSON.stringify(list))

  const outfitKey = (o: Outfit) =>
    `${o.top.id}-${o.bottom.id}-${o.shoes.id}`

  const isBlacklisted = (key: string) => {
    const today = new Date().toDateString()
    return getBlacklist().some(
      (b: any) => b.key === key && b.until >= today
    )
  }

  const generateOutfit = (force = false) => {
    const items: Item[] = JSON.parse(
      localStorage.getItem("wardrobeItems") || "[]"
    )

    const tops = items.filter((i) => i.category === "Üst")
    const bottoms = items.filter((i) => i.category === "Alt")
    const shoes = items.filter((i) => i.category === "Ayakkabı")

    if (!tops.length || !bottoms.length || !shoes.length) {
      setOutfit(null)
      return
    }

    const today = new Date().toDateString()

    if (!force) {
      const saved = localStorage.getItem("dailyOutfit")
      const savedDate = localStorage.getItem("dailyOutfitDate")

      if (saved && savedDate === today) {
        const ids = JSON.parse(saved)
        const top = tops.find((i) => i.id === ids.topId)
        const bottom = bottoms.find((i) => i.id === ids.bottomId)
        const shoe = shoes.find((i) => i.id === ids.shoesId)

        if (top && bottom && shoe) {
          const candidate = { top, bottom, shoes: shoe }
          if (!isBlacklisted(outfitKey(candidate))) {
            setOutfit(candidate)
            return
          }
        }
      }
    }

    let attempts = 0
    let newOutfit: Outfit | null = null

    while (attempts < 20 && !newOutfit) {
      const candidate = {
        top: tops[Math.floor(Math.random() * tops.length)],
        bottom: bottoms[Math.floor(Math.random() * bottoms.length)],
        shoes: shoes[Math.floor(Math.random() * shoes.length)],
      }

      if (!isBlacklisted(outfitKey(candidate))) {
        newOutfit = candidate
      }
      attempts++
    }

    if (!newOutfit) {
      setOutfit(null)
      return
    }

    localStorage.setItem(
      "dailyOutfit",
      JSON.stringify({
        topId: newOutfit.top.id,
        bottomId: newOutfit.bottom.id,
        shoesId: newOutfit.shoes.id,
      })
    )
    localStorage.setItem("dailyOutfitDate", today)

    setOutfit(newOutfit)
  }

  const dislikeOutfit = () => {
    if (!outfit) return

    const until = new Date()
    until.setDate(until.getDate() + 2)

    const updated = [
      ...getBlacklist(),
      {
        key: outfitKey(outfit),
        until: until.toDateString(),
      },
    ]

    saveBlacklist(updated)
    generateOutfit(true)
  }

  useEffect(() => {
    generateOutfit()
  }, [])

  return (
    <div className="min-h-screen p-6 space-y-6">
      <h1 className="text-2xl font-bold">Günün Kombini</h1>

      {!outfit && (
        <p className="text-sm text-muted-foreground">
          Kombin için gardırobuna en az 1 Üst, 1 Alt ve 1 Ayakkabı eklemelisin.
        </p>
      )}

      {outfit && (
        <Card className="p-6 space-y-4 rounded-3xl">
          {[outfit.top, outfit.bottom, outfit.shoes].map((item, i) => (
            <div key={i} className="space-y-2">
              {item.image && (
                <img
                  src={item.image}
                  className="w-full h-48 object-cover rounded-xl"
                />
              )}
              <Badge className="rounded-full">{item.name}</Badge>
            </div>
          ))}

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="w-full flex gap-2"
              onClick={() => generateOutfit(true)}
            >
              <RefreshCw className="w-4 h-4" />
              Değiştir
            </Button>

            <Button
              variant="destructive"
              className="w-full flex gap-2"
              onClick={dislikeOutfit}
            >
              <ThumbsDown className="w-4 h-4" />
              Beğenmedim
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
