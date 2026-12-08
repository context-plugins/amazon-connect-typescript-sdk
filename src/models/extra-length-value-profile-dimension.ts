import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionTypeExtraLengthValueProfileDimensionSchema,
  type DimensionTypeExtraLengthValueProfileDimension,
} from "./dimension-type-extra-length-value-profile-dimension.js";

export type ExtraLengthValueProfileDimension = {
  /** The action to segment with. */
  dimensionType: DimensionTypeExtraLengthValueProfileDimension;
  /**
   * The values to apply the DimensionType on. To reference a calculated attribute or profile
   * attribute as a dynamic value, use handlebar notation: {{_profile.ProfileAttributeName}} or
   * {{_calculated_attribute.CalculatedAttributeName}}.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extraLengthValueProfileDimensionSchema: Schema<ExtraLengthValueProfileDimension> =
  s.object<ExtraLengthValueProfileDimension>(
    {
      dimensionType: dimensionTypeExtraLengthValueProfileDimensionSchema,
      values: s.array(s.string()),
      _keysMap: {
        dimensionType: "DimensionType",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
