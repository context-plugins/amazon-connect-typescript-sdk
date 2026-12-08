import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceSegmentStreamsApiSchema,
  type StatusAmazonConnectServiceSegmentStreamsApi,
} from "./status-amazon-connect-service-segment-streams-api.js";

export type AssociatedSegment = {
  /** The unique name of the segment definition. */
  segmentName?: string;
  /**
   * The subscription status of the segment. The following are valid values: STARTING: The segment
   * is being prepared to publish membership events. RUNNING: The segment is actively publishing
   * membership events to the stream. STOPPED: The segment has stopped publishing membership events.
   * FAILED: The segment failed to publish membership events.
   */
  status?: StatusAmazonConnectServiceSegmentStreamsApi;
  /** An optional message providing context, such as a failure reason. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedSegmentSchema: Schema<AssociatedSegment> = s.object<AssociatedSegment>(
  {
    segmentName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceSegmentStreamsApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      segmentName: "SegmentName",
      status: "Status",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
