import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day when the Identity Resolution Job should run every week. */
export const DayOfTheWeek = {
  Sunday: "SUNDAY",
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
  Saturday: "SATURDAY",
} as const;
export type DayOfTheWeek = (typeof DayOfTheWeek)[keyof typeof DayOfTheWeek] | (string & {});

export const dayOfTheWeekSchema: EnumSchema<DayOfTheWeek> = s.enumOf<DayOfTheWeek>(DayOfTheWeek);
