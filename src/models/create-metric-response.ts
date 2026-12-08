import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMetricResponse = {
  /** The Amazon Resource Name (ARN) of the metric. */
  metricArn: string;
  /** The identifier of the metric. */
  metricId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMetricResponseSchema: Schema<CreateMetricResponse> = s.object<CreateMetricResponse>(
  {
    metricArn: s.string(),
    metricId: s.string(),
    _keysMap: {
      metricArn: "MetricArn",
      metricId: "MetricId",
    },
  },
  { additionalProperties: s.json() },
);
