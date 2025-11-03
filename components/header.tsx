"use client"

import { Bell, Search, User, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ProjectSwitcher } from "@/components/project-switcher"
import { useProject } from "@/lib/project-context"
import { useState } from "react"

interface HeaderProps {
  userName?: string
  date?: string
}

export function Header({ userName = "Regina Díaz", date }: HeaderProps) {
  const { refreshData, lastUpdated } = useProject()
  const [isRefreshing, setIsRefreshing] = useState(false)

  const currentDate =
    date ||
    new Date().toLocaleDateString("es-MX", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await refreshData()
    setIsRefreshing(false)
  }

  return (
    <header className="border-b bg-card">
      <div className="flex items-center justify-between px-8 py-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Bienvenida, <span className="font-bold">{userName}</span>
          </h1>
          <p className="text-sm text-muted-foreground capitalize">{currentDate}</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Busca proyectos, prospectos, empresas, u oportunidades" className="pl-10" />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2 bg-transparent"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            Actualizar Datos
          </Button>

          {lastUpdated && (
            <div className="text-xs text-muted-foreground">
              Actualizado: {lastUpdated.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })}
            </div>
          )}

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
          </Button>

          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>

          <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground">
              <User className="h-5 w-5" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="border-t px-8 py-4">
        <div className="max-w-md">
          <ProjectSwitcher />
        </div>
      </div>
    </header>
  )
}
