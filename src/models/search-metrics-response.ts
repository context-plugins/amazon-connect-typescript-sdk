import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricDefinitionAmazonConnectServiceOperationsApiSchema,
  type MetricDefinitionAmazonConnectServiceOperationsApi,
} from "./metric-definition-amazon-connect-service-operations-api.js";

export type SearchMetricsResponse = {
  /** The metrics that matched the search criteria. */
  metrics?: MetricDefinitionAmazonConnectServiceOperationsApi[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The approximate total number of metrics that matched your search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchMetricsResponseSchema: Schema<SearchMetricsResponse> = s.object<SearchMetricsResponse>(
  {
    metrics: s.optional(s.array(s.lazy(() => metricDefinitionAmazonConnectServiceOperationsApiSchema))),
    nextToken: s.optional(s.string()),
    approximateTotalCount: s.optional(s.int()),
    _keysMap: {
      metrics: "Metrics",
      nextToken: "NextToken",
      approximateTotalCount: "ApproximateTotalCount",
    },
  },
  { additionalProperties: s.json() },
);
