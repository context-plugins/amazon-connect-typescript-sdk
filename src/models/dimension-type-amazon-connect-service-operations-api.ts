import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to segment on. */
export const DimensionTypeAmazonConnectServiceOperationsApi = {
  Inclusive: "INCLUSIVE",
  Exclusive: "EXCLUSIVE",
  Contains: "CONTAINS",
  BeginsWith: "BEGINS_WITH",
  EndsWith: "ENDS_WITH",
} as const;
export type DimensionTypeAmazonConnectServiceOperationsApi =
  | (typeof DimensionTypeAmazonConnectServiceOperationsApi)[keyof typeof DimensionTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const dimensionTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<DimensionTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<DimensionTypeAmazonConnectServiceOperationsApi>(DimensionTypeAmazonConnectServiceOperationsApi);
