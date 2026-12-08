import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFormQuestionSchema, type EvaluationFormQuestion } from "./evaluation-form-question.js";
import { evaluationFormSectionSchema, type EvaluationFormSection } from "./evaluation-form-section.js";

/** Exactly one member is set. */
export type EvaluationFormItem = {
  section?: EvaluationFormSection;
  question?: EvaluationFormQuestion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemSchema: Schema<EvaluationFormItem> = s.object<EvaluationFormItem>(
  {
    section: s.optional(s.lazy(() => evaluationFormSectionSchema)),
    question: s.optional(s.lazy(() => evaluationFormQuestionSchema)),
    _keysMap: {
      section: "Section",
      question: "Question",
    },
  },
  { additionalProperties: s.json() },
);
