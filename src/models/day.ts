import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day that the hours of operation applies to. */
export const Day = {
  Sunday: "SUNDAY",
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
  Saturday: "SATURDAY",
} as const;
export type Day = (typeof Day)[keyof typeof Day] | (string & {});

export const daySchema: EnumSchema<Day> = s.enumOf<Day>(Day);
