import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to be made when evaluating the tag value in tag search condition. */
export const TagValueComparisonType = {
  StartsWith: "STARTS_WITH",
  Contains: "CONTAINS",
  Exact: "EXACT",
} as const;
export type TagValueComparisonType =
  | (typeof TagValueComparisonType)[keyof typeof TagValueComparisonType]
  | (string & {});

export const tagValueComparisonTypeSchema: EnumSchema<TagValueComparisonType> =
  s.enumOf<TagValueComparisonType>(TagValueComparisonType);
