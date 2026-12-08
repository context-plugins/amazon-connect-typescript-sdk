import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionTypeSchema, type DimensionType } from "./dimension-type.js";

export type FilterAttributeDimension = {
  /** The action to filter with. */
  dimensionType: DimensionType;
  /** The values to apply the DimensionType on. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterAttributeDimensionSchema: Schema<FilterAttributeDimension> =
  s.object<FilterAttributeDimension>(
    {
      dimensionType: dimensionTypeSchema,
      values: s.array(s.string()),
      _keysMap: {
        dimensionType: "DimensionType",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
