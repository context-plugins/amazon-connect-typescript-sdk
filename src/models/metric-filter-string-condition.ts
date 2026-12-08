import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonMetricFilterStringConditionSchema,
  type ComparisonMetricFilterStringCondition,
} from "./comparison-metric-filter-string-condition.js";

export type MetricFilterStringCondition = {
  /**
   * The comparison operator. Valid values: MATCHES_ANY (matches any of the specified values) |
   * MATCHES_NONE (matches none of the specified values).
   */
  comparison: ComparisonMetricFilterStringCondition;
  /** The string values to compare against. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterStringConditionSchema: Schema<MetricFilterStringCondition> =
  s.object<MetricFilterStringCondition>(
    {
      comparison: comparisonMetricFilterStringConditionSchema,
      values: s.array(s.string()),
      _keysMap: {
        comparison: "Comparison",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
