import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisTranscriptItemWithCharacterOffsetsSchema,
  type RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
} from "./real-time-contact-analysis-transcript-item-with-character-offsets.js";

export type RealTimeContactAnalysisExtractedInformationValue = {
  /** The text content of the extracted value. */
  content: string;
  /** The sections in the conversation that indicate where the extracted value was found. */
  pointsOfInterest: RealTimeContactAnalysisTranscriptItemWithCharacterOffsets[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisExtractedInformationValueSchema: Schema<RealTimeContactAnalysisExtractedInformationValue> =
  s.object<RealTimeContactAnalysisExtractedInformationValue>(
    {
      content: s.string(),
      pointsOfInterest: s.array(
        s.lazy(() => realTimeContactAnalysisTranscriptItemWithCharacterOffsetsSchema),
      ),
      _keysMap: {
        content: "Content",
        pointsOfInterest: "PointsOfInterest",
      },
    },
    { additionalProperties: s.json() },
  );
