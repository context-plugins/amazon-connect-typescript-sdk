import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison to be made when evaluating the tag key in tag search condition. */
export const TagKeyComparisonType = {
  StartsWith: "STARTS_WITH",
  Contains: "CONTAINS",
  Exact: "EXACT",
} as const;
export type TagKeyComparisonType =
  | (typeof TagKeyComparisonType)[keyof typeof TagKeyComparisonType]
  | (string & {});

export const tagKeyComparisonTypeSchema: EnumSchema<TagKeyComparisonType> =
  s.enumOf<TagKeyComparisonType>(TagKeyComparisonType);
