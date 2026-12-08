import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoriesSchema, type Categories } from "./categories.js";
import { contactLensTranscriptSchema, type ContactLensTranscript } from "./contact-lens-transcript.js";
import { extractedInformationSchema, type ExtractedInformation } from "./extracted-information.js";
import { postContactSummarySchema, type PostContactSummary } from "./post-contact-summary.js";

export type ContactLensRealtimeContactAnalysisSegment = {
  transcript?: ContactLensTranscript;
  categories?: Categories;
  postContactSummary?: PostContactSummary;
  extractedInformation?: ExtractedInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensRealtimeContactAnalysisSegmentSchema: Schema<ContactLensRealtimeContactAnalysisSegment> =
  s.object<ContactLensRealtimeContactAnalysisSegment>(
    {
      transcript: s.optional(s.lazy(() => contactLensTranscriptSchema)),
      categories: s.optional(s.lazy(() => categoriesSchema)),
      postContactSummary: s.optional(s.lazy(() => postContactSummarySchema)),
      extractedInformation: s.optional(s.lazy(() => extractedInformationSchema)),
      _keysMap: {
        transcript: "Transcript",
        categories: "Categories",
        postContactSummary: "PostContactSummary",
        extractedInformation: "ExtractedInformation",
      },
    },
    { additionalProperties: s.json() },
  );
