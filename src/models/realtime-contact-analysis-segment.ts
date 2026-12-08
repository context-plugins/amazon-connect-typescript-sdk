import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisSegmentAttachmentsSchema,
  type RealTimeContactAnalysisSegmentAttachments,
} from "./real-time-contact-analysis-segment-attachments.js";
import {
  realTimeContactAnalysisSegmentCategoriesSchema,
  type RealTimeContactAnalysisSegmentCategories,
} from "./real-time-contact-analysis-segment-categories.js";
import {
  realTimeContactAnalysisSegmentEventSchema,
  type RealTimeContactAnalysisSegmentEvent,
} from "./real-time-contact-analysis-segment-event.js";
import {
  realTimeContactAnalysisSegmentExtractedInformationSchema,
  type RealTimeContactAnalysisSegmentExtractedInformation,
} from "./real-time-contact-analysis-segment-extracted-information.js";
import {
  realTimeContactAnalysisSegmentIssuesSchema,
  type RealTimeContactAnalysisSegmentIssues,
} from "./real-time-contact-analysis-segment-issues.js";
import {
  realTimeContactAnalysisSegmentPostContactSummarySchema,
  type RealTimeContactAnalysisSegmentPostContactSummary,
} from "./real-time-contact-analysis-segment-post-contact-summary.js";
import {
  realTimeContactAnalysisSegmentTranscriptSchema,
  type RealTimeContactAnalysisSegmentTranscript,
} from "./real-time-contact-analysis-segment-transcript.js";

/** Exactly one member is set. */
export type RealtimeContactAnalysisSegment = {
  transcript?: RealTimeContactAnalysisSegmentTranscript;
  categories?: RealTimeContactAnalysisSegmentCategories;
  issues?: RealTimeContactAnalysisSegmentIssues;
  event?: RealTimeContactAnalysisSegmentEvent;
  attachments?: RealTimeContactAnalysisSegmentAttachments;
  postContactSummary?: RealTimeContactAnalysisSegmentPostContactSummary;
  extractedInformation?: RealTimeContactAnalysisSegmentExtractedInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realtimeContactAnalysisSegmentSchema: Schema<RealtimeContactAnalysisSegment> =
  s.object<RealtimeContactAnalysisSegment>(
    {
      transcript: s.optional(s.lazy(() => realTimeContactAnalysisSegmentTranscriptSchema)),
      categories: s.optional(s.lazy(() => realTimeContactAnalysisSegmentCategoriesSchema)),
      issues: s.optional(s.lazy(() => realTimeContactAnalysisSegmentIssuesSchema)),
      event: s.optional(s.lazy(() => realTimeContactAnalysisSegmentEventSchema)),
      attachments: s.optional(s.lazy(() => realTimeContactAnalysisSegmentAttachmentsSchema)),
      postContactSummary: s.optional(s.lazy(() => realTimeContactAnalysisSegmentPostContactSummarySchema)),
      extractedInformation: s.optional(
        s.lazy(() => realTimeContactAnalysisSegmentExtractedInformationSchema),
      ),
      _keysMap: {
        transcript: "Transcript",
        categories: "Categories",
        issues: "Issues",
        event: "Event",
        attachments: "Attachments",
        postContactSummary: "PostContactSummary",
        extractedInformation: "ExtractedInformation",
      },
    },
    { additionalProperties: s.json() },
  );
