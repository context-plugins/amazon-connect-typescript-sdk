import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priorityUserNotificationSummarySchema,
  type PriorityUserNotificationSummary,
} from "./priority-user-notification-summary.js";

export type NotificationSearchSummary = {
  /** The unique identifier for the notification. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the notification. */
  arn?: string;
  /** The identifier of the Amazon Connect instance. */
  instanceId?: string;
  /** The localized content of the notification. */
  content?: Record<string, string>;
  /** The priority level of the notification. */
  priority?: PriorityUserNotificationSummary;
  /** A list of recipient Amazon Resource Names (ARNs). */
  recipients?: string[];
  /** The timestamp when the notification was created. */
  createdAt?: Date;
  /** The timestamp when the notification expires. */
  expiresAt?: Date;
  /** The AWS Region where the notification was last modified. */
  lastModifiedRegion?: string;
  /** The timestamp when the notification was last modified. */
  lastModifiedTime?: Date;
  /** The tags associated with the notification. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSearchSummarySchema: Schema<NotificationSearchSummary> =
  s.object<NotificationSearchSummary>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      content: s.optional(s.record(s.string(), s.string())),
      priority: s.optional(s.lazy(() => priorityUserNotificationSummarySchema)),
      recipients: s.optional(s.array(s.string())),
      createdAt: s.optional(s.dateTime()),
      expiresAt: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        instanceId: "InstanceId",
        content: "Content",
        priority: "Priority",
        recipients: "Recipients",
        createdAt: "CreatedAt",
        expiresAt: "ExpiresAt",
        lastModifiedRegion: "LastModifiedRegion",
        lastModifiedTime: "LastModifiedTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
