import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormQuestionAutomationAnswerSourceSchema,
  type EvaluationFormQuestionAutomationAnswerSource,
} from "./evaluation-form-question-automation-answer-source.js";
import {
  evaluationFormSingleSelectQuestionAutomationOptionSchema,
  type EvaluationFormSingleSelectQuestionAutomationOption,
} from "./evaluation-form-single-select-question-automation-option.js";

export type EvaluationFormSingleSelectQuestionAutomation = {
  /** The automation options of the single select question. */
  options?: EvaluationFormSingleSelectQuestionAutomationOption[];
  /**
   * The identifier of the default answer option, when none of the automation options match the
   * criteria.
   */
  defaultOptionRefId?: string;
  answerSource?: EvaluationFormQuestionAutomationAnswerSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSingleSelectQuestionAutomationSchema: Schema<EvaluationFormSingleSelectQuestionAutomation> =
  s.object<EvaluationFormSingleSelectQuestionAutomation>(
    {
      options: s.optional(s.array(s.lazy(() => evaluationFormSingleSelectQuestionAutomationOptionSchema))),
      defaultOptionRefId: s.optional(s.string()),
      answerSource: s.optional(s.lazy(() => evaluationFormQuestionAutomationAnswerSourceSchema)),
      _keysMap: {
        options: "Options",
        defaultOptionRefId: "DefaultOptionRefId",
        answerSource: "AnswerSource",
      },
    },
    { additionalProperties: s.json() },
  );
