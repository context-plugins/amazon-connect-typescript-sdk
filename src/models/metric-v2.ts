import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricFilterV2Schema, type MetricFilterV2 } from "./metric-filter-v2.js";
import { thresholdV2Schema, type ThresholdV2 } from "./threshold-v2.js";

export type MetricV2 = {
  /** The name of the metric. */
  name?: string;
  /** Contains information about the threshold for service level metrics. */
  threshold?: ThresholdV2[];
  /**
   * Historical metrics or custom metrics can be referenced via this field. This field is a valid
   * Connect Customer Arn or a UUID
   */
  metricId?: string;
  /** Contains the filters to be used when returning data. */
  metricFilters?: MetricFilterV2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricV2Schema: Schema<MetricV2> = s.object<MetricV2>(
  {
    name: s.optional(s.string()),
    threshold: s.optional(s.array(s.lazy(() => thresholdV2Schema))),
    metricId: s.optional(s.string()),
    metricFilters: s.optional(s.array(s.lazy(() => metricFilterV2Schema))),
    _keysMap: {
      name: "Name",
      threshold: "Threshold",
      metricId: "MetricId",
      metricFilters: "MetricFilters",
    },
  },
  { additionalProperties: s.json() },
);
