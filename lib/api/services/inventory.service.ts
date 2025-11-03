// Servicio de API para Inventario

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { InventoryPart, InventoryMovement, ApiResponse, PaginatedResponse, SearchParams } from "@/types"

export const inventoryService = {
  // Obtener todas las partes del inventario
  async getInventoryParts(params?: SearchParams): Promise<PaginatedResponse<InventoryPart>> {
    const queryString = buildQueryString(params)
    return api.get<InventoryPart[]>(`${API_CONFIG.ENDPOINTS.INVENTORY.LIST}${queryString}`) as Promise<
      PaginatedResponse<InventoryPart>
    >
  },

  // Obtener una parte específica
  async getInventoryPart(partId: string): Promise<ApiResponse<InventoryPart>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVENTORY.DETAIL, { id: partId })
    return api.get<InventoryPart>(url)
  },

  // Obtener partes con stock bajo
  async getLowStockParts(): Promise<ApiResponse<InventoryPart[]>> {
    return api.get<InventoryPart[]>(API_CONFIG.ENDPOINTS.INVENTORY.LOW_STOCK)
  },

  // Obtener inventario de un proyecto
  async getInventoryByProject(projectId: string): Promise<ApiResponse<InventoryPart[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVENTORY.BY_PROJECT, { projectId })
    return api.get<InventoryPart[]>(url)
  },

  // Obtener movimientos de inventario
  async getInventoryMovements(filters?: any): Promise<ApiResponse<InventoryMovement[]>> {
    const queryString = buildQueryString(filters)
    return api.get<InventoryMovement[]>(`${API_CONFIG.ENDPOINTS.INVENTORY.MOVEMENTS}${queryString}`)
  },

  // Crear una nueva parte
  async createInventoryPart(data: Partial<InventoryPart>): Promise<ApiResponse<InventoryPart>> {
    return api.post<InventoryPart>(API_CONFIG.ENDPOINTS.INVENTORY.CREATE, data)
  },

  // Actualizar una parte
  async updateInventoryPart(partId: string, data: Partial<InventoryPart>): Promise<ApiResponse<InventoryPart>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVENTORY.UPDATE, { id: partId })
    return api.put<InventoryPart>(url, data)
  },

  // Eliminar una parte
  async deleteInventoryPart(partId: string): Promise<ApiResponse<void>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVENTORY.DELETE, { id: partId })
    return api.delete<void>(url)
  },
}
