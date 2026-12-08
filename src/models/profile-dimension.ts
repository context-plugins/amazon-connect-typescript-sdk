import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionTypeAmazonConnectServiceOperationsApiSchema,
  type DimensionTypeAmazonConnectServiceOperationsApi,
} from "./dimension-type-amazon-connect-service-operations-api.js";

export type ProfileDimension = {
  /** The action to segment on. */
  dimensionType: DimensionTypeAmazonConnectServiceOperationsApi;
  /**
   * The values to apply the DimensionType on. To reference a calculated attribute or profile
   * attribute as a dynamic value, use handlebar notation: {{_profile.ProfileAttributeName}} or
   * {{_calculated_attribute.CalculatedAttributeName}}.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileDimensionSchema: Schema<ProfileDimension> = s.object<ProfileDimension>(
  {
    dimensionType: dimensionTypeAmazonConnectServiceOperationsApiSchema,
    values: s.array(s.string()),
    _keysMap: {
      dimensionType: "DimensionType",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
