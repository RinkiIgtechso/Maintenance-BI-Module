// Servicio de API para Mantenimiento e Incidentes

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { MaintenanceRecord, Incident, ApiResponse, PaginatedResponse, SearchParams } from "@/types"

export const maintenanceService = {
  // Obtener todos los registros de mantenimiento
  async getMaintenanceRecords(params?: SearchParams): Promise<PaginatedResponse<MaintenanceRecord>> {
    const queryString = buildQueryString(params)
    return api.get<MaintenanceRecord[]>(`${API_CONFIG.ENDPOINTS.MAINTENANCE.LIST}${queryString}`) as Promise<
      PaginatedResponse<MaintenanceRecord>
    >
  },

  // Obtener un registro de mantenimiento específico
  async getMaintenanceRecord(recordId: string): Promise<ApiResponse<MaintenanceRecord>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.MAINTENANCE.DETAIL, { id: recordId })
    return api.get<MaintenanceRecord>(url)
  },

  // Obtener mantenimientos de una unidad
  async getMaintenanceByUnit(unitId: string): Promise<ApiResponse<MaintenanceRecord[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.MAINTENANCE.BY_UNIT, { unitId })
    return api.get<MaintenanceRecord[]>(url)
  },

  // Obtener mantenimientos de un proyecto
  async getMaintenanceByProject(projectId: string): Promise<ApiResponse<MaintenanceRecord[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.MAINTENANCE.BY_PROJECT, { projectId })
    return api.get<MaintenanceRecord[]>(url)
  },

  // Obtener historial de mantenimiento
  async getMaintenanceHistory(filters?: any): Promise<ApiResponse<MaintenanceRecord[]>> {
    const queryString = buildQueryString(filters)
    return api.get<MaintenanceRecord[]>(`${API_CONFIG.ENDPOINTS.MAINTENANCE.HISTORY}${queryString}`)
  },

  // Crear un nuevo registro de mantenimiento
  async createMaintenance(data: Partial<MaintenanceRecord>): Promise<ApiResponse<MaintenanceRecord>> {
    return api.post<MaintenanceRecord>(API_CONFIG.ENDPOINTS.MAINTENANCE.CREATE, data)
  },

  // Actualizar un registro de mantenimiento
  async updateMaintenance(recordId: string, data: Partial<MaintenanceRecord>): Promise<ApiResponse<MaintenanceRecord>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.MAINTENANCE.UPDATE, { id: recordId })
    return api.put<MaintenanceRecord>(url, data)
  },

  // Eliminar un registro de mantenimiento
  async deleteMaintenance(recordId: string): Promise<ApiResponse<void>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.MAINTENANCE.DELETE, { id: recordId })
    return api.delete<void>(url)
  },

  // INCIDENTES

  // Obtener todos los incidentes
  async getIncidents(params?: SearchParams): Promise<PaginatedResponse<Incident>> {
    const queryString = buildQueryString(params)
    return api.get<Incident[]>(`${API_CONFIG.ENDPOINTS.INCIDENTS.LIST}${queryString}`) as Promise<
      PaginatedResponse<Incident>
    >
  },

  // Obtener un incidente específico
  async getIncident(incidentId: string): Promise<ApiResponse<Incident>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INCIDENTS.DETAIL, { id: incidentId })
    return api.get<Incident>(url)
  },

  // Obtener incidentes de un proyecto
  async getIncidentsByProject(projectId: string): Promise<ApiResponse<Incident[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INCIDENTS.BY_PROJECT, { projectId })
    return api.get<Incident[]>(url)
  },

  // Crear un nuevo incidente
  async createIncident(data: Partial<Incident>): Promise<ApiResponse<Incident>> {
    return api.post<Incident>(API_CONFIG.ENDPOINTS.INCIDENTS.CREATE, data)
  },

  // Actualizar un incidente
  async updateIncident(incidentId: string, data: Partial<Incident>): Promise<ApiResponse<Incident>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INCIDENTS.UPDATE, { id: incidentId })
    return api.put<Incident>(url, data)
  },

  // Resolver un incidente
  async resolveIncident(incidentId: string, resolution: string): Promise<ApiResponse<Incident>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INCIDENTS.RESOLVE, { id: incidentId })
    return api.post<Incident>(url, { resolution })
  },
}
