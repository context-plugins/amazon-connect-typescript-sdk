import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type MetricFilterNumberCondition = {
  /**
   * The comparison operator. Valid values: LESSER (less than) | LESSER_OR_EQUAL (less than or equal
   * to) | GREATER (greater than) | GREATER_OR_EQUAL (greater than or equal to).
   */
  comparison: Comparison;
  /** The numeric values to compare against. */
  values: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterNumberConditionSchema: Schema<MetricFilterNumberCondition> =
  s.object<MetricFilterNumberCondition>(
    {
      comparison: comparisonSchema,
      values: s.array(s.float64()),
      _keysMap: {
        comparison: "Comparison",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
