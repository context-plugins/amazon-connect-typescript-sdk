import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateFraudster = {
  VoiceIdDisassociateFraudster: "VoiceID.DisassociateFraudster",
} as const;
export type XAmzTargetDisassociateFraudster =
  | (typeof XAmzTargetDisassociateFraudster)[keyof typeof XAmzTargetDisassociateFraudster]
  | (string & {});

export const xAmzTargetDisassociateFraudsterSchema: EnumSchema<XAmzTargetDisassociateFraudster> =
  s.enumOf<XAmzTargetDisassociateFraudster>(XAmzTargetDisassociateFraudster);
