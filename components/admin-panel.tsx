"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface AdminPanelProps {
  orders: any[];
 onAddProduct: (product: any) => void;
}

export function AdminPanel({ orders, onAddProduct }: AdminPanelProps) {
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");

  const handleAdd = () => {
    if (!newProductName || !newProductPrice) return;
    onAddProduct({
      id: Date.now(),
      name: newProductName,
      price: `₺${newProductPrice}`,
      category: "Tümü",
      brand: "Yeni Marka",
      image: "new outfit",
    });
    setNewProductName("");
    setNewProductPrice("");
  };

  return (
    <div className="min-h-screen p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Paneli</h1>

      <Card className="p-4 space-y-2">
        <h2 className="font-semibold">Yeni Ürün Ekle</h2>
        <input
          value={newProductName}
          onChange={(e) => setNewProductName(e.target.value)}
          placeholder="Ürün Adı"
          className="w-full border rounded px-2 py-1"
        />
        <input
          value={newProductPrice}
          onChange={(e) => setNewProductPrice(e.target.value)}
          placeholder="Fiyat"
          className="w-full border rounded px-2 py-1"
        />
        <Button className="w-full" onClick={handleAdd}>
          Ürün Ekle
        </Button>
      </Card>

      <div className="space-y-2">
        <h2 className="font-semibold">Satışlar</h2>
        {orders.length === 0 && <p>Henüz sipariş yok</p>}
        {orders.map((order, index) => (
          <Card key={index} className="p-2 flex justify-between">
            <span>{order.name}</span>
            <span>{order.price}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
