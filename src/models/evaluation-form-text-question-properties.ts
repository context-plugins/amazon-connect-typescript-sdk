import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormTextQuestionAutomationSchema,
  type EvaluationFormTextQuestionAutomation,
} from "./evaluation-form-text-question-automation.js";

export type EvaluationFormTextQuestionProperties = {
  automation?: EvaluationFormTextQuestionAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormTextQuestionPropertiesSchema: Schema<EvaluationFormTextQuestionProperties> =
  s.object<EvaluationFormTextQuestionProperties>(
    {
      automation: s.optional(s.lazy(() => evaluationFormTextQuestionAutomationSchema)),
      _keysMap: {
        automation: "Automation",
      },
    },
    { additionalProperties: s.json() },
  );
