"use client"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, DollarSign, TrendingUp, Package, AlertTriangle, CheckCircle, Filter, Search } from "lucide-react"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"

const costsByService = [
  {
    id: "SRV-001",
    unidad: "Camión 001",
    servicio: "Cambio de aceite",
    fecha: "2024-10-15",
    cotizacion: 12500,
    factura: 12500,
    pagado: 12500,
    estado: "Pagado",
    proveedor: "Taller Central",
  },
  {
    id: "SRV-002",
    unidad: "Camión 002",
    servicio: "Reparación motor",
    fecha: "2024-10-20",
    cotizacion: 28000,
    factura: 30500,
    pagado: 30500,
    estado: "Pagado",
    proveedor: "AutoService Pro",
  },
  {
    id: "SRV-003",
    unidad: "Camión 003",
    servicio: "Mantenimiento preventivo",
    fecha: "2024-10-25",
    cotizacion: 11200,
    factura: 11200,
    pagado: 0,
    estado: "Pendiente",
    proveedor: "Taller Central",
  },
  {
    id: "SRV-004",
    unidad: "Camión 004",
    servicio: "Cambio de transmisión",
    fecha: "2024-10-28",
    cotizacion: 35000,
    factura: 38000,
    pagado: 0,
    estado: "Facturado",
    proveedor: "MecaniExpress",
  },
  {
    id: "SRV-005",
    unidad: "Camión 005",
    servicio: "Reparación eléctrica",
    fecha: "2024-11-01",
    cotizacion: 13500,
    factura: 0,
    pagado: 0,
    estado: "Cotizado",
    proveedor: "ElectroAuto",
  },
]

const inventoryItems = [
  {
    codigo: "REF-001",
    descripcion: "Filtro de aceite",
    categoria: "Filtros",
    stock: 45,
    minimo: 20,
    precio: 250,
    estado: "Normal",
    rotacion: "Alta",
  },
  {
    codigo: "REF-002",
    descripcion: "Pastillas de freno",
    categoria: "Frenos",
    stock: 12,
    minimo: 15,
    precio: 1200,
    estado: "Bajo",
    rotacion: "Media",
  },
  {
    codigo: "REF-003",
    descripcion: "Batería 12V",
    categoria: "Eléctrico",
    stock: 8,
    minimo: 10,
    precio: 2500,
    estado: "Bajo",
    rotacion: "Media",
  },
  {
    codigo: "REF-004",
    descripcion: "Aceite motor 15W40",
    categoria: "Lubricantes",
    stock: 120,
    minimo: 50,
    precio: 180,
    estado: "Normal",
    rotacion: "Alta",
  },
  {
    codigo: "REF-005",
    descripcion: "Llanta 295/80R22.5",
    categoria: "Llantas",
    stock: 24,
    minimo: 20,
    precio: 4500,
    estado: "Normal",
    rotacion: "Baja",
  },
  {
    codigo: "REF-006",
    descripcion: "Amortiguador trasero",
    categoria: "Suspensión",
    stock: 3,
    minimo: 8,
    precio: 3200,
    estado: "Crítico",
    rotacion: "Baja",
  },
]

const costTrends = [
  { mes: "Jun", costo: 245000, presupuesto: 250000 },
  { mes: "Jul", costo: 268000, presupuesto: 250000 },
  { mes: "Ago", costo: 232000, presupuesto: 250000 },
  { mes: "Sep", costo: 289000, presupuesto: 250000 },
  { mes: "Oct", costo: 273000, presupuesto: 250000 },
]

const costsByCategory = [
  { categoria: "Mantenimiento Preventivo", monto: 485000, color: "#6ab04a" },
  { categoria: "Reparaciones", monto: 620000, color: "#f59e0b" },
  { categoria: "Refacciones", monto: 380000, color: "#3b82f6" },
  { categoria: "Mano de Obra", monto: 290000, color: "#8b5cf6" },
  { categoria: "Otros", monto: 125000, color: "#ef4444" },
]

const inventoryMovement = [
  { mes: "Jun", entradas: 145, salidas: 132 },
  { mes: "Jul", entradas: 158, salidas: 149 },
  { mes: "Ago", entradas: 142, salidas: 138 },
  { mes: "Sep", entradas: 167, salidas: 155 },
  { mes: "Oct", entradas: 153, salidas: 147 },
]

