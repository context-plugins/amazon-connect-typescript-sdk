import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeSearchableContactAttributesSchema,
  type MatchTypeSearchableContactAttributes,
} from "./match-type-searchable-contact-attributes.js";
import {
  searchableContactAttributesCriteriaSchema,
  type SearchableContactAttributesCriteria,
} from "./searchable-contact-attributes-criteria.js";

export type SearchableContactAttributes = {
  /**
   * The list of criteria based on user-defined contact attributes that are configured for contact
   * search.
   */
  criteria: SearchableContactAttributesCriteria[];
  /** The match type combining search criteria using multiple searchable contact attributes. */
  matchType?: MatchTypeSearchableContactAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableContactAttributesSchema: Schema<SearchableContactAttributes> =
  s.object<SearchableContactAttributes>(
    {
      criteria: s.array(s.lazy(() => searchableContactAttributesCriteriaSchema)),
      matchType: s.optional(s.lazy(() => matchTypeSearchableContactAttributesSchema)),
      _keysMap: {
        criteria: "Criteria",
        matchType: "MatchType",
      },
    },
    { additionalProperties: s.json() },
  );
