"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { bedrockService } from "@/lib/aws/bedrock.service"
import { Sparkles, Loader2, TrendingUp, AlertCircle, Target, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface AIInsightsPanelProps {
  projectData?: any
  costData?: any
  maintenanceData?: any
  slaData?: any
}

export function AIInsightsPanel({ projectData, costData, maintenanceData, slaData }: AIInsightsPanelProps) {
  const [activeInsight, setActiveInsight] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [insights, setInsights] = useState<Record<string, string>>({})

  const generateInsight = async (type: string) => {
    setLoading(true)
    setActiveInsight(type)

    try {
      let insight: string

      switch (type) {
        case "executive":
          insight = await bedrockService.generateExecutiveSummary({
            project: projectData,
            costs: costData,
            maintenance: maintenanceData,
            sla: slaData,
          })
          break

        case "cost-optimization":
          insight = await bedrockService.generateCostOptimization(costData)
          break

        case "trend-analysis":
          insight = await bedrockService.explainTrend(
            maintenanceData || [],
            "Costos de Mantenimiento",
            "Análisis de tendencias mensuales",
          )
          break

        case "sla-analysis":
          insight = await bedrockService.explainSLAIssues(slaData)
          break

        default:
          insight = "Tipo de insight no soportado"
      }

      setInsights((prev) => ({ ...prev, [type]: insight }))
    } catch (error) {
      console.error("[v0] Error generating insight:", error)
      setInsights((prev) => ({
        ...prev,
        [type]: "Error al generar el insight. Por favor intenta nuevamente.",
      }))
    } finally {
      setLoading(false)
    }
  }

  const insightTypes = [
    {
      id: "executive",
      title: "Resumen Ejecutivo",
      description: "Resumen de alto nivel con métricas clave y recomendaciones estratégicas",
      icon: FileText,
      color: "text-primary",
    },
    {
      id: "cost-optimization",
      title: "Optimización de Costos",
      description: "Análisis de patrones de gasto y recomendaciones de ahorro",
      icon: Target,
      color: "text-success",
    },
    {
      id: "trend-analysis",
      title: "Análisis de Tendencias",
      description: "Explicación de tendencias y factores contribuyentes",
      icon: TrendingUp,
      color: "text-secondary",
    },
    {
      id: "sla-analysis",
      title: "Análisis de SLA",
      description: "Causas de incumplimiento y plan de acción correctivo",
      icon: AlertCircle,
      color: "text-warning",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Insights de IA - Amazon Bedrock
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Análisis inteligente y recomendaciones generadas por IA generativa
        </p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="generate" className="space-y-4">
          <TabsList>
            <TabsTrigger value="generate">Generar Insights</TabsTrigger>
            <TabsTrigger value="history">Historial</TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {insightTypes.map((type) => {
                const Icon = type.icon
                const hasInsight = insights[type.id]

                return (
                  <Card
                    key={type.id}
                    className={`cursor-pointer transition-all ${
                      activeInsight === type.id ? "ring-2 ring-primary" : "hover:bg-accent/5"
                    }`}
                    onClick={() => !loading && generateInsight(type.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className={`rounded-lg bg-accent/10 p-2 ${type.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{type.title}</h3>
                            {hasInsight && <Badge variant="secondary">Generado</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {loading && (
              <Card className="border-primary/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <div>
                      <p className="font-semibold">Generando insight con Amazon Bedrock...</p>
                      <p className="text-sm text-muted-foreground">
                        Analizando datos y generando recomendaciones inteligentes
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeInsight && insights[activeInsight] && !loading && (
              <Card className="border-primary/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      {insightTypes.find((t) => t.id === activeInsight)?.title}
                    </CardTitle>
                    <Badge variant="outline">Powered by Bedrock</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">{insights[activeInsight]}</div>
                    </div>
                  </ScrollArea>
                  <div className="mt-4 flex gap-2">
                    <Button onClick={() => generateInsight(activeInsight)} variant="outline" size="sm">
                      Regenerar
                    </Button>
                    <Button
                      onClick={() => {
                        navigator.clipboard.writeText(insights[activeInsight])
                      }}
                      variant="outline"
                      size="sm"
                    >
                      Copiar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {Object.keys(insights).length === 0 ? (
              <div className="text-center py-12">
                <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  No hay insights generados aún. Genera tu primer insight en la pestaña anterior.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(insights).map(([type, content]) => {
                  const insightType = insightTypes.find((t) => t.id === type)
                  if (!insightType) return null

                  const Icon = insightType.icon

                  return (
                    <Card
                      key={type}
                      className="cursor-pointer hover:bg-accent/5"
                      onClick={() => setActiveInsight(type)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`rounded-lg bg-accent/10 p-2 ${insightType.color}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{insightType.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">{content}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
