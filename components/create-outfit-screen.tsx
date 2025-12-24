"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, Save, Sparkles } from "lucide-react"

export function CreateOutfitScreen() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [outfit] = useState({
    top: { name: "Beyaz T-Shirt", image: "white t-shirt" },
    bottom: { name: "Mavi Jean", image: "blue jeans" },
    shoes: { name: "Beyaz Spor Ayakkabı", image: "white sneakers" },
  })

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => setIsGenerating(false), 1500)
  }

  return (
    <div className="min-h-screen p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Kombin Hazırla</h1>
        <p className="text-sm text-muted-foreground">Otomatik oluşturuluyor</p>
      </div>

      {isGenerating ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto">
              <Sparkles className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <p className="text-muted-foreground">Kombin hazırlanıyor...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Card className="p-4 space-y-3 rounded-2xl border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={`/.jpg?height=80&width=80&query=${outfit.top.image}`}
                  alt={outfit.top.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Üst</p>
                <h3 className="font-medium text-foreground">{outfit.top.name}</h3>
              </div>
              <Button size="sm" variant="ghost" className="rounded-full">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          <Card className="p-4 space-y-3 rounded-2xl border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={`/.jpg?height=80&width=80&query=${outfit.bottom.image}`}
                  alt={outfit.bottom.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Alt</p>
                <h3 className="font-medium text-foreground">{outfit.bottom.name}</h3>
              </div>
              <Button size="sm" variant="ghost" className="rounded-full">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          <Card className="p-4 space-y-3 rounded-2xl border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={`/.jpg?height=80&width=80&query=${outfit.shoes.image}`}
                  alt={outfit.shoes.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Ayakkabı</p>
                <h3 className="font-medium text-foreground">{outfit.shoes.name}</h3>
              </div>
              <Button size="sm" variant="ghost" className="rounded-full">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      <div className="space-y-3">
        <Button
          className="w-full rounded-full h-14 text-base bg-transparent"
          size="lg"
          variant="outline"
          onClick={handleGenerate}
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Farklı Kombin Göster
        </Button>
        <Button className="w-full rounded-full h-14 text-base" size="lg">
          <Save className="w-5 h-5 mr-2" />
          Bugünlük Kaydet
        </Button>
      </div>
    </div>
  )
}
