import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSpeakerEnrollmentJobs = {
  VoiceIdListSpeakerEnrollmentJobs: "VoiceID.ListSpeakerEnrollmentJobs",
} as const;
export type XAmzTargetListSpeakerEnrollmentJobs =
  | (typeof XAmzTargetListSpeakerEnrollmentJobs)[keyof typeof XAmzTargetListSpeakerEnrollmentJobs]
  | (string & {});

export const xAmzTargetListSpeakerEnrollmentJobsSchema: EnumSchema<XAmzTargetListSpeakerEnrollmentJobs> =
  s.enumOf<XAmzTargetListSpeakerEnrollmentJobs>(XAmzTargetListSpeakerEnrollmentJobs);
