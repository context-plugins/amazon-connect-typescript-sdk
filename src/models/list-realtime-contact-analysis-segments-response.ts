import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactLensRealtimeContactAnalysisSegmentSchema,
  type ContactLensRealtimeContactAnalysisSegment,
} from "./contact-lens-realtime-contact-analysis-segment.js";

export type ListRealtimeContactAnalysisSegmentsResponse = {
  /** An analyzed transcript or category. */
  segments: ContactLensRealtimeContactAnalysisSegment[];
  /**
   * If there are additional results, this is the token for the next set of results. If response
   * includes nextToken there are two possible scenarios: There are more segments so another call is
   * required to get them. There are no more segments at this time, but more may be available later
   * (real-time analysis is in progress) so the client should call the operation again to get new
   * segments. If response does not include nextToken, the analysis is completed (successfully or
   * failed) and there are no more segments to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRealtimeContactAnalysisSegmentsResponseSchema: Schema<ListRealtimeContactAnalysisSegmentsResponse> =
  s.object<ListRealtimeContactAnalysisSegmentsResponse>(
    {
      segments: s.array(s.lazy(() => contactLensRealtimeContactAnalysisSegmentSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        segments: "Segments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
