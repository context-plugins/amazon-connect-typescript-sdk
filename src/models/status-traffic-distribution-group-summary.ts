import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the traffic distribution group. CREATION_IN_PROGRESS means the previous
 * CreateTrafficDistributionGroup operation is still in progress and has not yet completed. ACTIVE
 * means the previous CreateTrafficDistributionGroup operation has succeeded. CREATION_FAILED
 * indicates that the previous CreateTrafficDistributionGroup operation has failed. PENDING_DELETION
 * means the previous DeleteTrafficDistributionGroup operation is still in progress and has not yet
 * completed. DELETION_FAILED means the previous DeleteTrafficDistributionGroup operation has
 * failed. UPDATE_IN_PROGRESS means the prev
 */
export const StatusTrafficDistributionGroupSummary = {
  CreationInProgress: "CREATION_IN_PROGRESS",
  Active: "ACTIVE",
  CreationFailed: "CREATION_FAILED",
  PendingDeletion: "PENDING_DELETION",
  DeletionFailed: "DELETION_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
} as const;
export type StatusTrafficDistributionGroupSummary =
  | (typeof StatusTrafficDistributionGroupSummary)[keyof typeof StatusTrafficDistributionGroupSummary]
  | (string & {});

export const statusTrafficDistributionGroupSummarySchema: EnumSchema<StatusTrafficDistributionGroupSummary> =
  s.enumOf<StatusTrafficDistributionGroupSummary>(StatusTrafficDistributionGroupSummary);
