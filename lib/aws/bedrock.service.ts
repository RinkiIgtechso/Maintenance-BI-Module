import { InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime"
import { bedrockClient, BEDROCK_CONFIG } from "./config"

export interface BedrockPrompt {
  prompt: string
  context?: Record<string, any>
  maxTokens?: number
  temperature?: number
}

export interface BedrockResponse {
  text: string
  usage?: {
    inputTokens: number
    outputTokens: number
  }
}

export const bedrockService = {
  // Generate AI insights using Bedrock
  async generateInsight(prompt: BedrockPrompt): Promise<BedrockResponse> {
    try {
      const body = {
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: prompt.maxTokens || 2000,
        temperature: prompt.temperature || 0.7,
        messages: [
          {
            role: "user",
            content: prompt.prompt,
          },
        ],
      }

      const command = new InvokeModelCommand({
        modelId: BEDROCK_CONFIG.modelId,
        contentType: "application/json",
        accept: "application/json",
        body: JSON.stringify(body),
      })

      const response = await bedrockClient.send(command)
      const responseBody = JSON.parse(new TextDecoder().decode(response.body))

      return {
        text: responseBody.content[0].text,
        usage: {
          inputTokens: responseBody.usage?.input_tokens || 0,
          outputTokens: responseBody.usage?.output_tokens || 0,
        },
      }
    } catch (error) {
      console.error("[v0] Error generating Bedrock insight:", error)
      throw error
    }
  },

  // Explain data trends
  async explainTrend(data: any[], metric: string, context?: string): Promise<string> {
    const prompt = `
Analiza la siguiente tendencia de datos y proporciona una explicación clara y concisa en español:

Métrica: ${metric}
${context ? `Contexto: ${context}` : ""}

Datos:
${JSON.stringify(data, null, 2)}

Por favor proporciona:
1. Un resumen de la tendencia observada
2. Posibles causas o factores contribuyentes
3. Recomendaciones accionables

Responde de manera profesional y enfocada en insights de negocio.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Summarize maintenance report
  async summarizeMaintenanceReport(reportData: any): Promise<string> {
    const prompt = `
Genera un resumen ejecutivo del siguiente reporte de mantenimiento en español:

${JSON.stringify(reportData, null, 2)}

El resumen debe incluir:
1. Puntos clave y métricas principales
2. Áreas de preocupación o riesgo
3. Oportunidades de mejora
4. Recomendaciones prioritarias

Mantén el resumen conciso (máximo 300 palabras) y enfocado en insights accionables.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Generate cost optimization recommendations
  async generateCostOptimization(costData: any): Promise<string> {
    const prompt = `
Analiza los siguientes datos de costos de mantenimiento y genera recomendaciones específicas de optimización en español:

${JSON.stringify(costData, null, 2)}

Proporciona:
1. Análisis de patrones de gasto
2. Áreas con mayor potencial de ahorro
3. Recomendaciones específicas y cuantificadas
4. Plan de acción priorizado

Enfócate en recomendaciones prácticas y medibles.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Explain anomalies in data
  async explainAnomaly(anomalyData: any, normalData: any): Promise<string> {
    const prompt = `
Se ha detectado una anomalía en los datos. Analiza y explica en español:

Datos normales (histórico):
${JSON.stringify(normalData, null, 2)}

Datos anómalos (actual):
${JSON.stringify(anomalyData, null, 2)}

Proporciona:
1. Descripción clara de la anomalía
2. Posibles causas raíz
3. Impacto potencial en operaciones
4. Acciones correctivas recomendadas

Sé específico y orientado a la acción.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Generate predictive insights
  async generatePredictiveInsights(historicalData: any, predictions: any): Promise<string> {
    const prompt = `
Basándote en los datos históricos y las predicciones, genera insights predictivos en español:

Datos históricos:
${JSON.stringify(historicalData, null, 2)}

Predicciones:
${JSON.stringify(predictions, null, 2)}

Proporciona:
1. Análisis de tendencias futuras
2. Riesgos potenciales identificados
3. Oportunidades de mejora proactiva
4. Recomendaciones estratégicas

Enfócate en insights que permitan tomar decisiones proactivas.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Compare performance across projects
  async compareProjects(projects: any[]): Promise<string> {
    const prompt = `
Compara el desempeño de los siguientes proyectos y genera un análisis comparativo en español:

${JSON.stringify(projects, null, 2)}

Proporciona:
1. Ranking de proyectos por métricas clave
2. Mejores prácticas identificadas en proyectos top
3. Áreas de mejora en proyectos con bajo desempeño
4. Recomendaciones para estandarizar mejores prácticas

Sé objetivo y basado en datos.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },

  // Generate executive summary
  async generateExecutiveSummary(dashboardData: any): Promise<string> {
    const prompt = `
Genera un resumen ejecutivo conciso del dashboard de Business Intelligence en español:

${JSON.stringify(dashboardData, null, 2)}

El resumen debe:
1. Destacar las 3-5 métricas más importantes
2. Identificar tendencias clave
3. Señalar áreas críticas de atención
4. Proporcionar 2-3 recomendaciones estratégicas

Máximo 200 palabras, enfocado en decisiones de alto nivel.
    `.trim()

    const response = await this.generateInsight({ prompt, maxTokens: 1000 })
    return response.text
  },

  // Explain SLA compliance issues
  async explainSLAIssues(slaData: any): Promise<string> {
    const prompt = `
Analiza los siguientes datos de cumplimiento de SLA y explica los problemas identificados en español:

${JSON.stringify(slaData, null, 2)}

Proporciona:
1. Análisis de causas de incumplimiento
2. Impacto en el negocio
3. Patrones o tendencias identificadas
4. Plan de acción correctivo

Sé específico sobre las causas raíz y soluciones.
    `.trim()

    const response = await this.generateInsight({ prompt })
    return response.text
  },
}
