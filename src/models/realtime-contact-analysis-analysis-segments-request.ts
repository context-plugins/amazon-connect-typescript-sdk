import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisSegmentsFilterSchema,
  type RealTimeContactAnalysisSegmentsFilter,
} from "./real-time-contact-analysis-segments-filter.js";

export type RealtimeContactAnalysisAnalysisSegmentsRequest = {
  /** The identifier of the Amazon Connect instance. */
  instanceId: string;
  /** The identifier of the contact. */
  contactId: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  listFilter?: RealTimeContactAnalysisSegmentsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realtimeContactAnalysisAnalysisSegmentsRequestSchema: Schema<RealtimeContactAnalysisAnalysisSegmentsRequest> =
  s.object<RealtimeContactAnalysisAnalysisSegmentsRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      listFilter: s.optional(s.lazy(() => realTimeContactAnalysisSegmentsFilterSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        listFilter: "ListFilter",
      },
    },
    { additionalProperties: s.json() },
  );
