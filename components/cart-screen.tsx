"use client"

import { Button } from "@/components/ui/button"

export function CartScreen({
  cart,
  onPay,
}: {
  cart: any[]
  onPay: () => void
}) {
  return (
    <div className="min-h-screen p-6 space-y-6">
      <h1 className="text-2xl font-bold">Sipariş Sepeti</h1>

      {cart.length === 0 && (
        <p>Sepet boş</p>
      )}

      {cart.map((item, index) => (
        <div
          key={index}
          className="flex justify-between border-b pb-2"
        >
          <span>{item.name}</span>
          <span>{item.price}</span>
        </div>
      ))}

      {cart.length > 0 && (
        <Button className="w-full" onClick={onPay}>
          Ödemeye Geç
        </Button>
      )}
    </div>
  )
}
