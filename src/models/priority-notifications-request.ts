import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The priority level of the notification. Valid values are HIGH and LOW. High priority
 * notifications are displayed above low priority notifications.
 */
export const PriorityNotificationsRequest = {
  High: "HIGH",
  Low: "LOW",
} as const;
export type PriorityNotificationsRequest =
  | (typeof PriorityNotificationsRequest)[keyof typeof PriorityNotificationsRequest]
  | (string & {});

export const priorityNotificationsRequestSchema: EnumSchema<PriorityNotificationsRequest> =
  s.enumOf<PriorityNotificationsRequest>(PriorityNotificationsRequest);
