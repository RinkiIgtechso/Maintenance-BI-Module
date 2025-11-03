// Servicio de API para Proveedores

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { Vendor, VendorPerformance, ApiResponse, PaginatedResponse, SearchParams } from "@/types"

export const vendorsService = {
  // Obtener todos los proveedores
  async getVendors(params?: SearchParams): Promise<PaginatedResponse<Vendor>> {
    const queryString = buildQueryString(params)
    return api.get<Vendor[]>(`${API_CONFIG.ENDPOINTS.VENDORS.LIST}${queryString}`) as Promise<PaginatedResponse<Vendor>>
  },

  // Obtener un proveedor específico
  async getVendor(vendorId: string): Promise<ApiResponse<Vendor>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.VENDORS.DETAIL, { id: vendorId })
    return api.get<Vendor>(url)
  },

  // Obtener desempeño de un proveedor
  async getVendorPerformance(vendorId: string): Promise<ApiResponse<VendorPerformance>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.VENDORS.PERFORMANCE, { id: vendorId })
    return api.get<VendorPerformance>(url)
  },

  // Obtener top proveedores
  async getTopPerformers(limit?: number): Promise<ApiResponse<VendorPerformance[]>> {
    const queryString = buildQueryString({ limit })
    return api.get<VendorPerformance[]>(`${API_CONFIG.ENDPOINTS.VENDORS.TOP_PERFORMERS}${queryString}`)
  },

  // Crear un nuevo proveedor
  async createVendor(data: Partial<Vendor>): Promise<ApiResponse<Vendor>> {
    return api.post<Vendor>(API_CONFIG.ENDPOINTS.VENDORS.CREATE, data)
  },

  // Actualizar un proveedor
  async updateVendor(vendorId: string, data: Partial<Vendor>): Promise<ApiResponse<Vendor>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.VENDORS.UPDATE, { id: vendorId })
    return api.put<Vendor>(url, data)
  },

  // Eliminar un proveedor
  async deleteVendor(vendorId: string): Promise<ApiResponse<void>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.VENDORS.DELETE, { id: vendorId })
    return api.delete<void>(url)
  },
}
