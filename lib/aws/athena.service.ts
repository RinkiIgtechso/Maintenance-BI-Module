import { StartQueryExecutionCommand, GetQueryExecutionCommand, GetQueryResultsCommand } from "@aws-sdk/client-athena"
import { athenaClient, ATHENA_CONFIG } from "./config"

export interface AthenaQueryResult {
  columns: string[]
  rows: Record<string, any>[]
  executionTime: number
  dataScanned: number
}

export interface QueryOptions {
  database?: string
  workgroup?: string
  outputLocation?: string
}

export const athenaService = {
  // Execute a SQL query on Athena
  async executeQuery(query: string, options?: QueryOptions): Promise<AthenaQueryResult> {
    try {
      console.log("[v0] Executing Athena query:", query)

      // Start query execution
      const startCommand = new StartQueryExecutionCommand({
        QueryString: query,
        QueryExecutionContext: {
          Database: options?.database || ATHENA_CONFIG.database,
        },
        WorkGroup: options?.workgroup || ATHENA_CONFIG.workgroup,
        ResultConfiguration: {
          OutputLocation: options?.outputLocation || ATHENA_CONFIG.outputLocation,
        },
      })

      const startResponse = await athenaClient.send(startCommand)
      const queryExecutionId = startResponse.QueryExecutionId

      if (!queryExecutionId) {
        throw new Error("Failed to start query execution")
      }

      // Wait for query to complete
      await this.waitForQueryCompletion(queryExecutionId)

      // Get query results
      const resultsCommand = new GetQueryResultsCommand({
        QueryExecutionId: queryExecutionId,
      })

      const resultsResponse = await athenaClient.send(resultsCommand)

      // Parse results
      const resultSet = resultsResponse.ResultSet
      if (!resultSet || !resultSet.Rows || resultSet.Rows.length === 0) {
        return {
          columns: [],
          rows: [],
          executionTime: 0,
          dataScanned: 0,
        }
      }

      // Extract column names from first row
      const columns = resultSet.Rows[0].Data?.map((col) => col.VarCharValue || "") || []

      // Extract data rows (skip header row)
      const rows = resultSet.Rows.slice(1).map((row) => {
        const rowData: Record<string, any> = {}
        row.Data?.forEach((cell, index) => {
          rowData[columns[index]] = cell.VarCharValue || null
        })
        return rowData
      })

      // Get execution statistics
      const executionCommand = new GetQueryExecutionCommand({
        QueryExecutionId: queryExecutionId,
      })
      const executionResponse = await athenaClient.send(executionCommand)
      const statistics = executionResponse.QueryExecution?.Statistics

      return {
        columns,
        rows,
        executionTime: statistics?.EngineExecutionTimeInMillis || 0,
        dataScanned: statistics?.DataScannedInBytes || 0,
      }
    } catch (error) {
      console.error("[v0] Error executing Athena query:", error)
      throw error
    }
  },

  // Wait for query to complete
  async waitForQueryCompletion(queryExecutionId: string, maxAttempts = 30): Promise<void> {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const command = new GetQueryExecutionCommand({
        QueryExecutionId: queryExecutionId,
      })

      const response = await athenaClient.send(command)
      const status = response.QueryExecution?.Status?.State

      if (status === "SUCCEEDED") {
        return
      }

      if (status === "FAILED" || status === "CANCELLED") {
        const reason = response.QueryExecution?.Status?.StateChangeReason
        throw new Error(`Query ${status}: ${reason}`)
      }

      // Wait 1 second before checking again
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    throw new Error("Query execution timeout")
  },

  // Predefined queries for common analytics

  // Get maintenance costs by project
  async getMaintenanceCostsByProject(startDate: string, endDate: string): Promise<AthenaQueryResult> {
    const query = `
      SELECT 
        project_id,
        project_name,
        SUM(cost_preventive) as total_preventive,
        SUM(cost_corrective) as total_corrective,
        SUM(cost_parts) as total_parts,
        SUM(cost_labor) as total_labor,
        SUM(cost_preventive + cost_corrective + cost_parts + cost_labor) as total_cost
      FROM maintenance_costs
      WHERE date BETWEEN '${startDate}' AND '${endDate}'
      GROUP BY project_id, project_name
      ORDER BY total_cost DESC
    `
    return this.executeQuery(query)
  },

  // Get unit availability metrics
  async getUnitAvailability(projectId?: string): Promise<AthenaQueryResult> {
    const whereClause = projectId ? `WHERE project_id = '${projectId}'` : ""
    const query = `
      SELECT 
        project_id,
        COUNT(*) as total_units,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) as available,
        SUM(CASE WHEN status = 'in_service' THEN 1 ELSE 0 END) as in_service,
        SUM(CASE WHEN status = 'in_maintenance' THEN 1 ELSE 0 END) as in_maintenance,
        SUM(CASE WHEN status = 'out_of_service' THEN 1 ELSE 0 END) as out_of_service,
        ROUND(100.0 * SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) / COUNT(*), 2) as availability_rate
      FROM units
      ${whereClause}
      GROUP BY project_id
    `
    return this.executeQuery(query)
  },

  // Get SLA compliance metrics
  async getSLACompliance(projectId: string, startDate: string, endDate: string): Promise<AthenaQueryResult> {
    const query = `
      SELECT 
        project_id,
        COUNT(*) as total_incidents,
        SUM(CASE WHEN response_time <= sla_target THEN 1 ELSE 0 END) as compliant_incidents,
        ROUND(100.0 * SUM(CASE WHEN response_time <= sla_target THEN 1 ELSE 0 END) / COUNT(*), 2) as compliance_rate,
        AVG(response_time) as avg_response_time,
        MAX(response_time) as max_response_time
      FROM maintenance_incidents
      WHERE project_id = '${projectId}'
        AND incident_date BETWEEN '${startDate}' AND '${endDate}'
      GROUP BY project_id
    `
    return this.executeQuery(query)
  },

  // Get vendor performance
  async getVendorPerformance(startDate: string, endDate: string): Promise<AthenaQueryResult> {
    const query = `
      SELECT 
        vendor_id,
        vendor_name,
        COUNT(*) as services_count,
        SUM(cost) as total_cost,
        AVG(cost) as avg_cost,
        AVG(quality_rating) as avg_quality,
        AVG(response_time) as avg_response_time,
        SUM(CASE WHEN completed_on_time = true THEN 1 ELSE 0 END) as on_time_completions,
        ROUND(100.0 * SUM(CASE WHEN completed_on_time = true THEN 1 ELSE 0 END) / COUNT(*), 2) as on_time_rate
      FROM vendor_services
      WHERE service_date BETWEEN '${startDate}' AND '${endDate}'
      GROUP BY vendor_id, vendor_name
      ORDER BY total_cost DESC
    `
    return this.executeQuery(query)
  },

  // Get inventory status
  async getInventoryStatus(projectId?: string): Promise<AthenaQueryResult> {
    const whereClause = projectId ? `WHERE project_id = '${projectId}'` : ""
    const query = `
      SELECT 
        part_category,
        COUNT(*) as total_parts,
        SUM(quantity) as total_quantity,
        SUM(value) as total_value,
        SUM(CASE WHEN quantity <= reorder_point THEN 1 ELSE 0 END) as low_stock_items,
        SUM(CASE WHEN quantity = 0 THEN 1 ELSE 0 END) as out_of_stock_items
      FROM inventory
      ${whereClause}
      GROUP BY part_category
      ORDER BY total_value DESC
    `
    return this.executeQuery(query)
  },

  // Get cost trends over time
  async getCostTrends(projectId: string, months = 12): Promise<AthenaQueryResult> {
    const query = `
      SELECT 
        DATE_TRUNC('month', date) as month,
        SUM(cost_preventive) as preventive,
        SUM(cost_corrective) as corrective,
        SUM(cost_parts) as parts,
        SUM(cost_labor) as labor,
        SUM(cost_preventive + cost_corrective + cost_parts + cost_labor) as total
      FROM maintenance_costs
      WHERE project_id = '${projectId}'
        AND date >= DATE_ADD('month', -${months}, CURRENT_DATE)
      GROUP BY DATE_TRUNC('month', date)
      ORDER BY month
    `
    return this.executeQuery(query)
  },

  // Get unit utilization
  async getUnitUtilization(projectId: string, startDate: string, endDate: string): Promise<AthenaQueryResult> {
    const query = `
      SELECT 
        unit_id,
        unit_type,
        SUM(hours_in_service) as total_hours,
        SUM(km_traveled) as total_km,
        AVG(fuel_efficiency) as avg_fuel_efficiency,
        COUNT(DISTINCT trip_id) as total_trips
      FROM unit_utilization
      WHERE project_id = '${projectId}'
        AND date BETWEEN '${startDate}' AND '${endDate}'
      GROUP BY unit_id, unit_type
      ORDER BY total_hours DESC
    `
    return this.executeQuery(query)
  },
}
