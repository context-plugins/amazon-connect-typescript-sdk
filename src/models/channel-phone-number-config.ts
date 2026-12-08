import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel for this phone number configuration. Only VOICE is supported for this data type. */
export const ChannelPhoneNumberConfig = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelPhoneNumberConfig =
  | (typeof ChannelPhoneNumberConfig)[keyof typeof ChannelPhoneNumberConfig]
  | (string & {});

export const channelPhoneNumberConfigSchema: EnumSchema<ChannelPhoneNumberConfig> =
  s.enumOf<ChannelPhoneNumberConfig>(ChannelPhoneNumberConfig);
