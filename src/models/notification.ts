import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prioritySchema, type Priority } from "./priority.js";

export type Notification = {
  /**
   * The localized content of the notification. A map where keys are locale codes and values are the
   * notification text in that locale.
   */
  content?: Record<string, string>;
  /** The unique identifier for the notification. */
  id: string;
  /** The Amazon Resource Name (ARN) of the notification. */
  arn: string;
  /** The priority level of the notification. Valid values are URGENT, HIGH, and LOW. */
  priority?: Priority;
  /**
   * A list of Amazon Resource Names (ARNs) identifying the recipients of the notification. Maximum
   * of 200 recipients.
   */
  recipients?: string[];
  /** The timestamp when the notification was last modified. */
  lastModifiedTime: Date;
  /** The timestamp when the notification was created. */
  createdAt?: Date;
  /** The timestamp when the notification expires and is no longer displayed to users. */
  expiresAt?: Date;
  /** The AWS Region where the notification was last modified. */
  lastModifiedRegion?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSchema: Schema<Notification> = s.object<Notification>(
  {
    content: s.optional(s.record(s.string(), s.string())),
    id: s.string(),
    arn: s.string(),
    priority: s.optional(s.lazy(() => prioritySchema)),
    recipients: s.optional(s.array(s.string())),
    lastModifiedTime: s.dateTime(),
    createdAt: s.optional(s.dateTime()),
    expiresAt: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      content: "Content",
      id: "Id",
      arn: "Arn",
      priority: "Priority",
      recipients: "Recipients",
      lastModifiedTime: "LastModifiedTime",
      createdAt: "CreatedAt",
      expiresAt: "ExpiresAt",
      lastModifiedRegion: "LastModifiedRegion",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
