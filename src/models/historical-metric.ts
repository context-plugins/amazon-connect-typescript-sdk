import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameHistoricalMetricSchema, type NameHistoricalMetric } from "./name-historical-metric.js";
import {
  statisticAmazonConnectServiceMetricsApiSchema,
  type StatisticAmazonConnectServiceMetricsApi,
} from "./statistic-amazon-connect-service-metrics-api.js";
import { thresholdSchema, type Threshold } from "./threshold.js";
import { unitHistoricalMetricSchema, type UnitHistoricalMetric } from "./unit-historical-metric.js";

export type HistoricalMetric = {
  /**
   * The name of the metric. Following is a list of each supported metric mapped to the UI name,
   * linked to a detailed description in the Connect Customer Administrator Guide. ABANDON_TIME
   * Unit: SECONDS Statistic: AVG UI name: Average queue abandon time AFTER_CONTACT_WORK_TIME Unit:
   * SECONDS Statistic: AVG UI name: After contact work time API_CONTACTS_HANDLED Unit: COUNT
   * Statistic: SUM UI name: API contacts handled AVG_HOLD_TIME Unit: SECONDS Statistic: AVG UI
   * name: Average customer hold time CALLBACK_CONTACTS_HANDLED Unit: COUNT Statistic: SUM UI name:
   * Callback contacts handled CONTACTS_ABANDONED Un
   */
  name?: NameHistoricalMetric;
  threshold?: Threshold;
  /** The statistic for the metric. */
  statistic?: StatisticAmazonConnectServiceMetricsApi;
  /** The unit for the metric. */
  unit?: UnitHistoricalMetric;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalMetricSchema: Schema<HistoricalMetric> = s.object<HistoricalMetric>(
  {
    name: s.optional(s.lazy(() => nameHistoricalMetricSchema)),
    threshold: s.optional(s.lazy(() => thresholdSchema)),
    statistic: s.optional(s.lazy(() => statisticAmazonConnectServiceMetricsApiSchema)),
    unit: s.optional(s.lazy(() => unitHistoricalMetricSchema)),
    _keysMap: {
      name: "Name",
      threshold: "Threshold",
      statistic: "Statistic",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
