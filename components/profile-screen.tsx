import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bell, Moon, Shield, ChevronRight, Sparkles, TrendingUp } from "lucide-react"

export function ProfileScreen() {
  return (
    <div className="min-h-screen p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profil</h1>
      </div>

      <Card className="p-6 rounded-2xl border-border/50">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src="/user-profile-illustration.png" />
            <AvatarFallback>KU</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Kullanıcı Adı</h2>
            <p className="text-sm text-muted-foreground">kullanici@mail.com</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 rounded-2xl border-border/50">
        <h3 className="font-semibold text-foreground mb-4">İstatistikler</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="w-4 h-4" />
              <p className="text-sm">Toplam Kombin</p>
            </div>
            <p className="text-2xl font-bold text-foreground">42</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">En Çok Giyilen</p>
            </div>
            <p className="text-sm font-semibold text-foreground">Beyaz T-Shirt</p>
          </div>
        </div>
      </Card>

      <div>
        <h3 className="font-semibold text-foreground mb-3">Ayarlar</h3>
        <Card className="divide-y divide-border rounded-2xl border-border/50 overflow-hidden">
          <Button variant="ghost" className="w-full justify-between h-14 rounded-none px-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5" />
              <span>Bildirimler</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" className="w-full justify-between h-14 rounded-none px-4">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5" />
              <span>Tema</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" className="w-full justify-between h-14 rounded-none px-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5" />
              <span>Gizlilik</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Button>
        </Card>
      </div>
    </div>
  )
}
