import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationAnswerInputSchema, type EvaluationAnswerInput } from "./evaluation-answer-input.js";
import { evaluationNoteSchema, type EvaluationNote } from "./evaluation-note.js";
import { evaluatorUserUnionSchema, type EvaluatorUserUnion } from "./evaluator-user-union.js";

export type ContactEvaluationsRequest = {
  /** A map of question identifiers to answer value. */
  answers?: Record<string, EvaluationAnswerInput>;
  /** A map of question identifiers to note value. */
  notes?: Record<string, EvaluationNote>;
  /** Exactly one member is set. */
  updatedBy?: EvaluatorUserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationsRequestSchema: Schema<ContactEvaluationsRequest> =
  s.object<ContactEvaluationsRequest>(
    {
      answers: s.optional(
        s.record(
          s.string(),
          s.lazy(() => evaluationAnswerInputSchema),
        ),
      ),
      notes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => evaluationNoteSchema),
        ),
      ),
      updatedBy: s.optional(s.lazy(() => evaluatorUserUnionSchema)),
      _keysMap: {
        answers: "Answers",
        notes: "Notes",
        updatedBy: "UpdatedBy",
      },
    },
    { additionalProperties: s.json() },
  );
