import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel of the contact. */
export const ChannelAmazonConnectServiceMetricsApi = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelAmazonConnectServiceMetricsApi =
  | (typeof ChannelAmazonConnectServiceMetricsApi)[keyof typeof ChannelAmazonConnectServiceMetricsApi]
  | (string & {});

export const channelAmazonConnectServiceMetricsApiSchema: EnumSchema<ChannelAmazonConnectServiceMetricsApi> =
  s.enumOf<ChannelAmazonConnectServiceMetricsApi>(ChannelAmazonConnectServiceMetricsApi);
