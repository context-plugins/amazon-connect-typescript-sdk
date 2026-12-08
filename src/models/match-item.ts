import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchItem = {
  /** The unique identifiers for this group of profiles that match. */
  matchId?: string;
  /** A list of identifiers for profiles that match. */
  profileIds?: string[];
  /**
   * A number between 0 and 1, where a higher score means higher similarity. Examining match
   * confidence scores lets you distinguish between groups of similar records in which the system is
   * highly confident (which you may decide to merge), groups of similar records about which the
   * system is uncertain (which you may decide to have reviewed by a human), and groups of similar
   * records that the system deems to be unlikely (which you may decide to reject). Given confidence
   * scores vary as per the data input, it should not be used an absolute measure of matching
   * quality.
   */
  confidenceScore?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchItemSchema: Schema<MatchItem> = s.object<MatchItem>(
  {
    matchId: s.optional(s.string()),
    profileIds: s.optional(s.array(s.string())),
    confidenceScore: s.optional(s.float64()),
    _keysMap: {
      matchId: "MatchId",
      profileIds: "ProfileIds",
      confidenceScore: "ConfidenceScore",
    },
  },
  { additionalProperties: s.json() },
);
