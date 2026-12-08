import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationSearchCriteriaSchema,
  type HoursOfOperationSearchCriteria,
} from "./hours-of-operation-search-criteria.js";
import {
  hoursOfOperationSearchFilterSchema,
  type HoursOfOperationSearchFilter,
} from "./hours-of-operation-search-filter.js";

export type SearchHoursOfOperationsRequest = {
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
  searchFilter?: HoursOfOperationSearchFilter;
  searchCriteria?: HoursOfOperationSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchHoursOfOperationsRequestSchema: Schema<SearchHoursOfOperationsRequest> =
  s.object<SearchHoursOfOperationsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => hoursOfOperationSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => hoursOfOperationSearchCriteriaSchema)),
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
