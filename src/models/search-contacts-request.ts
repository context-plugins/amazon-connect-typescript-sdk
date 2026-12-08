import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchContactsTimeRangeSchema, type SearchContactsTimeRange } from "./search-contacts-time-range.js";
import { searchCriteriaSchema, type SearchCriteria } from "./search-criteria.js";
import { sortSchema, type Sort } from "./sort.js";

export type SearchContactsRequest = {
  /**
   * The identifier of Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  timeRange: SearchContactsTimeRange;
  searchCriteria?: SearchCriteria;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  sort?: Sort;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsRequestSchema: Schema<SearchContactsRequest> = s.object<SearchContactsRequest>(
  {
    instanceId: s.string(),
    timeRange: searchContactsTimeRangeSchema,
    searchCriteria: s.optional(s.lazy(() => searchCriteriaSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    sort: s.optional(s.lazy(() => sortSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      timeRange: "TimeRange",
      searchCriteria: "SearchCriteria",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      sort: "Sort",
    },
  },
  { additionalProperties: s.json() },
);
