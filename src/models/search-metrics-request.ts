import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSearchCriteriaSchema, type MetricSearchCriteria } from "./metric-search-criteria.js";
import { metricSearchFilterSchema, type MetricSearchFilter } from "./metric-search-filter.js";

export type SearchMetricsRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  searchFilter?: MetricSearchFilter;
  searchCriteria?: MetricSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchMetricsRequestSchema: Schema<SearchMetricsRequest> = s.object<SearchMetricsRequest>(
  {
    instanceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    searchFilter: s.optional(s.lazy(() => metricSearchFilterSchema)),
    searchCriteria: s.optional(s.lazy(() => metricSearchCriteriaSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      nextToken: "NextToken",
      maxResults: "MaxResults",
      searchFilter: "SearchFilter",
      searchCriteria: "SearchCriteria",
    },
  },
  { additionalProperties: s.json() },
);
