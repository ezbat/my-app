"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Trash2, MoreVertical } from "lucide-react"

export type WardrobeItemType = {
  id: number
  name: string
  category: string
  image: string
  favorite?: boolean
  onToggleFavorite?: (id: number) => void
  onDelete?: (id: number) => void
}

export function WardrobeItem({
  id,
  name,
  category,
  image,
  favorite = false,
  onToggleFavorite,
  onDelete,
}: WardrobeItemType) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Card className="p-3 rounded-3xl relative group">
      {/* Menü / üç nokta */}
      <button
        className="absolute top-2 right-2"
        onClick={() => setShowMenu(!showMenu)}
      >
        <MoreVertical className="w-5 h-5" />
      </button>

      {showMenu && (
        <div className="absolute top-8 right-2 bg-white border rounded-md shadow-lg z-10 flex flex-col">
          <button
            className="px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
            onClick={() => {
              onToggleFavorite?.(id)
              setShowMenu(false)
            }}
          >
            <Star className="w-4 h-4" />
            {favorite ? "Favoriden Çıkar" : "Favoriye Ekle"}
          </button>

          <button
            className="px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
            onClick={() => {
              const newName = prompt("Yeni isim:", name)
              if (newName) alert("İsim değiştirme örnek: " + newName)
              setShowMenu(false)
            }}
          >
            ✏️ İsmi Değiştir
          </button>

          <button
            className="px-4 py-2 hover:bg-red-100 flex items-center gap-2 text-red-600"
            onClick={() => onDelete?.(id)}
          >
            <Trash2 className="w-4 h-4" />
            Sil
          </button>
        </div>
      )}

      {/* Favori yıldızı */}
      <button
        className="absolute top-2 left-2"
        onClick={() => onToggleFavorite?.(id)}
      >
        <Star className={`w-5 h-5 ${favorite ? "fill-yellow-400" : ""}`} />
      </button>

      {/* Görsel */}
      <img
        src={image}
        className="h-40 w-full object-contain rounded-xl bg-gray-100"
      />

      {/* İsim ve kategori */}
      <p className="font-semibold mt-2">{name}</p>
      <Badge variant="secondary">{category}</Badge>
    </Card>
  )
}
