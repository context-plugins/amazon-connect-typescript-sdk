import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The performance category for the score. */
export const PerformanceCategory = {
  NeedsImprovement: "NEEDS_IMPROVEMENT",
  ExceedsExpectations: "EXCEEDS_EXPECTATIONS",
} as const;
export type PerformanceCategory =
  | (typeof PerformanceCategory)[keyof typeof PerformanceCategory]
  | (string & {});

export const performanceCategorySchema: EnumSchema<PerformanceCategory> =
  s.enumOf<PerformanceCategory>(PerformanceCategory);
