import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Workflow step status for APPFLOW_INTEGRATION workflow. */
export const StatusAmazonConnectServiceOperationsApi = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Split: "SPLIT",
  Retry: "RETRY",
  Cancelled: "CANCELLED",
} as const;
export type StatusAmazonConnectServiceOperationsApi =
  | (typeof StatusAmazonConnectServiceOperationsApi)[keyof typeof StatusAmazonConnectServiceOperationsApi]
  | (string & {});

export const statusAmazonConnectServiceOperationsApiSchema: EnumSchema<StatusAmazonConnectServiceOperationsApi> =
  s.enumOf<StatusAmazonConnectServiceOperationsApi>(StatusAmazonConnectServiceOperationsApi);
