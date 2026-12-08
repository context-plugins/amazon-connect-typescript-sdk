import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current operational status of the recommender. */
export const StatusRecommenderSummary = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Inactive: "INACTIVE",
  Starting: "STARTING",
  Deleting: "DELETING",
} as const;
export type StatusRecommenderSummary =
  | (typeof StatusRecommenderSummary)[keyof typeof StatusRecommenderSummary]
  | (string & {});

export const statusRecommenderSummarySchema: EnumSchema<StatusRecommenderSummary> =
  s.enumOf<StatusRecommenderSummary>(StatusRecommenderSummary);
