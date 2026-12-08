import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiSelectQuestionRuleCategoryAutomationSchema,
  type MultiSelectQuestionRuleCategoryAutomation,
} from "./multi-select-question-rule-category-automation.js";

/** Exactly one member is set. */
export type EvaluationFormMultiSelectQuestionAutomationOption = {
  ruleCategory?: MultiSelectQuestionRuleCategoryAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormMultiSelectQuestionAutomationOptionSchema: Schema<EvaluationFormMultiSelectQuestionAutomationOption> =
  s.object<EvaluationFormMultiSelectQuestionAutomationOption>(
    {
      ruleCategory: s.optional(s.lazy(() => multiSelectQuestionRuleCategoryAutomationSchema)),
      _keysMap: {
        ruleCategory: "RuleCategory",
      },
    },
    { additionalProperties: s.json() },
  );
