import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort order for the attribute (ascending or descending). */
export const OrderAmazonConnectServiceSegmentDefinitionsApi = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderAmazonConnectServiceSegmentDefinitionsApi =
  | (typeof OrderAmazonConnectServiceSegmentDefinitionsApi)[keyof typeof OrderAmazonConnectServiceSegmentDefinitionsApi]
  | (string & {});

export const orderAmazonConnectServiceSegmentDefinitionsApiSchema: EnumSchema<OrderAmazonConnectServiceSegmentDefinitionsApi> =
  s.enumOf<OrderAmazonConnectServiceSegmentDefinitionsApi>(OrderAmazonConnectServiceSegmentDefinitionsApi);
