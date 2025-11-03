// Tipos principales para el sistema Reno FMS

// ============================================
// TIPOS DE PROYECTO Y CLIENTE
// ============================================

export interface Customer {
  customer_id: string
  customer_name: string
  expedientes: Expediente[]
}

export interface Expediente {
  expediente_id: string
  expediente_code: string
  service_type: ServiceType
  region: string
  start_date: string
  end_date: string
  status: ProjectStatus
  contracts: Contract[]
  units: Unit[]
  maintenance_data: MaintenanceData
  cost_data: CostData
  vendor_data: VendorData
  profitability_data: ProfitabilityData
  inventory_data: InventoryData
}

export interface Contract {
  contract_code: string
  contract_type: string
  monthly_fee: number
  currency: string
}

export type ServiceType = "Arrendamiento Puro" | "Full Service" | "Mantenimiento" | "Renting"

export type ProjectStatus = "Activo" | "En Proceso" | "Finalizado" | "Suspendido"

// ============================================
// TIPOS DE UNIDADES Y FLOTA
// ============================================

export interface Unit {
  unit_id: string
  vin: string
  brand: string
  model: string
  year: number
  plate: string
  status: UnitStatus
  location: string
  odometer: number
  last_maintenance: string
  next_maintenance: string
  assigned_driver?: string
}

export type UnitStatus = "En Servicio" | "En Mantenimiento" | "Disponible" | "Fuera de Servicio"

// ============================================
// TIPOS DE MANTENIMIENTO
// ============================================

export interface MaintenanceData {
  total_units: number
  in_service: number
  in_maintenance: number
  available: number
  utilization_rate: number
  preventive_count: number
  corrective_count: number
  total_cost: number
  cost_per_km: number
  sla_compliance: number
  incidents: Incident[]
  maintenance_history: MaintenanceRecord[]
}

export interface MaintenanceRecord {
  record_id: string
  unit_id: string
  vin: string
  maintenance_type: MaintenanceType
  service_date: string
  description: string
  vendor_id: string
  vendor_name: string
  cost: number
  status: MaintenanceStatus
  odometer_reading: number
  next_service_date?: string
  parts_used?: any[] // PartUsage is undeclared, using any[] as a placeholder
}

export type MaintenanceType = "Preventivo" | "Correctivo" | "Inspección" | "Emergencia"

export type MaintenanceStatus = "Programado" | "En Proceso" | "Completado" | "Cancelado"

export interface Incident {
  incident_id: string
  unit_id: string
  vin: string
  incident_type: string
  priority: IncidentPriority
  reported_date: string
  resolved_date?: string
  status: IncidentStatus
  description: string
  assigned_to: string
  sla_deadline: string
  sla_met: boolean
  resolution_time_hours?: number
}

export type IncidentPriority = "Alta" | "Media" | "Baja"

export type IncidentStatus = "Abierto" | "En Proceso" | "Resuelto" | "Cerrado"

// ============================================
// TIPOS DE COSTOS Y FINANZAS
// ============================================

export interface CostData {
  total_maintenance_cost: number
  budget: number
  variance: number
  variance_percentage: number
  cost_by_category: CostByCategory[]
  cost_by_vendor: CostByVendor[]
  cost_trend: CostTrend[]
  invoices: Invoice[]
}

export interface CostByCategory {
  category: string
  amount: number
  percentage: number
}

export interface CostByVendor {
  vendor_id: string
  vendor_name: string
  amount: number
  invoice_count: number
}

export interface CostTrend {
  month: string
  actual: number
  budget: number
  forecast: number
}

export interface Invoice {
  invoice_id: string
  invoice_number: string
  vendor_id: string
  vendor_name: string
  issue_date: string
  due_date: string
  amount: number
  status: InvoiceStatus
  payment_date?: string
  related_maintenance_id?: string
}

export type InvoiceStatus = "Pendiente" | "Aprobada" | "Pagada" | "Vencida" | "Rechazada"

// ============================================
// TIPOS DE PROVEEDORES
// ============================================

export interface VendorData {
  vendors: Vendor[]
  top_performers: VendorPerformance[]
  sla_compliance_trend: SLATrend[]
}

export interface Vendor {
  vendor_id: string
  vendor_name: string
  vendor_type: VendorType
  contact_name: string
  contact_email: string
  contact_phone: string
  address: string
  rating: number
  active_contracts: number
  total_services: number
  performance_metrics: VendorPerformanceMetrics
}

export type VendorType = "Taller Mecánico" | "Refacciones" | "Llantas" | "Carrocería" | "Eléctrico"

export interface VendorPerformanceMetrics {
  sla_compliance: number
  quality_score: number
  cost_competitiveness: number
  response_time_hours: number
  on_time_delivery: number
  customer_satisfaction: number
}

