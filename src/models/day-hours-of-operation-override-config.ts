import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day that the hours of operation override applies to. */
export const DayHoursOfOperationOverrideConfig = {
  Sunday: "SUNDAY",
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
  Saturday: "SATURDAY",
} as const;
export type DayHoursOfOperationOverrideConfig =
  | (typeof DayHoursOfOperationOverrideConfig)[keyof typeof DayHoursOfOperationOverrideConfig]
  | (string & {});

export const dayHoursOfOperationOverrideConfigSchema: EnumSchema<DayHoursOfOperationOverrideConfig> =
  s.enumOf<DayHoursOfOperationOverrideConfig>(DayHoursOfOperationOverrideConfig);
