import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to segment with. */
export const DimensionTypeExtraLengthValueProfileDimension = {
  Inclusive: "INCLUSIVE",
  Exclusive: "EXCLUSIVE",
  Contains: "CONTAINS",
  BeginsWith: "BEGINS_WITH",
  EndsWith: "ENDS_WITH",
} as const;
export type DimensionTypeExtraLengthValueProfileDimension =
  | (typeof DimensionTypeExtraLengthValueProfileDimension)[keyof typeof DimensionTypeExtraLengthValueProfileDimension]
  | (string & {});

export const dimensionTypeExtraLengthValueProfileDimensionSchema: EnumSchema<DimensionTypeExtraLengthValueProfileDimension> =
  s.enumOf<DimensionTypeExtraLengthValueProfileDimension>(DimensionTypeExtraLengthValueProfileDimension);
