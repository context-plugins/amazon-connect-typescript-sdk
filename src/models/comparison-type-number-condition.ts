import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to be made when evaluating the number condition. */
export const ComparisonTypeNumberCondition = {
  GreaterOrEqual: "GREATER_OR_EQUAL",
  Greater: "GREATER",
  LesserOrEqual: "LESSER_OR_EQUAL",
  Lesser: "LESSER",
  Equal: "EQUAL",
  NotEqual: "NOT_EQUAL",
  Range: "RANGE",
} as const;
export type ComparisonTypeNumberCondition =
  | (typeof ComparisonTypeNumberCondition)[keyof typeof ComparisonTypeNumberCondition]
  | (string & {});

export const comparisonTypeNumberConditionSchema: EnumSchema<ComparisonTypeNumberCondition> =
  s.enumOf<ComparisonTypeNumberCondition>(ComparisonTypeNumberCondition);
