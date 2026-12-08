import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  singleSelectQuestionRuleCategoryAutomationSchema,
  type SingleSelectQuestionRuleCategoryAutomation,
} from "./single-select-question-rule-category-automation.js";

/** Exactly one member is set. */
export type EvaluationFormSingleSelectQuestionAutomationOption = {
  ruleCategory?: SingleSelectQuestionRuleCategoryAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSingleSelectQuestionAutomationOptionSchema: Schema<EvaluationFormSingleSelectQuestionAutomationOption> =
  s.object<EvaluationFormSingleSelectQuestionAutomationOption>(
    {
      ruleCategory: s.optional(s.lazy(() => singleSelectQuestionRuleCategoryAutomationSchema)),
      _keysMap: {
        ruleCategory: "RuleCategory",
      },
    },
    { additionalProperties: s.json() },
  );
