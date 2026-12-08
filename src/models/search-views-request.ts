import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { viewSearchCriteriaSchema, type ViewSearchCriteria } from "./view-search-criteria.js";
import { viewSearchFilterSchema, type ViewSearchFilter } from "./view-search-filter.js";

export type SearchViewsRequest = {
  /**
   * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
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
  searchFilter?: ViewSearchFilter;
  searchCriteria?: ViewSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchViewsRequestSchema: Schema<SearchViewsRequest> = s.object<SearchViewsRequest>(
  {
    instanceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    searchFilter: s.optional(s.lazy(() => viewSearchFilterSchema)),
    searchCriteria: s.optional(s.lazy(() => viewSearchCriteriaSchema)),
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
