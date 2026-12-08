import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recommender schema. */
export const StatusAmazonConnectServiceRecommenderSchemasApi = {
  Active: "ACTIVE",
  Deleting: "DELETING",
} as const;
export type StatusAmazonConnectServiceRecommenderSchemasApi =
  | (typeof StatusAmazonConnectServiceRecommenderSchemasApi)[keyof typeof StatusAmazonConnectServiceRecommenderSchemasApi]
  | (string & {});

export const statusAmazonConnectServiceRecommenderSchemasApiSchema: EnumSchema<StatusAmazonConnectServiceRecommenderSchemasApi> =
  s.enumOf<StatusAmazonConnectServiceRecommenderSchemasApi>(StatusAmazonConnectServiceRecommenderSchemasApi);
