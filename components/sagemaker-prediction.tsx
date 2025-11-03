"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, TrendingUp, AlertTriangle, Target } from "lucide-react"
import { sagemakerService } from "@/lib/aws/sagemaker.service"
import { useProject } from "@/lib/project-context"

interface PredictionResult {
  prediction: number
  confidence: number
  factors?: Array<{
    name: string
    impact: number
  }>
}

interface SageMakerPredictionProps {
  type: "cost" | "maintenance" | "profitability"
  title: string
  description: string
  features?: Record<string, any>
}

export function SageMakerPrediction({ type, title, description, features }: SageMakerPredictionProps) {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { selectedProject } = useProject()

  const runPrediction = async () => {
    if (!selectedProject) {
      setError("Selecciona un proyecto primero")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const input = {
        features: features || {
          units_count: selectedProject.units_count,
          current_cost: selectedProject.costs?.total_maintenance,
          region: selectedProject.region,
          service_type: selectedProject.service_type,
          sla_compliance: selectedProject.sla?.compliance,
          avg_age: 3.5,
          km_per_month: 12000,
        },
        projectId: selectedProject.expediente_code,
      }

      let result: PredictionResult

      switch (type) {
        case "cost":
          result = await sagemakerService.predictMaintenanceCost(input)
          break
        case "maintenance":
          result = await sagemakerService.predictNextMaintenance(input)
          break
        case "profitability":
          result = await sagemakerService.predictAssetProfitability(input)
          break
        default:
          throw new Error("Invalid prediction type")
      }

      setPrediction(result)
    } catch (err) {
      console.error("[v0] Error running SageMaker prediction:", err)
      setError("Error al ejecutar la predicción. Verifica la configuración de SageMaker.")
    } finally {
      setLoading(false)
    }
  }

  const getIcon = () => {
    switch (type) {
      case "cost":
        return TrendingUp
      case "maintenance":
        return AlertTriangle
      case "profitability":
        return Target
      default:
        return TrendingUp
    }
  }

  const Icon = getIcon()

  const formatPrediction = (value: number) => {
    switch (type) {
      case "cost":
        return `$${value.toLocaleString()} MXN`
      case "maintenance":
        return `${Math.round(value)} días`
      case "profitability":
        return `${value.toFixed(1)}%`
      default:
        return value.toString()
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-success"
    if (confidence >= 75) return "text-primary"
    if (confidence >= 60) return "text-warning"
    return "text-destructive"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5" />
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>
        {!prediction && !loading && !error && (
          <div className="text-center py-8">
            <Icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground mb-4">
              Ejecuta el modelo de SageMaker para obtener predicciones
            </p>
            <Button onClick={runPrediction}>Ejecutar predicción</Button>
          </div>
        )}

        {loading && (
          <div className="text-center py-8">
            <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Ejecutando modelo de SageMaker...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-destructive" />
            <p className="text-sm text-destructive mb-4">{error}</p>
            <Button onClick={runPrediction} variant="outline">
              Reintentar
            </Button>
          </div>
        )}

        {prediction && !loading && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Predicción</p>
              <p className="text-4xl font-bold text-primary">{formatPrediction(prediction.prediction)}</p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Badge variant="secondary" className={getConfidenceColor(prediction.confidence)}>
                  Confianza: {prediction.confidence}%
                </Badge>
                <Badge variant="outline">Powered by SageMaker</Badge>
              </div>
            </div>

            {prediction.factors && prediction.factors.length > 0 && (
              <div className="space-y-3 border-t pt-4">
                <p className="text-sm font-medium">Factores de impacto:</p>
                {prediction.factors.map((factor, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{factor.name}</span>
                      <span className="font-semibold">{Math.abs(factor.impact).toFixed(1)}%</span>
                    </div>
                    <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`absolute h-full ${factor.impact > 0 ? "bg-destructive" : "bg-success"}`}
                        style={{ width: `${Math.abs(factor.impact)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Button onClick={runPrediction} variant="outline" className="w-full bg-transparent">
              Actualizar predicción
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
