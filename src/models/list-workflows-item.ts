import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceWorkflowsApiSchema,
  type StatusAmazonConnectServiceWorkflowsApi,
} from "./status-amazon-connect-service-workflows-api.js";

export type ListWorkflowsItem = {
  /**
   * The type of workflow. The only supported value is APPFLOW_INTEGRATION.
   *
   * @default "APPFLOW_INTEGRATION"
   */
  workflowType?: "APPFLOW_INTEGRATION";
  /** Unique identifier for the workflow. */
  workflowId: string;
  /** Status of workflow execution. */
  status: StatusAmazonConnectServiceWorkflowsApi;
  /** Description for workflow execution status. */
  statusDescription: string;
  /** Creation timestamp for workflow. */
  createdAt: Date;
  /** Last updated timestamp for workflow. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkflowsItemSchema: Schema<ListWorkflowsItem> = s.object<ListWorkflowsItem>(
  {
    workflowType: s.defaulted(s.literal("APPFLOW_INTEGRATION"), "APPFLOW_INTEGRATION"),
    workflowId: s.string(),
    status: statusAmazonConnectServiceWorkflowsApiSchema,
    statusDescription: s.string(),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    _keysMap: {
      workflowType: "WorkflowType",
      workflowId: "WorkflowId",
      status: "Status",
      statusDescription: "StatusDescription",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
