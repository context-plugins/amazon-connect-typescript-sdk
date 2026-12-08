import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusMetricSummarySchema, type StatusMetricSummary } from "./status-metric-summary.js";
import { typeMetricSummarySchema, type TypeMetricSummary } from "./type-metric-summary.js";

export type MetricSummary = {
  /** The Amazon Resource Name (ARN) of the metric. */
  arn: string;
  /** The identifier of the metric. */
  id: string;
  /** The name of the metric. */
  name: string;
  /** The publish status of the metric. */
  status: StatusMetricSummary;
  /** The type of the metric. */
  type: TypeMetricSummary;
  /** The region where the metric was last modified. */
  lastModifiedRegion?: string;
  /** The timestamp of when the metric was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSummarySchema: Schema<MetricSummary> = s.object<MetricSummary>(
  {
    arn: s.string(),
    id: s.string(),
    name: s.string(),
    status: statusMetricSummarySchema,
    type: typeMetricSummarySchema,
    lastModifiedRegion: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      status: "Status",
      type: "Type",
      lastModifiedRegion: "LastModifiedRegion",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
