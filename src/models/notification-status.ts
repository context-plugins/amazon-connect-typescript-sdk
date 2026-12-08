import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the notification for this user. Valid values are READ, UNREAD, and HIDDEN. */
export const NotificationStatus = {
  Read: "READ",
  Unread: "UNREAD",
  Hidden: "HIDDEN",
} as const;
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus] | (string & {});

export const notificationStatusSchema: EnumSchema<NotificationStatus> =
  s.enumOf<NotificationStatus>(NotificationStatus);
