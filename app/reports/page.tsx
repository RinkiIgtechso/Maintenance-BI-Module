"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, FileText, AlertCircle, CheckCircle, Clock, TrendingUp, Filter, Search } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const maintenanceByUnit = [
  {
    vin: "VIN001",
    unidad: "Camión 001",
    tipo: "Preventivo",
    fecha: "2024-10-15",
    costo: 12500,
    proveedor: "Taller Central",
    estado: "Completado",
  },
  {
    vin: "VIN002",
    unidad: "Camión 002",
    tipo: "Correctivo",
    fecha: "2024-10-20",
    costo: 28000,
    proveedor: "AutoService Pro",
    estado: "Completado",
  },
  {
    vin: "VIN003",
    unidad: "Camión 003",
    tipo: "Preventivo",
    fecha: "2024-10-25",
    costo: 11200,
    proveedor: "Taller Central",
    estado: "En Proceso",
  },
  {
    vin: "VIN004",
    unidad: "Camión 004",
    tipo: "Correctivo",
    fecha: "2024-10-28",
    costo: 35000,
    proveedor: "MecaniExpress",
    estado: "Pendiente",
  },
  {
    vin: "VIN005",
    unidad: "Camión 005",
    tipo: "Preventivo",
    fecha: "2024-11-01",
    costo: 13500,
    proveedor: "Taller Central",
    estado: "Vencido",
  },
]

const incidentsBySLA = [
  {
    id: "INC-001",
    unidad: "Camión 001",
    tipo: "Falla Motor",
    prioridad: "Alta",
    apertura: "2024-10-15 08:30",
    cierre: "2024-10-15 14:20",
    sla: 8,
    tiempo: 5.8,
    cumplimiento: "Cumplido",
  },
  {
    id: "INC-002",
    unidad: "Camión 003",
    tipo: "Falla Eléctrica",
    prioridad: "Media",
    apertura: "2024-10-18 10:00",
    cierre: "2024-10-19 16:30",
    sla: 24,
    tiempo: 30.5,
    cumplimiento: "Incumplido",
  },
  {
    id: "INC-003",
    unidad: "Camión 005",
    tipo: "Falla Transmisión",
    prioridad: "Alta",
    apertura: "2024-10-20 07:15",
    cierre: "2024-10-20 11:45",
    sla: 8,
    tiempo: 4.5,
    cumplimiento: "Cumplido",
  },
  {
    id: "INC-004",
    unidad: "Camión 002",
    tipo: "Falla Frenos",
    prioridad: "Crítica",
    apertura: "2024-10-22 14:00",
    cierre: "2024-10-22 18:30",
    sla: 4,
    tiempo: 4.5,
    cumplimiento: "Incumplido",
  },
  {
    id: "INC-005",
    unidad: "Camión 004",
    tipo: "Falla Suspensión",
    prioridad: "Media",
    apertura: "2024-10-25 09:00",
    cierre: null,
    sla: 24,
    tiempo: null,
    cumplimiento: "En Proceso",
  },
]

const slaComplianceData = [
  { mes: "Jun", cumplidos: 28, incumplidos: 4, tasa: 87.5 },
  { mes: "Jul", cumplidos: 32, incumplidos: 3, tasa: 91.4 },
  { mes: "Ago", cumplidos: 30, incumplidos: 5, tasa: 85.7 },
  { mes: "Sep", cumplidos: 35, incumplidos: 2, tasa: 94.6 },
  { mes: "Oct", cumplidos: 33, incumplidos: 4, tasa: 89.2 },
]

const incidentsByType = [
  { tipo: "Falla Motor", cantidad: 12, color: "#ef4444" },
  { tipo: "Falla Eléctrica", cantidad: 8, color: "#f59e0b" },
  { tipo: "Falla Transmisión", cantidad: 6, color: "#6ab04a" },
  { tipo: "Falla Frenos", cantidad: 10, color: "#3b82f6" },
  { tipo: "Falla Suspensión", cantidad: 5, color: "#8b5cf6" },
]

const maintenanceHistory = [
  { mes: "Jun", preventivo: 18, correctivo: 12 },
  { mes: "Jul", preventivo: 20, correctivo: 10 },
  { mes: "Ago", preventivo: 22, correctivo: 14 },
  { mes: "Sep", preventivo: 19, correctivo: 11 },
  { mes: "Oct", preventivo: 21, correctivo: 13 },
]

