import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transcriptTypeSchema, type TranscriptType } from "./transcript-type.js";

export type EvaluationQuestionInputDetails = {
  /** Transcript type. */
  transcriptType?: TranscriptType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationQuestionInputDetailsSchema: Schema<EvaluationQuestionInputDetails> =
  s.object<EvaluationQuestionInputDetails>(
    {
      transcriptType: s.optional(s.lazy(() => transcriptTypeSchema)),
      _keysMap: {
        transcriptType: "TranscriptType",
      },
    },
    { additionalProperties: s.json() },
  );
