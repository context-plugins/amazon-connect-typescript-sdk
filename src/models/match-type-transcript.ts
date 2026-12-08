import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The match type combining search criteria using multiple transcript criteria. */
export const MatchTypeTranscript = {
  MatchAll: "MATCH_ALL",
  MatchAny: "MATCH_ANY",
  MatchExact: "MATCH_EXACT",
  MatchNone: "MATCH_NONE",
} as const;
export type MatchTypeTranscript =
  | (typeof MatchTypeTranscript)[keyof typeof MatchTypeTranscript]
  | (string & {});

export const matchTypeTranscriptSchema: EnumSchema<MatchTypeTranscript> =
  s.enumOf<MatchTypeTranscript>(MatchTypeTranscript);
