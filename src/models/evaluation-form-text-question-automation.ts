import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormQuestionAutomationAnswerSourceSchema,
  type EvaluationFormQuestionAutomationAnswerSource,
} from "./evaluation-form-question-automation-answer-source.js";

export type EvaluationFormTextQuestionAutomation = {
  answerSource?: EvaluationFormQuestionAutomationAnswerSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormTextQuestionAutomationSchema: Schema<EvaluationFormTextQuestionAutomation> =
  s.object<EvaluationFormTextQuestionAutomation>(
    {
      answerSource: s.optional(s.lazy(() => evaluationFormQuestionAutomationAnswerSourceSchema)),
      _keysMap: {
        answerSource: "AnswerSource",
      },
    },
    { additionalProperties: s.json() },
  );
