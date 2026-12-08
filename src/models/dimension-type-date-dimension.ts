import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to segment with. */
export const DimensionTypeDateDimension = {
  Before: "BEFORE",
  After: "AFTER",
  Between: "BETWEEN",
  NotBetween: "NOT_BETWEEN",
  On: "ON",
} as const;
export type DimensionTypeDateDimension =
  | (typeof DimensionTypeDateDimension)[keyof typeof DimensionTypeDateDimension]
  | (string & {});

export const dimensionTypeDateDimensionSchema: EnumSchema<DimensionTypeDateDimension> =
  s.enumOf<DimensionTypeDateDimension>(DimensionTypeDateDimension);
