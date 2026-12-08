import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceSpeakerApi = {
  VoiceIdDeleteSpeaker: "VoiceID.DeleteSpeaker",
} as const;
export type XAmzTargetAmazonConnectServiceSpeakerApi =
  | (typeof XAmzTargetAmazonConnectServiceSpeakerApi)[keyof typeof XAmzTargetAmazonConnectServiceSpeakerApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceSpeakerApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceSpeakerApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceSpeakerApi>(XAmzTargetAmazonConnectServiceSpeakerApi);
