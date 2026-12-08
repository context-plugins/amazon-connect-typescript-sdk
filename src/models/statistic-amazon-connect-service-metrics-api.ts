import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic for the metric. */
export const StatisticAmazonConnectServiceMetricsApi = {
  Sum: "SUM",
  Max: "MAX",
  Avg: "AVG",
} as const;
export type StatisticAmazonConnectServiceMetricsApi =
  | (typeof StatisticAmazonConnectServiceMetricsApi)[keyof typeof StatisticAmazonConnectServiceMetricsApi]
  | (string & {});

export const statisticAmazonConnectServiceMetricsApiSchema: EnumSchema<StatisticAmazonConnectServiceMetricsApi> =
  s.enumOf<StatisticAmazonConnectServiceMetricsApi>(StatisticAmazonConnectServiceMetricsApi);
