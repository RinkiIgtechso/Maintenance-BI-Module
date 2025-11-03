"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  CalendarIcon,
  Clock,
  Wrench,
  AlertCircle,
  CheckCircle,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useProject } from "@/lib/project-context"

const eventosBase = [
  {
    id: 1,
    fecha: "2024-11-24",
    hora: "09:00",
    titulo: "Mantenimiento preventivo - Unidad 145",
    tipo: "preventivo",
    estado: "programado",
    expediente: "EXP-2024-001",
    contrato: "CONT-TF-2024-001",
    unidad: "VIN-TF-145",
  },
  {
    id: 2,
    fecha: "2024-11-24",
    hora: "14:00",
    titulo: "Inspección de frenos - Unidad 089",
    tipo: "inspeccion",
    estado: "programado",
    expediente: "EXP-2024-001",
    contrato: "CONT-TF-2024-001",
    unidad: "VIN-TF-089",
  },
  {
    id: 3,
    fecha: "2024-11-25",
    hora: "10:00",
    titulo: "Cambio de aceite - Unidad 234",
    tipo: "preventivo",
    estado: "programado",
    expediente: "EXP-2024-002",
    contrato: "CONT-LF-2024-001",
    unidad: "VIN-LF-234",
  },
  {
    id: 4,
    fecha: "2024-11-25",
    hora: "15:30",
    titulo: "Reparación de suspensión - Unidad 156",
    tipo: "correctivo",
    estado: "urgente",
    expediente: "EXP-2024-001",
    contrato: "CONT-TF-2024-001",
    unidad: "VIN-TF-156",
  },
  {
    id: 5,
    fecha: "2024-11-26",
    hora: "08:00",
    titulo: "Alineación y balanceo - Unidad 078",
    tipo: "preventivo",
    estado: "programado",
    expediente: "EXP-2024-003",
    contrato: "CONT-CC-2024-001",
    unidad: "VIN-CC-078",
  },
  {
    id: 6,
    fecha: "2024-11-26",
    hora: "11:00",
    titulo: "Revisión eléctrica - Unidad 192",
    tipo: "inspeccion",
    estado: "programado",
    expediente: "EXP-2024-002",
    contrato: "CONT-LF-2024-001",
    unidad: "VIN-LF-192",
  },
  {
    id: 7,
    fecha: "2024-11-27",
    hora: "09:30",
    titulo: "Cambio de llantas - Unidad 203",
    tipo: "preventivo",
    estado: "programado",
    expediente: "EXP-2024-004",
    contrato: "CONT-TR-2024-001",
    unidad: "VIN-TR-203",
  },
  {
    id: 8,
    fecha: "2024-11-27",
    hora: "13:00",
    titulo: "Diagnóstico motor - Unidad 167",
    tipo: "correctivo",
    estado: "urgente",
    expediente: "EXP-2024-001",
    contrato: "CONT-TF-2024-001",
    unidad: "VIN-TF-167",
  },
  {
    id: 9,
    fecha: "2024-11-28",
    hora: "10:00",
    titulo: "Mantenimiento 10,000 km - Unidad 145",
    tipo: "preventivo",
    estado: "programado",
    expediente: "EXP-2024-003",
    contrato: "CONT-CC-2024-001",
    unidad: "VIN-CC-145",
  },
  {
    id: 10,
    fecha: "2024-11-29",
    hora: "14:00",
    titulo: "Inspección general - Unidad 234",
    tipo: "inspeccion",
    estado: "programado",
    expediente: "EXP-2024-002",
    contrato: "CONT-LF-2024-001",
    unidad: "VIN-LF-234",
  },
]

const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
]

