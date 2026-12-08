import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel for this auto-accept configuration. Valid values: VOICE, CHAT, TASK, EMAIL. */
export const ChannelAutoAcceptConfig = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelAutoAcceptConfig =
  | (typeof ChannelAutoAcceptConfig)[keyof typeof ChannelAutoAcceptConfig]
  | (string & {});

export const channelAutoAcceptConfigSchema: EnumSchema<ChannelAutoAcceptConfig> =
  s.enumOf<ChannelAutoAcceptConfig>(ChannelAutoAcceptConfig);
