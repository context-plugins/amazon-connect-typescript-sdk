import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match type combining multiple agent criteria steps. */
export const MatchTypeSearchableAgentCriteriaStep = {
  MatchAll: "MATCH_ALL",
  MatchAny: "MATCH_ANY",
  MatchExact: "MATCH_EXACT",
  MatchNone: "MATCH_NONE",
} as const;
export type MatchTypeSearchableAgentCriteriaStep =
  | (typeof MatchTypeSearchableAgentCriteriaStep)[keyof typeof MatchTypeSearchableAgentCriteriaStep]
  | (string & {});

export const matchTypeSearchableAgentCriteriaStepSchema: EnumSchema<MatchTypeSearchableAgentCriteriaStep> =
  s.enumOf<MatchTypeSearchableAgentCriteriaStep>(MatchTypeSearchableAgentCriteriaStep);
