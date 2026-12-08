import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFraudster = {
  VoiceIdDescribeFraudster: "VoiceID.DescribeFraudster",
} as const;
export type XAmzTargetDescribeFraudster =
  | (typeof XAmzTargetDescribeFraudster)[keyof typeof XAmzTargetDescribeFraudster]
  | (string & {});

export const xAmzTargetDescribeFraudsterSchema: EnumSchema<XAmzTargetDescribeFraudster> =
  s.enumOf<XAmzTargetDescribeFraudster>(XAmzTargetDescribeFraudster);
