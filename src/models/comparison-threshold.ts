import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of comparison. Only "less than" (LT) comparisons are supported. */
export const ComparisonThreshold = {
  Lt: "LT",
} as const;
export type ComparisonThreshold =
  | (typeof ComparisonThreshold)[keyof typeof ComparisonThreshold]
  | (string & {});

export const comparisonThresholdSchema: EnumSchema<ComparisonThreshold> =
  s.enumOf<ComparisonThreshold>(ComparisonThreshold);
