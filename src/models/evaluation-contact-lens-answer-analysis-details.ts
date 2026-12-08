import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationAutomationRuleCategorySchema,
  type EvaluationAutomationRuleCategory,
} from "./evaluation-automation-rule-category.js";

export type EvaluationContactLensAnswerAnalysisDetails = {
  /** A list of match rule categories. */
  matchedRuleCategories?: EvaluationAutomationRuleCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationContactLensAnswerAnalysisDetailsSchema: Schema<EvaluationContactLensAnswerAnalysisDetails> =
  s.object<EvaluationContactLensAnswerAnalysisDetails>(
    {
      matchedRuleCategories: s.optional(s.array(s.lazy(() => evaluationAutomationRuleCategorySchema))),
      _keysMap: {
        matchedRuleCategories: "MatchedRuleCategories",
      },
    },
    { additionalProperties: s.json() },
  );
