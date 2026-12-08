import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormMultiSelectQuestionAutomationOptionSchema,
  type EvaluationFormMultiSelectQuestionAutomationOption,
} from "./evaluation-form-multi-select-question-automation-option.js";
import {
  evaluationFormQuestionAutomationAnswerSourceSchema,
  type EvaluationFormQuestionAutomationAnswerSource,
} from "./evaluation-form-question-automation-answer-source.js";

export type EvaluationFormMultiSelectQuestionAutomation = {
  /** Automation options for the multi-select question. */
  options?: EvaluationFormMultiSelectQuestionAutomationOption[];
  /** Reference IDs of default options. */
  defaultOptionRefIds?: string[];
  answerSource?: EvaluationFormQuestionAutomationAnswerSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormMultiSelectQuestionAutomationSchema: Schema<EvaluationFormMultiSelectQuestionAutomation> =
  s.object<EvaluationFormMultiSelectQuestionAutomation>(
    {
      options: s.optional(s.array(s.lazy(() => evaluationFormMultiSelectQuestionAutomationOptionSchema))),
      defaultOptionRefIds: s.optional(s.array(s.string())),
      answerSource: s.optional(s.lazy(() => evaluationFormQuestionAutomationAnswerSourceSchema)),
      _keysMap: {
        options: "Options",
        defaultOptionRefIds: "DefaultOptionRefIds",
        answerSource: "AnswerSource",
      },
    },
    { additionalProperties: s.json() },
  );
