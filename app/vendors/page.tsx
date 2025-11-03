"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { MetricCard } from "@/components/metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Users,
  Clock,
  Download,
  Filter,
  Star,
  Award,
  AlertCircle,
  CheckCircle2,
  ThumbsUp,
  TrendingUp,
  DollarSign,
  Calendar,
} from "lucide-react"
import { useState } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

// Vendor Performance Data
const vendorRanking = [
  {
    id: 1,
    name: "Taller Automotriz del Norte",
    sla: 98,
    quality: 95,
    cost: 85,
    responseTime: 2.5,
    satisfaction: 4.8,
    totalJobs: 145,
    onTimeDelivery: 97,
    rating: "Excelente",
  },
  {
    id: 2,
    name: "Servicios Mecánicos Express",
    sla: 92,
    quality: 88,
    cost: 78,
    responseTime: 3.2,
    satisfaction: 4.5,
    totalJobs: 128,
    onTimeDelivery: 91,
    rating: "Muy Bueno",
  },
  {
    id: 3,
    name: "Centro de Mantenimiento Integral",
    sla: 88,
    quality: 90,
    cost: 92,
    responseTime: 4.1,
    satisfaction: 4.3,
    totalJobs: 112,
    onTimeDelivery: 86,
    rating: "Bueno",
  },
  {
    id: 4,
    name: "Refacciones y Servicios SA",
    sla: 85,
    quality: 82,
    cost: 88,
    responseTime: 4.8,
    satisfaction: 4.0,
    totalJobs: 98,
    onTimeDelivery: 83,
    rating: "Bueno",
  },
  {
    id: 5,
    name: "Mantenimiento Industrial Pro",
    sla: 80,
    quality: 78,
    cost: 95,
    responseTime: 5.5,
    satisfaction: 3.8,
    totalJobs: 85,
    onTimeDelivery: 79,
    rating: "Regular",
  },
]

const vendorCostComparison = [
  { month: "Ene", norte: 85000, express: 72000, integral: 68000, refacciones: 55000 },
  { month: "Feb", norte: 88000, express: 75000, integral: 71000, refacciones: 58000 },
  { month: "Mar", norte: 82000, express: 78000, integral: 69000, refacciones: 60000 },
  { month: "Abr", norte: 90000, express: 80000, integral: 73000, refacciones: 62000 },
  { month: "May", norte: 87000, express: 76000, integral: 75000, refacciones: 59000 },
  { month: "Jun", norte: 89000, express: 79000, integral: 72000, refacciones: 61000 },
]

const slaPerformanceTrend = [
  { month: "Ene", norte: 97, express: 90, integral: 86, refacciones: 83 },
  { month: "Feb", norte: 98, express: 91, integral: 87, refacciones: 84 },
  { month: "Mar", norte: 97, express: 92, integral: 88, refacciones: 85 },
  { month: "Abr", norte: 99, express: 93, integral: 89, refacciones: 86 },
  { month: "May", norte: 98, express: 92, integral: 88, refacciones: 85 },
  { month: "Jun", norte: 98, express: 92, integral: 88, refacciones: 85 },
]

const vendorRadarData = [
  { metric: "SLA", norte: 98, express: 92, integral: 88 },
  { metric: "Calidad", norte: 95, express: 88, integral: 90 },
  { metric: "Costo", norte: 85, express: 78, integral: 92 },
  { metric: "Tiempo Resp.", norte: 90, express: 85, integral: 75 },
  { metric: "Satisfacción", norte: 96, express: 90, integral: 86 },
]

const serviceTypeBreakdown = [
  { type: "Preventivo", norte: 65, express: 48, integral: 42, refacciones: 28 },
  { type: "Correctivo", norte: 45, express: 52, integral: 38, refacciones: 35 },
  { type: "Emergencia", norte: 35, express: 28, integral: 32, refacciones: 35 },
]

const vendorIssues = [
  {
    vendor: "Mantenimiento Industrial Pro",
    issue: "Retrasos frecuentes en entregas",
    severity: "high",
    occurrences: 8,
    lastOccurrence: "Hace 3 días",
  },
  {
    vendor: "Refacciones y Servicios SA",
    issue: "Calidad inconsistente en refacciones",
    severity: "medium",
    occurrences: 5,
    lastOccurrence: "Hace 1 semana",
  },
  {
    vendor: "Centro de Mantenimiento Integral",
    issue: "Sobrecostos no autorizados",
    severity: "medium",
    occurrences: 3,
    lastOccurrence: "Hace 2 semanas",
  },
]

