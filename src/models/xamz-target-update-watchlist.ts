import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateWatchlist = {
  VoiceIdUpdateWatchlist: "VoiceID.UpdateWatchlist",
} as const;
export type XAmzTargetUpdateWatchlist =
  | (typeof XAmzTargetUpdateWatchlist)[keyof typeof XAmzTargetUpdateWatchlist]
  | (string & {});

export const xAmzTargetUpdateWatchlistSchema: EnumSchema<XAmzTargetUpdateWatchlist> =
  s.enumOf<XAmzTargetUpdateWatchlist>(XAmzTargetUpdateWatchlist);
