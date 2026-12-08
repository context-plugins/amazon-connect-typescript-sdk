import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the contact reached your contact center. */
export const ChannelAmazonConnectServiceContactsApi = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelAmazonConnectServiceContactsApi =
  | (typeof ChannelAmazonConnectServiceContactsApi)[keyof typeof ChannelAmazonConnectServiceContactsApi]
  | (string & {});

export const channelAmazonConnectServiceContactsApiSchema: EnumSchema<ChannelAmazonConnectServiceContactsApi> =
  s.enumOf<ChannelAmazonConnectServiceContactsApi>(ChannelAmazonConnectServiceContactsApi);
