import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The comparison operator. Valid values: MATCHES_ANY (matches any of the specified values) |
 * MATCHES_NONE (matches none of the specified values).
 */
export const ComparisonMetricFilterStringCondition = {
  MatchesAny: "MATCHES_ANY",
  MatchesNone: "MATCHES_NONE",
} as const;
export type ComparisonMetricFilterStringCondition =
  | (typeof ComparisonMetricFilterStringCondition)[keyof typeof ComparisonMetricFilterStringCondition]
  | (string & {});

export const comparisonMetricFilterStringConditionSchema: EnumSchema<ComparisonMetricFilterStringCondition> =
  s.enumOf<ComparisonMetricFilterStringCondition>(ComparisonMetricFilterStringCondition);
