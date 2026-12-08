import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceTagsApi = {
  VoiceIdListTagsForResource: "VoiceID.ListTagsForResource",
} as const;
export type XAmzTargetAmazonConnectServiceTagsApi =
  | (typeof XAmzTargetAmazonConnectServiceTagsApi)[keyof typeof XAmzTargetAmazonConnectServiceTagsApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceTagsApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceTagsApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceTagsApi>(XAmzTargetAmazonConnectServiceTagsApi);
