import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Boolean property comparison type. */
export const ComparisonTypeBooleanCondition = {
  IsTrue: "IS_TRUE",
  IsFalse: "IS_FALSE",
} as const;
export type ComparisonTypeBooleanCondition =
  | (typeof ComparisonTypeBooleanCondition)[keyof typeof ComparisonTypeBooleanCondition]
  | (string & {});

export const comparisonTypeBooleanConditionSchema: EnumSchema<ComparisonTypeBooleanCondition> =
  s.enumOf<ComparisonTypeBooleanCondition>(ComparisonTypeBooleanCondition);
