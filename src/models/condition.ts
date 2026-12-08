import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An automation condition for a Contact Lens category. */
export const Condition = {
  Present: "PRESENT",
  NotPresent: "NOT_PRESENT",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
