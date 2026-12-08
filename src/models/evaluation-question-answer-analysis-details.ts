import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationContactLensAnswerAnalysisDetailsSchema,
  type EvaluationContactLensAnswerAnalysisDetails,
} from "./evaluation-contact-lens-answer-analysis-details.js";
import {
  evaluationGenAiAnswerAnalysisDetailsSchema,
  type EvaluationGenAiAnswerAnalysisDetails,
} from "./evaluation-gen-ai-answer-analysis-details.js";

/** Exactly one member is set. */
export type EvaluationQuestionAnswerAnalysisDetails = {
  genAi?: EvaluationGenAiAnswerAnalysisDetails;
  contactLens?: EvaluationContactLensAnswerAnalysisDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationQuestionAnswerAnalysisDetailsSchema: Schema<EvaluationQuestionAnswerAnalysisDetails> =
  s.object<EvaluationQuestionAnswerAnalysisDetails>(
    {
      genAi: s.optional(s.lazy(() => evaluationGenAiAnswerAnalysisDetailsSchema)),
      contactLens: s.optional(s.lazy(() => evaluationContactLensAnswerAnalysisDetailsSchema)),
      _keysMap: {
        genAi: "GenAI",
        contactLens: "ContactLens",
      },
    },
    { additionalProperties: s.json() },
  );
