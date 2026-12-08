import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The channel for this voice enhancement configuration. Only VOICE is supported for this data type.
 */
export const ChannelVoiceEnhancementConfig = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelVoiceEnhancementConfig =
  | (typeof ChannelVoiceEnhancementConfig)[keyof typeof ChannelVoiceEnhancementConfig]
  | (string & {});

export const channelVoiceEnhancementConfigSchema: EnumSchema<ChannelVoiceEnhancementConfig> =
  s.enumOf<ChannelVoiceEnhancementConfig>(ChannelVoiceEnhancementConfig);
