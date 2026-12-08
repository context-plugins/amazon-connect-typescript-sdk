import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartSpeakerEnrollmentJob = {
  VoiceIdStartSpeakerEnrollmentJob: "VoiceID.StartSpeakerEnrollmentJob",
} as const;
export type XAmzTargetStartSpeakerEnrollmentJob =
  | (typeof XAmzTargetStartSpeakerEnrollmentJob)[keyof typeof XAmzTargetStartSpeakerEnrollmentJob]
  | (string & {});

export const xAmzTargetStartSpeakerEnrollmentJobSchema: EnumSchema<XAmzTargetStartSpeakerEnrollmentJob> =
  s.enumOf<XAmzTargetStartSpeakerEnrollmentJob>(XAmzTargetStartSpeakerEnrollmentJob);
