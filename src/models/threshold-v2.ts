import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThresholdV2 = {
  /**
   * The type of comparison. Currently, "less than" (LT), "less than equal" (LTE), and "greater
   * than" (GT) comparisons are supported.
   */
  comparison?: string;
  /** The threshold value to compare. */
  thresholdValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thresholdV2Schema: Schema<ThresholdV2> = s.object<ThresholdV2>(
  {
    comparison: s.optional(s.string()),
    thresholdValue: s.optional(s.float64()),
    _keysMap: {
      comparison: "Comparison",
      thresholdValue: "ThresholdValue",
    },
  },
  { additionalProperties: s.json() },
);
