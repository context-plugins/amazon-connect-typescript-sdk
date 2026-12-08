import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match type combining name search criteria using multiple search texts in a name criteria. */
export const MatchTypeNameCriteria = {
  MatchAll: "MATCH_ALL",
  MatchAny: "MATCH_ANY",
  MatchExact: "MATCH_EXACT",
  MatchNone: "MATCH_NONE",
} as const;
export type MatchTypeNameCriteria =
  | (typeof MatchTypeNameCriteria)[keyof typeof MatchTypeNameCriteria]
  | (string & {});

export const matchTypeNameCriteriaSchema: EnumSchema<MatchTypeNameCriteria> =
  s.enumOf<MatchTypeNameCriteria>(MatchTypeNameCriteria);