const contractCompliance = [
  { vendor: "Taller Automotriz del Norte", compliance: 98, violations: 2, value: 520000 },
  { vendor: "Servicios Mecánicos Express", compliance: 94, violations: 5, value: 480000 },
  { vendor: "Centro de Mantenimiento Integral", compliance: 91, violations: 8, value: 420000 },
  { vendor: "Refacciones y Servicios SA", compliance: 88, violations: 11, value: 380000 },
  { vendor: "Mantenimiento Industrial Pro", compliance: 82, violations: 15, value: 320000 },
]

export default function VendorsPage() {
  const [selectedVendor, setSelectedVendor] = useState<(typeof vendorRanking)[0] | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const totalVendors = vendorRanking.length
  const avgSLA = Math.round(vendorRanking.reduce((sum, v) => sum + v.sla, 0) / vendorRanking.length)
  const avgSatisfaction = (vendorRanking.reduce((sum, v) => sum + v.satisfaction, 0) / vendorRanking.length).toFixed(1)
  const topPerformer = vendorRanking[0]

  const handleViewDetails = (vendor: (typeof vendorRanking)[0]) => {
    setSelectedVendor(vendor)
    setIsDetailsOpen(true)
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto bg-background p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Desempeño de Proveedores</h2>
              <p className="text-muted-foreground">Análisis y evaluación de proveedores de mantenimiento</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtrar proveedores
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exportar reporte
              </Button>
            </div>
          </div>

          {/* KPI Overview */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Proveedores Activos" value={totalVendors.toString()} icon={Users} variant="primary" />
            <MetricCard title="SLA Promedio" value={`${avgSLA}%`} icon={CheckCircle2} variant="success" />
            <MetricCard title="Satisfacción Promedio" value={avgSatisfaction} icon={Star} variant="secondary" />
            <MetricCard title="Incidencias Abiertas" value="3" icon={AlertCircle} variant="warning" />
          </div>

          <Tabs defaultValue="ranking" className="space-y-6">
            <TabsList className="bg-card">
              <TabsTrigger value="ranking">Ranking</TabsTrigger>
              <TabsTrigger value="performance">Desempeño</TabsTrigger>
              <TabsTrigger value="comparison">Comparación</TabsTrigger>
              <TabsTrigger value="compliance">Cumplimiento</TabsTrigger>
            </TabsList>

            {/* Ranking Tab */}
            <TabsContent value="ranking" className="space-y-6">
              {/* Top Performer Highlight */}
              <Card className="border-l-4 border-l-success bg-gradient-to-r from-success/5 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-success p-4">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Proveedor del Mes</p>
                        <p className="text-2xl font-bold">{topPerformer.name}</p>
                        <div className="mt-2 flex gap-4">
                          <span className="text-sm">
                            SLA: <span className="font-semibold text-success">{topPerformer.sla}%</span>
                          </span>
                          <span className="text-sm">
                            Calidad: <span className="font-semibold text-success">{topPerformer.quality}%</span>
                          </span>
                          <span className="text-sm">
                            Satisfacción:{" "}
                            <span className="font-semibold text-success">{topPerformer.satisfaction}/5</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-5 w-5 ${star <= Math.round(topPerformer.satisfaction) ? "fill-warning text-warning" : "text-muted"}`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {topPerformer.totalJobs} trabajos completados
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vendor Ranking Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Ranking de Proveedores</CardTitle>
                  <p className="text-sm text-muted-foreground">Evaluación integral basada en múltiples métricas</p>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">#</TableHead>
                        <TableHead>Proveedor</TableHead>
                        <TableHead className="text-center">SLA</TableHead>
                        <TableHead className="text-center">Calidad</TableHead>
                        <TableHead className="text-center">Costo</TableHead>
                        <TableHead className="text-center">Tiempo Resp.</TableHead>
                        <TableHead className="text-center">Satisfacción</TableHead>
                        <TableHead className="text-center">Entregas</TableHead>
                        <TableHead>Calificación</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {vendorRanking.map((vendor) => (
                        <TableRow key={vendor.id}>
                          <TableCell>
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                                vendor.id === 1
                                  ? "bg-success text-white"
                                  : vendor.id === 2
                                    ? "bg-secondary text-white"
                                    : vendor.id === 3
                                      ? "bg-primary text-white"
                                      : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {vendor.id}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{vendor.name}</TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`font-semibold ${vendor.sla >= 95 ? "text-success" : vendor.sla >= 85 ? "text-warning" : "text-destructive"}`}
                            >
                              {vendor.sla}%
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`font-semibold ${vendor.quality >= 90 ? "text-success" : vendor.quality >= 80 ? "text-warning" : "text-destructive"}`}
                            >
                              {vendor.quality}%
                            </span>
                          </TableCell>
                          <TableCell className="text-center">
                            <span
                              className={`font-semibold ${vendor.cost <= 85 ? "text-success" : vendor.cost <= 90 ? "text-warning" : "text-destructive"}`}
                            >
                              {vendor.cost}
                            </span>
                          </TableCell>
                          <TableCell className="text-center">{vendor.responseTime}h</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Star className="h-4 w-4 fill-warning text-warning" />
                              <span className="font-semibold">{vendor.satisfaction}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">{vendor.onTimeDelivery}%</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                vendor.rating === "Excelente"
                                  ? "default"
                                  : vendor.rating === "Muy Bueno"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {vendor.rating}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              {/* SLA Performance Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Tendencia de Cumplimiento de SLA</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Evolución mensual del cumplimiento de acuerdos de servicio
                  </p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={slaPerformanceTrend}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis domain={[75, 100]} className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => `${value}%`}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="norte"
                        stroke="hsl(var(--success))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--success))", r: 4 }}
                        name="Taller del Norte"
                      />
                      <Line
                        type="monotone"
                        dataKey="express"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--primary))", r: 4 }}
                        name="Mecánicos Express"
                      />
                      <Line
                        type="monotone"
                        dataKey="integral"
                        stroke="hsl(var(--secondary))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--secondary))", r: 4 }}
                        name="Mant. Integral"
                      />
                      <Line
                        type="monotone"
                        dataKey="refacciones"
                        stroke="hsl(var(--warning))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--warning))", r: 4 }}
                        name="Refacciones SA"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* Service Type Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle>Distribución por Tipo de Servicio</CardTitle>
                    <p className="text-sm text-muted-foreground">Trabajos completados por categoría</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={serviceTypeBreakdown}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="type" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="norte" fill="hsl(var(--success))" name="Taller del Norte" />
                        <Bar dataKey="express" fill="hsl(var(--primary))" name="Mecánicos Express" />
                        <Bar dataKey="integral" fill="hsl(var(--secondary))" name="Mant. Integral" />
                        <Bar dataKey="refacciones" fill="hsl(var(--warning))" name="Refacciones SA" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Vendor Issues */}
                <Card>
                  <CardHeader>
                    <CardTitle>Incidencias Reportadas</CardTitle>
                    <p className="text-sm text-muted-foreground">Problemas activos que requieren atención</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {vendorIssues.map((issue, index) => (
                      <div
                        key={index}
                        className={`rounded-lg border-l-4 p-4 ${
                          issue.severity === "high"
                            ? "border-l-destructive bg-destructive/5"
                            : "border-l-warning bg-warning/5"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold">{issue.vendor}</p>
                            <p className="text-sm text-muted-foreground">{issue.issue}</p>
                            <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{issue.occurrences} ocurrencias</span>
                              <span>•</span>
                              <span>{issue.lastOccurrence}</span>
                            </div>
                          </div>
                          <Badge variant={issue.severity === "high" ? "destructive" : "default"}>
                            {issue.severity === "high" ? "Alta" : "Media"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Comparison Tab */}
            <TabsContent value="comparison" className="space-y-6">
              {/* Cost Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle>Comparación de Costos Mensuales</CardTitle>
                  <p className="text-sm text-muted-foreground">Análisis de costos por proveedor</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={vendorCostComparison}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => `$${value.toLocaleString()}`}
                      />
                      <Legend />
                      <Bar dataKey="norte" fill="hsl(var(--success))" name="Taller del Norte" />
                      <Bar dataKey="express" fill="hsl(var(--primary))" name="Mecánicos Express" />
                      <Bar dataKey="integral" fill="hsl(var(--secondary))" name="Mant. Integral" />
                      <Bar dataKey="refacciones" fill="hsl(var(--warning))" name="Refacciones SA" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Radar Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle>Comparación Multidimensional - Top 3 Proveedores</CardTitle>
                  <p className="text-sm text-muted-foreground">Análisis de radar de métricas clave</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <RadarChart data={vendorRadarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="metric" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar
                        name="Taller del Norte"
                        dataKey="norte"
                        stroke="hsl(var(--success))"
                        fill="hsl(var(--success))"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                      <Radar
                        name="Mecánicos Express"
                        dataKey="express"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                      <Radar
                        name="Mant. Integral"
                        dataKey="integral"
                        stroke="hsl(var(--secondary))"
                        fill="hsl(var(--secondary))"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                      <Legend />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Vendor Comparison Cards */}
              <div className="grid gap-6 md:grid-cols-3">
                {vendorRanking.slice(0, 3).map((vendor, index) => (
                  <Card
                    key={vendor.id}
                    className="border-t-4"
                    style={{
                      borderTopColor:
                        index === 0
                          ? "hsl(var(--success))"
                          : index === 1
                            ? "hsl(var(--primary))"
                            : "hsl(var(--secondary))",
                    }}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{vendor.name}</CardTitle>
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                            index === 0
                              ? "bg-success text-white"
                              : index === 1
                                ? "bg-primary text-white"
                                : "bg-secondary text-white"
                          }`}
                        >
                          {index + 1}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">SLA</span>
                        <span className="font-semibold">{vendor.sla}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Calidad</span>
                        <span className="font-semibold">{vendor.quality}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Índice de Costo</span>
                        <span className="font-semibold">{vendor.cost}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tiempo Respuesta</span>
                        <span className="font-semibold">{vendor.responseTime}h</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Trabajos</span>
                        <span className="font-semibold">{vendor.totalJobs}</span>
                      </div>
                      <div className="pt-2">
                        <Button
                          className="w-full bg-transparent"
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewDetails(vendor)}
                        >
                          Ver detalles
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Compliance Tab */}
            <TabsContent value="compliance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cumplimiento Contractual</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Evaluación de adherencia a términos y condiciones contractuales
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {contractCompliance.map((contract) => (
                      <div key={contract.vendor} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-semibold">{contract.vendor}</p>
                            <p className="text-sm text-muted-foreground">
                              Valor del contrato: ${contract.value.toLocaleString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Cumplimiento</p>
                              <p
                                className={`text-2xl font-bold ${
                                  contract.compliance >= 95
                                    ? "text-success"
                                    : contract.compliance >= 85
                                      ? "text-warning"
                                      : "text-destructive"
                                }`}
                              >
                                {contract.compliance}%
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Infracciones</p>
                              <p className="text-2xl font-bold text-destructive">{contract.violations}</p>
                            </div>
                            {contract.compliance >= 95 ? (
                              <ThumbsUp className="h-8 w-8 text-success" />
                            ) : (
                              <AlertCircle className="h-8 w-8 text-warning" />
                            )}
                          </div>
                        </div>
                        <div className="relative h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full ${
                              contract.compliance >= 95
                                ? "bg-success"
                                : contract.compliance >= 85
                                  ? "bg-warning"
                                  : "bg-destructive"
                            }`}
                            style={{ width: `${contract.compliance}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Compliance Summary */}
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-l-4 border-l-success">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Cumplimiento Excelente</p>
                        <p className="mt-2 text-3xl font-bold">2</p>
                        <p className="mt-1 text-xs text-muted-foreground">≥95% cumplimiento</p>
                      </div>
                      <div className="rounded-lg bg-success/10 p-3">
                        <CheckCircle2 className="h-8 w-8 text-success" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-warning">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Requiere Mejora</p>
                        <p className="mt-2 text-3xl font-bold">2</p>
                        <p className="mt-1 text-xs text-muted-foreground">85-94% cumplimiento</p>
                      </div>
                      <div className="rounded-lg bg-warning/10 p-3">
                        <Clock className="h-8 w-8 text-warning" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-destructive">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Crítico</p>
                        <p className="mt-2 text-3xl font-bold">1</p>
                        <p className="mt-1 text-xs text-muted-foreground">&lt;85% cumplimiento</p>
                      </div>
                      <div className="rounded-lg bg-destructive/10 p-3">
                        <AlertCircle className="h-8 w-8 text-destructive" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedVendor?.name}</DialogTitle>
                <DialogDescription>Información detallada del proveedor y métricas de desempeño</DialogDescription>
              </DialogHeader>

              {selectedVendor && (
                <div className="space-y-6">
                  {/* Overall Rating */}
                  <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-primary/10 to-transparent p-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Calificación General</p>
                      <p className="text-3xl font-bold">{selectedVendor.rating}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-6 w-6 ${
                            star <= Math.round(selectedVendor.satisfaction) ? "fill-warning text-warning" : "text-muted"
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-2xl font-bold">{selectedVendor.satisfaction}</span>
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-success/10 p-2">
                            <CheckCircle2 className="h-5 w-5 text-success" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">SLA</p>
                            <p className="text-2xl font-bold">{selectedVendor.sla}%</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-primary/10 p-2">
                            <Star className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Calidad</p>
                            <p className="text-2xl font-bold">{selectedVendor.quality}%</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-secondary/10 p-2">
                            <DollarSign className="h-5 w-5 text-secondary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Índice Costo</p>
                            <p className="text-2xl font-bold">{selectedVendor.cost}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-warning/10 p-2">
                            <Clock className="h-5 w-5 text-warning" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Tiempo Resp.</p>
                            <p className="text-2xl font-bold">{selectedVendor.responseTime}h</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Performance Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Detalles de Desempeño</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Trabajos Completados</span>
                            <span className="font-semibold">{selectedVendor.totalJobs}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Entregas a Tiempo</span>
                            <span className="font-semibold text-success">{selectedVendor.onTimeDelivery}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Tiempo Promedio de Respuesta</span>
                            <span className="font-semibold">{selectedVendor.responseTime} horas</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Satisfacción del Cliente</span>
                            <span className="font-semibold">{selectedVendor.satisfaction}/5.0</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Cumplimiento de SLA</span>
                            <span className="font-semibold text-success">{selectedVendor.sla}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Índice de Calidad</span>
                            <span className="font-semibold text-primary">{selectedVendor.quality}%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Cost Analysis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Análisis de Costos</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Índice de Costo Competitivo</span>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-32 overflow-hidden rounded-full bg-muted">
                              <div
                                className="h-full bg-gradient-to-r from-success to-primary"
                                style={{ width: `${selectedVendor.cost}%` }}
                              />
                            </div>
                            <span className="font-semibold">{selectedVendor.cost}/100</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {selectedVendor.cost <= 85
                            ? "Costos muy competitivos en el mercado"
                            : selectedVendor.cost <= 90
                              ? "Costos dentro del rango esperado"
                              : "Costos por encima del promedio del mercado"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Actividad Reciente</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 rounded-lg border p-3">
                          <Calendar className="h-5 w-5 text-primary" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Último servicio completado</p>
                            <p className="text-xs text-muted-foreground">Hace 2 días - Mantenimiento preventivo</p>
                          </div>
                          <Badge variant="outline">Completado</Badge>
                        </div>
                        <div className="flex items-start gap-3 rounded-lg border p-3">
                          <TrendingUp className="h-5 w-5 text-success" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Mejora en SLA</p>
                            <p className="text-xs text-muted-foreground">+2% en el último mes</p>
                          </div>
                          <Badge variant="default">Positivo</Badge>
                        </div>
                        <div className="flex items-start gap-3 rounded-lg border p-3">
                          <Award className="h-5 w-5 text-warning" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Certificación renovada</p>
                            <p className="text-xs text-muted-foreground">ISO 9001:2015 vigente hasta 2026</p>
                          </div>
                          <Badge variant="secondary">Activo</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-transparent" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Descargar Reporte
                    </Button>
                    <Button className="flex-1">Ver Historial Completo</Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  )
}
