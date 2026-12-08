import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to filter with. */
export const DimensionType = {
  Inclusive: "INCLUSIVE",
  Exclusive: "EXCLUSIVE",
  Contains: "CONTAINS",
  BeginsWith: "BEGINS_WITH",
  EndsWith: "ENDS_WITH",
  Before: "BEFORE",
  After: "AFTER",
  Between: "BETWEEN",
  NotBetween: "NOT_BETWEEN",
  On: "ON",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
  Equal: "EQUAL",
} as const;
export type DimensionType = (typeof DimensionType)[keyof typeof DimensionType] | (string & {});

export const dimensionTypeSchema: EnumSchema<DimensionType> = s.enumOf<DimensionType>(DimensionType);
