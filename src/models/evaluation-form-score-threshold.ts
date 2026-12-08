import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceCategoryEvaluationFormScoreThresholdSchema,
  type PerformanceCategoryEvaluationFormScoreThreshold,
} from "./performance-category-evaluation-form-score-threshold.js";

export type EvaluationFormScoreThreshold = {
  /** The performance category name. */
  performanceCategory: PerformanceCategoryEvaluationFormScoreThreshold;
  /** The minimum score percentage for the performance category. */
  minScorePercentage?: number;
  /** The maximum score percentage for the performance category. */
  maxScorePercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormScoreThresholdSchema: Schema<EvaluationFormScoreThreshold> =
  s.object<EvaluationFormScoreThreshold>(
    {
      performanceCategory: performanceCategoryEvaluationFormScoreThresholdSchema,
      minScorePercentage: s.optional(s.float64()),
      maxScorePercentage: s.optional(s.float64()),
      _keysMap: {
        performanceCategory: "PerformanceCategory",
        minScorePercentage: "MinScorePercentage",
        maxScorePercentage: "MaxScorePercentage",
      },
    },
    { additionalProperties: s.json() },
  );
