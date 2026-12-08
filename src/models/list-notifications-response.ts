import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type ListNotificationsResponse = {
  /** The token for the next set of results. If present, there are more results available. */
  nextToken?: string;
  /** A list of notification summaries. */
  notificationSummaryList: Notification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotificationsResponseSchema: Schema<ListNotificationsResponse> =
  s.object<ListNotificationsResponse>(
    {
      nextToken: s.optional(s.string()),
      notificationSummaryList: s.array(s.lazy(() => notificationSchema)),
      _keysMap: {
        nextToken: "NextToken",
        notificationSummaryList: "NotificationSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
