import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeWatchlist = {
  VoiceIdDescribeWatchlist: "VoiceID.DescribeWatchlist",
} as const;
export type XAmzTargetDescribeWatchlist =
  | (typeof XAmzTargetDescribeWatchlist)[keyof typeof XAmzTargetDescribeWatchlist]
  | (string & {});

export const xAmzTargetDescribeWatchlistSchema: EnumSchema<XAmzTargetDescribeWatchlist> =
  s.enumOf<XAmzTargetDescribeWatchlist>(XAmzTargetDescribeWatchlist);
