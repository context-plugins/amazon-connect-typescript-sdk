import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisCharacterIntervalSchema,
  type RealTimeContactAnalysisCharacterInterval,
} from "./real-time-contact-analysis-character-interval.js";

export type RealTimeContactAnalysisTranscriptItemWithCharacterOffsets = {
  /** Transcript identifier. Matches the identifier from one of the TranscriptSegments. */
  id: string;
  characterOffsets?: RealTimeContactAnalysisCharacterInterval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisTranscriptItemWithCharacterOffsetsSchema: Schema<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets> =
  s.object<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets>(
    {
      id: s.string(),
      characterOffsets: s.optional(s.lazy(() => realTimeContactAnalysisCharacterIntervalSchema)),
      _keysMap: {
        id: "Id",
        characterOffsets: "CharacterOffsets",
      },
    },
    { additionalProperties: s.json() },
  );
