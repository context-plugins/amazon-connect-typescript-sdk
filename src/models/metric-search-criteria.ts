import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { booleanConditionSchema, type BooleanCondition } from "./boolean-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type MetricSearchCriteria = {
  /** A list of conditions to be met, where at least one condition must be satisfied. */
  orConditions?: MetricSearchCriteria[];
  /** A list of conditions that must all be satisfied. */
  andConditions?: MetricSearchCriteria[];
  stringCondition?: StringCondition;
  booleanCondition?: BooleanCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSearchCriteriaSchema: Schema<MetricSearchCriteria> = s.object<MetricSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => metricSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => metricSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    booleanCondition: s.optional(s.lazy(() => booleanConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
      booleanCondition: "BooleanCondition",
    },
  },
  { additionalProperties: s.json() },
);
