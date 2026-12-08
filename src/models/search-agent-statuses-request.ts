import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusSearchCriteriaSchema,
  type AgentStatusSearchCriteria,
} from "./agent-status-search-criteria.js";
import { agentStatusSearchFilterSchema, type AgentStatusSearchFilter } from "./agent-status-search-filter.js";

export type SearchAgentStatusesRequest = {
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
  searchFilter?: AgentStatusSearchFilter;
  searchCriteria?: AgentStatusSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchAgentStatusesRequestSchema: Schema<SearchAgentStatusesRequest> =
  s.object<SearchAgentStatusesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => agentStatusSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => agentStatusSearchCriteriaSchema)),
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
