import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of attribute (e.g., profile, calculated). */
export const TypeSortAttribute = {
  Profile: "PROFILE",
  Calculated: "CALCULATED",
} as const;
export type TypeSortAttribute = (typeof TypeSortAttribute)[keyof typeof TypeSortAttribute] | (string & {});

export const typeSortAttributeSchema: EnumSchema<TypeSortAttribute> =
  s.enumOf<TypeSortAttribute>(TypeSortAttribute);
