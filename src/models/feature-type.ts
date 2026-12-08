import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The semantic meaning of the field. */
export const FeatureType = {
  Textual: "TEXTUAL",
  Categorical: "CATEGORICAL",
} as const;
export type FeatureType = (typeof FeatureType)[keyof typeof FeatureType] | (string & {});

export const featureTypeSchema: EnumSchema<FeatureType> = s.enumOf<FeatureType>(FeatureType);
