import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current operational status of the recommender schema. */
export const StatusRecommenderSchemaSummary = {
  Active: "ACTIVE",
  Deleting: "DELETING",
} as const;
export type StatusRecommenderSchemaSummary =
  | (typeof StatusRecommenderSchemaSummary)[keyof typeof StatusRecommenderSchemaSummary]
  | (string & {});

export const statusRecommenderSchemaSummarySchema: EnumSchema<StatusRecommenderSchemaSummary> =
  s.enumOf<StatusRecommenderSchemaSummary>(StatusRecommenderSchemaSummary);
