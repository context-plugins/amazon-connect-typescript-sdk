import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionOverridesSchema, type ConditionOverrides } from "./condition-overrides.js";
import { dimensionTypeBeforeSchema, type DimensionTypeBefore } from "./dimension-type-before.js";

export type CalculatedAttributeDimension = {
  /** The action to segment with. */
  dimensionType: DimensionTypeBefore;
  /**
   * The values to apply the DimensionType with. To reference a calculated attribute or profile
   * attribute as a dynamic value, use handlebar notation: {{_profile.ProfileAttributeName}} or
   * {{_calculated_attribute.CalculatedAttributeName}}.
   */
  values: string[];
  conditionOverrides?: ConditionOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculatedAttributeDimensionSchema: Schema<CalculatedAttributeDimension> =
  s.object<CalculatedAttributeDimension>(
    {
      dimensionType: dimensionTypeBeforeSchema,
      values: s.array(s.string()),
      conditionOverrides: s.optional(s.lazy(() => conditionOverridesSchema)),
      _keysMap: {
        dimensionType: "DimensionType",
        values: "Values",
        conditionOverrides: "ConditionOverrides",
      },
    },
    { additionalProperties: s.json() },
  );
