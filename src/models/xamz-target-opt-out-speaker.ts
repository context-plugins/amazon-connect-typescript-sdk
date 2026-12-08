import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetOptOutSpeaker = {
  VoiceIdOptOutSpeaker: "VoiceID.OptOutSpeaker",
} as const;
export type XAmzTargetOptOutSpeaker =
  | (typeof XAmzTargetOptOutSpeaker)[keyof typeof XAmzTargetOptOutSpeaker]
  | (string & {});

export const xAmzTargetOptOutSpeakerSchema: EnumSchema<XAmzTargetOptOutSpeaker> =
  s.enumOf<XAmzTargetOptOutSpeaker>(XAmzTargetOptOutSpeaker);
