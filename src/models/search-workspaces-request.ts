import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSearchCriteriaSchema, type WorkspaceSearchCriteria } from "./workspace-search-criteria.js";
import { workspaceSearchFilterSchema, type WorkspaceSearchFilter } from "./workspace-search-filter.js";

export type SearchWorkspacesRequest = {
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
  searchFilter?: WorkspaceSearchFilter;
  searchCriteria?: WorkspaceSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchWorkspacesRequestSchema: Schema<SearchWorkspacesRequest> =
  s.object<SearchWorkspacesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => workspaceSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => workspaceSearchCriteriaSchema)),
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
