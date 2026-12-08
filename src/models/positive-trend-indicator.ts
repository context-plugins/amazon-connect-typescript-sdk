import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How an increase in the metric value should be interpreted. Valid values: POSITIVE, NEUTRAL,
 * NEGATIVE.
 */
export const PositiveTrendIndicator = {
  Positive: "POSITIVE",
  Negative: "NEGATIVE",
  Neutral: "NEUTRAL",
} as const;
export type PositiveTrendIndicator =
  | (typeof PositiveTrendIndicator)[keyof typeof PositiveTrendIndicator]
  | (string & {});

export const positiveTrendIndicatorSchema: EnumSchema<PositiveTrendIndicator> =
  s.enumOf<PositiveTrendIndicator>(PositiveTrendIndicator);
