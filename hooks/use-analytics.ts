// Hooks para analítica y BI

import { analyticsService } from "@/lib/api/services"
import { useApi } from "./use-api"
import type { PredictiveAnalytics } from "@/types"

export function useDashboardData(projectId?: string, immediate = true) {
  return useApi<any>(() => analyticsService.getDashboardData(projectId), { immediate })
}

export function usePredictiveAnalytics(projectId?: string, immediate = true) {
  return useApi<PredictiveAnalytics>(() => analyticsService.getPredictiveAnalytics(projectId), { immediate })
}

export function useFailurePredictions(filters?: any, immediate = true) {
  return useApi<any>(() => analyticsService.getFailurePredictions(filters), { immediate })
}

export function useCostForecast(filters?: any, immediate = true) {
  return useApi<any>(() => analyticsService.getCostForecast(filters), { immediate })
}

export function useRecommendations(projectId?: string, immediate = true) {
  return useApi<any>(() => analyticsService.getRecommendations(projectId), { immediate })
}

export function useProjectAnalytics(projectId: string, immediate = true) {
  return useApi<any>(() => analyticsService.getProjectAnalytics(projectId), { immediate })
}
