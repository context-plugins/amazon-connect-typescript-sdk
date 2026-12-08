import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the filter. Valid values: METRIC_LEVEL | RESOURCE_LEVEL. */
export const TypeAmazonConnectServiceMetricsApi = {
  MetricLevel: "METRIC_LEVEL",
  ResourceLevel: "RESOURCE_LEVEL",
} as const;
export type TypeAmazonConnectServiceMetricsApi =
  | (typeof TypeAmazonConnectServiceMetricsApi)[keyof typeof TypeAmazonConnectServiceMetricsApi]
  | (string & {});

export const typeAmazonConnectServiceMetricsApiSchema: EnumSchema<TypeAmazonConnectServiceMetricsApi> =
  s.enumOf<TypeAmazonConnectServiceMetricsApi>(TypeAmazonConnectServiceMetricsApi);
