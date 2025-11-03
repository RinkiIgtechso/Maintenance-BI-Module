"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { MetricCard } from "@/components/metric-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QuickSightEmbed } from "@/components/quicksight-embed"
import { SageMakerPrediction } from "@/components/sagemaker-prediction"
import { Target, AlertTriangle, Zap, Activity, Calendar, Download } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Predictive Analytics Data
const maintenanceForecast = [
  { month: "Ene", real: 45000, forecast: null, lower: null, upper: null },
  { month: "Feb", real: 52000, forecast: null, lower: null, upper: null },
  { month: "Mar", real: 48000, forecast: null, lower: null, upper: null },
  { month: "Abr", real: 55000, forecast: null, lower: null, upper: null },
  { month: "May", real: 51000, forecast: null, lower: null, upper: null },
  { month: "Jun", real: 49000, forecast: null, lower: null, upper: null },
  { month: "Jul", real: null, forecast: 52000, lower: 48000, upper: 56000 },
  { month: "Ago", real: null, forecast: 54000, lower: 49000, upper: 59000 },
  { month: "Sep", real: null, forecast: 53000, lower: 48000, upper: 58000 },
  { month: "Oct", real: null, forecast: 56000, lower: 50000, upper: 62000 },
  { month: "Nov", real: null, forecast: 58000, lower: 52000, upper: 64000 },
  { month: "Dic", real: null, forecast: 55000, lower: 49000, upper: 61000 },
]

const failurePrediction = [
  { unit: "VIN-ABC123", riskScore: 85, predictedFailure: "15 días", component: "Sistema de frenos", confidence: 92 },
  { unit: "VIN-DEF456", riskScore: 78, predictedFailure: "22 días", component: "Transmisión", confidence: 88 },
  { unit: "VIN-GHI789", riskScore: 72, predictedFailure: "30 días", component: "Sistema eléctrico", confidence: 85 },
  { unit: "VIN-JKL012", riskScore: 68, predictedFailure: "38 días", component: "Suspensión", confidence: 81 },
  { unit: "VIN-MNO345", riskScore: 65, predictedFailure: "45 días", component: "Motor", confidence: 79 },
]

const utilizationForecast = [
  { month: "Ene", actual: 85.2, forecast: null },
  { month: "Feb", actual: 86.8, forecast: null },
  { month: "Mar", actual: 84.5, forecast: null },
  { month: "Abr", actual: 88.1, forecast: null },
  { month: "May", actual: 87.5, forecast: null },
  { month: "Jun", actual: 87.5, forecast: null },
  { month: "Jul", actual: null, forecast: 88.2 },
  { month: "Ago", actual: null, forecast: 89.1 },
  { month: "Sep", actual: null, forecast: 87.8 },
  { month: "Oct", actual: null, forecast: 86.5 },
  { month: "Nov", actual: null, forecast: 85.9 },
  { month: "Dic", actual: null, forecast: 86.8 },
]

const costOptimization = [
  { category: "Preventivo", current: 315000, optimized: 285000, savings: 30000, savingsPercent: 9.5 },
  { category: "Correctivo", current: 395000, optimized: 320000, savings: 75000, savingsPercent: 19.0 },
  { category: "Refacciones", current: 415000, optimized: 380000, savings: 35000, savingsPercent: 8.4 },
  { category: "Mano de obra", current: 302000, optimized: 275000, savings: 27000, savingsPercent: 8.9 },
]

const maintenanceScheduleOptimization = [
  { week: "Sem 1", current: 12, optimized: 15 },
  { week: "Sem 2", current: 8, optimized: 12 },
  { week: "Sem 3", current: 15, optimized: 14 },
  { week: "Sem 4", current: 18, optimized: 13 },
  { week: "Sem 5", current: 10, optimized: 14 },
  { week: "Sem 6", current: 14, optimized: 15 },
]

const assetLifecyclePrediction = [
  { age: 0, reliability: 100, cost: 5000 },
  { age: 1, reliability: 98, cost: 8000 },
  { age: 2, reliability: 95, cost: 12000 },
  { age: 3, reliability: 90, cost: 18000 },
  { age: 4, reliability: 82, cost: 28000 },
  { age: 5, reliability: 72, cost: 42000 },
  { age: 6, reliability: 60, cost: 58000 },
  { age: 7, reliability: 45, cost: 75000 },
]

