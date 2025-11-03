"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { athenaService, type AthenaQueryResult } from "@/lib/aws/athena.service"
import { s3Service } from "@/lib/aws/s3.service"
import { Database, Loader2, Download, Play, FileJson } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DataLakeExplorer() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<AthenaQueryResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dataLakeStats, setDataLakeStats] = useState<any>(null)

  useEffect(() => {
    loadDataLakeStats()
  }, [])

  const loadDataLakeStats = async () => {
    try {
      const stats = await s3Service.getDataLakeStats()
      setDataLakeStats(stats)
    } catch (err) {
      console.error("[v0] Error loading data lake stats:", err)
    }
  }

  const executeQuery = async () => {
    if (!query.trim()) return

    setLoading(true)
    setError(null)

    try {
      const result = await athenaService.executeQuery(query)
      setResults(result)
    } catch (err: any) {
      console.error("[v0] Error executing query:", err)
      setError(err.message || "Error al ejecutar la consulta")
    } finally {
      setLoading(false)
    }
  }

  const loadPredefinedQuery = async (queryType: string) => {
    setLoading(true)
    setError(null)

    try {
      let result: AthenaQueryResult

      const endDate = new Date().toISOString().split("T")[0]
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]

      switch (queryType) {
        case "costs":
          result = await athenaService.getMaintenanceCostsByProject(startDate, endDate)
          break
        case "availability":
          result = await athenaService.getUnitAvailability()
          break
        case "vendors":
          result = await athenaService.getVendorPerformance(startDate, endDate)
          break
        case "inventory":
          result = await athenaService.getInventoryStatus()
          break
        default:
          throw new Error("Invalid query type")
      }

      setResults(result)
    } catch (err: any) {
      console.error("[v0] Error loading predefined query:", err)
      setError(err.message || "Error al cargar la consulta")
    } finally {
      setLoading(false)
    }
  }

  const exportResults = () => {
    if (!results) return

    const csv = [
      results.columns.join(","),
      ...results.rows.map((row) => results.columns.map((col) => row[col] || "").join(",")),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `athena-results-${Date.now()}.csv`
    a.click()
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Explorador de Data Lake - S3 + Athena
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Consulta datos en tiempo real desde el data lake en S3 usando Athena
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="query" className="space-y-4">
            <TabsList>
              <TabsTrigger value="query">Consulta SQL</TabsTrigger>
              <TabsTrigger value="predefined">Consultas Predefinidas</TabsTrigger>
              <TabsTrigger value="stats">Estadísticas del Data Lake</TabsTrigger>
            </TabsList>

            <TabsContent value="query" className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SELECT * FROM maintenance_costs WHERE..."
                  className="flex-1 font-mono text-sm"
                  onKeyDown={(e) => e.key === "Enter" && e.ctrlKey && executeQuery()}
                />
                <Button onClick={executeQuery} disabled={loading || !query.trim()}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                  Ejecutar
                </Button>
              </div>

              {error && (
                <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
                  <p className="font-semibold">Error:</p>
                  <p>{error}</p>
                </div>
              )}

              {results && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Filas: {results.rows.length}</span>
                      <span>Tiempo: {results.executionTime}ms</span>
                      <span>Datos escaneados: {formatBytes(results.dataScanned)}</span>
                    </div>
                    <Button onClick={exportResults} variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Exportar CSV
                    </Button>
                  </div>

                  <ScrollArea className="h-[400px] rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {results.columns.map((col) => (
                            <TableHead key={col}>{col}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {results.rows.map((row, index) => (
                          <TableRow key={index}>
                            {results.columns.map((col) => (
                              <TableCell key={col}>{row[col]?.toString() || "-"}</TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </div>
              )}
            </TabsContent>

            <TabsContent value="predefined" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card
                  className="cursor-pointer transition-colors hover:bg-accent/5"
                  onClick={() => loadPredefinedQuery("costs")}
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Costos de Mantenimiento</h3>
                    <p className="text-sm text-muted-foreground">
                      Análisis de costos por proyecto en los últimos 30 días
                    </p>
                  </CardContent>
                </Card>

                <Card
                  className="cursor-pointer transition-colors hover:bg-accent/5"
                  onClick={() => loadPredefinedQuery("availability")}
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Disponibilidad de Unidades</h3>
                    <p className="text-sm text-muted-foreground">Estado actual de todas las unidades por proyecto</p>
                  </CardContent>
                </Card>

                <Card
                  className="cursor-pointer transition-colors hover:bg-accent/5"
                  onClick={() => loadPredefinedQuery("vendors")}
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Desempeño de Proveedores</h3>
                    <p className="text-sm text-muted-foreground">Métricas de calidad y costos de proveedores</p>
                  </CardContent>
                </Card>

                <Card
                  className="cursor-pointer transition-colors hover:bg-accent/5"
                  onClick={() => loadPredefinedQuery("inventory")}
                >
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Estado de Inventario</h3>
                    <p className="text-sm text-muted-foreground">Resumen de inventario y alertas de stock bajo</p>
                  </CardContent>
                </Card>
              </div>

              {loading && (
                <div className="text-center py-8">
                  <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Ejecutando consulta en Athena...</p>
                </div>
              )}

              {results && !loading && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Filas: {results.rows.length}</span>
                      <span>Tiempo: {results.executionTime}ms</span>
                    </div>
                    <Button onClick={exportResults} variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Exportar
                    </Button>
                  </div>

                  <ScrollArea className="h-[400px] rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          {results.columns.map((col) => (
                            <TableHead key={col}>{col}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {results.rows.map((row, index) => (
                          <TableRow key={index}>
                            {results.columns.map((col) => (
                              <TableCell key={col}>{row[col]?.toString() || "-"}</TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </div>
              )}
            </TabsContent>

            <TabsContent value="stats" className="space-y-4">
              {dataLakeStats ? (
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                      <CardContent className="p-6">
                        <p className="text-sm text-muted-foreground">Total de Objetos</p>
                        <p className="text-3xl font-bold mt-2">{dataLakeStats.totalObjects.toLocaleString()}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <p className="text-sm text-muted-foreground">Tamaño Total</p>
                        <p className="text-3xl font-bold mt-2">{formatBytes(dataLakeStats.totalSize)}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <p className="text-sm text-muted-foreground">Bucket S3</p>
                        <p className="text-lg font-semibold mt-2 truncate">reno-fms-data-lake</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Distribución por Categoría</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(dataLakeStats.byCategory).map(([category, stats]: [string, any]) => (
                          <div key={category} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FileJson className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{category}</span>
                              </div>
                              <div className="flex gap-4 text-sm text-muted-foreground">
                                <span>{stats.count} objetos</span>
                                <span>{formatBytes(stats.size)}</span>
                              </div>
                            </div>
                            <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                              <div
                                className="absolute h-full bg-primary"
                                style={{
                                  width: `${(stats.size / dataLakeStats.totalSize) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Cargando estadísticas del data lake...</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
