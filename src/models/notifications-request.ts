import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priorityNotificationsRequestSchema,
  type PriorityNotificationsRequest,
} from "./priority-notifications-request.js";

export type NotificationsRequest = {
  /**
   * The timestamp when the notification should expire and no longer be displayed to users. If not
   * specified, defaults to one week from creation.
   */
  expiresAt?: Date;
  /**
   * A list of Amazon Resource Names (ARNs) identifying the recipients of the notification. Can
   * include user ARNs or instance ARNs to target all users in an instance. Maximum of 200
   * recipients.
   */
  recipients: string[];
  /**
   * The priority level of the notification. Valid values are HIGH and LOW. High priority
   * notifications are displayed above low priority notifications.
   */
  priority?: PriorityNotificationsRequest;
  /**
   * The localized content of the notification. A map where keys are locale codes and values are the
   * notification text in that locale. Content supports links. Maximum 250 characters per locale.
   */
  content: Record<string, string>;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  predefinedNotificationId?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationsRequestSchema: Schema<NotificationsRequest> = s.object<NotificationsRequest>(
  {
    expiresAt: s.optional(s.dateTime()),
    recipients: s.array(s.string()),
    priority: s.optional(s.lazy(() => priorityNotificationsRequestSchema)),
    content: s.record(s.string(), s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    predefinedNotificationId: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    _keysMap: {
      expiresAt: "ExpiresAt",
      recipients: "Recipients",
      priority: "Priority",
      content: "Content",
      tags: "Tags",
      predefinedNotificationId: "PredefinedNotificationId",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
