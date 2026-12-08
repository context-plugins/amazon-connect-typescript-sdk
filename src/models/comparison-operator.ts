import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator used to compare an attribute against a list of values. */
export const ComparisonOperator = {
  Inclusive: "INCLUSIVE",
  Exclusive: "EXCLUSIVE",
  Contains: "CONTAINS",
  BeginsWith: "BEGINS_WITH",
  EndsWith: "ENDS_WITH",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
  Equal: "EQUAL",
  Before: "BEFORE",
  After: "AFTER",
  On: "ON",
  Between: "BETWEEN",
  NotBetween: "NOT_BETWEEN",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
