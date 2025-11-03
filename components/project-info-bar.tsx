"use client"

import { useProject } from "@/lib/project-context"
import { Badge } from "@/components/ui/badge"
import { Building2, FileText, MapPin, Calendar, Users } from "lucide-react"

export function ProjectInfoBar() {
  const { selectedProject } = useProject()

  if (!selectedProject) return null

  const getServiceIcon = (type: string | undefined) => {
    if (!type) return "💼"
    if (type.includes("Full Service")) return "🔧"
    if (type.includes("Arrendamiento Puro")) return "🚗"
    return "💼"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-500"
      case "En revisión":
        return "bg-yellow-500"
      case "Cerrado":
        return "bg-gray-500"
      default:
        return "bg-blue-500"
    }
  }

  const expedienteCode = selectedProject.expediente_code || selectedProject.code || "N/A"
  const contratoCode = selectedProject.contracts?.[0]?.contract_code || selectedProject.contrato || "N/A"
  const serviceType = selectedProject.service_type || selectedProject.type || "N/A"

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Cliente:</span>
            <span className="text-sm font-semibold text-primary">{selectedProject.customer}</span>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Expediente:</span>
            <span className="text-sm font-semibold">{expedienteCode}</span>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Contrato:</span>
            <span className="text-sm font-semibold">{contratoCode}</span>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Región:</span>
            <span className="text-sm font-semibold">{selectedProject.region}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getServiceIcon(serviceType)}</span>
            <span className="text-sm text-muted-foreground">{serviceType}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-semibold">{selectedProject.units}</span>
            <span className="text-sm text-muted-foreground">unidades</span>
          </div>

          <Badge className={getStatusColor(selectedProject.status)}>{selectedProject.status}</Badge>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
        <Calendar className="h-3 w-3" />
        <span>
          Vigencia: {selectedProject.start_date} - {selectedProject.end_date}
        </span>
      </div>
    </div>
  )
}
