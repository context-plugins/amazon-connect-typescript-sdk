import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationTranscriptPointOfInterestSchema,
  type EvaluationTranscriptPointOfInterest,
} from "./evaluation-transcript-point-of-interest.js";

export type EvaluationGenAiAnswerAnalysisDetails = {
  /** Generative AI automation answer justification. */
  justification?: string;
  /** Generative AI automation answer analysis points of interest. */
  pointsOfInterest?: EvaluationTranscriptPointOfInterest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationGenAiAnswerAnalysisDetailsSchema: Schema<EvaluationGenAiAnswerAnalysisDetails> =
  s.object<EvaluationGenAiAnswerAnalysisDetails>(
    {
      justification: s.optional(s.string()),
      pointsOfInterest: s.optional(s.array(s.lazy(() => evaluationTranscriptPointOfInterestSchema))),
      _keysMap: {
        justification: "Justification",
        pointsOfInterest: "PointsOfInterest",
      },
    },
    { additionalProperties: s.json() },
  );
