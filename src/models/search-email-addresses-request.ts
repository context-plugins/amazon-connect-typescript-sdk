import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emailAddressSearchCriteriaSchema,
  type EmailAddressSearchCriteria,
} from "./email-address-search-criteria.js";
import {
  emailAddressSearchFilterSchema,
  type EmailAddressSearchFilter,
} from "./email-address-search-filter.js";

export type SearchEmailAddressesRequest = {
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
  searchCriteria?: EmailAddressSearchCriteria;
  searchFilter?: EmailAddressSearchFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchEmailAddressesRequestSchema: Schema<SearchEmailAddressesRequest> =
  s.object<SearchEmailAddressesRequest>(
    {
      instanceId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      searchCriteria: s.optional(s.lazy(() => emailAddressSearchCriteriaSchema)),
      searchFilter: s.optional(s.lazy(() => emailAddressSearchFilterSchema)),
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
