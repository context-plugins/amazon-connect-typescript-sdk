import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The string condition. */
export const ComparisonFilterV2StringCondition = {
  NotExists: "NOT_EXISTS",
} as const;
export type ComparisonFilterV2StringCondition =
  | (typeof ComparisonFilterV2StringCondition)[keyof typeof ComparisonFilterV2StringCondition]
  | (string & {});

export const comparisonFilterV2StringConditionSchema: EnumSchema<ComparisonFilterV2StringCondition> =
  s.enumOf<ComparisonFilterV2StringCondition>(ComparisonFilterV2StringCondition);
