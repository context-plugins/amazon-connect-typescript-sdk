import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The performance category name. */
export const PerformanceCategoryEvaluationFormScoreThreshold = {
  NeedsImprovement: "NEEDS_IMPROVEMENT",
  ExceedsExpectations: "EXCEEDS_EXPECTATIONS",
} as const;
export type PerformanceCategoryEvaluationFormScoreThreshold =
  | (typeof PerformanceCategoryEvaluationFormScoreThreshold)[keyof typeof PerformanceCategoryEvaluationFormScoreThreshold]
  | (string & {});

export const performanceCategoryEvaluationFormScoreThresholdSchema: EnumSchema<PerformanceCategoryEvaluationFormScoreThreshold> =
  s.enumOf<PerformanceCategoryEvaluationFormScoreThreshold>(PerformanceCategoryEvaluationFormScoreThreshold);
