import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonThresholdSchema, type ComparisonThreshold } from "./comparison-threshold.js";

export type Threshold = {
  /** The type of comparison. Only "less than" (LT) comparisons are supported. */
  comparison?: ComparisonThreshold;
  /** The threshold value to compare. */
  thresholdValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thresholdSchema: Schema<Threshold> = s.object<Threshold>(
  {
    comparison: s.optional(s.lazy(() => comparisonThresholdSchema)),
    thresholdValue: s.optional(s.float64()),
    _keysMap: {
      comparison: "Comparison",
      thresholdValue: "ThresholdValue",
    },
  },
  { additionalProperties: s.json() },
);
