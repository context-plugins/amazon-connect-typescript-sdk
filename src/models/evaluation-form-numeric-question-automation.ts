import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormQuestionAutomationAnswerSourceSchema,
  type EvaluationFormQuestionAutomationAnswerSource,
} from "./evaluation-form-question-automation-answer-source.js";
import {
  numericQuestionPropertyValueAutomationSchema,
  type NumericQuestionPropertyValueAutomation,
} from "./numeric-question-property-value-automation.js";

/** Exactly one member is set. */
export type EvaluationFormNumericQuestionAutomation = {
  propertyValue?: NumericQuestionPropertyValueAutomation;
  answerSource?: EvaluationFormQuestionAutomationAnswerSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormNumericQuestionAutomationSchema: Schema<EvaluationFormNumericQuestionAutomation> =
  s.object<EvaluationFormNumericQuestionAutomation>(
    {
      propertyValue: s.optional(s.lazy(() => numericQuestionPropertyValueAutomationSchema)),
      answerSource: s.optional(s.lazy(() => evaluationFormQuestionAutomationAnswerSourceSchema)),
      _keysMap: {
        propertyValue: "PropertyValue",
        answerSource: "AnswerSource",
      },
    },
    { additionalProperties: s.json() },
  );
