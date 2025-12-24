"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PaymentScreenProps {
  total: string;
  onSuccess: () => void;
}

export function PaymentScreen({ total, onSuccess }: PaymentScreenProps) {
  return (
    <div className="min-h-screen p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Ödeme</h1>

      <Card className="p-4 space-y-4">
        <input
          type="text"
          placeholder="Kart Sahibi"
          className="w-full border rounded px-2 py-1"
        />
        <input
          type="text"
          placeholder="Kart Numarası"
          className="w-full border rounded px-2 py-1"
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="AA/YY"
            className="flex-1 border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="CVC"
            className="flex-1 border rounded px-2 py-1"
          />
        </div>

        <p className="text-lg font-bold text-foreground">
          Toplam: {total}
        </p>

        <Button className="w-full" onClick={onSuccess}>
          Ödemeyi Tamamla
        </Button>
      </Card>
    </div>
  );
}
