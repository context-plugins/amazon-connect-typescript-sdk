import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseSearchCriteriaSchema, type TestCaseSearchCriteria } from "./test-case-search-criteria.js";
import { testCaseSearchFilterSchema, type TestCaseSearchFilter } from "./test-case-search-filter.js";

export type SearchTestCasesRequest = {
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
  searchFilter?: TestCaseSearchFilter;
  searchCriteria?: TestCaseSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTestCasesRequestSchema: Schema<SearchTestCasesRequest> = s.object<SearchTestCasesRequest>(
  {
    instanceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    searchFilter: s.optional(s.lazy(() => testCaseSearchFilterSchema)),
    searchCriteria: s.optional(s.lazy(() => testCaseSearchCriteriaSchema)),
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
