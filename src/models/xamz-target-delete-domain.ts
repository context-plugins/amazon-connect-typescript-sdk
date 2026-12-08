import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDomain = {
  VoiceIdDeleteDomain: "VoiceID.DeleteDomain",
} as const;
export type XAmzTargetDeleteDomain =
  | (typeof XAmzTargetDeleteDomain)[keyof typeof XAmzTargetDeleteDomain]
  | (string & {});

export const xAmzTargetDeleteDomainSchema: EnumSchema<XAmzTargetDeleteDomain> =
  s.enumOf<XAmzTargetDeleteDomain>(XAmzTargetDeleteDomain);
