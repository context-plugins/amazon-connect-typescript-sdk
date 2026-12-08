import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchableContactAttributesCriteria = {
  /** The key containing a searchable user-defined contact attribute. */
  key: string;
  /** The list of values to search for within a user-defined contact attribute. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableContactAttributesCriteriaSchema: Schema<SearchableContactAttributesCriteria> =
  s.object<SearchableContactAttributesCriteria>(
    {
      key: s.string(),
      values: s.array(s.string()),
      _keysMap: {
        key: "Key",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
