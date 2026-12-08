import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSpeakers = {
  VoiceIdListSpeakers: "VoiceID.ListSpeakers",
} as const;
export type XAmzTargetListSpeakers =
  | (typeof XAmzTargetListSpeakers)[keyof typeof XAmzTargetListSpeakers]
  | (string & {});

export const xAmzTargetListSpeakersSchema: EnumSchema<XAmzTargetListSpeakers> =
  s.enumOf<XAmzTargetListSpeakers>(XAmzTargetListSpeakers);
