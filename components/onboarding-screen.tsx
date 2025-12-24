"use client"

import { Button } from "@/components/ui/button"
import { Camera, Sparkles } from "lucide-react"

interface OnboardingScreenProps {
  onStart: () => void
}

export function OnboardingScreen({ onStart }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-primary/10 rounded-3xl flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground">Ne Giysem?</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">Her gün ne giyeceğini düşünme</p>
        </div>

        <div className="space-y-3 pt-8">
          <Button size="lg" className="w-full rounded-full h-14 text-base" onClick={onStart}>
            <Sparkles className="w-5 h-5 mr-2" />
            Başla
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full rounded-full h-14 text-base bg-transparent"
            onClick={onStart}
          >
            <Camera className="w-5 h-5 mr-2" />
            Gardırobunu Tara
          </Button>
        </div>
      </div>
    </div>
  )
}
