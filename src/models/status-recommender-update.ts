import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the recommender update operation. */
export const StatusRecommenderUpdate = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Inactive: "INACTIVE",
  Starting: "STARTING",
  Deleting: "DELETING",
} as const;
export type StatusRecommenderUpdate =
  | (typeof StatusRecommenderUpdate)[keyof typeof StatusRecommenderUpdate]
  | (string & {});

export const statusRecommenderUpdateSchema: EnumSchema<StatusRecommenderUpdate> =
  s.enumOf<StatusRecommenderUpdate>(StatusRecommenderUpdate);
