import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceOperationsApiSchema,
  type StatusAmazonConnectServiceOperationsApi,
} from "./status-amazon-connect-service-operations-api.js";

export type AppflowIntegrationWorkflowStep = {
  /**
   * Name of the flow created during execution of workflow step. APPFLOW_INTEGRATION workflow type
   * creates an appflow flow during workflow step execution on the customers behalf.
   */
  flowName: string;
  /** Workflow step status for APPFLOW_INTEGRATION workflow. */
  status: StatusAmazonConnectServiceOperationsApi;
  /** Message indicating execution of workflow step for APPFLOW_INTEGRATION workflow. */
  executionMessage: string;
  /**
   * Total number of records processed during execution of workflow step for APPFLOW_INTEGRATION
   * workflow.
   */
  recordsProcessed: number;
  /**
   * Start datetime of records pulled in batch during execution of workflow step for
   * APPFLOW_INTEGRATION workflow.
   */
  batchRecordsStartTime: string;
  /**
   * End datetime of records pulled in batch during execution of workflow step for
   * APPFLOW_INTEGRATION workflow.
   */
  batchRecordsEndTime: string;
  /** Creation timestamp of workflow step for APPFLOW_INTEGRATION workflow. */
  createdAt: Date;
  /** Last updated timestamp for workflow step for APPFLOW_INTEGRATION workflow. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appflowIntegrationWorkflowStepSchema: Schema<AppflowIntegrationWorkflowStep> =
  s.object<AppflowIntegrationWorkflowStep>(
    {
      flowName: s.string(),
      status: statusAmazonConnectServiceOperationsApiSchema,
      executionMessage: s.string(),
      recordsProcessed: s.int(),
      batchRecordsStartTime: s.string(),
      batchRecordsEndTime: s.string(),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      _keysMap: {
        flowName: "FlowName",
        status: "Status",
        executionMessage: "ExecutionMessage",
        recordsProcessed: "RecordsProcessed",
        batchRecordsStartTime: "BatchRecordsStartTime",
        batchRecordsEndTime: "BatchRecordsEndTime",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