const seasonalTrends = [
  { month: "Ene", incidents: 28, avgTemp: 15, rainfall: 20 },
  { month: "Feb", incidents: 25, avgTemp: 17, rainfall: 15 },
  { month: "Mar", incidents: 22, avgTemp: 20, rainfall: 10 },
  { month: "Abr", incidents: 30, avgTemp: 24, rainfall: 35 },
  { month: "May", incidents: 27, avgTemp: 26, rainfall: 45 },
  { month: "Jun", incidents: 26, avgTemp: 28, rainfall: 55 },
  { month: "Jul", incidents: 32, avgTemp: 29, rainfall: 60 },
  { month: "Ago", incidents: 31, avgTemp: 28, rainfall: 58 },
  { month: "Sep", incidents: 29, avgTemp: 26, rainfall: 50 },
  { month: "Oct", incidents: 24, avgTemp: 23, rainfall: 30 },
  { month: "Nov", incidents: 23, avgTemp: 19, rainfall: 22 },
  { month: "Dic", incidents: 26, avgTemp: 16, rainfall: 18 },
]

export default function AnalyticsPage() {
  const [isPeriodDialogOpen, setIsPeriodDialogOpen] = useState(false)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [periodType, setPeriodType] = useState("custom")

  const totalPotentialSavings = costOptimization.reduce((sum, item) => sum + item.savings, 0)
  const avgRiskScore = 75

  const handlePeriodAdjustment = () => {
    console.log("[v0] Period adjusted:", { periodType, startDate, endDate })
    // Here you would typically update the data based on the selected period
    setIsPeriodDialogOpen(false)
  }

  const handleExportAnalysis = () => {
    console.log("[v0] Exporting analysis data")

    // Prepare data for export
    const exportData = {
      fecha_generacion: new Date().toISOString(),
      metricas_principales: {
        ahorro_potencial: totalPotentialSavings,
        riesgo_promedio: avgRiskScore,
        precision_modelo: 94.2,
        unidades_en_riesgo: 5,
      },
      pronostico_mantenimiento: maintenanceForecast,
      prediccion_fallas: failurePrediction,
      optimizacion_costos: costOptimization,
      tendencias_estacionales: seasonalTrends,
    }

    // Convert to CSV format
    const csvContent = generateCSV(exportData)

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `analisis_predictivo_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const generateCSV = (data: any) => {
    let csv = "Análisis Predictivo - Reno FMS\n\n"
    csv += `Fecha de generación: ${new Date().toLocaleDateString()}\n\n`

    csv += "MÉTRICAS PRINCIPALES\n"
    csv += `Ahorro Potencial,$${data.metricas_principales.ahorro_potencial}\n`
    csv += `Riesgo Promedio,${data.metricas_principales.riesgo_promedio}%\n`
    csv += `Precisión del Modelo,${data.metricas_principales.precision_modelo}%\n`
    csv += `Unidades en Riesgo,${data.metricas_principales.unidades_en_riesgo}\n\n`

    csv += "OPTIMIZACIÓN DE COSTOS\n"
    csv += "Categoría,Costo Actual,Costo Optimizado,Ahorro,Ahorro %\n"
    data.optimizacion_costos.forEach((item: any) => {
      csv += `${item.category},$${item.current},$${item.optimized},$${item.savings},${item.savingsPercent}%\n`
    })
    csv += "\n"

    csv += "PREDICCIÓN DE FALLAS\n"
    csv += "Unidad,Riesgo,Falla Predicha,Componente,Confianza\n"
    data.prediccion_fallas.forEach((item: any) => {
      csv += `${item.unit},${item.riskScore}%,${item.predictedFailure},${item.component},${item.confidence}%\n`
    })

    return csv
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto bg-background p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Analítica Predictiva</h2>
              <p className="text-muted-foreground">Pronósticos y optimización basados en Amazon SageMaker</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsPeriodDialogOpen(true)}>
                <Calendar className="mr-2 h-4 w-4" />
                Ajustar período
              </Button>
              <Button variant="outline" onClick={handleExportAnalysis}>
                <Download className="mr-2 h-4 w-4" />
                Exportar análisis
              </Button>
            </div>
          </div>

          {/* KPI Overview */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Ahorro Potencial"
              value={`$${(totalPotentialSavings / 1000).toFixed(0)}K`}
              icon={Target}
              variant="success"
            />
            <MetricCard title="Riesgo Promedio" value={`${avgRiskScore}%`} icon={AlertTriangle} variant="warning" />
            <MetricCard title="Precisión del Modelo" value="94.2%" icon={Zap} variant="primary" />
            <MetricCard title="Unidades en Riesgo" value="5" icon={Activity} variant="secondary" />
          </div>

          <Tabs defaultValue="forecast" className="space-y-6">
            <TabsList className="bg-card">
              <TabsTrigger value="forecast">Pronósticos</TabsTrigger>
              <TabsTrigger value="failures">Predicción de Fallas</TabsTrigger>
              <TabsTrigger value="optimization">Optimización</TabsTrigger>
              <TabsTrigger value="lifecycle">Ciclo de Vida</TabsTrigger>
              <TabsTrigger value="sagemaker">Modelos SageMaker</TabsTrigger>
            </TabsList>

            {/* Forecast Tab */}
            <TabsContent value="forecast" className="space-y-6">
              <QuickSightEmbed dashboardId="predictive-forecast" height={800} className="w-full" />
            </TabsContent>

            {/* Failure Prediction Tab */}
            <TabsContent value="failures" className="space-y-6">
              <QuickSightEmbed dashboardId="failure-prediction" height={800} className="w-full" />
            </TabsContent>

            {/* Optimization Tab */}
            <TabsContent value="optimization" className="space-y-6">
              <QuickSightEmbed dashboardId="cost-optimization" height={800} className="w-full" />
            </TabsContent>

            {/* Lifecycle Tab */}
            <TabsContent value="lifecycle" className="space-y-6">
              <QuickSightEmbed dashboardId="asset-lifecycle" height={800} className="w-full" />
            </TabsContent>

            {/* SageMaker Models Tab */}
            <TabsContent value="sagemaker" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <SageMakerPrediction
                  type="cost"
                  title="Predicción de Costos"
                  description="Pronóstico de costos de mantenimiento para el próximo mes"
                />
                <SageMakerPrediction
                  type="maintenance"
                  title="Próximo Mantenimiento"
                  description="Predicción de días hasta el próximo mantenimiento requerido"
                />
                <SageMakerPrediction
                  type="profitability"
                  title="Rentabilidad de Activos"
                  description="Proyección de rentabilidad basada en uso y costos"
                />
              </div>

              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">Acerca de los Modelos de SageMaker</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    Los modelos predictivos están entrenados con datos históricos de mantenimiento, costos y operación
                    de más de 10,000 unidades.
                  </p>
                  <p>
                    Utilizan algoritmos de machine learning avanzados incluyendo XGBoost, Random Forest y redes
                    neuronales para generar predicciones precisas.
                  </p>
                  <p>
                    Los modelos se actualizan automáticamente cada semana con nuevos datos para mantener la precisión y
                    adaptarse a cambios en patrones operativos.
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      Ver documentación técnica
                    </Button>
                    <Button variant="outline" size="sm">
                      Historial de precisión
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Period Adjustment Dialog */}
      <Dialog open={isPeriodDialogOpen} onOpenChange={setIsPeriodDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Ajustar Período de Análisis</DialogTitle>
            <DialogDescription>
              Selecciona el rango de fechas para actualizar los pronósticos y análisis predictivos.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="period-type">Tipo de Período</Label>
              <Select value={periodType} onValueChange={setPeriodType}>
                <SelectTrigger id="period-type">
                  <SelectValue placeholder="Selecciona un período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-30">Últimos 30 días</SelectItem>
                  <SelectItem value="last-90">Últimos 90 días</SelectItem>
                  <SelectItem value="last-180">Últimos 6 meses</SelectItem>
                  <SelectItem value="last-365">Último año</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {periodType === "custom" && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="start-date">Fecha de Inicio</Label>
                  <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="end-date">Fecha de Fin</Label>
                  <Input id="end-date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPeriodDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handlePeriodAdjustment}>Aplicar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
