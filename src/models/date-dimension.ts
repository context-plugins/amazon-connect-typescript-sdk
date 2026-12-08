import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionTypeDateDimensionSchema,
  type DimensionTypeDateDimension,
} from "./dimension-type-date-dimension.js";

export type DateDimension = {
  /** The action to segment with. */
  dimensionType: DimensionTypeDateDimension;
  /**
   * The values to apply the DimensionType on. To reference a calculated attribute or profile
   * attribute as a dynamic value, use handlebar notation: {{_profile.ProfileAttributeName}} or
   * {{_calculated_attribute.CalculatedAttributeName}}.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateDimensionSchema: Schema<DateDimension> = s.object<DateDimension>(
  {
    dimensionType: dimensionTypeDateDimensionSchema,
    values: s.array(s.string()),
    _keysMap: {
      dimensionType: "DimensionType",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
