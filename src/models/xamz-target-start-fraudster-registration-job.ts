import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartFraudsterRegistrationJob = {
  VoiceIdStartFraudsterRegistrationJob: "VoiceID.StartFraudsterRegistrationJob",
} as const;
export type XAmzTargetStartFraudsterRegistrationJob =
  | (typeof XAmzTargetStartFraudsterRegistrationJob)[keyof typeof XAmzTargetStartFraudsterRegistrationJob]
  | (string & {});

export const xAmzTargetStartFraudsterRegistrationJobSchema: EnumSchema<XAmzTargetStartFraudsterRegistrationJob> =
  s.enumOf<XAmzTargetStartFraudsterRegistrationJob>(XAmzTargetStartFraudsterRegistrationJob);
