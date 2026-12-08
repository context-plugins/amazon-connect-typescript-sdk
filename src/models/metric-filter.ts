import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricFilterBooleanConditionSchema,
  type MetricFilterBooleanCondition,
} from "./metric-filter-boolean-condition.js";
import {
  metricFilterNumberConditionSchema,
  type MetricFilterNumberCondition,
} from "./metric-filter-number-condition.js";
import {
  metricFilterStringConditionSchema,
  type MetricFilterStringCondition,
} from "./metric-filter-string-condition.js";

export type MetricFilter = {
  /** The key identifying the field to filter on. */
  metricFilterKey: string;
  /**
   * Specifies whether the filter condition is negated. When set to true, the filter excludes
   * matching data instead of including it.
   */
  negate?: boolean;
  numberCondition?: MetricFilterNumberCondition;
  stringCondition?: MetricFilterStringCondition;
  booleanCondition?: MetricFilterBooleanCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterSchema: Schema<MetricFilter> = s.object<MetricFilter>(
  {
    metricFilterKey: s.string(),
    negate: s.optional(s.boolean()),
    numberCondition: s.optional(s.lazy(() => metricFilterNumberConditionSchema)),
    stringCondition: s.optional(s.lazy(() => metricFilterStringConditionSchema)),
    booleanCondition: s.optional(s.lazy(() => metricFilterBooleanConditionSchema)),
    _keysMap: {
      metricFilterKey: "MetricFilterKey",
      negate: "Negate",
      numberCondition: "NumberCondition",
      stringCondition: "StringCondition",
      booleanCondition: "BooleanCondition",
    },
  },
  { additionalProperties: s.json() },
);
