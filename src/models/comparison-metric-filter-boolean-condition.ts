import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The comparison operator. Valid values: IS_TRUE (matches when the field is true) | IS_FALSE
 * (matches when the field is false).
 */
export const ComparisonMetricFilterBooleanCondition = {
  IsTrue: "IS_TRUE",
  IsFalse: "IS_FALSE",
} as const;
export type ComparisonMetricFilterBooleanCondition =
  | (typeof ComparisonMetricFilterBooleanCondition)[keyof typeof ComparisonMetricFilterBooleanCondition]
  | (string & {});

export const comparisonMetricFilterBooleanConditionSchema: EnumSchema<ComparisonMetricFilterBooleanCondition> =
  s.enumOf<ComparisonMetricFilterBooleanCondition>(ComparisonMetricFilterBooleanCondition);
