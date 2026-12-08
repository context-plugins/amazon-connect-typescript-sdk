import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The voice enhancement mode used by the agent as the call is ending. Valid values: VOICE_ISOLATION
 * | NOISE_SUPPRESSION | NONE. A value of null indicates this mode has not yet been set for this
 * user.
 */
export const VoiceEnhancementModeAmazonConnectServiceContactsApi = {
  VoiceIsolation: "VOICE_ISOLATION",
  NoiseSuppression: "NOISE_SUPPRESSION",
  None: "NONE",
} as const;
export type VoiceEnhancementModeAmazonConnectServiceContactsApi =
  | (typeof VoiceEnhancementModeAmazonConnectServiceContactsApi)[keyof typeof VoiceEnhancementModeAmazonConnectServiceContactsApi]
  | (string & {});

export const voiceEnhancementModeAmazonConnectServiceContactsApiSchema: EnumSchema<VoiceEnhancementModeAmazonConnectServiceContactsApi> =
  s.enumOf<VoiceEnhancementModeAmazonConnectServiceContactsApi>(
    VoiceEnhancementModeAmazonConnectServiceContactsApi,
  );
