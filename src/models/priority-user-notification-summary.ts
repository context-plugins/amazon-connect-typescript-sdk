import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The priority level of the notification. */
export const PriorityUserNotificationSummary = {
  Urgent: "URGENT",
  High: "HIGH",
  Low: "LOW",
} as const;
export type PriorityUserNotificationSummary =
  | (typeof PriorityUserNotificationSummary)[keyof typeof PriorityUserNotificationSummary]
  | (string & {});

export const priorityUserNotificationSummarySchema: EnumSchema<PriorityUserNotificationSummary> =
  s.enumOf<PriorityUserNotificationSummary>(PriorityUserNotificationSummary);
