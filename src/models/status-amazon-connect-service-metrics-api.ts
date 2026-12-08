import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status of the metric. Valid values: PUBLISHED | SAVED. */
export const StatusAmazonConnectServiceMetricsApi = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusAmazonConnectServiceMetricsApi =
  | (typeof StatusAmazonConnectServiceMetricsApi)[keyof typeof StatusAmazonConnectServiceMetricsApi]
  | (string & {});

export const statusAmazonConnectServiceMetricsApiSchema: EnumSchema<StatusAmazonConnectServiceMetricsApi> =
  s.enumOf<StatusAmazonConnectServiceMetricsApi>(StatusAmazonConnectServiceMetricsApi);
