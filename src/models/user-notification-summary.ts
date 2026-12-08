import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationStatusSchema, type NotificationStatus } from "./notification-status.js";
import {
  priorityUserNotificationSummarySchema,
  type PriorityUserNotificationSummary,
} from "./priority-user-notification-summary.js";
import {
  sourceAmazonConnectServiceNotificationsApiSchema,
  type SourceAmazonConnectServiceNotificationsApi,
} from "./source-amazon-connect-service-notifications-api.js";

export type UserNotificationSummary = {
  /** The unique identifier for the notification. */
  notificationId?: string;
  /** The status of the notification for this user. Valid values are READ, UNREAD, and HIDDEN. */
  notificationStatus?: NotificationStatus;
  /** The identifier of the Amazon Connect instance. */
  instanceId?: string;
  /** The identifier of the recipient user. */
  recipientId?: string;
  /** The localized content of the notification. */
  content?: Record<string, string>;
  /** The priority level of the notification. */
  priority?: PriorityUserNotificationSummary;
  /** The source that created the notification. Valid values are CUSTOMER, RULES, and SYSTEM. */
  source?: SourceAmazonConnectServiceNotificationsApi;
  /** The timestamp when the notification was created. */
  createdAt?: Date;
  /** The timestamp when the notification expires. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userNotificationSummarySchema: Schema<UserNotificationSummary> =
  s.object<UserNotificationSummary>(
    {
      notificationId: s.optional(s.string()),
      notificationStatus: s.optional(s.lazy(() => notificationStatusSchema)),
      instanceId: s.optional(s.string()),
      recipientId: s.optional(s.string()),
      content: s.optional(s.record(s.string(), s.string())),
      priority: s.optional(s.lazy(() => priorityUserNotificationSummarySchema)),
      source: s.optional(s.lazy(() => sourceAmazonConnectServiceNotificationsApiSchema)),
      createdAt: s.optional(s.dateTime()),
      expiresAt: s.optional(s.dateTime()),
      _keysMap: {
        notificationId: "NotificationId",
        notificationStatus: "NotificationStatus",
        instanceId: "InstanceId",
        recipientId: "RecipientId",
        content: "Content",
        priority: "Priority",
        source: "Source",
        createdAt: "CreatedAt",
        expiresAt: "ExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
