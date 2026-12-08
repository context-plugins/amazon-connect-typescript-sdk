import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSpeaker = {
  VoiceIdDescribeSpeaker: "VoiceID.DescribeSpeaker",
} as const;
export type XAmzTargetDescribeSpeaker =
  | (typeof XAmzTargetDescribeSpeaker)[keyof typeof XAmzTargetDescribeSpeaker]
  | (string & {});

export const xAmzTargetDescribeSpeakerSchema: EnumSchema<XAmzTargetDescribeSpeaker> =
  s.enumOf<XAmzTargetDescribeSpeaker>(XAmzTargetDescribeSpeaker);
