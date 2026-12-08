import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationSearchSummarySchema,
  type NotificationSearchSummary,
} from "./notification-search-summary.js";

export type SearchNotificationsResponse = {
  /** A list of notifications matching the search criteria. */
  notifications?: NotificationSearchSummary[];
  /** The token for the next set of results. If present, there are more results available. */
  nextToken?: string;
  /** The approximate total number of notifications matching the search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchNotificationsResponseSchema: Schema<SearchNotificationsResponse> =
  s.object<SearchNotificationsResponse>(
    {
      notifications: s.optional(s.array(s.lazy(() => notificationSearchSummarySchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        notifications: "Notifications",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
