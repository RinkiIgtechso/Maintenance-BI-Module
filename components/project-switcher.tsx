"use client"

import { useState } from "react"
import { useProject } from "@/lib/project-context"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ChevronDown, FileText, MapPin, Calendar, Users } from "lucide-react"

export function ProjectSwitcher() {
  const { selectedProject, setSelectedProject, allProjects } = useProject()
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProjects = allProjects.filter((project) => {
    const query = searchQuery.toLowerCase()
    const customer = project.customer?.toLowerCase() || ""
    const code = (project.code || project.expediente_code || "").toLowerCase()
    const contrato = (project.contrato || project.contracts?.[0]?.contract_code || "").toLowerCase()
    const region = project.region?.toLowerCase() || ""

    return customer.includes(query) || code.includes(query) || contrato.includes(query) || region.includes(query)
  })

  const handleSelectProject = (project: any) => {
    setSelectedProject(project)
    setOpen(false)
    setSearchQuery("")
  }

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

  if (!selectedProject) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-between bg-white hover:bg-gray-50 border-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary text-white font-bold">
              {selectedProject.customer?.charAt(0) || "?"}
            </div>
            <div className="text-left">
              <div className="font-semibold text-sm">{selectedProject.customer || "Sin nombre"}</div>
              <div className="text-xs text-muted-foreground">
                {selectedProject.code || selectedProject.expediente_code || "N/A"}
              </div>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Seleccionar Proyecto</DialogTitle>
        </DialogHeader>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente, expediente, contrato o región..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="space-y-2">
          {filteredProjects.map((project) => (
            <button
              key={project.code || project.expediente_code || Math.random()}
              onClick={() => handleSelectProject(project)}
              className={`w-full p-4 rounded-lg border-2 text-left transition-all hover:border-primary ${
                selectedProject?.code === project.code || selectedProject?.expediente_code === project.expediente_code
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary text-white font-bold text-lg">
                    {project.customer?.charAt(0) || "?"}
                  </div>
                  <div>
                    <div className="font-semibold text-base">{project.customer || "Sin nombre"}</div>
                    <div className="text-sm text-muted-foreground">
                      {project.code || project.expediente_code || "N/A"}
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(project.status || "Activo")}>{project.status || "Activo"}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>{project.contrato || project.contracts?.[0]?.contract_code || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{project.region || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>{getServiceIcon(project.type || project.service_type)}</span>
                  <span>{project.type || project.service_type || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{project.units || project.total_units || 0} unidades</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>
                  {project.start_date || "N/A"} - {project.end_date || "N/A"}
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">No se encontraron proyectos</div>
        )}
      </DialogContent>
    </Dialog>
  )
}
