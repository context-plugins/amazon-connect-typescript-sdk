import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFraudster = {
  VoiceIdDeleteFraudster: "VoiceID.DeleteFraudster",
} as const;
export type XAmzTargetDeleteFraudster =
  | (typeof XAmzTargetDeleteFraudster)[keyof typeof XAmzTargetDeleteFraudster]
  | (string & {});

export const xAmzTargetDeleteFraudsterSchema: EnumSchema<XAmzTargetDeleteFraudster> =
  s.enumOf<XAmzTargetDeleteFraudster>(XAmzTargetDeleteFraudster);
