// Servicio de API para Costos y Finanzas

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { CostData, Invoice, ApiResponse, PaginatedResponse, SearchParams } from "@/types"

export const costsService = {
  // Obtener resumen de costos
  async getCostsSummary(filters?: any): Promise<ApiResponse<CostData>> {
    const queryString = buildQueryString(filters)
    return api.get<CostData>(`${API_CONFIG.ENDPOINTS.COSTS.SUMMARY}${queryString}`)
  },

  // Obtener costos de un proyecto
  async getCostsByProject(projectId: string): Promise<ApiResponse<CostData>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.COSTS.BY_PROJECT, { projectId })
    return api.get<CostData>(url)
  },

  // Obtener costos por categoría
  async getCostsByCategory(filters?: any): Promise<ApiResponse<any>> {
    const queryString = buildQueryString(filters)
    return api.get<any>(`${API_CONFIG.ENDPOINTS.COSTS.BY_CATEGORY}${queryString}`)
  },

  // Obtener costos por proveedor
  async getCostsByVendor(filters?: any): Promise<ApiResponse<any>> {
    const queryString = buildQueryString(filters)
    return api.get<any>(`${API_CONFIG.ENDPOINTS.COSTS.BY_VENDOR}${queryString}`)
  },

  // Obtener tendencias de costos
  async getCostTrends(filters?: any): Promise<ApiResponse<any>> {
    const queryString = buildQueryString(filters)
    return api.get<any>(`${API_CONFIG.ENDPOINTS.COSTS.TRENDS}${queryString}`)
  },

  // FACTURAS

  // Obtener todas las facturas
  async getInvoices(params?: SearchParams): Promise<PaginatedResponse<Invoice>> {
    const queryString = buildQueryString(params)
    return api.get<Invoice[]>(`${API_CONFIG.ENDPOINTS.INVOICES.LIST}${queryString}`) as Promise<
      PaginatedResponse<Invoice>
    >
  },

  // Obtener una factura específica
  async getInvoice(invoiceId: string): Promise<ApiResponse<Invoice>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVOICES.DETAIL, { id: invoiceId })
    return api.get<Invoice>(url)
  },

  // Obtener facturas de un proyecto
  async getInvoicesByProject(projectId: string): Promise<ApiResponse<Invoice[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVOICES.BY_PROJECT, { projectId })
    return api.get<Invoice[]>(url)
  },

  // Crear una nueva factura
  async createInvoice(data: Partial<Invoice>): Promise<ApiResponse<Invoice>> {
    return api.post<Invoice>(API_CONFIG.ENDPOINTS.INVOICES.CREATE, data)
  },

  // Actualizar una factura
  async updateInvoice(invoiceId: string, data: Partial<Invoice>): Promise<ApiResponse<Invoice>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVOICES.UPDATE, { id: invoiceId })
    return api.put<Invoice>(url, data)
  },

  // Aprobar una factura
  async approveInvoice(invoiceId: string): Promise<ApiResponse<Invoice>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVOICES.APPROVE, { id: invoiceId })
    return api.post<Invoice>(url)
  },

  // Pagar una factura
  async payInvoice(invoiceId: string, paymentData: any): Promise<ApiResponse<Invoice>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.INVOICES.PAY, { id: invoiceId })
    return api.post<Invoice>(url, paymentData)
  },
}
