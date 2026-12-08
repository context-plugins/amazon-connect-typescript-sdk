import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelListRealtimeContactAnalysisSegmentsV2ResponseSchema,
  type ChannelListRealtimeContactAnalysisSegmentsV2Response,
} from "./channel-list-realtime-contact-analysis-segments-v2-response.js";
import {
  realtimeContactAnalysisSegmentSchema,
  type RealtimeContactAnalysisSegment,
} from "./realtime-contact-analysis-segment.js";
import {
  statusListRealtimeContactAnalysisSegmentsV2ResponseSchema,
  type StatusListRealtimeContactAnalysisSegmentsV2Response,
} from "./status-list-realtime-contact-analysis-segments-v2-response.js";

export type ListRealtimeContactAnalysisSegmentsV2Response = {
  /**
   * The channel of the contact. Only CHAT is supported. This API does not support VOICE. If you
   * attempt to use it for the VOICE channel, an InvalidRequestException error occurs.
   */
  channel: ChannelListRealtimeContactAnalysisSegmentsV2Response;
  /** Status of real-time contact analysis. */
  status: StatusListRealtimeContactAnalysisSegmentsV2Response;
  /** An analyzed transcript or category. */
  segments: RealtimeContactAnalysisSegment[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRealtimeContactAnalysisSegmentsV2ResponseSchema: Schema<ListRealtimeContactAnalysisSegmentsV2Response> =
  s.object<ListRealtimeContactAnalysisSegmentsV2Response>(
    {
      channel: channelListRealtimeContactAnalysisSegmentsV2ResponseSchema,
      status: statusListRealtimeContactAnalysisSegmentsV2ResponseSchema,
      segments: s.array(s.lazy(() => realtimeContactAnalysisSegmentSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        channel: "Channel",
        status: "Status",
        segments: "Segments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
