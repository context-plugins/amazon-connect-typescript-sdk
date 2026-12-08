import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The comparison operator. Valid values: LESSER (less than) | LESSER_OR_EQUAL (less than or equal
 * to) | GREATER (greater than) | GREATER_OR_EQUAL (greater than or equal to).
 */
export const Comparison = {
  Lesser: "LESSER",
  LesserOrEqual: "LESSER_OR_EQUAL",
  Greater: "GREATER",
  GreaterOrEqual: "GREATER_OR_EQUAL",
} as const;
export type Comparison = (typeof Comparison)[keyof typeof Comparison] | (string & {});

export const comparisonSchema: EnumSchema<Comparison> = s.enumOf<Comparison>(Comparison);
