import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalMetricSchema, type HistoricalMetric } from "./historical-metric.js";

export type HistoricalMetricData = {
  metric?: HistoricalMetric;
  /** The value of the metric. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalMetricDataSchema: Schema<HistoricalMetricData> = s.object<HistoricalMetricData>(
  {
    metric: s.optional(s.lazy(() => historicalMetricSchema)),
    value: s.optional(s.float64()),
    _keysMap: {
      metric: "Metric",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
