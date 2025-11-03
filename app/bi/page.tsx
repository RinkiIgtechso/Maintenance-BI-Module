"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { MetricCard } from "@/components/metric-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QuickSightEmbed } from "@/components/quicksight-embed"
import { AIInsightsPanel } from "@/components/ai-insights-panel"
import { DataLakeExplorer } from "@/components/data-lake-explorer"
import { DataPipelineManager } from "@/components/data-pipeline-manager"
import { DollarSign, TrendingDown, AlertTriangle, Wrench, Download, Filter } from "lucide-react"

// Maintenance & Costs Data
const maintenanceCostTrend = [
  { month: "Ene", preventivo: 285000, correctivo: 420000, refacciones: 380000, manoObra: 288047 },
  { month: "Feb", preventivo: 295000, correctivo: 385000, refacciones: 410000, manoObra: 305000 },
  { month: "Mar", preventivo: 310000, correctivo: 360000, refacciones: 395000, manoObra: 298000 },
  { month: "Abr", preventivo: 305000, correctivo: 445000, refacciones: 425000, manoObra: 315000 },
  { month: "May", preventivo: 320000, correctivo: 410000, refacciones: 405000, manoObra: 310000 },
  { month: "Jun", preventivo: 315000, correctivo: 395000, refacciones: 415000, manoObra: 302000 },
]

const costBreakdown = [
  { name: "Preventivo", value: 1830000, percentage: 21.5, color: "hsl(var(--chart-1))" },
  { name: "Correctivo", value: 2415000, percentage: 28.4, color: "hsl(var(--chart-2))" },
  { name: "Refacciones", value: 2430000, percentage: 28.6, color: "hsl(var(--chart-3))" },
  { name: "Mano de obra", value: 1818047, percentage: 21.5, color: "hsl(var(--chart-4))" },
]

const maintenanceByAssetType = [
  { type: "Camiones", preventivo: 450000, correctivo: 680000, total: 1130000 },
  { type: "Camionetas", preventivo: 320000, correctivo: 420000, total: 740000 },
  { type: "Sedanes", preventivo: 280000, correctivo: 350000, total: 630000 },
  { type: "SUVs", preventivo: 380000, correctivo: 480000, total: 860000 },
  { type: "Vans", preventivo: 400000, correctivo: 485000, total: 885000 },
]

const costPerKmTrend = [
  { month: "Ene", costPerKm: 11.85, kmRecorridos: 115000 },
  { month: "Feb", costPerKm: 12.15, kmRecorridos: 118000 },
  { month: "Mar", costPerKm: 11.95, kmRecorridos: 120000 },
  { month: "Abr", costPerKm: 12.65, kmRecorridos: 117000 },
  { month: "May", costPerKm: 12.45, kmRecorridos: 119000 },
  { month: "Jun", costPerKm: 12.35, kmRecorridos: 121000 },
]

const topCostUnits = [
  { unit: "VIN-ABC123", type: "Camión", totalCost: 85400, incidents: 12, avgCost: 7117 },
  { unit: "VIN-DEF456", type: "SUV", totalCost: 72300, incidents: 9, avgCost: 8033 },
  { unit: "VIN-GHI789", type: "Van", totalCost: 68900, incidents: 11, avgCost: 6264 },
  { unit: "VIN-JKL012", type: "Camioneta", totalCost: 64200, incidents: 8, avgCost: 8025 },
  { unit: "VIN-MNO345", type: "Camión", totalCost: 61800, incidents: 10, avgCost: 6180 },
]

const budgetVariance = [
  { category: "Preventivo", presupuesto: 300000, real: 315000, varianza: 5.0 },
  { category: "Correctivo", presupuesto: 380000, real: 395000, varianza: 3.9 },
  { category: "Refacciones", presupuesto: 400000, real: 415000, varianza: 3.8 },
  { category: "Mano de obra", presupuesto: 290000, real: 302000, varianza: 4.1 },
]

const maintenanceFrequency = [
  { month: "Ene", preventivo: 45, correctivo: 28 },
  { month: "Feb", preventivo: 48, correctivo: 25 },
  { month: "Mar", preventivo: 52, correctivo: 22 },
  { month: "Abr", preventivo: 50, correctivo: 30 },
  { month: "May", preventivo: 54, correctivo: 27 },
  { month: "Jun", preventivo: 51, correctivo: 26 },
]

export default function BIPage() {
  const totalCosts = costBreakdown.reduce((sum, item) => sum + item.value, 0)
  const avgCostPerKm = 12.45
  const monthlyVariance = 8.2

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto bg-background p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Inteligencia de Negocios</h2>
              <p className="text-muted-foreground">Análisis de Mantenimiento y Costos - Powered by AWS</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtrar período
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exportar reporte
              </Button>
            </div>
          </div>

          {/* KPI Overview */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Costo Total Mensual"
              value={`$${(totalCosts / 1000000).toFixed(2)}M`}
              icon={DollarSign}
              variant="primary"
            />
            <MetricCard
              title="Costo Promedio por Km"
              value={`$${avgCostPerKm}`}
              icon={TrendingDown}
              variant="secondary"
            />
            <MetricCard
              title="Varianza Presupuestal"
              value={`+${monthlyVariance}%`}
              icon={AlertTriangle}
              variant="warning"
            />
            <MetricCard title="Órdenes de Trabajo" value="77" icon={Wrench} variant="success" />
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-card">
              <TabsTrigger value="overview">Resumen General</TabsTrigger>
              <TabsTrigger value="trends">Tendencias</TabsTrigger>
              <TabsTrigger value="breakdown">Desglose Detallado</TabsTrigger>
              <TabsTrigger value="analysis">Análisis Comparativo</TabsTrigger>
              <TabsTrigger value="ai-insights">Insights de IA</TabsTrigger>
              <TabsTrigger value="data-lake">Data Lake</TabsTrigger>
              <TabsTrigger value="pipelines">Pipelines</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <QuickSightEmbed dashboardId="maintenance-overview" height={800} className="w-full" />
            </TabsContent>

            {/* Trends Tab */}
            <TabsContent value="trends" className="space-y-6">
              <QuickSightEmbed dashboardId="maintenance-trends" height={800} className="w-full" />
            </TabsContent>

            {/* Breakdown Tab */}
            <TabsContent value="breakdown" className="space-y-6">
              <QuickSightEmbed dashboardId="cost-breakdown" height={800} className="w-full" />
            </TabsContent>

            {/* Analysis Tab */}
            <TabsContent value="analysis" className="space-y-6">
              <QuickSightEmbed dashboardId="comparative-analysis" height={800} className="w-full" />
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="ai-insights" className="space-y-6">
              <AIInsightsPanel
                costData={costBreakdown}
                maintenanceData={[
                  { month: "Ene", total: 1373047 },
                  { month: "Feb", total: 1395000 },
                  { month: "Mar", total: 1363000 },
                  { month: "Abr", total: 1490000 },
                  { month: "May", total: 1445000 },
                  { month: "Jun", total: 1427000 },
                ]}
                slaData={{
                  compliance: 92.5,
                  avgResponseTime: 2.3,
                  incidents: 77,
                }}
              />
            </TabsContent>

            {/* Data Lake Tab */}
            <TabsContent value="data-lake" className="space-y-6">
              <DataLakeExplorer />
            </TabsContent>

            {/* Pipelines Tab */}
            <TabsContent value="pipelines" className="space-y-6">
              <DataPipelineManager />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
