"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ProjectInfoBar } from "@/components/project-info-bar"
import { MetricCard } from "@/components/metric-card"
import { NewProjectDialog } from "@/components/new-project-dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useProject } from "@/lib/project-context"
import {
  Wrench,
  AlertCircle,
  Download,
  Filter,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  DollarSign,
  Truck,
  Activity,
  TrendingDown,
  TrendingUp,
  Package,
} from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--warning))"]

export default function DashboardPage() {
  const { selectedProject, isLoading } = useProject()
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false)

  if (isLoading || !selectedProject) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando datos...</p>
        </div>
      </div>
    )
  }

  const kpiData = {
    totalAssets: selectedProject.units || 0,
    maintenanceCosts: selectedProject.costs?.total || 0,
    activeWorkOrders: selectedProject.incidents?.filter((i: any) => i.status !== "completed").length || 0,
    assetUtilization: selectedProject.availability || 0,
    availableAssets: Math.floor(selectedProject.units * 0.15),
    inService: Math.floor(selectedProject.units * 0.8),
    preventiveMaintenance: Math.floor((selectedProject.incidents?.length || 0) * 0.6),
    correctiveMaintenance: Math.floor((selectedProject.incidents?.length || 0) * 0.4),
    avgCostPerKm: (selectedProject.costs?.average / 1000).toFixed(2),
    budgetVariance: (
      ((selectedProject.costs?.total - selectedProject.costs?.forecast) / selectedProject.costs?.forecast) *
      100
    ).toFixed(1),
  }

  const fleetStatusData = [
    { status: "En servicio", count: kpiData.inService },
    { status: "Mantenimiento", count: kpiData.activeWorkOrders },
    { status: "Disponibles", count: kpiData.availableAssets },
  ]

  const costByCategoryData = [
    { categoria: "Preventivo", costo: selectedProject.costs?.total * 0.35 },
    { categoria: "Correctivo", costo: selectedProject.costs?.total * 0.25 },
    { categoria: "Refacciones", costo: selectedProject.costs?.total * 0.25 },
    { categoria: "Mano de obra", costo: selectedProject.costs?.total * 0.15 },
  ]

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <ProjectInfoBar />

        <main className="flex-1 overflow-y-auto bg-background p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Panel de Control</h2>
              <p className="text-muted-foreground">
                {selectedProject.customer} - {selectedProject.expediente_code}
              </p>
            </div>
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => setShowNewProjectDialog(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Nuevo proyecto
            </Button>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Total de Activos"
              value={kpiData.totalAssets.toString()}
              icon={Truck}
              variant="primary"
            />
            <MetricCard
              title="Costos de Mantenimiento"
              value={`$${(kpiData.maintenanceCosts / 1000000).toFixed(2)}M`}
              icon={DollarSign}
              variant="warning"
            />
            <MetricCard
              title="Órdenes de Trabajo Activas"
              value={kpiData.activeWorkOrders.toString()}
              icon={Wrench}
              variant="secondary"
            />
            <MetricCard
              title="Disponibilidad"
              value={`${kpiData.assetUtilization}%`}
              icon={Activity}
              variant="success"
            />
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            <Card className="border-l-4 border-l-success">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">En Servicio</p>
                    <p className="text-2xl font-bold text-foreground">{kpiData.inService}</p>
                  </div>
                  <div className="rounded-lg bg-success/10 p-2">
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-warning">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Disponibles</p>
                    <p className="text-2xl font-bold text-foreground">{kpiData.availableAssets}</p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <Clock className="h-6 w-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Preventivo</p>
                    <p className="text-2xl font-bold text-foreground">{kpiData.preventiveMaintenance}</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-destructive">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Correctivo</p>
                    <p className="text-2xl font-bold text-foreground">{kpiData.correctiveMaintenance}</p>
                  </div>
                  <div className="rounded-lg bg-destructive/10 p-2">
                    <AlertCircle className="h-6 w-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-secondary">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Costo/Km</p>
                    <p className="text-2xl font-bold text-foreground">${kpiData.avgCostPerKm}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/10 p-2">
                    <TrendingDown className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="mantenimiento" className="space-y-6">
            <TabsList className="bg-card">
              <TabsTrigger value="mantenimiento">Mantenimiento & Costos</TabsTrigger>
              <TabsTrigger value="proveedores">Proveedores</TabsTrigger>
              <TabsTrigger value="rentabilidad">Rentabilidad</TabsTrigger>
              <TabsTrigger value="auditoria">Auditoría</TabsTrigger>
              <TabsTrigger value="reportes">Reportes</TabsTrigger>
              <TabsTrigger value="inventario">Inventario</TabsTrigger>
            </TabsList>

            <TabsContent value="mantenimiento" className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Unidades Activas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-primary">{selectedProject.units}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Disponibilidad: {selectedProject.availability}%
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Costo Total</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-warning">
                      ${(selectedProject.costs.total / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Promedio: ${selectedProject.costs.average.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Desviación Presupuestal</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p
                      className={`text-4xl font-bold ${Number.parseFloat(kpiData.budgetVariance) > 0 ? "text-destructive" : "text-success"}`}
                    >
                      {kpiData.budgetVariance}%
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      vs Pronóstico: ${(selectedProject.costs.forecast / 1000000).toFixed(2)}M
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Costos de Mantenimiento - Comparativo</CardTitle>
                  <p className="text-sm text-muted-foreground">Presupuesto vs Real vs Pronóstico</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={selectedProject.costs.monthly}>
                      <defs>
                        <linearGradient id="colorCosto" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorPresupuesto" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="costo"
                        stroke="#16a34a"
                        fillOpacity={1}
                        fill="url(#colorCosto)"
                        strokeWidth={2}
                        name="Real"
                      />
                      <Area
                        type="monotone"
                        dataKey="presupuesto"
                        stroke="#0ea5e9"
                        fillOpacity={1}
                        fill="url(#colorPresupuesto)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Presupuesto"
                      />
                      <Area
                        type="monotone"
                        dataKey="pronostico"
                        stroke="#64748b"
                        fillOpacity={0}
                        strokeWidth={2}
                        strokeDasharray="3 3"
                        name="Pronóstico"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Estado de la Flota</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={fleetStatusData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="status" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Costos por Categoría</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={costByCategoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ categoria, percent }) => `${categoria} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="costo"
                        >
                          {costByCategoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                          formatter={(value: number) => `$${value.toLocaleString()}`}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="proveedores" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Top 10 Proveedores del Expediente</CardTitle>
                    <p className="text-sm text-muted-foreground">Ranking por desempeño y costo</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Exportar
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Proveedor</TableHead>
                        <TableHead className="text-right">Servicios</TableHead>
                        <TableHead className="text-right">Monto Total</TableHead>
                        <TableHead className="text-right">SLA</TableHead>
                        <TableHead className="text-right">Calidad</TableHead>
                        <TableHead className="text-right">Índice Costo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedProject.top_providers?.map((provider: any, index: number) => (
                        <TableRow key={provider.name}>
                          <TableCell>
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                                index === 0
                                  ? "bg-success text-white"
                                  : index === 1
                                    ? "bg-secondary text-white"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {index + 1}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{provider.name}</TableCell>
                          <TableCell className="text-right">{provider.count}</TableCell>
                          <TableCell className="text-right font-semibold">${provider.total.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <span
                              className={`font-semibold ${provider.sla >= 90 ? "text-success" : provider.sla >= 85 ? "text-warning" : "text-destructive"}`}
                            >
                              {provider.sla}%
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span
                              className={`font-semibold ${provider.quality >= 90 ? "text-success" : provider.quality >= 85 ? "text-warning" : "text-destructive"}`}
                            >
                              {provider.quality}%
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span
                              className={`font-semibold ${provider.cost_index <= 1.0 ? "text-success" : "text-warning"}`}
                            >
                              {provider.cost_index.toFixed(2)}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Costos Acumulados por Proveedor</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={selectedProject.top_providers}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" angle={-45} textAnchor="end" height={100} />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => `$${value.toLocaleString()}`}
                      />
                      <Bar dataKey="total" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rentabilidad" className="space-y-6">
              {selectedProject.contracts?.map((contract: any) => (
                <div key={contract.contract_code} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-3">
                    <Card>
                      <CardHeader>
                        <CardTitle>Ingresos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-4xl font-bold text-success">
                          ${(contract.summary.revenue / 1000000).toFixed(2)}M
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">Contrato: {contract.contract_code}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Costos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-4xl font-bold text-destructive">
                          ${(contract.summary.costs.total / 1000000).toFixed(2)}M
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Promedio: ${contract.summary.costs.average.toLocaleString()}
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Margen</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-4xl font-bold text-primary">
                          ${(contract.summary.margin / 1000000).toFixed(2)}M
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {((contract.summary.margin / contract.summary.revenue) * 100).toFixed(1)}% del ingreso
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Simulación "What-If"</CardTitle>
                      <p className="text-sm text-muted-foreground">Impacto de variaciones en costos sobre el margen</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                          <div>
                            <p className="font-medium">Escenario Base</p>
                            <p className="text-sm text-muted-foreground">Costos actuales</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              ${(contract.summary.margin / 1000000).toFixed(2)}M
                            </p>
                            <p className="text-sm text-muted-foreground">Margen actual</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10">
                          <div>
                            <p className="font-medium">+10% Refacciones</p>
                            <p className="text-sm text-muted-foreground">Aumento en costos de partes</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-destructive">
                              $
                              {(
                                (contract.summary.margin - contract.summary.costs.total * 0.25 * 0.1) /
                                1000000
                              ).toFixed(2)}
                              M
                            </p>
                            <p className="text-sm text-destructive flex items-center justify-end gap-1">
                              <TrendingDown className="h-4 w-4" />-
                              {((contract.summary.costs.total * 0.25 * 0.1) / 1000000).toFixed(2)}M
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-success/10">
                          <div>
                            <p className="font-medium">-5% Mano de Obra</p>
                            <p className="text-sm text-muted-foreground">Optimización de procesos</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-success">
                              $
                              {(
                                (contract.summary.margin + contract.summary.costs.total * 0.15 * 0.05) /
                                1000000
                              ).toFixed(2)}
                              M
                            </p>
                            <p className="text-sm text-success flex items-center justify-end gap-1">
                              <TrendingUp className="h-4 w-4" />+
                              {((contract.summary.costs.total * 0.15 * 0.05) / 1000000).toFixed(2)}M
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="auditoria" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Procesos completados</span>
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    </div>
                    <p className="mt-2 text-3xl font-bold">{selectedProject.audit?.completion_rate}%</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Documentación pendiente</span>
                      <Clock className="h-5 w-5 text-warning" />
                    </div>
                    <p className="mt-2 text-3xl font-bold">{selectedProject.audit?.pending_docs}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Incumplimientos</span>
                      <AlertCircle className="h-5 w-5 text-destructive" />
                    </div>
                    <p className="mt-2 text-3xl font-bold">{selectedProject.audit?.violations}</p>
                  </CardContent>
                </Card>
              </div>

              {selectedProject.audit?.stages && selectedProject.audit.stages.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Línea de tiempo de procesos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedProject.audit.stages.map((stage: any, index: number) => (
                        <div key={stage.stage} className="flex items-center gap-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${
                              stage.status === "completed"
                                ? "bg-success text-white"
                                : stage.status === "in-progress"
                                  ? "bg-warning text-white"
                                  : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{stage.stage}</p>
                            <p className="text-sm text-muted-foreground">{stage.time}</p>
                          </div>
                          {stage.status === "completed" && <CheckCircle2 className="h-5 w-5 text-success" />}
                          {stage.status === "in-progress" && <Clock className="h-5 w-5 text-warning" />}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="reportes" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Incidentes del Expediente</CardTitle>
                    <p className="text-sm text-muted-foreground">Filtrable por VIN, fecha y proveedor</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 h-4 w-4" />
                      Filtrar
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Excel
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {selectedProject.incidents && selectedProject.incidents.length > 0 ? (
                    <div className="space-y-4">
                      {selectedProject.incidents.map((incident: any) => (
                        <div
                          key={incident.id}
                          className="flex items-center justify-between rounded-lg border bg-card p-4 transition-colors hover:bg-accent/5"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`rounded-lg p-2 ${
                                incident.status === "completed"
                                  ? "bg-success/10"
                                  : incident.status === "in-progress"
                                    ? "bg-warning/10"
                                    : "bg-muted"
                              }`}
                            >
                              {incident.status === "completed" ? (
                                <CheckCircle2 className="h-5 w-5 text-success" />
                              ) : incident.status === "in-progress" ? (
                                <Clock className="h-5 w-5 text-warning" />
                              ) : (
                                <XCircle className="h-5 w-5 text-muted-foreground" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{incident.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {incident.unit} - {incident.issue}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                incident.priority === "high"
                                  ? "bg-destructive/10 text-destructive"
                                  : incident.priority === "medium"
                                    ? "bg-warning/10 text-warning"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {incident.priority === "high"
                                ? "Alta"
                                : incident.priority === "medium"
                                  ? "Media"
                                  : "Baja"}
                            </span>
                            <span className="text-sm text-muted-foreground">{incident.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      No hay incidentes registrados para este expediente
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Cumplimiento SLA</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">SLA Cumplidos</span>
                          <span className="text-sm font-bold text-success">{selectedProject.sla?.met}%</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full bg-success transition-all"
                            style={{ width: `${selectedProject.sla?.met}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">SLA Incumplidos</span>
                          <span className="text-sm font-bold text-destructive">{selectedProject.sla?.breached}%</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full bg-destructive transition-all"
                            style={{ width: `${selectedProject.sla?.breached}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Resumen del Expediente</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Región:</span>
                        <span className="text-sm font-medium">{selectedProject.region}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Tipo de Servicio:</span>
                        <span className="text-sm font-medium">{selectedProject.service_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Unidades:</span>
                        <span className="text-sm font-medium">{selectedProject.units}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Estado:</span>
                        <span
                          className={`text-sm font-medium ${selectedProject.status === "Activo" ? "text-success" : "text-warning"}`}
                        >
                          {selectedProject.status}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="inventario" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Inventario de Refacciones</CardTitle>
                    <p className="text-sm text-muted-foreground">Stock actual vs mínimo requerido</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Exportar
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {selectedProject.inventory?.filter((item: any) => item.alert).length > 0 && (
                      <div className="rounded-lg bg-destructive/10 p-4">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                          <div>
                            <p className="font-medium text-destructive">Alertas de Reposición</p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {selectedProject.inventory.filter((item: any) => item.alert).length} artículos por debajo
                              del stock mínimo
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      {selectedProject.inventory?.map((item: any) => (
                        <div key={item.part} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Package className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{item.part}</span>
                              <span className="text-xs text-muted-foreground">({item.category})</span>
                              {item.alert && (
                                <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                                  Bajo stock
                                </span>
                              )}
                            </div>
                            <div className="text-right">
                              <span
                                className={`text-sm font-semibold ${item.stock < item.min ? "text-destructive" : "text-success"}`}
                              >
                                {item.stock}
                              </span>
                              <span className="text-sm text-muted-foreground"> / {item.min} mín</span>
                            </div>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div
                              className={`h-full transition-all ${item.stock < item.min ? "bg-destructive" : "bg-success"}`}
                              style={{ width: `${Math.min((item.stock / item.min) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Stock vs Mínimo por Categoría</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart
                      data={selectedProject.inventory?.map((item: any) => ({
                        name: item.part,
                        stock: item.stock,
                        minimo: item.min,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" angle={-45} textAnchor="end" height={100} />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="stock" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} name="Stock Actual" />
                      <Bar dataKey="minimo" fill="hsl(var(--muted))" radius={[8, 8, 0, 0]} name="Mínimo" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <NewProjectDialog open={showNewProjectDialog} onOpenChange={setShowNewProjectDialog} />
    </div>
  )
}
