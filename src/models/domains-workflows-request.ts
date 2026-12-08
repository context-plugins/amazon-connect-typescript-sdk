import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceWorkflowsApiSchema,
  type StatusAmazonConnectServiceWorkflowsApi,
} from "./status-amazon-connect-service-workflows-api.js";
import { workflowTypeSchema, type WorkflowType } from "./workflow-type.js";

export type DomainsWorkflowsRequest = {
  /** The type of workflow. The only supported value is APPFLOW_INTEGRATION. */
  workflowType?: WorkflowType;
  /** Status of workflow execution. */
  status?: StatusAmazonConnectServiceWorkflowsApi;
  /** Retrieve workflows started after timestamp. */
  queryStartDate?: Date;
  /** Retrieve workflows ended after timestamp. */
  queryEndDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsWorkflowsRequestSchema: Schema<DomainsWorkflowsRequest> =
  s.object<DomainsWorkflowsRequest>(
    {
      workflowType: s.optional(s.lazy(() => workflowTypeSchema)),
      status: s.optional(s.lazy(() => statusAmazonConnectServiceWorkflowsApiSchema)),
      queryStartDate: s.optional(s.dateTime()),
      queryEndDate: s.optional(s.dateTime()),
      _keysMap: {
        workflowType: "WorkflowType",
        status: "Status",
        queryStartDate: "QueryStartDate",
        queryEndDate: "QueryEndDate",
      },
    },
    { additionalProperties: s.json() },
  );
