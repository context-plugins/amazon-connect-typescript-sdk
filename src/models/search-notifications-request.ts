import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationSearchCriteriaSchema,
  type NotificationSearchCriteria,
} from "./notification-search-criteria.js";
import {
  notificationSearchFilterSchema,
  type NotificationSearchFilter,
} from "./notification-search-filter.js";

export type SearchNotificationsRequest = {
  /**
   * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response to
   * retrieve the next page of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. Valid range is 1-100. */
  maxResults?: number;
  searchFilter?: NotificationSearchFilter;
  searchCriteria?: NotificationSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchNotificationsRequestSchema: Schema<SearchNotificationsRequest> =
  s.object<SearchNotificationsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => notificationSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => notificationSearchCriteriaSchema)),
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
