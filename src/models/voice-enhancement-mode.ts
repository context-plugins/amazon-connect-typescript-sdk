import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The voice enhancement mode. */
export const VoiceEnhancementMode = {
  VoiceIsolation: "VOICE_ISOLATION",
  NoiseSuppression: "NOISE_SUPPRESSION",
  None: "NONE",
} as const;
export type VoiceEnhancementMode =
  | (typeof VoiceEnhancementMode)[keyof typeof VoiceEnhancementMode]
  | (string & {});

export const voiceEnhancementModeSchema: EnumSchema<VoiceEnhancementMode> =
  s.enumOf<VoiceEnhancementMode>(VoiceEnhancementMode);
