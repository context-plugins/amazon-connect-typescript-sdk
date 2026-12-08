import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userNotificationSummarySchema, type UserNotificationSummary } from "./user-notification-summary.js";

export type ListUserNotificationsResponse = {
  /** A list of notifications sent to the specified user. */
  userNotifications?: UserNotificationSummary[];
  /** The token for the next set of results. If present, there are more results available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserNotificationsResponseSchema: Schema<ListUserNotificationsResponse> =
  s.object<ListUserNotificationsResponse>(
    {
      userNotifications: s.optional(s.array(s.lazy(() => userNotificationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userNotifications: "UserNotifications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
