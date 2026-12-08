import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowSearchCriteriaSchema,
  type ContactFlowSearchCriteria,
} from "./contact-flow-search-criteria.js";
import { contactFlowSearchFilterSchema, type ContactFlowSearchFilter } from "./contact-flow-search-filter.js";

export type SearchContactFlowsRequest = {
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
  searchFilter?: ContactFlowSearchFilter;
  searchCriteria?: ContactFlowSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactFlowsRequestSchema: Schema<SearchContactFlowsRequest> =
  s.object<SearchContactFlowsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => contactFlowSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => contactFlowSearchCriteriaSchema)),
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
