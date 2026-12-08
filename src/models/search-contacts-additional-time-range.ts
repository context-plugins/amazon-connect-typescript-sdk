import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeSearchContactsAdditionalTimeRangeSchema,
  type MatchTypeSearchContactsAdditionalTimeRange,
} from "./match-type-search-contacts-additional-time-range.js";
import {
  searchContactsAdditionalTimeRangeCriteriaSchema,
  type SearchContactsAdditionalTimeRangeCriteria,
} from "./search-contacts-additional-time-range-criteria.js";

export type SearchContactsAdditionalTimeRange = {
  /** List of criteria of the time range to additionally filter on. */
  criteria: SearchContactsAdditionalTimeRangeCriteria[];
  /** The match type combining multiple time range filters. */
  matchType: MatchTypeSearchContactsAdditionalTimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsAdditionalTimeRangeSchema: Schema<SearchContactsAdditionalTimeRange> =
  s.object<SearchContactsAdditionalTimeRange>(
    {
      criteria: s.array(s.lazy(() => searchContactsAdditionalTimeRangeCriteriaSchema)),
      matchType: matchTypeSearchContactsAdditionalTimeRangeSchema,
      _keysMap: {
        criteria: "Criteria",
        matchType: "MatchType",
      },
    },
    { additionalProperties: s.json() },
  );
