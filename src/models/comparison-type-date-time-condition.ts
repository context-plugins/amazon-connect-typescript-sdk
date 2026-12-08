import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Datetime property comparison type. */
export const ComparisonTypeDateTimeCondition = {
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  GreaterThanOrEqualTo: "GREATER_THAN_OR_EQUAL_TO",
  LessThanOrEqualTo: "LESS_THAN_OR_EQUAL_TO",
  EqualTo: "EQUAL_TO",
  Range: "RANGE",
} as const;
export type ComparisonTypeDateTimeCondition =
  | (typeof ComparisonTypeDateTimeCondition)[keyof typeof ComparisonTypeDateTimeCondition]
  | (string & {});

export const comparisonTypeDateTimeConditionSchema: EnumSchema<ComparisonTypeDateTimeCondition> =
  s.enumOf<ComparisonTypeDateTimeCondition>(ComparisonTypeDateTimeCondition);
