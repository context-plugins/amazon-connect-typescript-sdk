import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWatchlist = {
  VoiceIdDeleteWatchlist: "VoiceID.DeleteWatchlist",
} as const;
export type XAmzTargetDeleteWatchlist =
  | (typeof XAmzTargetDeleteWatchlist)[keyof typeof XAmzTargetDeleteWatchlist]
  | (string & {});

export const xAmzTargetDeleteWatchlistSchema: EnumSchema<XAmzTargetDeleteWatchlist> =
  s.enumOf<XAmzTargetDeleteWatchlist>(XAmzTargetDeleteWatchlist);
