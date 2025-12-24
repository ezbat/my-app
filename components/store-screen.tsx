"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = ["Tümü", "Günlük", "Spor", "Şık", "Ofis"];

interface Outfit {
  id: number;
  name: string;
  brand: string;
  price: string;
  category: string;
  image: string;
}

interface StoreScreenProps {
  onBuy: (outfit: Outfit) => void;
  products: Outfit[];
}

export function StoreScreen({ onBuy, products }: StoreScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState("Tümü");

  const filteredOutfits =
    selectedCategory === "Tümü"
      ? products
      : products.filter((outfit) => outfit.category === selectedCategory);

  return (
    <div className="min-h-screen p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Kombin Mağazası
        </h1>
        <p className="text-sm text-muted-foreground">
          Partner markalardan özel seçim
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {categories.map((category) => (
          <Button
            key={category}
            size="sm"
            variant={selectedCategory === category ? "default" : "outline"}
            className="rounded-full whitespace-nowrap"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredOutfits.map((outfit) => (
          <Card key={outfit.id} className="p-4 rounded-2xl border-border/50">
            <div className="flex gap-4">
              <div className="w-24 h-32 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={`/.jpg?height=128&width=96&query=${outfit.image}`}
                  alt={outfit.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {outfit.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {outfit.brand}
                    </p>
                  </div>
                  <Badge variant="secondary" className="rounded-full w-fit">
                    {outfit.category}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-foreground">
                    {outfit.price}
                  </p>
                  <Button
                    size="sm"
                    className="rounded-full"
                    onClick={() => onBuy(outfit)}
                  >
                    Satın Al
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
