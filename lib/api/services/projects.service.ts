// Servicio de API para Proyectos y Clientes

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { Customer, Expediente, ApiResponse, FilterParams } from "@/types"

export const projectsService = {
  // Obtener todos los clientes con sus expedientes
  async getCustomers(): Promise<ApiResponse<Customer[]>> {
    return api.get<Customer[]>(API_CONFIG.ENDPOINTS.CUSTOMERS.LIST)
  },

  // Obtener un cliente específico
  async getCustomer(customerId: string): Promise<ApiResponse<Customer>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.CUSTOMERS.DETAIL, { id: customerId })
    return api.get<Customer>(url)
  },

  // Crear un nuevo cliente
  async createCustomer(data: Partial<Customer>): Promise<ApiResponse<Customer>> {
    return api.post<Customer>(API_CONFIG.ENDPOINTS.CUSTOMERS.CREATE, data)
  },

  // Actualizar un cliente
  async updateCustomer(customerId: string, data: Partial<Customer>): Promise<ApiResponse<Customer>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.CUSTOMERS.UPDATE, { id: customerId })
    return api.put<Customer>(url, data)
  },

  // Obtener todos los proyectos/expedientes
  async getProjects(filters?: FilterParams): Promise<ApiResponse<Expediente[]>> {
    const queryString = buildQueryString(filters)
    return api.get<Expediente[]>(`${API_CONFIG.ENDPOINTS.PROJECTS.LIST}${queryString}`)
  },

  // Obtener un proyecto específico
  async getProject(projectId: string): Promise<ApiResponse<Expediente>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.PROJECTS.DETAIL, { id: projectId })
    return api.get<Expediente>(url)
  },

  // Obtener proyectos de un cliente
  async getProjectsByCustomer(customerId: string): Promise<ApiResponse<Expediente[]>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.PROJECTS.BY_CUSTOMER, { customerId })
    return api.get<Expediente[]>(url)
  },

  // Crear un nuevo proyecto
  async createProject(data: Partial<Expediente>): Promise<ApiResponse<Expediente>> {
    return api.post<Expediente>(API_CONFIG.ENDPOINTS.PROJECTS.CREATE, data)
  },

  // Actualizar un proyecto
  async updateProject(projectId: string, data: Partial<Expediente>): Promise<ApiResponse<Expediente>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.PROJECTS.UPDATE, { id: projectId })
    return api.put<Expediente>(url, data)
  },

  // Eliminar un proyecto
  async deleteProject(projectId: string): Promise<ApiResponse<void>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.PROJECTS.DELETE, { id: projectId })
    return api.delete<void>(url)
  },
}