export interface VendorPerformance {
  vendor_id: string
  vendor_name: string
  overall_score: number
  rank: number
  services_completed: number
  avg_cost: number
  sla_compliance: number
}

export interface SLATrend {
  month: string
  compliance_rate: number
  violations: number
}

// ============================================
// TIPOS DE RENTABILIDAD
// ============================================

export interface ProfitabilityData {
  total_revenue: number
  total_costs: number
  gross_profit: number
  profit_margin: number
  roi: number
  revenue_by_month: RevenueByMonth[]
  cost_breakdown: CostBreakdown[]
}

export interface RevenueByMonth {
  month: string
  revenue: number
  costs: number
  profit: number
  margin: number
}

export interface CostBreakdown {
  category: string
  amount: number
  percentage: number
}

// ============================================
// TIPOS DE INVENTARIO
// ============================================

export interface InventoryData {
  total_items: number
  total_value: number
  low_stock_items: number
  obsolete_items: number
  parts: InventoryPart[]
  movements: InventoryMovement[]
}

export interface InventoryPart {
  part_id: string
  part_number: string
  part_name: string
  category: string
  quantity: number
  min_stock: number
  max_stock: number
  unit_cost: number
  total_value: number
  location: string
  supplier_id: string
  supplier_name: string
  last_restock_date: string
  status: InventoryStatus
}

export type InventoryStatus = "En Stock" | "Stock Bajo" | "Agotado" | "Obsoleto"

export interface InventoryMovement {
  movement_id: string
  part_id: string
  part_name: string
  movement_type: MovementType
  quantity: number
  date: string
  reference: string
  user: string
}

export type MovementType = "Entrada" | "Salida" | "Ajuste" | "Transferencia"

// ============================================
// TIPOS DE CALENDARIO
// ============================================

export interface CalendarEvent {
  event_id: string
  title: string
  event_type: EventType
  start_date: string
  end_date?: string
  unit_id?: string
  vin?: string
  vendor_id?: string
  vendor_name?: string
  status: EventStatus
  priority: IncidentPriority
  description?: string
  expediente_id: string
  contract_code: string
}

export type EventType =
  | "Mantenimiento Preventivo"
  | "Mantenimiento Correctivo"
  | "Inspección"
  | "Renovación de Contrato"
  | "Vencimiento de Seguro"

export type EventStatus = "Programado" | "Confirmado" | "En Proceso" | "Completado" | "Cancelado"

// ============================================
// TIPOS DE AUTENTICACIÓN Y USUARIOS
// ============================================

export interface User {
  user_id: string
  username: string
  email: string
  full_name: string
  role: UserRole
  permissions: Permission[]
  assigned_projects: string[]
  avatar_url?: string
  last_login?: string
}

export type UserRole = "Admin" | "Manager" | "Coordinator" | "Viewer"

export type Permission =
  | "view_dashboard"
  | "view_bi"
  | "view_reports"
  | "manage_projects"
  | "manage_vendors"
  | "manage_inventory"
  | "approve_invoices"
  | "manage_users"

export interface AuthResponse {
  access_token: string
  refresh_token: string
  user: User
  expires_in: number
}

export interface LoginCredentials {
  email: string
  password: string
}

// ============================================
// TIPOS DE RESPUESTAS API
// ============================================

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  timestamp: string
}

export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: any
  }
  timestamp: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    page_size: number
    total_items: number
    total_pages: number
  }
  timestamp: string
}

// ============================================
// TIPOS DE FILTROS Y BÚSQUEDA
// ============================================

export interface FilterParams {
  customer_id?: string
  expediente_id?: string
  contract_code?: string
  start_date?: string
  end_date?: string
  status?: string
  region?: string
}

export interface SearchParams {
  query: string
  filters?: FilterParams
  page?: number
  page_size?: number
  sort_by?: string
  sort_order?: "asc" | "desc"
}

// ============================================
// TIPOS DE ANALÍTICA PREDICTIVA
// ============================================

export interface PredictiveAnalytics {
  failure_predictions: FailurePrediction[]
  cost_forecast: CostForecast[]
  maintenance_recommendations: MaintenanceRecommendation[]
}

export interface FailurePrediction {
  unit_id: string
  vin: string
  component: string
  failure_probability: number
  predicted_failure_date: string
  confidence_level: number
  recommended_action: string
}

export interface CostForecast {
  month: string
  predicted_cost: number
  confidence_interval_low: number
  confidence_interval_high: number
  factors: string[]
}

export interface MaintenanceRecommendation {
  unit_id: string
  vin: string
  recommendation_type: string
  priority: IncidentPriority
  estimated_cost: number
  estimated_downtime_hours: number
  reason: string
}

// Placeholder for PartUsage type
export interface PartUsage {
  part_id: string
  quantity: number
  cost: number
}
