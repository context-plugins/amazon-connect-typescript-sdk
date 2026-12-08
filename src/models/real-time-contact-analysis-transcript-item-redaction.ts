import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisCharacterIntervalSchema,
  type RealTimeContactAnalysisCharacterInterval,
} from "./real-time-contact-analysis-character-interval.js";

export type RealTimeContactAnalysisTranscriptItemRedaction = {
  /**
   * List of character intervals each describing a part of the text that was redacted. For
   * OutputType.Raw, part of the original text that contains data that can be redacted. For
   * OutputType.Redacted, part of the string with redaction tag.
   */
  characterOffsets?: RealTimeContactAnalysisCharacterInterval[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisTranscriptItemRedactionSchema: Schema<RealTimeContactAnalysisTranscriptItemRedaction> =
  s.object<RealTimeContactAnalysisTranscriptItemRedaction>(
    {
      characterOffsets: s.optional(s.array(s.lazy(() => realTimeContactAnalysisCharacterIntervalSchema))),
      _keysMap: {
        characterOffsets: "CharacterOffsets",
      },
    },
    { additionalProperties: s.json() },
  );
