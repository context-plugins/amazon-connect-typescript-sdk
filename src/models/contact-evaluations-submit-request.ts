import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationAnswerInputSchema, type EvaluationAnswerInput } from "./evaluation-answer-input.js";
import { evaluationNoteSchema, type EvaluationNote } from "./evaluation-note.js";
import { evaluatorUserUnionSchema, type EvaluatorUserUnion } from "./evaluator-user-union.js";

export type ContactEvaluationsSubmitRequest = {
  /** A map of question identifiers to answer value. */
  answers?: Record<string, EvaluationAnswerInput>;
  /** A map of question identifiers to note value. */
  notes?: Record<string, EvaluationNote>;
  /** Exactly one member is set. */
  submittedBy?: EvaluatorUserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationsSubmitRequestSchema: Schema<ContactEvaluationsSubmitRequest> =
  s.object<ContactEvaluationsSubmitRequest>(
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
      submittedBy: s.optional(s.lazy(() => evaluatorUserUnionSchema)),
      _keysMap: {
        answers: "Answers",
        notes: "Notes",
        submittedBy: "SubmittedBy",
      },
    },
    { additionalProperties: s.json() },
  );
