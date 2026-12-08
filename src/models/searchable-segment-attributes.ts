import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeSearchableSegmentAttributesSchema,
  type MatchTypeSearchableSegmentAttributes,
} from "./match-type-searchable-segment-attributes.js";
import {
  searchableSegmentAttributesCriteriaSchema,
  type SearchableSegmentAttributesCriteria,
} from "./searchable-segment-attributes-criteria.js";

export type SearchableSegmentAttributes = {
  /** The list of criteria based on searchable segment attributes. */
  criteria: SearchableSegmentAttributesCriteria[];
  /** The match type combining search criteria using multiple searchable segment attributes. */
  matchType?: MatchTypeSearchableSegmentAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableSegmentAttributesSchema: Schema<SearchableSegmentAttributes> =
  s.object<SearchableSegmentAttributes>(
    {
      criteria: s.array(s.lazy(() => searchableSegmentAttributesCriteriaSchema)),
      matchType: s.optional(s.lazy(() => matchTypeSearchableSegmentAttributesSchema)),
      _keysMap: {
        criteria: "Criteria",
        matchType: "MatchType",
      },
    },
    { additionalProperties: s.json() },
  );
