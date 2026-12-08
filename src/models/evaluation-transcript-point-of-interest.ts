import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationSuggestedAnswerTranscriptMillisecondOffsetsSchema,
  type EvaluationSuggestedAnswerTranscriptMillisecondOffsets,
} from "./evaluation-suggested-answer-transcript-millisecond-offsets.js";

export type EvaluationTranscriptPointOfInterest = {
  millisecondOffsets?: EvaluationSuggestedAnswerTranscriptMillisecondOffsets;
  /** Segment of transcript. */
  transcriptSegment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationTranscriptPointOfInterestSchema: Schema<EvaluationTranscriptPointOfInterest> =
  s.object<EvaluationTranscriptPointOfInterest>(
    {
      millisecondOffsets: s.optional(
        s.lazy(() => evaluationSuggestedAnswerTranscriptMillisecondOffsetsSchema),
      ),
      transcriptSegment: s.optional(s.string()),
      _keysMap: {
        millisecondOffsets: "MillisecondOffsets",
        transcriptSegment: "TranscriptSegment",
      },
    },
    { additionalProperties: s.json() },
  );
