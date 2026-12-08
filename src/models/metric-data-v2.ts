import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricV2Schema, type MetricV2 } from "./metric-v2.js";

export type MetricDataV2 = {
  metric?: MetricV2;
  /** The corresponding value of the metric returned in the response. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDataV2Schema: Schema<MetricDataV2> = s.object<MetricDataV2>(
  {
    metric: s.optional(s.lazy(() => metricV2Schema)),
    value: s.optional(s.float64()),
    _keysMap: {
      metric: "Metric",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
