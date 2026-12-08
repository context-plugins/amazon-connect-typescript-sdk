import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of workflow execution. */
export const StatusAmazonConnectServiceWorkflowsApi = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Split: "SPLIT",
  Retry: "RETRY",
  Cancelled: "CANCELLED",
} as const;
export type StatusAmazonConnectServiceWorkflowsApi =
  | (typeof StatusAmazonConnectServiceWorkflowsApi)[keyof typeof StatusAmazonConnectServiceWorkflowsApi]
  | (string & {});

export const statusAmazonConnectServiceWorkflowsApiSchema: EnumSchema<StatusAmazonConnectServiceWorkflowsApi> =
  s.enumOf<StatusAmazonConnectServiceWorkflowsApi>(StatusAmazonConnectServiceWorkflowsApi);
