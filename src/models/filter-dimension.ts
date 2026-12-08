import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filterAttributeDimensionSchema,
  type FilterAttributeDimension,
} from "./filter-attribute-dimension.js";

export type FilterDimension = {
  /** Is the attribute within the FilterDimension map */
  attributes: Record<string, FilterAttributeDimension>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterDimensionSchema: Schema<FilterDimension> = s.object<FilterDimension>(
  {
    attributes: s.record(
      s.string(),
      s.lazy(() => filterAttributeDimensionSchema),
    ),
    _keysMap: {
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
