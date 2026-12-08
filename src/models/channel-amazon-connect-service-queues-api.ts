import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channels this queue supports. */
export const ChannelAmazonConnectServiceQueuesApi = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelAmazonConnectServiceQueuesApi =
  | (typeof ChannelAmazonConnectServiceQueuesApi)[keyof typeof ChannelAmazonConnectServiceQueuesApi]
  | (string & {});

export const channelAmazonConnectServiceQueuesApiSchema: EnumSchema<ChannelAmazonConnectServiceQueuesApi> =
  s.enumOf<ChannelAmazonConnectServiceQueuesApi>(ChannelAmazonConnectServiceQueuesApi);
