import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Configuration settings for persistent connection. Only VOICE is supported for this data type. */
export const ChannelPersistentConnectionConfig = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelPersistentConnectionConfig =
  | (typeof ChannelPersistentConnectionConfig)[keyof typeof ChannelPersistentConnectionConfig]
  | (string & {});

export const channelPersistentConnectionConfigSchema: EnumSchema<ChannelPersistentConnectionConfig> =
  s.enumOf<ChannelPersistentConnectionConfig>(ChannelPersistentConnectionConfig);
