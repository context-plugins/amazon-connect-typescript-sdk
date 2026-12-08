import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to be made when evaluating the decimal condition. */
export const ComparisonTypeDecimalCondition = {
  GreaterOrEqual: "GREATER_OR_EQUAL",
  Greater: "GREATER",
  LesserOrEqual: "LESSER_OR_EQUAL",
  Lesser: "LESSER",
  Equal: "EQUAL",
  NotEqual: "NOT_EQUAL",
  Range: "RANGE",
} as const;
export type ComparisonTypeDecimalCondition =
  | (typeof ComparisonTypeDecimalCondition)[keyof typeof ComparisonTypeDecimalCondition]
  | (string & {});

export const comparisonTypeDecimalConditionSchema: EnumSchema<ComparisonTypeDecimalCondition> =
  s.enumOf<ComparisonTypeDecimalCondition>(ComparisonTypeDecimalCondition);
