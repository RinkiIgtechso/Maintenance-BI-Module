// Exportar todos los servicios
// TODO: Uncomment when service files are created
// export { projectsService } from "./projects.service"
// export { unitsService } from "./units.service"
// export { maintenanceService } from "./maintenance.service"
// export { costsService } from "./costs.service"
// export { vendorsService } from "./vendors.service"
// export { inventoryService } from "./inventory.service"
// export { analyticsService } from "./analytics.service"

// Temporary empty exports to prevent errors
export const projectsService = {
  getCustomers: async () => ({ success: false, data: null }),
}
