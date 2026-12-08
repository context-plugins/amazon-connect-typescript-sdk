import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current operational status of the recommender filter. */
export const StatusRecommenderFilterSummary = {
  Active: "ACTIVE",
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusRecommenderFilterSummary =
  | (typeof StatusRecommenderFilterSummary)[keyof typeof StatusRecommenderFilterSummary]
  | (string & {});

export const statusRecommenderFilterSummarySchema: EnumSchema<StatusRecommenderFilterSummary> =
  s.enumOf<StatusRecommenderFilterSummary>(StatusRecommenderFilterSummary);
