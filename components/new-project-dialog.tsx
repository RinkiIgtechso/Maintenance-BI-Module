"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useProject } from "@/lib/project-context"
import { Building2, FileText, FileCheck, MapPin, Truck, Calendar } from "lucide-react"

interface NewProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewProjectDialog({ open, onOpenChange }: NewProjectDialogProps) {
  const { addProject } = useProject()
  const [formData, setFormData] = useState({
    customer: "",
    expediente_code: "",
    contract_code: "",
    service_type: "Full Service",
    region: "",
    units: "",
    start_date: "",
    end_date: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create new project object
    const newProject = {
      customer: formData.customer,
      expediente_code: formData.expediente_code,
      code: formData.expediente_code,
      type: formData.service_type,
      service_type: formData.service_type,
      region: formData.region,
      units: Number.parseInt(formData.units) || 0,
      status: "Activo",
      availability: 95,
      start_date: formData.start_date,
      end_date: formData.end_date,
      costs: {
        total: 0,
        average: 0,
        forecast: 0,
        monthly: [],
      },
      contracts: [
        {
          contract_code: formData.contract_code,
          summary: {
            revenue: 0,
            costs: { total: 0, average: 0 },
            margin: 0,
          },
        },
      ],
      top_providers: [],
      incidents: [],
      sla: { met: 95, breached: 5 },
      audit: {
        completion_rate: 100,
        pending_docs: 0,
        violations: 0,
        stages: [],
      },
      inventory: [],
    }

    addProject(newProject)
    onOpenChange(false)

    // Reset form
    setFormData({
      customer: "",
      expediente_code: "",
      contract_code: "",
      service_type: "Full Service",
      region: "",
      units: "",
      start_date: "",
      end_date: "",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nuevo Proyecto de Arrendamiento</DialogTitle>
          <DialogDescription>Complete la información del nuevo expediente y contrato</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customer" className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                Cliente
              </Label>
              <Input
                id="customer"
                placeholder="Ej: Coca-Cola Norte"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expediente_code" className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Código de Expediente
              </Label>
              <Input
                id="expediente_code"
                placeholder="Ej: EXP-2025-001"
                value={formData.expediente_code}
                onChange={(e) => setFormData({ ...formData, expediente_code: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contract_code" className="flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-primary" />
                Código de Contrato
              </Label>
              <Input
                id="contract_code"
                placeholder="Ej: CONT-2025-001"
                value={formData.contract_code}
                onChange={(e) => setFormData({ ...formData, contract_code: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="service_type" className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Tipo de Servicio
              </Label>
              <select
                id="service_type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={formData.service_type}
                onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                required
              >
                <option value="Full Service">Full Service</option>
                <option value="Arrendamiento Puro">Arrendamiento Puro</option>
                <option value="Mantenimiento">Mantenimiento</option>
                <option value="Renting">Renting</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="region" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Región
              </Label>
              <Input
                id="region"
                placeholder="Ej: Norte"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="units" className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Número de Unidades
              </Label>
              <Input
                id="units"
                type="number"
                placeholder="Ej: 50"
                value={formData.units}
                onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                required
                min="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="start_date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Fecha de Inicio
              </Label>
              <Input
                id="start_date"
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end_date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Fecha de Fin
              </Label>
              <Input
                id="end_date"
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Crear Proyecto
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
