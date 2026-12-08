import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisTranscriptItemWithContentSchema,
  type RealTimeContactAnalysisTranscriptItemWithContent,
} from "./real-time-contact-analysis-transcript-item-with-content.js";

export type RealTimeContactAnalysisIssueDetected = {
  /** List of the transcript items (segments) that are associated with a given issue. */
  transcriptItems: RealTimeContactAnalysisTranscriptItemWithContent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisIssueDetectedSchema: Schema<RealTimeContactAnalysisIssueDetected> =
  s.object<RealTimeContactAnalysisIssueDetected>(
    {
      transcriptItems: s.array(s.lazy(() => realTimeContactAnalysisTranscriptItemWithContentSchema)),
      _keysMap: {
        transcriptItems: "TranscriptItems",
      },
    },
    { additionalProperties: s.json() },
  );
