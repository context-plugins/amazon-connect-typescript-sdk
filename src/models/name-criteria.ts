import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeNameCriteriaSchema, type MatchTypeNameCriteria } from "./match-type-name-criteria.js";

export type NameCriteria = {
  /** The words or phrases used to match the contact name. */
  searchText: string[];
  /**
   * The match type combining name search criteria using multiple search texts in a name criteria.
   */
  matchType: MatchTypeNameCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nameCriteriaSchema: Schema<NameCriteria> = s.object<NameCriteria>(
  {
    searchText: s.array(s.string()),
    matchType: matchTypeNameCriteriaSchema,
    _keysMap: {
      searchText: "SearchText",
      matchType: "MatchType",
    },
  },
  { additionalProperties: s.json() },
);
