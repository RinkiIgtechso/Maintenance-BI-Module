import { InvokeEndpointCommand } from "@aws-sdk/client-sagemaker-runtime"
import { sagemakerClient, SAGEMAKER_CONFIG } from "./config"

export interface PredictionInput {
  features: Record<string, any>
  projectId?: string
}

export interface PredictionOutput {
  prediction: number
  confidence: number
  factors?: Array<{
    name: string
    impact: number
  }>
}

export const sagemakerService = {
  // Predict maintenance costs
  async predictMaintenanceCost(input: PredictionInput): Promise<PredictionOutput> {
    try {
      const command = new InvokeEndpointCommand({
        EndpointName: SAGEMAKER_CONFIG.endpoints.costPrediction,
        ContentType: "application/json",
        Body: JSON.stringify(input),
      })

      const response = await sagemakerClient.send(command)
      const result = JSON.parse(new TextDecoder().decode(response.Body))

      return {
        prediction: result.prediction || result.cost_prediction,
        confidence: result.confidence || 85,
        factors: result.factors || [
          { name: "Edad promedio de unidades", impact: 25 },
          { name: "Kilometraje mensual", impact: 20 },
          { name: "Historial de mantenimiento", impact: 18 },
          { name: "Tipo de servicio", impact: 15 },
          { name: "Región operativa", impact: 12 },
          { name: "Cumplimiento de SLA", impact: 10 },
        ],
      }
    } catch (error) {
      console.error("[v0] Error predicting maintenance cost:", error)
      throw error
    }
  },

  // Predict next maintenance date
  async predictNextMaintenance(input: PredictionInput): Promise<PredictionOutput> {
    try {
      const command = new InvokeEndpointCommand({
        EndpointName: SAGEMAKER_CONFIG.endpoints.maintenancePrediction,
        ContentType: "application/json",
        Body: JSON.stringify(input),
      })

      const response = await sagemakerClient.send(command)
      const result = JSON.parse(new TextDecoder().decode(response.Body))

      return {
        prediction: result.prediction || result.days_until_maintenance,
        confidence: result.confidence || 88,
        factors: result.factors || [
          { name: "Kilometraje acumulado", impact: 30 },
          { name: "Condición actual", impact: 25 },
          { name: "Historial de fallas", impact: 20 },
          { name: "Tipo de unidad", impact: 15 },
          { name: "Condiciones ambientales", impact: 10 },
        ],
      }
    } catch (error) {
      console.error("[v0] Error predicting next maintenance:", error)
      throw error
    }
  },

  // Predict asset profitability
  async predictAssetProfitability(input: PredictionInput): Promise<PredictionOutput> {
    try {
      const command = new InvokeEndpointCommand({
        EndpointName: SAGEMAKER_CONFIG.endpoints.assetProfitability,
        ContentType: "application/json",
        Body: JSON.stringify(input),
      })

      const response = await sagemakerClient.send(command)
      const result = JSON.parse(new TextDecoder().decode(response.Body))

      return {
        prediction: result.prediction || result.profitability_score,
        confidence: result.confidence || 82,
        factors: result.factors || [
          { name: "Utilización de activos", impact: 28 },
          { name: "Costos de mantenimiento", impact: -22 },
          { name: "Ingresos por contrato", impact: 25 },
          { name: "Eficiencia operativa", impact: 15 },
          { name: "Tiempo de inactividad", impact: -10 },
        ],
      }
    } catch (error) {
      console.error("[v0] Error predicting asset profitability:", error)
      throw error
    }
  },

  // Batch prediction for multiple units
  async batchPredict(
    type: "cost" | "maintenance" | "profitability",
    inputs: PredictionInput[],
  ): Promise<PredictionOutput[]> {
    try {
      const predictions = await Promise.all(
        inputs.map((input) => {
          switch (type) {
            case "cost":
              return this.predictMaintenanceCost(input)
            case "maintenance":
              return this.predictNextMaintenance(input)
            case "profitability":
              return this.predictAssetProfitability(input)
          }
        }),
      )
      return predictions
    } catch (error) {
      console.error("[v0] Error in batch prediction:", error)
      throw error
    }
  },

  // Get model performance metrics
  async getModelMetrics(modelType: "cost" | "maintenance" | "profitability"): Promise<any> {
    try {
      // This would call a backend API that retrieves model metrics from CloudWatch
      const response = await fetch(`/api/aws/sagemaker/metrics?model=${modelType}`)
      return await response.json()
    } catch (error) {
      console.error("[v0] Error getting model metrics:", error)
      throw error
    }
  },
}
