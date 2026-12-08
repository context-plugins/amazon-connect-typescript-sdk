import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Unit parameter is not supported for custom metrics. The unit for the metric. */
export const UnitAmazonConnectServiceMetricsApi = {
  Seconds: "SECONDS",
  Count: "COUNT",
  Percent: "PERCENT",
} as const;
export type UnitAmazonConnectServiceMetricsApi =
  | (typeof UnitAmazonConnectServiceMetricsApi)[keyof typeof UnitAmazonConnectServiceMetricsApi]
  | (string & {});

export const unitAmazonConnectServiceMetricsApiSchema: EnumSchema<UnitAmazonConnectServiceMetricsApi> =
  s.enumOf<UnitAmazonConnectServiceMetricsApi>(UnitAmazonConnectServiceMetricsApi);
