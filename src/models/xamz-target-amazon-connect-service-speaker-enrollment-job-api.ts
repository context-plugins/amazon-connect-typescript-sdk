import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi = {
  VoiceIdDescribeSpeakerEnrollmentJob: "VoiceID.DescribeSpeakerEnrollmentJob",
} as const;
export type XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi =
  | (typeof XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi)[keyof typeof XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi>(
    XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi,
  );
