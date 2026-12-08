import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTagsSearchCriteriaSchema,
  type ResourceTagsSearchCriteria,
} from "./resource-tags-search-criteria.js";

export type SearchResourceTagsRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instanceId in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The list of resource types to be used to search tags from. If not provided or if any empty list
   * is provided, this API will search from all supported resource types. Note that lowercase and -
   * are required. Supported resource types agent agent-state routing-profile standard-queue
   * security-profile operating-hours prompt contact-flow flow- module transfer-destination (also
   * known as quick connect) metric
   */
  resourceTypes?: string[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  searchCriteria?: ResourceTagsSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchResourceTagsRequestSchema: Schema<SearchResourceTagsRequest> =
  s.object<SearchResourceTagsRequest>(
    {
      instanceId: s.string(),
      resourceTypes: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchCriteria: s.optional(s.lazy(() => resourceTagsSearchCriteriaSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        resourceTypes: "ResourceTypes",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        searchCriteria: "SearchCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
