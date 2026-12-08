import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceFraudsterApi = {
  VoiceIdAssociateFraudster: "VoiceID.AssociateFraudster",
} as const;
export type XAmzTargetAmazonConnectServiceFraudsterApi =
  | (typeof XAmzTargetAmazonConnectServiceFraudsterApi)[keyof typeof XAmzTargetAmazonConnectServiceFraudsterApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceFraudsterApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceFraudsterApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceFraudsterApi>(XAmzTargetAmazonConnectServiceFraudsterApi);
