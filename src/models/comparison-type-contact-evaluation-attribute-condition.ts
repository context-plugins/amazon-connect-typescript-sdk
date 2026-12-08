import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison type for the condition. */
export const ComparisonTypeContactEvaluationAttributeCondition = {
  Exact: "EXACT",
} as const;
export type ComparisonTypeContactEvaluationAttributeCondition =
  | (typeof ComparisonTypeContactEvaluationAttributeCondition)[keyof typeof ComparisonTypeContactEvaluationAttributeCondition]
  | (string & {});

export const comparisonTypeContactEvaluationAttributeConditionSchema: EnumSchema<ComparisonTypeContactEvaluationAttributeCondition> =
  s.enumOf<ComparisonTypeContactEvaluationAttributeCondition>(
    ComparisonTypeContactEvaluationAttributeCondition,
  );
