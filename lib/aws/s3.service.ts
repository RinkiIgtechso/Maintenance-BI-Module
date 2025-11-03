import { PutObjectCommand, GetObjectCommand, ListObjectsV2Command, DeleteObjectCommand } from "@aws-sdk/client-s3"
import { s3Client, S3_CONFIG } from "./config"

export interface S3UploadOptions {
  bucket?: string
  key: string
  body: string | Buffer
  contentType?: string
  metadata?: Record<string, string>
}

export interface S3Object {
  key: string
  size: number
  lastModified: Date
  etag: string
}

export const s3Service = {
  // Upload data to S3
  async uploadData(options: S3UploadOptions): Promise<string> {
    try {
      const command = new PutObjectCommand({
        Bucket: options.bucket || S3_CONFIG.bucket,
        Key: options.key,
        Body: options.body,
        ContentType: options.contentType || "application/json",
        Metadata: options.metadata,
      })

      await s3Client.send(command)
      return `s3://${options.bucket || S3_CONFIG.bucket}/${options.key}`
    } catch (error) {
      console.error("[v0] Error uploading to S3:", error)
      throw error
    }
  },

  // Download data from S3
  async downloadData(key: string, bucket?: string): Promise<string> {
    try {
      const command = new GetObjectCommand({
        Bucket: bucket || S3_CONFIG.bucket,
        Key: key,
      })

      const response = await s3Client.send(command)
      const body = await response.Body?.transformToString()
      return body || ""
    } catch (error) {
      console.error("[v0] Error downloading from S3:", error)
      throw error
    }
  },

  // List objects in S3
  async listObjects(prefix: string, bucket?: string): Promise<S3Object[]> {
    try {
      const command = new ListObjectsV2Command({
        Bucket: bucket || S3_CONFIG.bucket,
        Prefix: prefix,
      })

      const response = await s3Client.send(command)
      return (
        response.Contents?.map((obj) => ({
          key: obj.Key || "",
          size: obj.Size || 0,
          lastModified: obj.LastModified || new Date(),
          etag: obj.ETag || "",
        })) || []
      )
    } catch (error) {
      console.error("[v0] Error listing S3 objects:", error)
      throw error
    }
  },

  // Delete object from S3
  async deleteObject(key: string, bucket?: string): Promise<void> {
    try {
      const command = new DeleteObjectCommand({
        Bucket: bucket || S3_CONFIG.bucket,
        Key: key,
      })

      await s3Client.send(command)
    } catch (error) {
      console.error("[v0] Error deleting from S3:", error)
      throw error
    }
  },

  // Upload maintenance data to data lake
  async uploadMaintenanceData(projectId: string, data: any[]): Promise<string> {
    const timestamp = new Date().toISOString().split("T")[0]
    const key = `${S3_CONFIG.paths.raw}maintenance/${projectId}/${timestamp}.json`

    return this.uploadData({
      key,
      body: JSON.stringify(data),
      contentType: "application/json",
      metadata: {
        projectId,
        dataType: "maintenance",
        timestamp,
      },
    })
  },

  // Upload cost data to data lake
  async uploadCostData(projectId: string, data: any[]): Promise<string> {
    const timestamp = new Date().toISOString().split("T")[0]
    const key = `${S3_CONFIG.paths.raw}costs/${projectId}/${timestamp}.json`

    return this.uploadData({
      key,
      body: JSON.stringify(data),
      contentType: "application/json",
      metadata: {
        projectId,
        dataType: "costs",
        timestamp,
      },
    })
  },

  // Upload unit data to data lake
  async uploadUnitData(projectId: string, data: any[]): Promise<string> {
    const timestamp = new Date().toISOString().split("T")[0]
    const key = `${S3_CONFIG.paths.raw}units/${projectId}/${timestamp}.json`

    return this.uploadData({
      key,
      body: JSON.stringify(data),
      contentType: "application/json",
      metadata: {
        projectId,
        dataType: "units",
        timestamp,
      },
    })
  },

  // Upload vendor data to data lake
  async uploadVendorData(projectId: string, data: any[]): Promise<string> {
    const timestamp = new Date().toISOString().split("T")[0]
    const key = `${S3_CONFIG.paths.raw}vendors/${projectId}/${timestamp}.json`

    return this.uploadData({
      key,
      body: JSON.stringify(data),
      contentType: "application/json",
      metadata: {
        projectId,
        dataType: "vendors",
        timestamp,
      },
    })
  },

  // Upload analytics results
  async uploadAnalyticsResults(projectId: string, analysisType: string, results: any): Promise<string> {
    const timestamp = new Date().toISOString()
    const key = `${S3_CONFIG.paths.analytics}${projectId}/${analysisType}/${timestamp}.json`

    return this.uploadData({
      key,
      body: JSON.stringify(results),
      contentType: "application/json",
      metadata: {
        projectId,
        analysisType,
        timestamp,
      },
    })
  },

  // Get data lake statistics
  async getDataLakeStats(): Promise<{
    totalObjects: number
    totalSize: number
    byCategory: Record<string, { count: number; size: number }>
  }> {
    try {
      const categories = ["raw-data", "processed-data", "analytics", "reports"]
      const stats: Record<string, { count: number; size: number }> = {}
      let totalObjects = 0
      let totalSize = 0

      for (const category of categories) {
        const objects = await this.listObjects(category)
        const categorySize = objects.reduce((sum, obj) => sum + obj.size, 0)

        stats[category] = {
          count: objects.length,
          size: categorySize,
        }

        totalObjects += objects.length
        totalSize += categorySize
      }

      return {
        totalObjects,
        totalSize,
        byCategory: stats,
      }
    } catch (error) {
      console.error("[v0] Error getting data lake stats:", error)
      throw error
    }
  },
}
