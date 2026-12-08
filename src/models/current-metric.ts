import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameCurrentMetricSchema, type NameCurrentMetric } from "./name-current-metric.js";
import {
  unitAmazonConnectServiceMetricsApiSchema,
  type UnitAmazonConnectServiceMetricsApi,
} from "./unit-amazon-connect-service-metrics-api.js";

export type CurrentMetric = {
  /** The name of the metric. */
  name?: NameCurrentMetric;
  /**
   * Out of the box current metrics or custom metrics can be referenced via this field. This field
   * is a valid AWS Connect Arn or a UUID.
   */
  metricId?: string;
  /** The Unit parameter is not supported for custom metrics. The unit for the metric. */
  unit?: UnitAmazonConnectServiceMetricsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentMetricSchema: Schema<CurrentMetric> = s.object<CurrentMetric>(
  {
    name: s.optional(s.lazy(() => nameCurrentMetricSchema)),
    metricId: s.optional(s.string()),
    unit: s.optional(s.lazy(() => unitAmazonConnectServiceMetricsApiSchema)),
    _keysMap: {
      name: "Name",
      metricId: "MetricId",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
