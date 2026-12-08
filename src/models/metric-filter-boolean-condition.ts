import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonMetricFilterBooleanConditionSchema,
  type ComparisonMetricFilterBooleanCondition,
} from "./comparison-metric-filter-boolean-condition.js";

export type MetricFilterBooleanCondition = {
  /**
   * The comparison operator. Valid values: IS_TRUE (matches when the field is true) | IS_FALSE
   * (matches when the field is false).
   */
  comparison: ComparisonMetricFilterBooleanCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterBooleanConditionSchema: Schema<MetricFilterBooleanCondition> =
  s.object<MetricFilterBooleanCondition>(
    {
      comparison: comparisonMetricFilterBooleanConditionSchema,
      _keysMap: {
        comparison: "Comparison",
      },
    },
    { additionalProperties: s.json() },
  );
