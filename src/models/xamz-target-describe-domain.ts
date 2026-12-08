import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDomain = {
  VoiceIdDescribeDomain: "VoiceID.DescribeDomain",
} as const;
export type XAmzTargetDescribeDomain =
  | (typeof XAmzTargetDescribeDomain)[keyof typeof XAmzTargetDescribeDomain]
  | (string & {});

export const xAmzTargetDescribeDomainSchema: EnumSchema<XAmzTargetDescribeDomain> =
  s.enumOf<XAmzTargetDescribeDomain>(XAmzTargetDescribeDomain);
