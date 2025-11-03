import { QUICKSIGHT_CONFIG } from "./config"

export interface QuickSightEmbedConfig {
  dashboardId: string
  embedUrl: string
  sessionLifetime?: number
}

export const quicksightService = {
  // Get embed URL for a dashboard
  async getEmbedUrl(dashboardId: string): Promise<string> {
    console.log("[v0] QuickSight service not configured - returning mock URL")
    return `https://quicksight.aws.amazon.com/embed/mock/${dashboardId}`
  },

  // Get all dashboard configurations
  getDashboardConfigs(): Record<string, string> {
    return QUICKSIGHT_CONFIG.dashboardIds
  },

  // Refresh dashboard data
  async refreshDashboard(dashboardId: string): Promise<void> {
    console.log("[v0] QuickSight refresh not configured for dashboard:", dashboardId)
  },
}
