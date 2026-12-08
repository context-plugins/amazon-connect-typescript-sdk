import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An object to specify the hours of operation override date condition comparisonType. */
export const ComparisonTypeDateCondition = {
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  GreaterThanOrEqualTo: "GREATER_THAN_OR_EQUAL_TO",
  LessThanOrEqualTo: "LESS_THAN_OR_EQUAL_TO",
  EqualTo: "EQUAL_TO",
} as const;
export type ComparisonTypeDateCondition =
  | (typeof ComparisonTypeDateCondition)[keyof typeof ComparisonTypeDateCondition]
  | (string & {});

export const comparisonTypeDateConditionSchema: EnumSchema<ComparisonTypeDateCondition> =
  s.enumOf<ComparisonTypeDateCondition>(ComparisonTypeDateCondition);
