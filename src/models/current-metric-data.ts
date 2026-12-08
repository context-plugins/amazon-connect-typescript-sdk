import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentMetricSchema, type CurrentMetric } from "./current-metric.js";

export type CurrentMetricData = {
  metric?: CurrentMetric;
  /** The value of the metric. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentMetricDataSchema: Schema<CurrentMetricData> = s.object<CurrentMetricData>(
  {
    metric: s.optional(s.lazy(() => currentMetricSchema)),
    value: s.optional(s.float64()),
    _keysMap: {
      metric: "Metric",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
