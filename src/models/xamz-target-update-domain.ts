import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDomain = {
  VoiceIdUpdateDomain: "VoiceID.UpdateDomain",
} as const;
export type XAmzTargetUpdateDomain =
  | (typeof XAmzTargetUpdateDomain)[keyof typeof XAmzTargetUpdateDomain]
  | (string & {});

export const xAmzTargetUpdateDomainSchema: EnumSchema<XAmzTargetUpdateDomain> =
  s.enumOf<XAmzTargetUpdateDomain>(XAmzTargetUpdateDomain);
