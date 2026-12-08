import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationAnswerDataSchema, type EvaluationAnswerData } from "./evaluation-answer-data.js";

export type EvaluationAnswerInput = {
  /** Exactly one member is set. */
  value?: EvaluationAnswerData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAnswerInputSchema: Schema<EvaluationAnswerInput> = s.object<EvaluationAnswerInput>(
  {
    value: s.optional(s.lazy(() => evaluationAnswerDataSchema)),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
