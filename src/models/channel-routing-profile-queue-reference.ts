import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channels agents can handle in the Contact Control Panel (CCP) for this routing profile. */
export const ChannelRoutingProfileQueueReference = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelRoutingProfileQueueReference =
  | (typeof ChannelRoutingProfileQueueReference)[keyof typeof ChannelRoutingProfileQueueReference]
  | (string & {});

export const channelRoutingProfileQueueReferenceSchema: EnumSchema<ChannelRoutingProfileQueueReference> =
  s.enumOf<ChannelRoutingProfileQueueReference>(ChannelRoutingProfileQueueReference);
