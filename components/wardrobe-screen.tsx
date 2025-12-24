"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MoreVertical,
  Star,
  Trash2,
  Pencil,
  Plus,
} from "lucide-react"

type Item = {
  id: number
  name: string
  category: string
  image: string
  favorite?: boolean
}

const categories = ["Tümü", "Üst", "Alt", "Ayakkabı", "Aksesuar"]

export function WardrobeScreen() {
  const fileRef = useRef<HTMLInputElement>(null)

  const [items, setItems] = useState<Item[]>([])
  const [selectedCategory, setSelectedCategory] = useState("Tümü")
  const [showAdd, setShowAdd] = useState(false)

  const [name, setName] = useState("")
  const [category, setCategory] = useState("Üst")
  const [image, setImage] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("wardrobeItems")
    if (saved) setItems(JSON.parse(saved))
  }, [])

  const save = (data: Item[]) => {
    setItems(data)
    localStorage.setItem("wardrobeItems", JSON.stringify(data))
  }

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => setImage(reader.result as string)
    reader.readAsDataURL(file)
  }

  const addItem = () => {
    if (!name || !image) return

    save([
      ...items,
      {
        id: Date.now(),
        name,
        category,
        image,
        favorite: false,
      },
    ])

    setName("")
    setCategory("Üst")
    setImage(null)
    setShowAdd(false)
  }

  const toggleFav = (id: number) => {
    save(
      items.map((i) =>
        i.id === id ? { ...i, favorite: !i.favorite } : i
      )
    )
  }

  const remove = (id: number) => {
    save(items.filter((i) => i.id !== id))
  }

  const filtered =
    selectedCategory === "Tümü"
      ? items
      : items.filter((i) => i.category === selectedCategory)

  const favorites = items.filter((i) => i.favorite)

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gardırobun</h1>
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Ekle
        </Button>
      </div>

      {/* FAVORİLER */}
      {favorites.length > 0 && (
        <>
          <h2 className="font-semibold">⭐ Favoriler</h2>
          <div className="grid grid-cols-2 gap-4">
            {favorites.map((item) => (
              <Card
                key={item.id}
                className="p-3 rounded-3xl border-2 border-yellow-400"
              >
                <img
                  src={item.image}
                  className="h-40 w-full object-contain"
                />
                <p className="font-semibold mt-2">{item.name}</p>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* KATEGORİ */}
      <div className="flex gap-2 overflow-x-auto">
        {categories.map((c) => (
          <Button
            key={c}
            size="sm"
            variant={selectedCategory === c ? "default" : "outline"}
            onClick={() => setSelectedCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} className="p-3 rounded-3xl relative">
            <button
              className="absolute top-2 right-2"
              onClick={() => toggleFav(item.id)}
            >
              <Star
                className={`w-5 h-5 ${
                  item.favorite ? "fill-yellow-400" : ""
                }`}
              />
            </button>

            <img
              src={item.image}
              className="h-40 w-full object-contain"
            />

            <p className="font-semibold mt-2">{item.name}</p>
            <Badge variant="secondary">{item.category}</Badge>

            <button
              className="absolute bottom-2 right-2 text-xs text-muted-foreground"
              onClick={() => remove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>

      {/* ADD MODAL */}
      {showAdd && (
        <Card className="fixed bottom-0 left-0 right-0 p-4 rounded-t-3xl bg-white z-50">
          <h2 className="font-bold mb-2">Kıyafet Ekle</h2>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {image && (
            <img
              src={image}
              className="h-40 object-contain my-2"
            />
          )}

          <input
            className="border p-2 w-full rounded"
            placeholder="İsim"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select
            className="border p-2 w-full rounded mt-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Üst</option>
            <option>Alt</option>
            <option>Ayakkabı</option>
            <option>Aksesuar</option>
          </select>

          <div className="flex gap-2 mt-3">
            <Button className="w-full" onClick={addItem}>
              Kaydet
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowAdd(false)}
            >
              Vazgeç
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
