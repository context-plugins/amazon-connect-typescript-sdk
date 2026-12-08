import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterGroupSchema, type FilterGroup } from "./filter-group.js";
import { includeSchema, type Include } from "./include.js";

export type Filter = {
  /**
   * Define whether to include or exclude objects for Calculated Attributed calculation that fit the
   * filter groups criteria.
   */
  include: Include;
  /** Holds the list of Filter groups within the Filter definition. */
  groups: FilterGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    include: includeSchema,
    groups: s.array(s.lazy(() => filterGroupSchema)),
    _keysMap: {
      include: "Include",
      groups: "Groups",
    },
  },
  { additionalProperties: s.json() },
);
