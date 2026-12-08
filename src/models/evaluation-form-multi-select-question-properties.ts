import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  displayAsEvaluationFormMultiSelectQuestionPropertiesSchema,
  type DisplayAsEvaluationFormMultiSelectQuestionProperties,
} from "./display-as-evaluation-form-multi-select-question-properties.js";
import {
  evaluationFormMultiSelectQuestionAutomationSchema,
  type EvaluationFormMultiSelectQuestionAutomation,
} from "./evaluation-form-multi-select-question-automation.js";
import {
  evaluationFormMultiSelectQuestionOptionSchema,
  type EvaluationFormMultiSelectQuestionOption,
} from "./evaluation-form-multi-select-question-option.js";

export type EvaluationFormMultiSelectQuestionProperties = {
  /** Options available for this multi-select question. */
  options: EvaluationFormMultiSelectQuestionOption[];
  /** Display format for the multi-select question. */
  displayAs?: DisplayAsEvaluationFormMultiSelectQuestionProperties;
  automation?: EvaluationFormMultiSelectQuestionAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormMultiSelectQuestionPropertiesSchema: Schema<EvaluationFormMultiSelectQuestionProperties> =
  s.object<EvaluationFormMultiSelectQuestionProperties>(
    {
      options: s.array(s.lazy(() => evaluationFormMultiSelectQuestionOptionSchema)),
      displayAs: s.optional(s.lazy(() => displayAsEvaluationFormMultiSelectQuestionPropertiesSchema)),
      automation: s.optional(s.lazy(() => evaluationFormMultiSelectQuestionAutomationSchema)),
      _keysMap: {
        options: "Options",
        displayAs: "DisplayAs",
        automation: "Automation",
      },
    },
    { additionalProperties: s.json() },
  );
