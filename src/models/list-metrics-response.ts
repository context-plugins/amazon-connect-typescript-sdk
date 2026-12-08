import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSummarySchema, type MetricSummary } from "./metric-summary.js";

export type ListMetricsResponse = {
  /** The list of metric summaries. */
  metricSummaryList: MetricSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetricsResponseSchema: Schema<ListMetricsResponse> = s.object<ListMetricsResponse>(
  {
    metricSummaryList: s.array(s.lazy(() => metricSummarySchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      metricSummaryList: "MetricSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
