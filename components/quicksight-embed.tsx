"use client"

import { useEffect, useRef, useState } from "react"
import { quicksightService } from "@/lib/aws/quicksight.service"
import { Loader2, RefreshCw, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface QuickSightEmbedProps {
  dashboardId: string
  height?: number
  className?: string
}

export function QuickSightEmbed({ dashboardId, height = 600, className = "" }: QuickSightEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [embedUrl, setEmbedUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadDashboard = async () => {
    try {
      setLoading(true)
      setError(null)
      const url = await quicksightService.getEmbedUrl(dashboardId)
      setEmbedUrl(url)
    } catch (err) {
      console.error("[v0] Error loading QuickSight dashboard:", err)
      setError("No se pudo cargar el dashboard. Verifica la configuración de AWS.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [dashboardId])

  const handleRefresh = async () => {
    await quicksightService.refreshDashboard(dashboardId)
    await loadDashboard()
  }

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center p-12" style={{ height }}>
          <div className="text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">Cargando dashboard de QuickSight...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center p-12" style={{ height }}>
          <div className="text-center">
            <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
            <p className="mt-4 font-semibold">Error al cargar dashboard</p>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <Button onClick={loadDashboard} className="mt-4 bg-transparent" variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Reintentar
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="relative" style={{ height }}>
          <iframe
            ref={containerRef}
            src={embedUrl || ""}
            className="h-full w-full rounded-lg border-0"
            title="Amazon QuickSight Dashboard"
            allow="fullscreen"
          />
          <Button onClick={handleRefresh} className="absolute right-4 top-4 z-10" size="sm" variant="secondary">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualizar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
