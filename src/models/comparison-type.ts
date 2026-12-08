import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to be made when evaluating the string condition. */
export const ComparisonType = {
  StartsWith: "STARTS_WITH",
  Contains: "CONTAINS",
  Exact: "EXACT",
} as const;
export type ComparisonType = (typeof ComparisonType)[keyof typeof ComparisonType] | (string & {});

export const comparisonTypeSchema: EnumSchema<ComparisonType> = s.enumOf<ComparisonType>(ComparisonType);
