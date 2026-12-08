import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWatchlists = {
  VoiceIdListWatchlists: "VoiceID.ListWatchlists",
} as const;
export type XAmzTargetListWatchlists =
  | (typeof XAmzTargetListWatchlists)[keyof typeof XAmzTargetListWatchlists]
  | (string & {});

export const xAmzTargetListWatchlistsSchema: EnumSchema<XAmzTargetListWatchlists> =
  s.enumOf<XAmzTargetListWatchlists>(XAmzTargetListWatchlists);
