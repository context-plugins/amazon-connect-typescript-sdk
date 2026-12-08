import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSearchCriteriaSchema, type UserSearchCriteria } from "./user-search-criteria.js";
import { userSearchFilterSchema, type UserSearchFilter } from "./user-search-filter.js";

export type SearchUsersRequest = {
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
  searchFilter?: UserSearchFilter;
  searchCriteria?: UserSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUsersRequestSchema: Schema<SearchUsersRequest> = s.object<SearchUsersRequest>(
  {
    instanceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    searchFilter: s.optional(s.lazy(() => userSearchFilterSchema)),
    searchCriteria: s.optional(s.lazy(() => userSearchCriteriaSchema)),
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
