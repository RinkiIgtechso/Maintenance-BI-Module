// Servicio de API para Unidades y Flota

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { Unit, ApiResponse, PaginatedResponse, SearchParams } from "@/types"

export const unitsService = {
  // Obtener todas las unidades
  async getUnits(params?: SearchParams): Promise<PaginatedResponse<Unit>> {
    const queryString = buildQueryString(params)
    return api.get<Unit[]>(`${API_CONFIG.ENDPOINTS.UNITS.LIST}${queryString}`) as Promise<PaginatedResponse<Unit>>
  },

  // Obtener una unidad específica
  async getUnit(unitId: string): Promise<ApiResponse<Unit>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.UNITS.DETAIL, { id: unitId })
    return api.get<Unit>(url)
  },

  // Obtener unidades de un proyecto
  async getUnitsByProject(projectId: string): Promise<ApiResponse<Unit[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.UNITS.BY_PROJECT, { projectId })
    return api.get<Unit[]>(url)
  },

  // Crear una nueva unidad
  async createUnit(data: Partial<Unit>): Promise<ApiResponse<Unit>> {
    return api.post<Unit>(API_CONFIG.ENDPOINTS.UNITS.CREATE, data)
  },

  // Actualizar una unidad
  async updateUnit(unitId: string, data: Partial<Unit>): Promise<ApiResponse<Unit>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.UNITS.UPDATE, { id: unitId })
    return api.put<Unit>(url, data)
  },

  // Actualizar el estado de una unidad
  async updateUnitStatus(unitId: string, status: string): Promise<ApiResponse<Unit>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.UNITS.STATUS, { id: unitId })
    return api.patch<Unit>(url, { status })
  },

  // Eliminar una unidad
  async deleteUnit(unitId: string): Promise<ApiResponse<void>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.UNITS.DELETE, { id: unitId })
    return api.delete<void>(url)
  },
}