export default function CostsPage() {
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
                <h1 className="text-3xl font-bold text-foreground">Costos e Inventario</h1>
                <p className="text-muted-foreground mt-1">
                  Reportes financieros y control de inventario de refacciones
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
            <Tabs defaultValue="costs" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
                <TabsTrigger value="costs">Costos de Servicio</TabsTrigger>
                <TabsTrigger value="inventory">Inventario</TabsTrigger>
                <TabsTrigger value="analysis">Análisis Financiero</TabsTrigger>
              </TabsList>

              {/* Costos de Servicio */}
              <TabsContent value="costs" className="space-y-6">
                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Costo Total Mes</CardTitle>
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">$273,047</div>
                      <p className="text-xs text-muted-foreground">Octubre 2024</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">vs Presupuesto</CardTitle>
                      <TrendingUp className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">+9.2%</div>
                      <p className="text-xs text-warning">$23,047 sobre presupuesto</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Facturas Pendientes</CardTitle>
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">$49,200</div>
                      <p className="text-xs text-destructive">8 facturas</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Costo Promedio</CardTitle>
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">$18,203</div>
                      <p className="text-xs text-muted-foreground">Por servicio</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Costs Table */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Costos de Servicio y Facturación</CardTitle>
                        <CardDescription>Conciliación de cotizaciones, facturas y pagos</CardDescription>
                      </div>
                      <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Buscar servicios..."
                          className="pl-8 pr-4 py-2 border rounded-md text-sm"
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Unidad</TableHead>
                          <TableHead>Servicio</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Proveedor</TableHead>
                          <TableHead className="text-right">Cotización</TableHead>
                          <TableHead className="text-right">Factura</TableHead>
                          <TableHead className="text-right">Pagado</TableHead>
                          <TableHead>Estado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {costsByService.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-mono text-sm">{item.id}</TableCell>
                            <TableCell className="font-medium">{item.unidad}</TableCell>
                            <TableCell>{item.servicio}</TableCell>
                            <TableCell>{item.fecha}</TableCell>
                            <TableCell>{item.proveedor}</TableCell>
                            <TableCell className="text-right">${item.cotizacion.toLocaleString()}</TableCell>
                            <TableCell className="text-right">
                              {item.factura > 0 ? (
                                <span className={item.factura > item.cotizacion ? "text-warning" : ""}>
                                  ${item.factura.toLocaleString()}
                                </span>
                              ) : (
                                "-"
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              {item.pagado > 0 ? `$${item.pagado.toLocaleString()}` : "-"}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  item.estado === "Pagado"
                                    ? "default"
                                    : item.estado === "Facturado"
                                      ? "secondary"
                                      : item.estado === "Pendiente"
                                        ? "destructive"
                                        : "outline"
                                }
                              >
                                {item.estado}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Cost Trends */}
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Tendencia de Costos</CardTitle>
                      <CardDescription>Comparación mensual vs presupuesto</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={costTrends}>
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
                          <Area
                            type="monotone"
                            dataKey="presupuesto"
                            stroke="#94a3b8"
                            fill="#94a3b8"
                            fillOpacity={0.3}
                            name="Presupuesto"
                          />
                          <Area
                            type="monotone"
                            dataKey="costo"
                            stroke="#6ab04a"
                            fill="#6ab04a"
                            fillOpacity={0.6}
                            name="Costo Real"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Distribución de Costos</CardTitle>
                      <CardDescription>Por categoría de servicio</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={costsByCategory}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ categoria, monto }) => `${categoria}: $${(monto / 1000).toFixed(0)}k`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="monto"
                          >
                            {costsByCategory.map((entry, index) => (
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

              {/* Inventario */}
              <TabsContent value="inventory" className="space-y-6">
                {/* Inventory Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Artículos</CardTitle>
                      <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">212</div>
                      <p className="text-xs text-muted-foreground">En inventario</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">$428,450</div>
                      <p className="text-xs text-muted-foreground">Inventario actual</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">8</div>
                      <p className="text-xs text-warning">Requieren reorden</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Rotación Promedio</CardTitle>
                      <TrendingUp className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">4.2x</div>
                      <p className="text-xs text-success">Por año</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Inventory Table */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Inventario de Refacciones</CardTitle>
                        <CardDescription>Control de stock y alertas de reabastecimiento</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Buscar refacciones..."
                            className="pl-8 pr-4 py-2 border rounded-md text-sm"
                          />
                        </div>
                        <Button size="sm" variant="outline">
                          Agregar
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Código</TableHead>
                          <TableHead>Descripción</TableHead>
                          <TableHead>Categoría</TableHead>
                          <TableHead className="text-center">Stock</TableHead>
                          <TableHead className="text-center">Mínimo</TableHead>
                          <TableHead className="text-right">Precio Unit.</TableHead>
                          <TableHead>Rotación</TableHead>
                          <TableHead>Estado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {inventoryItems.map((item) => (
                          <TableRow key={item.codigo}>
                            <TableCell className="font-mono text-sm">{item.codigo}</TableCell>
                            <TableCell className="font-medium">{item.descripcion}</TableCell>
                            <TableCell>{item.categoria}</TableCell>
                            <TableCell className="text-center font-medium">{item.stock}</TableCell>
                            <TableCell className="text-center text-muted-foreground">{item.minimo}</TableCell>
                            <TableCell className="text-right">${item.precio.toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  item.rotacion === "Alta"
                                    ? "default"
                                    : item.rotacion === "Media"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {item.rotacion}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  item.estado === "Normal"
                                    ? "default"
                                    : item.estado === "Bajo"
                                      ? "secondary"
                                      : "destructive"
                                }
                              >
                                {item.estado === "Normal" && <CheckCircle className="h-3 w-3 mr-1" />}
                                {item.estado === "Bajo" && <AlertTriangle className="h-3 w-3 mr-1" />}
                                {item.estado === "Crítico" && <AlertTriangle className="h-3 w-3 mr-1" />}
                                {item.estado}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Inventory Movement */}
                <Card>
                  <CardHeader>
                    <CardTitle>Movimiento de Inventario</CardTitle>
                    <CardDescription>Entradas y salidas mensuales</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={inventoryMovement}>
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
                        <Bar dataKey="entradas" fill="#6ab04a" name="Entradas" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="salidas" fill="#f59e0b" name="Salidas" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Análisis Financiero */}
              <TabsContent value="analysis" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Resumen Financiero</CardTitle>
                      <CardDescription>Indicadores clave del periodo</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="text-sm font-medium">Costo Total Acumulado</p>
                            <p className="text-xs text-muted-foreground">Últimos 6 meses</p>
                          </div>
                          <p className="text-2xl font-bold">$1,307,000</p>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="text-sm font-medium">Desviación Presupuestal</p>
                            <p className="text-xs text-muted-foreground">vs Plan anual</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-warning">+7.8%</p>
                            <p className="text-xs text-muted-foreground">$117,000</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="text-sm font-medium">Costo por Unidad</p>
                            <p className="text-xs text-muted-foreground">Promedio mensual</p>
                          </div>
                          <p className="text-2xl font-bold">$1,517</p>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="text-sm font-medium">Eficiencia Operativa</p>
                            <p className="text-xs text-muted-foreground">Preventivo vs Correctivo</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-success">62.8%</p>
                            <p className="text-xs text-muted-foreground">Preventivo</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recomendaciones</CardTitle>
                      <CardDescription>Oportunidades de optimización</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-3 border-l-4 border-success bg-muted rounded">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Optimizar inventario</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                8 artículos con stock bajo. Reordenar para evitar paros operativos.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border-l-4 border-warning bg-muted rounded">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Revisar presupuesto</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Costos 7.8% sobre presupuesto. Considerar ajuste o renegociación con proveedores.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border-l-4 border-primary bg-muted rounded">
                          <div className="flex items-start gap-2">
                            <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Aumentar preventivos</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Incrementar mantenimiento preventivo puede reducir costos correctivos en 15-20%.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border-l-4 border-info bg-muted rounded">
                          <div className="flex items-start gap-2">
                            <DollarSign className="h-5 w-5 text-info mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Consolidar proveedores</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Negociar descuentos por volumen con los 3 proveedores principales.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
