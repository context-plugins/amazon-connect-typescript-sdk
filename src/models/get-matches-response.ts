import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchItemSchema, type MatchItem } from "./match-item.js";

export type GetMatchesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The timestamp this version of Match Result generated. */
  matchGenerationDate?: Date;
  /** The number of potential matches found. */
  potentialMatches?: number;
  /** The list of matched profiles for this instance. */
  matches?: MatchItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMatchesResponseSchema: Schema<GetMatchesResponse> = s.object<GetMatchesResponse>(
  {
    nextToken: s.optional(s.string()),
    matchGenerationDate: s.optional(s.dateTime()),
    potentialMatches: s.optional(s.int()),
    matches: s.optional(s.array(s.lazy(() => matchItemSchema))),
    _keysMap: {
      nextToken: "NextToken",
      matchGenerationDate: "MatchGenerationDate",
      potentialMatches: "PotentialMatches",
      matches: "Matches",
    },
  },
  { additionalProperties: s.json() },
);