export default function CalendarPage() {
  const { selectedProject } = useProject()

  const [fechaActual, setFechaActual] = useState(new Date(2024, 10, 24))
  const [vistaSeleccionada, setVistaSeleccionada] = useState<"mes" | "semana" | "dia">("semana")

  const eventos = selectedProject
    ? eventosBase.filter((e) => e.expediente === selectedProject.expediente_code)
    : eventosBase

  const mesAnterior = () => {
    setFechaActual(new Date(fechaActual.getFullYear(), fechaActual.getMonth() - 1, 1))
  }

  const mesSiguiente = () => {
    setFechaActual(new Date(fechaActual.getFullYear(), fechaActual.getMonth() + 1, 1))
  }

  const getDiasDelMes = () => {
    const año = fechaActual.getFullYear()
    const mes = fechaActual.getMonth()
    const primerDia = new Date(año, mes, 1).getDay()
    const ultimoDia = new Date(año, mes + 1, 0).getDate()

    const dias = []
    for (let i = 0; i < primerDia; i++) {
      dias.push(null)
    }
    for (let i = 1; i <= ultimoDia; i++) {
      dias.push(i)
    }
    return dias
  }

  const getEventosDelDia = (dia: number) => {
    const fecha = `${fechaActual.getFullYear()}-${String(fechaActual.getMonth() + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`
    return eventos.filter((e) => e.fecha === fecha)
  }

  const eventosHoy = eventos.filter((e) => e.fecha === "2024-11-24")
  const eventosProgramados = eventos.filter((e) => e.estado === "programado").length
  const eventosUrgentes = eventos.filter((e) => e.estado === "urgente").length

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Calendario de Mantenimiento</h1>
            <p className="text-muted-foreground">Programación y seguimiento de servicios</p>
            {selectedProject && (
              <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  <span>
                    Expediente: <span className="font-medium text-foreground">{selectedProject.expediente_code}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  <span>
                    Contrato:{" "}
                    <span className="font-medium text-foreground">
                      {selectedProject.contracts?.[0]?.contract_code || "N/A"}
                    </span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* KPI Cards */}
          <div className="mb-6 grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Eventos Hoy</CardTitle>
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventosHoy.length}</div>
                <p className="text-xs text-muted-foreground">Servicios programados</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Esta Semana</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventos.length}</div>
                <p className="text-xs text-muted-foreground">Total de eventos</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Programados</CardTitle>
                <CheckCircle className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{eventosProgramados}</div>
                <p className="text-xs text-muted-foreground">En calendario</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Urgentes</CardTitle>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">{eventosUrgentes}</div>
                <p className="text-xs text-muted-foreground">Requieren atención</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Calendar View */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {meses[fechaActual.getMonth()]} {fechaActual.getFullYear()}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={mesAnterior}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={mesSiguiente}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {diasSemana.map((dia) => (
                    <div key={dia} className="text-center text-sm font-medium text-muted-foreground">
                      {dia}
                    </div>
                  ))}
                  {getDiasDelMes().map((dia, idx) => {
                    const eventosDelDia = dia ? getEventosDelDia(dia) : []
                    const esHoy = dia === 24 && fechaActual.getMonth() === 10
                    return (
                      <div
                        key={idx}
                        className={cn(
                          "min-h-[80px] rounded-lg border p-2",
                          dia ? "bg-card hover:bg-accent cursor-pointer" : "bg-muted/30",
                          esHoy && "border-primary border-2 bg-primary/5",
                        )}
                      >
                        {dia && (
                          <>
                            <div className={cn("text-sm font-medium", esHoy && "text-primary")}>{dia}</div>
                            <div className="mt-1 space-y-1">
                              {eventosDelDia.slice(0, 2).map((evento) => (
                                <div
                                  key={evento.id}
                                  className={cn(
                                    "rounded px-1 py-0.5 text-xs",
                                    evento.tipo === "preventivo" && "bg-success/20 text-success",
                                    evento.tipo === "correctivo" && "bg-destructive/20 text-destructive",
                                    evento.tipo === "inspeccion" && "bg-info/20 text-info",
                                  )}
                                >
                                  {evento.hora}
                                </div>
                              ))}
                              {eventosDelDia.length > 2 && (
                                <div className="text-xs text-muted-foreground">+{eventosDelDia.length - 2} más</div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Events List */}
            <Card>
              <CardHeader>
                <CardTitle>Eventos Próximos</CardTitle>
                <CardDescription>
                  {selectedProject
                    ? `Servicios para ${selectedProject.expediente_code}`
                    : "Servicios programados esta semana"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventos.slice(0, 8).map((evento) => (
                    <div key={evento.id} className="flex gap-3 rounded-lg border p-3">
                      <div className="flex flex-col items-center justify-center rounded-md bg-primary/10 px-3 py-2">
                        <div className="text-xs font-medium text-primary">{evento.fecha.split("-")[2]}</div>
                        <div className="text-xs text-muted-foreground">
                          {meses[Number.parseInt(evento.fecha.split("-")[1]) - 1].slice(0, 3)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium leading-tight">{evento.titulo}</p>
                            <p className="text-xs text-muted-foreground">{evento.hora}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {evento.unidad} • {evento.contrato}
                            </p>
                          </div>
                          <Badge variant={evento.estado === "urgente" ? "destructive" : "default"} className="ml-2">
                            {evento.tipo === "preventivo" && <Wrench className="mr-1 h-3 w-3" />}
                            {evento.tipo === "correctivo" && <AlertCircle className="mr-1 h-3 w-3" />}
                            {evento.tipo === "inspeccion" && <CheckCircle className="mr-1 h-3 w-3" />}
                            {evento.tipo}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                  {eventos.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <CalendarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No hay eventos programados para este proyecto</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
