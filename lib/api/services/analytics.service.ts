// Servicio de API para Analítica y BI

import { api } from "../client"
import { API_CONFIG, buildUrl, buildQueryString } from "../config"
import type { PredictiveAnalytics, ApiResponse } from "@/types"

export const analyticsService = {
  // Obtener datos del dashboard
  async getDashboardData(projectId?: string): Promise<ApiResponse<any>> {
    const queryString = buildQueryString({ project_id: projectId })
    return api.get<any>(`${API_CONFIG.ENDPOINTS.ANALYTICS.DASHBOARD}${queryString}`)
  },

  // Obtener analítica predictiva
  async getPredictiveAnalytics(projectId?: string): Promise<ApiResponse<PredictiveAnalytics>> {
    const queryString = buildQueryString({ project_id: projectId })
    return api.get<PredictiveAnalytics>(`${API_CONFIG.ENDPOINTS.ANALYTICS.PREDICTIVE}${queryString}`)
  },

  // Obtener predicciones de fallas
  async getFailurePredictions(filters?: any): Promise<ApiResponse<any>> {
    const queryString = buildQueryString(filters)
    return api.get<any>(`${API_CONFIG.ENDPOINTS.ANALYTICS.FAILURE_PREDICTIONS}${queryString}`)
  },

  // Obtener pronóstico de costos
  async getCostForecast(filters?: any): Promise<ApiResponse<any>> {
    const queryString = buildQueryString(filters)
    return api.get<any>(`${API_CONFIG.ENDPOINTS.ANALYTICS.COST_FORECAST}${queryString}`)
  },

  // Obtener recomendaciones
  async getRecommendations(projectId?: string): Promise<ApiResponse<any>> {
    const queryString = buildQueryString({ project_id: projectId })
    return api.get<any>(`${API_CONFIG.ENDPOINTS.ANALYTICS.RECOMMENDATIONS}${queryString}`)
  },

  // Obtener analítica de un proyecto
  async getProjectAnalytics(projectId: string): Promise<ApiResponse<any>> {
    const url = buildUrl(API_CONFIG.ENDPOINTS.ANALYTICS.BY_PROJECT, { projectId })
    return api.get<any>(url)
  },
}
