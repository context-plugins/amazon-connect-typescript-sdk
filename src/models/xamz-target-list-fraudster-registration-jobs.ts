import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFraudsterRegistrationJobs = {
  VoiceIdListFraudsterRegistrationJobs: "VoiceID.ListFraudsterRegistrationJobs",
} as const;
export type XAmzTargetListFraudsterRegistrationJobs =
  | (typeof XAmzTargetListFraudsterRegistrationJobs)[keyof typeof XAmzTargetListFraudsterRegistrationJobs]
  | (string & {});

export const xAmzTargetListFraudsterRegistrationJobsSchema: EnumSchema<XAmzTargetListFraudsterRegistrationJobs> =
  s.enumOf<XAmzTargetListFraudsterRegistrationJobs>(XAmzTargetListFraudsterRegistrationJobs);
