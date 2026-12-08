import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisTranscriptItemWithCharacterOffsetsSchema,
  type RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
} from "./real-time-contact-analysis-transcript-item-with-character-offsets.js";

export type RealTimeContactAnalysisPointOfInterest = {
  /** List of the transcript items (segments) that are associated with a given point of interest. */
  transcriptItems?: RealTimeContactAnalysisTranscriptItemWithCharacterOffsets[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisPointOfInterestSchema: Schema<RealTimeContactAnalysisPointOfInterest> =
  s.object<RealTimeContactAnalysisPointOfInterest>(
    {
      transcriptItems: s.optional(
        s.array(s.lazy(() => realTimeContactAnalysisTranscriptItemWithCharacterOffsetsSchema)),
      ),
      _keysMap: {
        transcriptItems: "TranscriptItems",
      },
    },
    { additionalProperties: s.json() },
  );
