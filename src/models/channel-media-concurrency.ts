import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channels that agents can handle in the Contact Control Panel (CCP). */
export const ChannelMediaConcurrency = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelMediaConcurrency =
  | (typeof ChannelMediaConcurrency)[keyof typeof ChannelMediaConcurrency]
  | (string & {});

export const channelMediaConcurrencySchema: EnumSchema<ChannelMediaConcurrency> =
  s.enumOf<ChannelMediaConcurrency>(ChannelMediaConcurrency);
