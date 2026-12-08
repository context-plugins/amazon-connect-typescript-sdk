import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the recommender, indicating whether it is active, creating, updating, or in
 * another state.
 */
export const StatusAmazonConnectServiceRecommendersApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Inactive: "INACTIVE",
  Starting: "STARTING",
  Deleting: "DELETING",
} as const;
export type StatusAmazonConnectServiceRecommendersApi =
  | (typeof StatusAmazonConnectServiceRecommendersApi)[keyof typeof StatusAmazonConnectServiceRecommendersApi]
  | (string & {});

export const statusAmazonConnectServiceRecommendersApiSchema: EnumSchema<StatusAmazonConnectServiceRecommendersApi> =
  s.enumOf<StatusAmazonConnectServiceRecommendersApi>(StatusAmazonConnectServiceRecommendersApi);
