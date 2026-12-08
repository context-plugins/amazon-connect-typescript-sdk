import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationAnswerDataSchema, type EvaluationAnswerData } from "./evaluation-answer-data.js";
import {
  evaluationSuggestedAnswerSchema,
  type EvaluationSuggestedAnswer,
} from "./evaluation-suggested-answer.js";

export type EvaluationAnswerOutput = {
  /** Exactly one member is set. */
  value?: EvaluationAnswerData;
  /** Exactly one member is set. */
  systemSuggestedValue?: EvaluationAnswerData;
  /** Automation suggested answers for the questions. */
  suggestedAnswers?: EvaluationSuggestedAnswer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAnswerOutputSchema: Schema<EvaluationAnswerOutput> = s.object<EvaluationAnswerOutput>(
  {
    value: s.optional(s.lazy(() => evaluationAnswerDataSchema)),
    systemSuggestedValue: s.optional(s.lazy(() => evaluationAnswerDataSchema)),
    suggestedAnswers: s.optional(s.array(s.lazy(() => evaluationSuggestedAnswerSchema))),
    _keysMap: {
      value: "Value",
      systemSuggestedValue: "SystemSuggestedValue",
      suggestedAnswers: "SuggestedAnswers",
    },
  },
  { additionalProperties: s.json() },
);
