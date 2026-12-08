import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricResultV2Schema, type MetricResultV2 } from "./metric-result-v2.js";

export type GetMetricDataV2Response = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /**
   * Information about the metrics requested in the API request If no grouping is specified, a
   * summary of metric data is returned.
   */
  metricResults?: MetricResultV2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricDataV2ResponseSchema: Schema<GetMetricDataV2Response> =
  s.object<GetMetricDataV2Response>(
    {
      nextToken: s.optional(s.string()),
      metricResults: s.optional(s.array(s.lazy(() => metricResultV2Schema))),
      _keysMap: {
        nextToken: "NextToken",
        metricResults: "MetricResults",
      },
    },
    { additionalProperties: s.json() },
  );
