import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileSearchCriteriaSchema,
  type RoutingProfileSearchCriteria,
} from "./routing-profile-search-criteria.js";
import {
  routingProfileSearchFilterSchema,
  type RoutingProfileSearchFilter,
} from "./routing-profile-search-filter.js";

export type SearchRoutingProfilesRequest = {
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
  searchFilter?: RoutingProfileSearchFilter;
  searchCriteria?: RoutingProfileSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRoutingProfilesRequestSchema: Schema<SearchRoutingProfilesRequest> =
  s.object<SearchRoutingProfilesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => routingProfileSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => routingProfileSearchCriteriaSchema)),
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
