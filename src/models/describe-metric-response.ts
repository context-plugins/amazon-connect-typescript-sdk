import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDefinitionSchema, type MetricDefinition } from "./metric-definition.js";

export type DescribeMetricResponse = {
  metric: MetricDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetricResponseSchema: Schema<DescribeMetricResponse> = s.object<DescribeMetricResponse>(
  {
    metric: metricDefinitionSchema,
    _keysMap: {
      metric: "Metric",
    },
  },
  { additionalProperties: s.json() },
);
