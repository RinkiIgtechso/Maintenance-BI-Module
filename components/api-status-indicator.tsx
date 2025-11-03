"use client"

// Componente para mostrar el estado de la conexión con la API

import { useState } from "react"
import { Badge } from "@/components/ui/badge"

export function ApiStatusIndicator() {
  const [isOnline] = useState(false)

  return (
    <Badge variant="outline" className="gap-2">
      <div className="h-2 w-2 rounded-full bg-yellow-500" />
      <span className="text-xs">Modo Demo (Sin API)</span>
    </Badge>
  )
}
