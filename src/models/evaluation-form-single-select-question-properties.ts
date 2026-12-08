import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayAsSchema, type DisplayAs } from "./display-as.js";
import {
  evaluationFormSingleSelectQuestionAutomationSchema,
  type EvaluationFormSingleSelectQuestionAutomation,
} from "./evaluation-form-single-select-question-automation.js";
import {
  evaluationFormSingleSelectQuestionOptionSchema,
  type EvaluationFormSingleSelectQuestionOption,
} from "./evaluation-form-single-select-question-option.js";

export type EvaluationFormSingleSelectQuestionProperties = {
  /** The answer options of the single select question. */
  options: EvaluationFormSingleSelectQuestionOption[];
  /** The display mode of the single select question. */
  displayAs?: DisplayAs;
  automation?: EvaluationFormSingleSelectQuestionAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSingleSelectQuestionPropertiesSchema: Schema<EvaluationFormSingleSelectQuestionProperties> =
  s.object<EvaluationFormSingleSelectQuestionProperties>(
    {
      options: s.array(s.lazy(() => evaluationFormSingleSelectQuestionOptionSchema)),
      displayAs: s.optional(s.lazy(() => displayAsSchema)),
      automation: s.optional(s.lazy(() => evaluationFormSingleSelectQuestionAutomationSchema)),
      _keysMap: {
        options: "Options",
        displayAs: "DisplayAs",
        automation: "Automation",
      },
    },
    { additionalProperties: s.json() },
  );
