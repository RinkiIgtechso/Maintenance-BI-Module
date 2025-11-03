"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Package, Search, AlertTriangle, TrendingUp, Download, Plus } from "lucide-react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const stockData = [
  {
    id: "REF-001",
    nombre: "Filtro de aceite",
    categoria: "Filtros",
    stock: 45,
    minimo: 20,
    costo: 250,
    proveedor: "AutoPartes SA",
    estado: "normal",
  },
  {
    id: "REF-002",
    nombre: "Pastillas de freno",
    categoria: "Frenos",
    stock: 12,
    minimo: 15,
    costo: 850,
    proveedor: "Frenos Express",
    estado: "bajo",
  },
  {
    id: "REF-003",
    nombre: "Batería 12V",
    categoria: "Eléctrico",
    stock: 8,
    minimo: 10,
    costo: 1200,
    proveedor: "Energía Total",
    estado: "bajo",
  },
  {
    id: "REF-004",
    nombre: "Aceite sintético 5W-30",
    categoria: "Lubricantes",
    stock: 120,
    minimo: 50,
    costo: 180,
    proveedor: "Lubricantes Pro",
    estado: "normal",
  },
  {
    id: "REF-005",
    nombre: "Llanta 225/65R17",
    categoria: "Llantas",
    stock: 24,
    minimo: 20,
    costo: 2500,
    proveedor: "Llantas del Norte",
    estado: "normal",
  },
  {
    id: "REF-006",
    nombre: "Amortiguador delantero",
    categoria: "Suspensión",
    stock: 5,
    minimo: 8,
    costo: 1800,
    proveedor: "Suspensiones MX",
    estado: "crítico",
  },
  {
    id: "REF-007",
    nombre: "Filtro de aire",
    categoria: "Filtros",
    stock: 65,
    minimo: 30,
    costo: 180,
    proveedor: "AutoPartes SA",
    estado: "normal",
  },
  {
    id: "REF-008",
    nombre: "Refrigerante",
    categoria: "Lubricantes",
    stock: 88,
    minimo: 40,
    costo: 120,
    proveedor: "Lubricantes Pro",
    estado: "normal",
  },
]

const movimientosData = [
  { fecha: "2024-11-20", tipo: "Entrada", articulo: "Filtro de aceite", cantidad: 50, responsable: "Juan Pérez" },
  { fecha: "2024-11-19", tipo: "Salida", articulo: "Pastillas de freno", cantidad: 8, responsable: "María López" },
  { fecha: "2024-11-18", tipo: "Entrada", articulo: "Aceite sintético", cantidad: 100, responsable: "Juan Pérez" },
  { fecha: "2024-11-17", tipo: "Salida", articulo: "Batería 12V", cantidad: 3, responsable: "Carlos Ruiz" },
  { fecha: "2024-11-16", tipo: "Entrada", articulo: "Llanta 225/65R17", cantidad: 16, responsable: "Juan Pérez" },
]

const rotacionData = [
  { categoria: "Filtros", rotacion: 85, valor: 85 },
  { categoria: "Frenos", rotacion: 72, valor: 72 },
  { categoria: "Lubricantes", rotacion: 90, valor: 90 },
  { categoria: "Llantas", rotacion: 65, valor: 65 },
  { categoria: "Eléctrico", rotacion: 58, valor: 58 },
  { categoria: "Suspensión", rotacion: 45, valor: 45 },
]

const valorInventarioData = [
  { name: "Filtros", value: 28500 },
  { name: "Frenos", value: 45200 },
  { name: "Lubricantes", value: 35600 },
  { name: "Llantas", value: 60000 },
  { name: "Eléctrico", value: 38400 },
  { name: "Suspensión", value: 27800 },
]

const COLORS = ["#6AB04A", "#4A9B8E", "#8BC34A", "#2E7D6E", "#9CCC65", "#26695C"]

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredStock = stockData.filter(
    (item) =>
      item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.categoria.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const stockBajo = stockData.filter((item) => item.estado === "bajo" || item.estado === "crítico").length
  const valorTotal = stockData.reduce((acc, item) => acc + item.stock * item.costo, 0)
  const totalArticulos = stockData.reduce((acc, item) => acc + item.stock, 0)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Inventario de Refacciones</h1>
            <p className="text-muted-foreground">Gestión y control de partes y suministros</p>
          </div>

          {/* KPI Cards */}
          <div className="mb-6 grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${(valorTotal / 1000).toFixed(0)}K</div>
                <p className="text-xs text-muted-foreground">Inventario actual</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Artículos</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalArticulos}</div>
                <p className="text-xs text-muted-foreground">{stockData.length} SKUs diferentes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
                <AlertTriangle className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-warning">{stockBajo}</div>
                <p className="text-xs text-muted-foreground">Requieren reorden</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rotación Promedio</CardTitle>
                <TrendingUp className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">69%</div>
                <p className="text-xs text-muted-foreground">Últimos 30 días</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="stock" className="space-y-4">
            <TabsList>
              <TabsTrigger value="stock">Stock Actual</TabsTrigger>
              <TabsTrigger value="movimientos">Movimientos</TabsTrigger>
              <TabsTrigger value="analisis">Análisis</TabsTrigger>
            </TabsList>

            <TabsContent value="stock" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Inventario Actual</CardTitle>
                      <CardDescription>Control de existencias y alertas de stock</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Exportar
                      </Button>
                      <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Nueva Entrada
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar por nombre, código o categoría..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="max-w-sm"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Código</TableHead>
                        <TableHead>Artículo</TableHead>
                        <TableHead>Categoría</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Mínimo</TableHead>
                        <TableHead>Costo Unit.</TableHead>
                        <TableHead>Proveedor</TableHead>
                        <TableHead>Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStock.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.id}</TableCell>
                          <TableCell>{item.nombre}</TableCell>
                          <TableCell>{item.categoria}</TableCell>
                          <TableCell className="font-semibold">{item.stock}</TableCell>
                          <TableCell className="text-muted-foreground">{item.minimo}</TableCell>
                          <TableCell>${item.costo.toLocaleString()}</TableCell>
                          <TableCell className="text-sm">{item.proveedor}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                item.estado === "crítico"
                                  ? "destructive"
                                  : item.estado === "bajo"
                                    ? "secondary"
                                    : "default"
                              }
                            >
                              {item.estado === "crítico" ? "Crítico" : item.estado === "bajo" ? "Bajo" : "Normal"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="movimientos" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Historial de Movimientos</CardTitle>
                  <CardDescription>Entradas y salidas de inventario</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Artículo</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Responsable</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {movimientosData.map((mov, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{mov.fecha}</TableCell>
                          <TableCell>
                            <Badge variant={mov.tipo === "Entrada" ? "default" : "secondary"}>{mov.tipo}</Badge>
                          </TableCell>
                          <TableCell>{mov.articulo}</TableCell>
                          <TableCell className="font-semibold">{mov.cantidad}</TableCell>
                          <TableCell>{mov.responsable}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analisis" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Rotación por Categoría</CardTitle>
                    <CardDescription>Índice de rotación mensual (%)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={rotacionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="categoria" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="valor" fill="#6AB04A" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Valor por Categoría</CardTitle>
                    <CardDescription>Distribución del valor del inventario</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={valorInventarioData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {valorInventarioData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
