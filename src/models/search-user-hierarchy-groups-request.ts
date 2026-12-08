import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userHierarchyGroupSearchCriteriaSchema,
  type UserHierarchyGroupSearchCriteria,
} from "./user-hierarchy-group-search-criteria.js";
import {
  userHierarchyGroupSearchFilterSchema,
  type UserHierarchyGroupSearchFilter,
} from "./user-hierarchy-group-search-filter.js";

export type SearchUserHierarchyGroupsRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of the
   * instance.
   */
  instanceId: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  searchFilter?: UserHierarchyGroupSearchFilter;
  searchCriteria?: UserHierarchyGroupSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUserHierarchyGroupsRequestSchema: Schema<SearchUserHierarchyGroupsRequest> =
  s.object<SearchUserHierarchyGroupsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => userHierarchyGroupSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => userHierarchyGroupSearchCriteriaSchema)),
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
