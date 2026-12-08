import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to segment on. */
export const DimensionTypeProfileTypeDimension = {
  Inclusive: "INCLUSIVE",
  Exclusive: "EXCLUSIVE",
} as const;
export type DimensionTypeProfileTypeDimension =
  | (typeof DimensionTypeProfileTypeDimension)[keyof typeof DimensionTypeProfileTypeDimension]
  | (string & {});

export const dimensionTypeProfileTypeDimensionSchema: EnumSchema<DimensionTypeProfileTypeDimension> =
  s.enumOf<DimensionTypeProfileTypeDimension>(DimensionTypeProfileTypeDimension);
