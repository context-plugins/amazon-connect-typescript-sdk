import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelVoiceEnhancementConfigSchema,
  type ChannelVoiceEnhancementConfig,
} from "./channel-voice-enhancement-config.js";
import { voiceEnhancementModeSchema, type VoiceEnhancementMode } from "./voice-enhancement-mode.js";

export type VoiceEnhancementConfig = {
  /**
   * The channel for this voice enhancement configuration. Only VOICE is supported for this data
   * type.
   */
  channel: ChannelVoiceEnhancementConfig;
  /** The voice enhancement mode. */
  voiceEnhancementMode: VoiceEnhancementMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceEnhancementConfigSchema: Schema<VoiceEnhancementConfig> = s.object<VoiceEnhancementConfig>(
  {
    channel: channelVoiceEnhancementConfigSchema,
    voiceEnhancementMode: voiceEnhancementModeSchema,
    _keysMap: {
      channel: "Channel",
      voiceEnhancementMode: "VoiceEnhancementMode",
    },
  },
  { additionalProperties: s.json() },
);
