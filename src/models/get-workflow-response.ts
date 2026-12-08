import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceWorkflowsApiSchema,
  type StatusAmazonConnectServiceWorkflowsApi,
} from "./status-amazon-connect-service-workflows-api.js";
import { workflowAttributesSchema, type WorkflowAttributes } from "./workflow-attributes.js";
import { workflowMetricsSchema, type WorkflowMetrics } from "./workflow-metrics.js";
import { workflowTypeSchema, type WorkflowType } from "./workflow-type.js";

export type GetWorkflowResponse = {
  /** Unique identifier for the workflow. */
  workflowId?: string;
  /** The type of workflow. The only supported value is APPFLOW_INTEGRATION. */
  workflowType?: WorkflowType;
  /** Status of workflow execution. */
  status?: StatusAmazonConnectServiceWorkflowsApi;
  /** Workflow error messages during execution (if any). */
  errorDescription?: string;
  /** The timestamp that represents when workflow execution started. */
  startDate?: Date;
  /** The timestamp that represents when workflow execution last updated. */
  lastUpdatedAt?: Date;
  attributes?: WorkflowAttributes;
  metrics?: WorkflowMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowResponseSchema: Schema<GetWorkflowResponse> = s.object<GetWorkflowResponse>(
  {
    workflowId: s.optional(s.string()),
    workflowType: s.optional(s.lazy(() => workflowTypeSchema)),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceWorkflowsApiSchema)),
    errorDescription: s.optional(s.string()),
    startDate: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    attributes: s.optional(s.lazy(() => workflowAttributesSchema)),
    metrics: s.optional(s.lazy(() => workflowMetricsSchema)),
    _keysMap: {
      workflowId: "WorkflowId",
      workflowType: "WorkflowType",
      status: "Status",
      errorDescription: "ErrorDescription",
      startDate: "StartDate",
      lastUpdatedAt: "LastUpdatedAt",
      attributes: "Attributes",
      metrics: "Metrics",
    },
  },
  { additionalProperties: s.json() },
);
