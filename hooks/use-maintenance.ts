"use client"

// Hooks para gestión de mantenimiento e incidentes

import { useCallback } from "react"
import { maintenanceService } from "@/lib/api/services"
import { useApi } from "./use-api"
import type { MaintenanceRecord, Incident, SearchParams } from "@/types"

export function useMaintenanceRecords(params?: SearchParams, immediate = true) {
  return useApi(() => maintenanceService.getMaintenanceRecords(params), { immediate })
}

export function useMaintenanceRecord(recordId: string, immediate = true) {
  return useApi<MaintenanceRecord>(() => maintenanceService.getMaintenanceRecord(recordId), { immediate })
}

export function useMaintenanceByUnit(unitId: string, immediate = true) {
  return useApi<MaintenanceRecord[]>(() => maintenanceService.getMaintenanceByUnit(unitId), { immediate })
}

export function useMaintenanceByProject(projectId: string, immediate = true) {
  return useApi<MaintenanceRecord[]>(() => maintenanceService.getMaintenanceByProject(projectId), { immediate })
}

export function useCreateMaintenance() {
  const { execute, loading, error } = useApi<MaintenanceRecord>(maintenanceService.createMaintenance)

  const createMaintenance = useCallback(
    async (data: Partial<MaintenanceRecord>) => {
      await execute(data)
    },
    [execute],
  )

  return { createMaintenance, loading, error }
}

export function useIncidents(params?: SearchParams, immediate = true) {
  return useApi(() => maintenanceService.getIncidents(params), { immediate })
}

export function useIncident(incidentId: string, immediate = true) {
  return useApi<Incident>(() => maintenanceService.getIncident(incidentId), { immediate })
}

export function useIncidentsByProject(projectId: string, immediate = true) {
  return useApi<Incident[]>(() => maintenanceService.getIncidentsByProject(projectId), { immediate })
}

export function useCreateIncident() {
  const { execute, loading, error } = useApi<Incident>(maintenanceService.createIncident)

  const createIncident = useCallback(
    async (data: Partial<Incident>) => {
      await execute(data)
    },
    [execute],
  )

  return { createIncident, loading, error }
}

export function useResolveIncident() {
  const { execute, loading, error } = useApi<Incident>(maintenanceService.resolveIncident)

  const resolveIncident = useCallback(
    async (incidentId: string, resolution: string) => {
      await execute(incidentId, resolution)
    },
    [execute],
  )

  return { resolveIncident, loading, error }
}
