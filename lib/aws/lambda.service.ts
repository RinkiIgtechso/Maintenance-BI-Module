import { InvokeCommand, ListFunctionsCommand } from "@aws-sdk/client-lambda"
import { lambdaClient } from "./config"

export interface LambdaInvocation {
  functionName: string
  payload?: Record<string, any>
  invocationType?: "RequestResponse" | "Event" | "DryRun"
}

export interface LambdaResponse {
  statusCode: number
  payload: any
  executionTime?: number
  logResult?: string
}

export interface PipelineStatus {
  pipelineId: string
  status: "running" | "completed" | "failed"
  startTime: Date
  endTime?: Date
  recordsProcessed?: number
  errors?: string[]
}

export const lambdaService = {
  // Invoke a Lambda function
  async invokeFunction(invocation: LambdaInvocation): Promise<LambdaResponse> {
    try {
      const command = new InvokeCommand({
        FunctionName: invocation.functionName,
        Payload: invocation.payload ? JSON.stringify(invocation.payload) : undefined,
        InvocationType: invocation.invocationType || "RequestResponse",
      })

      const response = await lambdaClient.send(command)

      const payload = response.Payload ? JSON.parse(new TextDecoder().decode(response.Payload)) : null

      return {
        statusCode: response.StatusCode || 200,
        payload,
        logResult: response.LogResult,
      }
    } catch (error) {
      console.error("[v0] Error invoking Lambda function:", error)
      throw error
    }
  },

  // List available Lambda functions
  async listFunctions(): Promise<string[]> {
    try {
      const command = new ListFunctionsCommand({})
      const response = await lambdaClient.send(command)

      return response.Functions?.map((fn) => fn.FunctionName || "").filter(Boolean) || []
    } catch (error) {
      console.error("[v0] Error listing Lambda functions:", error)
      throw error
    }
  },

  // Trigger data sync from Reno/Appviser to S3
  async triggerDataSync(projectId: string, dataTypes: string[]): Promise<PipelineStatus> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-data-sync",
        payload: {
          projectId,
          dataTypes,
          timestamp: new Date().toISOString(),
        },
      })

      return {
        pipelineId: response.payload.pipelineId,
        status: "running",
        startTime: new Date(),
        recordsProcessed: 0,
      }
    } catch (error) {
      console.error("[v0] Error triggering data sync:", error)
      throw error
    }
  },

  // Trigger ETL process for data transformation
  async triggerETL(sourceKey: string, targetKey: string, transformationType: string): Promise<PipelineStatus> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-etl-processor",
        payload: {
          sourceKey,
          targetKey,
          transformationType,
          timestamp: new Date().toISOString(),
        },
      })

      return {
        pipelineId: response.payload.pipelineId,
        status: "running",
        startTime: new Date(),
      }
    } catch (error) {
      console.error("[v0] Error triggering ETL:", error)
      throw error
    }
  },

  // Trigger data aggregation for analytics
  async triggerAggregation(projectId: string, aggregationType: string, period: string): Promise<PipelineStatus> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-data-aggregator",
        payload: {
          projectId,
          aggregationType,
          period,
          timestamp: new Date().toISOString(),
        },
      })

      return {
        pipelineId: response.payload.pipelineId,
        status: "running",
        startTime: new Date(),
      }
    } catch (error) {
      console.error("[v0] Error triggering aggregation:", error)
      throw error
    }
  },

  // Trigger QuickSight dataset refresh
  async triggerQuickSightRefresh(datasetId: string): Promise<void> {
    try {
      await this.invokeFunction({
        functionName: "reno-fms-quicksight-refresh",
        payload: {
          datasetId,
          timestamp: new Date().toISOString(),
        },
        invocationType: "Event", // Async invocation
      })
    } catch (error) {
      console.error("[v0] Error triggering QuickSight refresh:", error)
      throw error
    }
  },

  // Get pipeline status
  async getPipelineStatus(pipelineId: string): Promise<PipelineStatus> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-pipeline-status",
        payload: {
          pipelineId,
        },
      })

      return response.payload
    } catch (error) {
      console.error("[v0] Error getting pipeline status:", error)
      throw error
    }
  },

  // Schedule automated data sync
  async scheduleDataSync(projectId: string, schedule: string): Promise<void> {
    try {
      await this.invokeFunction({
        functionName: "reno-fms-schedule-manager",
        payload: {
          action: "create",
          projectId,
          schedule, // cron expression
          functionName: "reno-fms-data-sync",
        },
      })
    } catch (error) {
      console.error("[v0] Error scheduling data sync:", error)
      throw error
    }
  },

  // Trigger data quality checks
  async triggerDataQualityCheck(datasetKey: string): Promise<any> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-data-quality",
        payload: {
          datasetKey,
          timestamp: new Date().toISOString(),
        },
      })

      return response.payload
    } catch (error) {
      console.error("[v0] Error triggering data quality check:", error)
      throw error
    }
  },

  // Trigger anomaly detection
  async triggerAnomalyDetection(projectId: string, metricType: string): Promise<any> {
    try {
      const response = await this.invokeFunction({
        functionName: "reno-fms-anomaly-detector",
        payload: {
          projectId,
          metricType,
          timestamp: new Date().toISOString(),
        },
      })

      return response.payload
    } catch (error) {
      console.error("[v0] Error triggering anomaly detection:", error)
      throw error
    }
  },
}
