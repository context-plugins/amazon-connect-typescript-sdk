import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationSuggestedAnswerTranscriptMillisecondOffsets = {
  /** Offset in milliseconds from the beginning of the transcript. */
  beginOffsetMillis: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSuggestedAnswerTranscriptMillisecondOffsetsSchema: Schema<EvaluationSuggestedAnswerTranscriptMillisecondOffsets> =
  s.object<EvaluationSuggestedAnswerTranscriptMillisecondOffsets>(
    {
      beginOffsetMillis: s.int(),
      _keysMap: {
        beginOffsetMillis: "BeginOffsetMillis",
      },
    },
    { additionalProperties: s.json() },
  );
