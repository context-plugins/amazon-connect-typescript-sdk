import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recommender filter. */
export const StatusAmazonConnectServiceRecommenderFiltersApi = {
  Active: "ACTIVE",
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusAmazonConnectServiceRecommenderFiltersApi =
  | (typeof StatusAmazonConnectServiceRecommenderFiltersApi)[keyof typeof StatusAmazonConnectServiceRecommenderFiltersApi]
  | (string & {});

export const statusAmazonConnectServiceRecommenderFiltersApiSchema: EnumSchema<StatusAmazonConnectServiceRecommenderFiltersApi> =
  s.enumOf<StatusAmazonConnectServiceRecommenderFiltersApi>(StatusAmazonConnectServiceRecommenderFiltersApi);
