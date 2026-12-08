import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionTypeProfileTypeDimensionSchema,
  type DimensionTypeProfileTypeDimension,
} from "./dimension-type-profile-type-dimension.js";
import { valueSchema, type Value } from "./value.js";

export type ProfileTypeDimension = {
  /** The action to segment on. */
  dimensionType: DimensionTypeProfileTypeDimension;
  /** The values to apply the DimensionType on. */
  values: Value[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileTypeDimensionSchema: Schema<ProfileTypeDimension> = s.object<ProfileTypeDimension>(
  {
    dimensionType: dimensionTypeProfileTypeDimensionSchema,
    values: s.array(s.lazy(() => valueSchema)),
    _keysMap: {
      dimensionType: "DimensionType",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
