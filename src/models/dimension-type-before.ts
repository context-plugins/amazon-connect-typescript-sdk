import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to segment with. */
export const DimensionTypeBefore = {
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
  ListContains: "LIST_CONTAINS",
  ListContainsAll: "LIST_CONTAINS_ALL",
} as const;
export type DimensionTypeBefore =
  | (typeof DimensionTypeBefore)[keyof typeof DimensionTypeBefore]
  | (string & {});

export const dimensionTypeBeforeSchema: EnumSchema<DimensionTypeBefore> =
  s.enumOf<DimensionTypeBefore>(DimensionTypeBefore);
