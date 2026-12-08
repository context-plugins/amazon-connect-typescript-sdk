import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The priority level of the notification. Valid values are URGENT, HIGH, and LOW. */
export const Priority = {
  Urgent: "URGENT",
  High: "HIGH",
  Low: "LOW",
} as const;
export type Priority = (typeof Priority)[keyof typeof Priority] | (string & {});

export const prioritySchema: EnumSchema<Priority> = s.enumOf<Priority>(Priority);
