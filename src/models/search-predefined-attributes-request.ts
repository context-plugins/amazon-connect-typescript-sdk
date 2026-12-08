import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedAttributeSearchCriteriaSchema,
  type PredefinedAttributeSearchCriteria,
} from "./predefined-attribute-search-criteria.js";

export type SearchPredefinedAttributesRequest = {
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
  searchCriteria?: PredefinedAttributeSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchPredefinedAttributesRequestSchema: Schema<SearchPredefinedAttributesRequest> =
  s.object<SearchPredefinedAttributesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchCriteria: s.optional(s.lazy(() => predefinedAttributeSearchCriteriaSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        searchCriteria: "SearchCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
