import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The interval period provided in the API request. */
export const Interval = {
  FifteenMin: "FIFTEEN_MIN",
  ThirtyMin: "THIRTY_MIN",
  Hour: "HOUR",
  Day: "DAY",
  Week: "WEEK",
  Total: "TOTAL",
} as const;
export type Interval = (typeof Interval)[keyof typeof Interval] | (string & {});

export const intervalSchema: EnumSchema<Interval> = s.enumOf<Interval>(Interval);
