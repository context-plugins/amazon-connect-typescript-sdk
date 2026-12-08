import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFraudsters = {
  VoiceIdListFraudsters: "VoiceID.ListFraudsters",
} as const;
export type XAmzTargetListFraudsters =
  | (typeof XAmzTargetListFraudsters)[keyof typeof XAmzTargetListFraudsters]
  | (string & {});

export const xAmzTargetListFraudstersSchema: EnumSchema<XAmzTargetListFraudsters> =
  s.enumOf<XAmzTargetListFraudsters>(XAmzTargetListFraudsters);
