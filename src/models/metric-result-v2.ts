import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDataV2Schema, type MetricDataV2 } from "./metric-data-v2.js";
import { metricIntervalSchema, type MetricInterval } from "./metric-interval.js";

export type MetricResultV2 = {
  /** The dimension for the metrics. */
  dimensions?: Record<string, string>;
  metricInterval?: MetricInterval;
  /** The set of metrics. */
  collections?: MetricDataV2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricResultV2Schema: Schema<MetricResultV2> = s.object<MetricResultV2>(
  {
    dimensions: s.optional(s.record(s.string(), s.string())),
    metricInterval: s.optional(s.lazy(() => metricIntervalSchema)),
    collections: s.optional(s.array(s.lazy(() => metricDataV2Schema))),
    _keysMap: {
      dimensions: "Dimensions",
      metricInterval: "MetricInterval",
      collections: "Collections",
    },
  },
  { additionalProperties: s.json() },
);
