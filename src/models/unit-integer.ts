import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The display unit for the metric's data. */
export const UnitInteger = {
  Integer: "INTEGER",
  Double: "DOUBLE",
  Percent: "PERCENT",
  Seconds: "SECONDS",
} as const;
export type UnitInteger = (typeof UnitInteger)[keyof typeof UnitInteger] | (string & {});

export const unitIntegerSchema: EnumSchema<UnitInteger> = s.enumOf<UnitInteger>(UnitInteger);
