import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceOperationsApi = {
  VoiceIdEvaluateSession: "VoiceID.EvaluateSession",
} as const;
export type XAmzTargetAmazonConnectServiceOperationsApi =
  | (typeof XAmzTargetAmazonConnectServiceOperationsApi)[keyof typeof XAmzTargetAmazonConnectServiceOperationsApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceOperationsApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceOperationsApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceOperationsApi>(XAmzTargetAmazonConnectServiceOperationsApi);
