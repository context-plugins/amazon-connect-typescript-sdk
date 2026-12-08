import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match type combining search criteria using multiple searchable segment attributes. */
export const MatchTypeSearchableSegmentAttributes = {
  MatchAll: "MATCH_ALL",
  MatchAny: "MATCH_ANY",
  MatchExact: "MATCH_EXACT",
  MatchNone: "MATCH_NONE",
} as const;
export type MatchTypeSearchableSegmentAttributes =
  | (typeof MatchTypeSearchableSegmentAttributes)[keyof typeof MatchTypeSearchableSegmentAttributes]
  | (string & {});

export const matchTypeSearchableSegmentAttributesSchema: EnumSchema<MatchTypeSearchableSegmentAttributes> =
  s.enumOf<MatchTypeSearchableSegmentAttributes>(MatchTypeSearchableSegmentAttributes);
