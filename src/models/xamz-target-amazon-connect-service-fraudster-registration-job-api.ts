import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi = {
  VoiceIdDescribeFraudsterRegistrationJob: "VoiceID.DescribeFraudsterRegistrationJob",
} as const;
export type XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi =
  | (typeof XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi)[keyof typeof XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceFraudsterRegistrationJobApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi>(
    XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi,
  );
