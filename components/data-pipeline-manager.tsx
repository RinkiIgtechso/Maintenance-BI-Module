"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { lambdaService, type PipelineStatus } from "@/lib/aws/lambda.service"
import { useProject } from "@/lib/project-context"
import { Workflow, Play, Loader2, CheckCircle2, XCircle, Clock, Database, RefreshCw, AlertTriangle } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DataPipelineManager() {
  const [pipelines, setPipelines] = useState<PipelineStatus[]>([])
  const [loading, setLoading] = useState(false)
  const [activePipeline, setActivePipeline] = useState<string | null>(null)
  const { selectedProject } = useProject()

  useEffect(() => {
    // Poll for pipeline status updates
    const interval = setInterval(() => {
      pipelines.forEach((pipeline) => {
        if (pipeline.status === "running") {
          updatePipelineStatus(pipeline.pipelineId)
        }
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [pipelines])

  const updatePipelineStatus = async (pipelineId: string) => {
    try {
      const status = await lambdaService.getPipelineStatus(pipelineId)
      setPipelines((prev) => prev.map((p) => (p.pipelineId === pipelineId ? status : p)))
    } catch (error) {
      console.error("[v0] Error updating pipeline status:", error)
    }
  }

  const triggerDataSync = async () => {
    if (!selectedProject) return

    setLoading(true)
    setActivePipeline("data-sync")

    try {
      const status = await lambdaService.triggerDataSync(selectedProject.expediente_code, [
        "maintenance",
        "costs",
        "units",
        "vendors",
      ])

      setPipelines((prev) => [status, ...prev])
    } catch (error) {
      console.error("[v0] Error triggering data sync:", error)
    } finally {
      setLoading(false)
      setActivePipeline(null)
    }
  }

  const triggerETL = async () => {
    if (!selectedProject) return

    setLoading(true)
    setActivePipeline("etl")

    try {
      const status = await lambdaService.triggerETL(
        `raw-data/${selectedProject.expediente_code}/`,
        `processed-data/${selectedProject.expediente_code}/`,
        "standard",
      )

      setPipelines((prev) => [status, ...prev])
    } catch (error) {
      console.error("[v0] Error triggering ETL:", error)
    } finally {
      setLoading(false)
      setActivePipeline(null)
    }
  }

  const triggerAggregation = async () => {
    if (!selectedProject) return

    setLoading(true)
    setActivePipeline("aggregation")

    try {
      const status = await lambdaService.triggerAggregation(selectedProject.expediente_code, "monthly", "last_6_months")

      setPipelines((prev) => [status, ...prev])
    } catch (error) {
      console.error("[v0] Error triggering aggregation:", error)
    } finally {
      setLoading(false)
      setActivePipeline(null)
    }
  }

  const triggerQuickSightRefresh = async () => {
    setLoading(true)
    setActivePipeline("quicksight")

    try {
      await lambdaService.triggerQuickSightRefresh("all-datasets")
    } catch (error) {
      console.error("[v0] Error triggering QuickSight refresh:", error)
    } finally {
      setLoading(false)
      setActivePipeline(null)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "running":
        return <Loader2 className="h-4 w-4 animate-spin text-primary" />
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-success" />
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "running":
        return <Badge variant="default">En ejecución</Badge>
      case "completed":
        return <Badge className="bg-success text-white">Completado</Badge>
      case "failed":
        return <Badge variant="destructive">Fallido</Badge>
      default:
        return <Badge variant="secondary">Pendiente</Badge>
    }
  }

  const pipelineActions = [
    {
      id: "data-sync",
      title: "Sincronización de Datos",
      description: "Sincronizar datos desde Reno/Appviser a S3",
      icon: Database,
      action: triggerDataSync,
      color: "text-primary",
    },
    {
      id: "etl",
      title: "Procesamiento ETL",
      description: "Transformar y limpiar datos en el data lake",
      icon: Workflow,
      action: triggerETL,
      color: "text-secondary",
    },
    {
      id: "aggregation",
      title: "Agregación de Datos",
      description: "Generar agregaciones para análisis",
      icon: RefreshCw,
      action: triggerAggregation,
      color: "text-success",
    },
    {
      id: "quicksight",
      title: "Actualizar QuickSight",
      description: "Refrescar datasets de QuickSight",
      icon: RefreshCw,
      action: triggerQuickSightRefresh,
      color: "text-warning",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Workflow className="h-5 w-5" />
          Gestión de Pipelines de Datos - AWS Lambda
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Automatización de ETL y sincronización de datos con Lambda functions
        </p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="actions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="actions">Acciones</TabsTrigger>
            <TabsTrigger value="history">Historial</TabsTrigger>
            <TabsTrigger value="schedule">Programación</TabsTrigger>
          </TabsList>

          <TabsContent value="actions" className="space-y-4">
            {!selectedProject && (
              <div className="rounded-lg bg-warning/10 p-4 text-sm text-warning">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  <p>Selecciona un proyecto para ejecutar pipelines</p>
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {pipelineActions.map((action) => {
                const Icon = action.icon
                const isActive = activePipeline === action.id

                return (
                  <Card
                    key={action.id}
                    className={`transition-all ${isActive ? "ring-2 ring-primary" : "hover:bg-accent/5"}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className={`rounded-lg bg-accent/10 p-2 ${action.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{action.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{action.description}</p>
                          <Button
                            onClick={action.action}
                            disabled={loading || (!selectedProject && action.id !== "quicksight")}
                            size="sm"
                            className="w-full"
                          >
                            {isActive && loading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Ejecutando...
                              </>
                            ) : (
                              <>
                                <Play className="mr-2 h-4 w-4" />
                                Ejecutar
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {pipelines.length === 0 ? (
              <div className="text-center py-12">
                <Workflow className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  No hay pipelines ejecutados aún. Ejecuta tu primer pipeline en la pestaña de Acciones.
                </p>
              </div>
            ) : (
              <ScrollArea className="h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pipeline ID</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Inicio</TableHead>
                      <TableHead>Fin</TableHead>
                      <TableHead>Registros</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pipelines.map((pipeline) => (
                      <TableRow key={pipeline.pipelineId}>
                        <TableCell className="font-mono text-xs">{pipeline.pipelineId}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(pipeline.status)}
                            {getStatusBadge(pipeline.status)}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {pipeline.startTime.toLocaleTimeString("es-MX", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </TableCell>
                        <TableCell className="text-sm">
                          {pipeline.endTime
                            ? pipeline.endTime.toLocaleTimeString("es-MX", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </TableCell>
                        <TableCell>{pipeline.recordsProcessed?.toLocaleString() || "-"}</TableCell>
                        <TableCell>
                          {pipeline.status === "running" && (
                            <Button onClick={() => updatePipelineStatus(pipeline.pipelineId)} variant="ghost" size="sm">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold mb-4">Sincronización Automática</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Configura la sincronización automática de datos desde Reno/Appviser al data lake de S3.
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Sincronización Diaria</p>
                    <p className="text-sm text-muted-foreground">Todos los días a las 2:00 AM</p>
                  </div>
                  <Badge className="bg-success text-white">Activo</Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Agregación Semanal</p>
                    <p className="text-sm text-muted-foreground">Domingos a las 3:00 AM</p>
                  </div>
                  <Badge className="bg-success text-white">Activo</Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Actualización QuickSight</p>
                    <p className="text-sm text-muted-foreground">Cada 6 horas</p>
                  </div>
                  <Badge className="bg-success text-white">Activo</Badge>
                </div>
              </div>

              <Button className="w-full mt-4 bg-transparent" variant="outline">
                Configurar programación
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
