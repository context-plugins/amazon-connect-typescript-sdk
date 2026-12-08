import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentMetricResultSchema, type CurrentMetricResult } from "./current-metric-result.js";

export type GetCurrentMetricDataResponse = {
  /**
   * If there are additional results, this is the token for the next set of results. The token
   * expires after 5 minutes from the time it is created. Subsequent requests that use the token
   * must use the same request parameters as the request that generated the token.
   */
  nextToken?: string;
  /** Information about the real-time metrics. */
  metricResults?: CurrentMetricResult[];
  /** The time at which the metrics were retrieved and cached for pagination. */
  dataSnapshotTime?: Date;
  /** The total count of the result, regardless of the current page size. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCurrentMetricDataResponseSchema: Schema<GetCurrentMetricDataResponse> =
  s.object<GetCurrentMetricDataResponse>(
    {
      nextToken: s.optional(s.string()),
      metricResults: s.optional(s.array(s.lazy(() => currentMetricResultSchema))),
      dataSnapshotTime: s.optional(s.dateTime()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        metricResults: "MetricResults",
        dataSnapshotTime: "DataSnapshotTime",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
