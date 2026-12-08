import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRuleBasedMatchesResponse = {
  /** The list of MatchIds for the given domain. */
  matchIds?: string[];
  /** The pagination token from the previous ListRuleBasedMatches API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleBasedMatchesResponseSchema: Schema<ListRuleBasedMatchesResponse> =
  s.object<ListRuleBasedMatchesResponse>(
    {
      matchIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        matchIds: "MatchIds",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
