import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalMetricResultSchema, type HistoricalMetricResult } from "./historical-metric-result.js";

export type GetMetricDataResponse = {
  /**
   * If there are additional results, this is the token for the next set of results. The token
   * expires after 5 minutes from the time it is created. Subsequent requests that use the token
   * must use the same request parameters as the request that generated the token.
   */
  nextToken?: string;
  /**
   * Information about the historical metrics. If no grouping is specified, a summary of metric data
   * is returned.
   */
  metricResults?: HistoricalMetricResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricDataResponseSchema: Schema<GetMetricDataResponse> = s.object<GetMetricDataResponse>(
  {
    nextToken: s.optional(s.string()),
    metricResults: s.optional(s.array(s.lazy(() => historicalMetricResultSchema))),
    _keysMap: {
      nextToken: "NextToken",
      metricResults: "MetricResults",
    },
  },
  { additionalProperties: s.json() },
);
