import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match type combining multiple time range filters. */
export const MatchTypeSearchContactsAdditionalTimeRange = {
  MatchAll: "MATCH_ALL",
  MatchAny: "MATCH_ANY",
  MatchExact: "MATCH_EXACT",
  MatchNone: "MATCH_NONE",
} as const;
export type MatchTypeSearchContactsAdditionalTimeRange =
  | (typeof MatchTypeSearchContactsAdditionalTimeRange)[keyof typeof MatchTypeSearchContactsAdditionalTimeRange]
  | (string & {});

export const matchTypeSearchContactsAdditionalTimeRangeSchema: EnumSchema<MatchTypeSearchContactsAdditionalTimeRange> =
  s.enumOf<MatchTypeSearchContactsAdditionalTimeRange>(MatchTypeSearchContactsAdditionalTimeRange);
