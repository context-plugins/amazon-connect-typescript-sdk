import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { performanceCategorySchema, type PerformanceCategory } from "./performance-category.js";

export type EvaluationScore = {
  /** The score percentage for an item in a contact evaluation. */
  percentage?: number;
  /** The flag to mark the item as not applicable for scoring. */
  notApplicable?: boolean;
  /**
   * The flag that marks the item as automatic fail. If the item or a child item gets an automatic
   * fail answer, this flag will be true.
   */
  automaticFail?: boolean;
  /** Weight applied to this evaluation score. */
  appliedWeight?: number;
  /** The points earned for the item. */
  earnedPoints?: number;
  /** The maximum base points possible for the item. */
  maxBasePoint?: number;
  /** The performance category for the score. */
  performanceCategory?: PerformanceCategory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationScoreSchema: Schema<EvaluationScore> = s.object<EvaluationScore>(
  {
    percentage: s.optional(s.float64()),
    notApplicable: s.optional(s.boolean()),
    automaticFail: s.optional(s.boolean()),
    appliedWeight: s.optional(s.float64()),
    earnedPoints: s.optional(s.int()),
    maxBasePoint: s.optional(s.int()),
    performanceCategory: s.optional(s.lazy(() => performanceCategorySchema)),
    _keysMap: {
      percentage: "Percentage",
      notApplicable: "NotApplicable",
      automaticFail: "AutomaticFail",
      appliedWeight: "AppliedWeight",
      earnedPoints: "EarnedPoints",
      maxBasePoint: "MaxBasePoint",
      performanceCategory: "PerformanceCategory",
    },
  },
  { additionalProperties: s.json() },
);
