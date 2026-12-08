import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The channels this queue supports. Valid Values: CHAT | TASK | EMAIL VOICE is not supported. The
 * information shown below is incorrect. We're working to correct it.
 */
export const ChannelRoutingProfileManualAssignmentQueueConfigSummary = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelRoutingProfileManualAssignmentQueueConfigSummary =
  | (typeof ChannelRoutingProfileManualAssignmentQueueConfigSummary)[keyof typeof ChannelRoutingProfileManualAssignmentQueueConfigSummary]
  | (string & {});

export const channelRoutingProfileManualAssignmentQueueConfigSummarySchema: EnumSchema<ChannelRoutingProfileManualAssignmentQueueConfigSummary> =
  s.enumOf<ChannelRoutingProfileManualAssignmentQueueConfigSummary>(
    ChannelRoutingProfileManualAssignmentQueueConfigSummary,
  );
