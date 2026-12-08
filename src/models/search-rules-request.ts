import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulesSearchCriteriaSchema, type RulesSearchCriteria } from "./rules-search-criteria.js";
import { rulesSearchFilterSchema, type RulesSearchFilter } from "./rules-search-filter.js";

export type SearchRulesRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  searchCriteria?: RulesSearchCriteria;
  searchFilter?: RulesSearchFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRulesRequestSchema: Schema<SearchRulesRequest> = s.object<SearchRulesRequest>(
  {
    instanceId: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    searchCriteria: s.optional(s.lazy(() => rulesSearchCriteriaSchema)),
    searchFilter: s.optional(s.lazy(() => rulesSearchFilterSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      searchCriteria: "SearchCriteria",
      searchFilter: "SearchFilter",
    },
  },
  { additionalProperties: s.json() },
);
