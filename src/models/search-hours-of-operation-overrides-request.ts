import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideSearchCriteriaSchema,
  type HoursOfOperationOverrideSearchCriteria,
} from "./hours-of-operation-override-search-criteria.js";
import {
  hoursOfOperationSearchFilterSchema,
  type HoursOfOperationSearchFilter,
} from "./hours-of-operation-search-filter.js";

export type SearchHoursOfOperationOverridesRequest = {
  /** The identifier of the Connect Customer instance. */
  instanceId: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  searchFilter?: HoursOfOperationSearchFilter;
  searchCriteria?: HoursOfOperationOverrideSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchHoursOfOperationOverridesRequestSchema: Schema<SearchHoursOfOperationOverridesRequest> =
  s.object<SearchHoursOfOperationOverridesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => hoursOfOperationSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => hoursOfOperationOverrideSearchCriteriaSchema)),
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
