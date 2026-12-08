import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The channel of the contact. Only CHAT is supported. This API does not support VOICE. If you
 * attempt to use it for the VOICE channel, an InvalidRequestException error occurs.
 */
export const ChannelListRealtimeContactAnalysisSegmentsV2Response = {
  Voice: "VOICE",
  Chat: "CHAT",
} as const;
export type ChannelListRealtimeContactAnalysisSegmentsV2Response =
  | (typeof ChannelListRealtimeContactAnalysisSegmentsV2Response)[keyof typeof ChannelListRealtimeContactAnalysisSegmentsV2Response]
  | (string & {});

export const channelListRealtimeContactAnalysisSegmentsV2ResponseSchema: EnumSchema<ChannelListRealtimeContactAnalysisSegmentsV2Response> =
  s.enumOf<ChannelListRealtimeContactAnalysisSegmentsV2Response>(
    ChannelListRealtimeContactAnalysisSegmentsV2Response,
  );
