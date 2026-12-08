import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonConnectServiceWatchlistApi = {
  VoiceIdCreateWatchlist: "VoiceID.CreateWatchlist",
} as const;
export type XAmzTargetAmazonConnectServiceWatchlistApi =
  | (typeof XAmzTargetAmazonConnectServiceWatchlistApi)[keyof typeof XAmzTargetAmazonConnectServiceWatchlistApi]
  | (string & {});

export const xAmzTargetAmazonConnectServiceWatchlistApiSchema: EnumSchema<XAmzTargetAmazonConnectServiceWatchlistApi> =
  s.enumOf<XAmzTargetAmazonConnectServiceWatchlistApi>(XAmzTargetAmazonConnectServiceWatchlistApi);
