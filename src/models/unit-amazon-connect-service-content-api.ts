import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated display unit for the metric. */
export const UnitAmazonConnectServiceContentApi = {
  Integer: "INTEGER",
  Double: "DOUBLE",
  Percent: "PERCENT",
  Seconds: "SECONDS",
} as const;
export type UnitAmazonConnectServiceContentApi =
  | (typeof UnitAmazonConnectServiceContentApi)[keyof typeof UnitAmazonConnectServiceContentApi]
  | (string & {});

export const unitAmazonConnectServiceContentApiSchema: EnumSchema<UnitAmazonConnectServiceContentApi> =
  s.enumOf<UnitAmazonConnectServiceContentApi>(UnitAmazonConnectServiceContentApi);