export default function ReportsPage() {
  const [selectedUnit, setSelectedUnit] = useState<string>("all")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Reportes</h1>
                <p className="text-muted-foreground mt-1">
                  Reportes detallados de mantenimiento, incidentes y cumplimiento de SLA
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="maintenance" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
                <TabsTrigger value="maintenance">Mantenimiento por Unidad</TabsTrigger>
                <TabsTrigger value="incidents">Control de Incidentes</TabsTrigger>
                <TabsTrigger value="history">Historial y Tendencias</TabsTrigger>
              </TabsList>

              {/* Mantenimiento por Unidad */}
              <TabsContent value="maintenance" className="space-y-6">
                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Mantenimientos</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">156</div>
                      <p className="text-xs text-muted-foreground">Este mes</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Preventivos</CardTitle>
                      <CheckCircle className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">98</div>
                      <p className="text-xs text-success">62.8% del total</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Correctivos</CardTitle>
                      <AlertCircle className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">58</div>
                      <p className="text-xs text-warning">37.2% del total</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Vencidos</CardTitle>
                      <Clock className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">8</div>
                      <p className="text-xs text-destructive">Requieren atención</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Search and Filter */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Mantenimientos por Unidad</CardTitle>
                        <CardDescription>Historial completo de mantenimiento preventivo y correctivo</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Buscar por VIN o unidad..."
                            className="pl-8 pr-4 py-2 border rounded-md text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>VIN</TableHead>
                          <TableHead>Unidad</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Proveedor</TableHead>
                          <TableHead className="text-right">Costo</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {maintenanceByUnit.map((item) => (
                          <TableRow key={item.vin}>
                            <TableCell className="font-mono text-sm">{item.vin}</TableCell>
                            <TableCell className="font-medium">{item.unidad}</TableCell>
                            <TableCell>
                              <Badge variant={item.tipo === "Preventivo" ? "default" : "secondary"}>{item.tipo}</Badge>
                            </TableCell>
                            <TableCell>{item.fecha}</TableCell>
                            <TableCell>{item.proveedor}</TableCell>
                            <TableCell className="text-right font-medium">${item.costo.toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  item.estado === "Completado"
                                    ? "default"
                                    : item.estado === "En Proceso"
                                      ? "secondary"
                                      : item.estado === "Vencido"
                                        ? "destructive"
                                        : "outline"
                                }
                              >
                                {item.estado}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <FileText className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Maintenance History Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Historial de Mantenimientos</CardTitle>
                    <CardDescription>Comparación entre mantenimiento preventivo y correctivo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={maintenanceHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="preventivo" fill="#6ab04a" name="Preventivo" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="correctivo" fill="#f59e0b" name="Correctivo" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Control de Incidentes y SLA */}
              <TabsContent value="incidents" className="space-y-6">
                {/* SLA Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Tasa de Cumplimiento</CardTitle>
                      <TrendingUp className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">89.2%</div>
                      <p className="text-xs text-success">+2.4% vs mes anterior</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Incidentes Activos</CardTitle>
                      <AlertCircle className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">12</div>
                      <p className="text-xs text-muted-foreground">En proceso</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Tiempo Promedio</CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">8.5h</div>
                      <p className="text-xs text-muted-foreground">Resolución</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Incidentes Críticos</CardTitle>
                      <AlertCircle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">3</div>
                      <p className="text-xs text-destructive">Atención inmediata</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Incidents Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>Control de Incidentes y SLA</CardTitle>
                    <CardDescription>Seguimiento detallado de incidentes y cumplimiento de SLA</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Unidad</TableHead>
                          <TableHead>Tipo de Falla</TableHead>
                          <TableHead>Prioridad</TableHead>
                          <TableHead>Apertura</TableHead>
                          <TableHead>Cierre</TableHead>
                          <TableHead>SLA (hrs)</TableHead>
                          <TableHead>Tiempo (hrs)</TableHead>
                          <TableHead>Cumplimiento</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {incidentsBySLA.map((incident) => (
                          <TableRow key={incident.id}>
                            <TableCell className="font-mono text-sm">{incident.id}</TableCell>
                            <TableCell className="font-medium">{incident.unidad}</TableCell>
                            <TableCell>{incident.tipo}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  incident.prioridad === "Crítica"
                                    ? "destructive"
                                    : incident.prioridad === "Alta"
                                      ? "default"
                                      : "secondary"
                                }
                              >
                                {incident.prioridad}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">{incident.apertura}</TableCell>
                            <TableCell className="text-sm">{incident.cierre || "-"}</TableCell>
                            <TableCell className="text-center">{incident.sla}</TableCell>
                            <TableCell className="text-center">{incident.tiempo || "-"}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  incident.cumplimiento === "Cumplido"
                                    ? "default"
                                    : incident.cumplimiento === "Incumplido"
                                      ? "destructive"
                                      : "secondary"
                                }
                              >
                                {incident.cumplimiento}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* SLA Compliance Trend */}
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Tendencia de Cumplimiento SLA</CardTitle>
                      <CardDescription>Evolución mensual de la tasa de cumplimiento</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={slaComplianceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" />
                          <YAxis stroke="hsl(var(--muted-foreground))" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="tasa"
                            stroke="#6ab04a"
                            strokeWidth={2}
                            name="Tasa de Cumplimiento (%)"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Incidentes por Tipo de Falla</CardTitle>
                      <CardDescription>Distribución de incidentes por categoría</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={incidentsByType}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ tipo, cantidad }) => `${tipo}: ${cantidad}`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="cantidad"
                          >
                            {incidentsByType.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Historial y Tendencias */}
              <TabsContent value="history" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Análisis de Tendencias</CardTitle>
                    <CardDescription>Patrones históricos y proyecciones futuras</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted rounded-lg">
                        <h4 className="font-semibold mb-2">Insights Clave</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                            <span>La tasa de mantenimiento preventivo ha aumentado 15% en los últimos 3 meses</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-warning mt-0.5" />
                            <span>Los incidentes de falla eléctrica han aumentado 8% este mes</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <TrendingUp className="h-4 w-4 text-success mt-0.5" />
                            <span>El cumplimiento de SLA mejoró 2.4% comparado con el mes anterior</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span>El tiempo promedio de resolución se redujo de 9.2h a 8.5h</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
