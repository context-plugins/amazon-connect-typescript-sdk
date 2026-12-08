import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchAllRelatedItemsSort = {
  /** Whether related items should be sorted in ascending or descending order. */
  sortProperty: string;
  /** Whether related items should be sorted by association time or case ID. */
  sortOrder: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchAllRelatedItemsSortSchema: Schema<SearchAllRelatedItemsSort> =
  s.object<SearchAllRelatedItemsSort>(
    {
      sortProperty: s.string(),
      sortOrder: s.string(),
    },
    { additionalProperties: s.json() },
  );
