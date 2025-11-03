import { S3Client } from "@aws-sdk/client-s3"
import { AthenaClient } from "@aws-sdk/client-athena"
import { SageMakerRuntimeClient } from "@aws-sdk/client-sagemaker-runtime"
import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime"
import { LambdaClient } from "@aws-sdk/client-lambda"

// AWS Configuration
export const AWS_CONFIG = {
  region: process.env.NEXT_PUBLIC_AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
}

// S3 Configuration for Data Lake
export const S3_CONFIG = {
  bucket: process.env.NEXT_PUBLIC_S3_BUCKET || "reno-fms-data-lake",
  paths: {
    raw: "raw-data/",
    processed: "processed-data/",
    analytics: "analytics/",
    reports: "reports/",
  },
}

// Athena Configuration
export const ATHENA_CONFIG = {
  database: process.env.NEXT_PUBLIC_ATHENA_DATABASE || "reno_fms_db",
  workgroup: process.env.NEXT_PUBLIC_ATHENA_WORKGROUP || "primary",
  outputLocation: `s3://${S3_CONFIG.bucket}/athena-results/`,
}

// QuickSight Configuration
export const QUICKSIGHT_CONFIG = {
  accountId: process.env.NEXT_PUBLIC_AWS_ACCOUNT_ID || "",
  dashboardIds: {
    maintenance: process.env.NEXT_PUBLIC_QS_DASHBOARD_MAINTENANCE || "",
    costs: process.env.NEXT_PUBLIC_QS_DASHBOARD_COSTS || "",
    vendors: process.env.NEXT_PUBLIC_QS_DASHBOARD_VENDORS || "",
    analytics: process.env.NEXT_PUBLIC_QS_DASHBOARD_ANALYTICS || "",
  },
  embedUrl: process.env.NEXT_PUBLIC_QS_EMBED_URL || "",
}

// Amazon Q Configuration
export const AMAZON_Q_CONFIG = {
  applicationId: process.env.NEXT_PUBLIC_AMAZON_Q_APP_ID || "",
  indexId: process.env.NEXT_PUBLIC_AMAZON_Q_INDEX_ID || "",
  region: AWS_CONFIG.region,
}

// SageMaker Configuration
export const SAGEMAKER_CONFIG = {
  endpoints: {
    costPrediction: process.env.NEXT_PUBLIC_SM_ENDPOINT_COST || "reno-cost-prediction",
    maintenancePrediction: process.env.NEXT_PUBLIC_SM_ENDPOINT_MAINTENANCE || "reno-maintenance-prediction",
    assetProfitability: process.env.NEXT_PUBLIC_SM_ENDPOINT_PROFITABILITY || "reno-profitability-prediction",
  },
}

// Bedrock Configuration
export const BEDROCK_CONFIG = {
  modelId: process.env.NEXT_PUBLIC_BEDROCK_MODEL_ID || "anthropic.claude-3-sonnet-20240229-v1:0",
  region: AWS_CONFIG.region,
}

// Initialize AWS Clients
export const s3Client = new S3Client(AWS_CONFIG)
export const athenaClient = new AthenaClient(AWS_CONFIG)
export const sagemakerClient = new SageMakerRuntimeClient(AWS_CONFIG)
export const bedrockClient = new BedrockRuntimeClient(AWS_CONFIG)
export const lambdaClient = new LambdaClient(AWS_CONFIG)
