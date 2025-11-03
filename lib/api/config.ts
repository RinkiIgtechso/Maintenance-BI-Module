// Configuración de la API para Reno FMS

export const API_CONFIG = {
  // URL base de la API - cambiar según el entorno
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",

  // Timeout para las peticiones (30 segundos)
  TIMEOUT: 30000,

  // Headers por defecto
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  // Endpoints de la API
  ENDPOINTS: {
    // Autenticación
    AUTH: {
      LOGIN: "/auth/login",
      LOGOUT: "/auth/logout",
      REFRESH: "/auth/refresh",
      ME: "/auth/me",
    },

    // Proyectos y Clientes
    PROJECTS: {
      LIST: "/projects",
      DETAIL: "/projects/:id",
      CREATE: "/projects",
      UPDATE: "/projects/:id",
      DELETE: "/projects/:id",
      BY_CUSTOMER: "/customers/:customerId/projects",
    },

    CUSTOMERS: {
      LIST: "/customers",
      DETAIL: "/customers/:id",
      CREATE: "/customers",
      UPDATE: "/customers/:id",
    },

    // Unidades y Flota
    UNITS: {
      LIST: "/units",
      DETAIL: "/units/:id",
      CREATE: "/units",
      UPDATE: "/units/:id",
      DELETE: "/units/:id",
      BY_PROJECT: "/projects/:projectId/units",
      STATUS: "/units/:id/status",
    },

    // Mantenimiento
    MAINTENANCE: {
      LIST: "/maintenance",
      DETAIL: "/maintenance/:id",
      CREATE: "/maintenance",
      UPDATE: "/maintenance/:id",
      DELETE: "/maintenance/:id",
      BY_UNIT: "/units/:unitId/maintenance",
      BY_PROJECT: "/projects/:projectId/maintenance",
      HISTORY: "/maintenance/history",
    },

    // Incidentes
    INCIDENTS: {
      LIST: "/incidents",
      DETAIL: "/incidents/:id",
      CREATE: "/incidents",
      UPDATE: "/incidents/:id",
      RESOLVE: "/incidents/:id/resolve",
      BY_PROJECT: "/projects/:projectId/incidents",
    },

    // Costos y Finanzas
    COSTS: {
      SUMMARY: "/costs/summary",
      BY_PROJECT: "/projects/:projectId/costs",
      BY_CATEGORY: "/costs/by-category",
      BY_VENDOR: "/costs/by-vendor",
      TRENDS: "/costs/trends",
    },

    INVOICES: {
      LIST: "/invoices",
      DETAIL: "/invoices/:id",
      CREATE: "/invoices",
      UPDATE: "/invoices/:id",
      APPROVE: "/invoices/:id/approve",
      PAY: "/invoices/:id/pay",
      BY_PROJECT: "/projects/:projectId/invoices",
    },

    // Proveedores
    VENDORS: {
      LIST: "/vendors",
      DETAIL: "/vendors/:id",
      CREATE: "/vendors",
      UPDATE: "/vendors/:id",
      DELETE: "/vendors/:id",
      PERFORMANCE: "/vendors/:id/performance",
      TOP_PERFORMERS: "/vendors/top-performers",
    },

    // Inventario
    INVENTORY: {
      LIST: "/inventory",
      DETAIL: "/inventory/:id",
      CREATE: "/inventory",
      UPDATE: "/inventory/:id",
      DELETE: "/inventory/:id",
      MOVEMENTS: "/inventory/movements",
      LOW_STOCK: "/inventory/low-stock",
      BY_PROJECT: "/projects/:projectId/inventory",
    },

    // Calendario
    CALENDAR: {
      EVENTS: "/calendar/events",
      CREATE_EVENT: "/calendar/events",
      UPDATE_EVENT: "/calendar/events/:id",
      DELETE_EVENT: "/calendar/events/:id",
      BY_PROJECT: "/projects/:projectId/calendar",
    },

    // Analítica y BI
    ANALYTICS: {
      DASHBOARD: "/analytics/dashboard",
      PREDICTIVE: "/analytics/predictive",
      FAILURE_PREDICTIONS: "/analytics/failure-predictions",
      COST_FORECAST: "/analytics/cost-forecast",
      RECOMMENDATIONS: "/analytics/recommendations",
      BY_PROJECT: "/projects/:projectId/analytics",
    },

    // Reportes
    REPORTS: {
      GENERATE: "/reports/generate",
      DOWNLOAD: "/reports/:id/download",
      MAINTENANCE: "/reports/maintenance",
      COSTS: "/reports/costs",
      VENDORS: "/reports/vendors",
      CUSTOM: "/reports/custom",
    },
  },
}

// Helper para construir URLs con parámetros
export function buildUrl(endpoint: string, params?: Record<string, string | number>): string {
  let url = endpoint

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value))
    })
  }

  return url
}

// Helper para construir query strings
export function buildQueryString(params?: Record<string, any>): string {
  if (!params) return ""

  const queryParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((v) => queryParams.append(key, String(v)))
      } else {
        queryParams.append(key, String(value))
      }
    }
  })

  const queryString = queryParams.toString()
  return queryString ? `?${queryString}` : ""
}
