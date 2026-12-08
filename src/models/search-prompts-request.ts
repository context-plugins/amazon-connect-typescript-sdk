import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptSearchCriteriaSchema, type PromptSearchCriteria } from "./prompt-search-criteria.js";
import { promptSearchFilterSchema, type PromptSearchFilter } from "./prompt-search-filter.js";

export type SearchPromptsRequest = {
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
  searchFilter?: PromptSearchFilter;
  searchCriteria?: PromptSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchPromptsRequestSchema: Schema<SearchPromptsRequest> = s.object<SearchPromptsRequest>(
  {
    instanceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    searchFilter: s.optional(s.lazy(() => promptSearchFilterSchema)),
    searchCriteria: s.optional(s.lazy(() => promptSearchCriteriaSchema)),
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
