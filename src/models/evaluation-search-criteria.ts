import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { booleanConditionSchema, type BooleanCondition } from "./boolean-condition.js";
import { dateTimeConditionSchema, type DateTimeCondition } from "./date-time-condition.js";
import { decimalConditionSchema, type DecimalCondition } from "./decimal-condition.js";
import { numberConditionSchema, type NumberCondition } from "./number-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type EvaluationSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: EvaluationSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: EvaluationSearchCriteria[];
  stringCondition?: StringCondition;
  numberCondition?: NumberCondition;
  booleanCondition?: BooleanCondition;
  dateTimeCondition?: DateTimeCondition;
  decimalCondition?: DecimalCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSearchCriteriaSchema: Schema<EvaluationSearchCriteria> =
  s.object<EvaluationSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => evaluationSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => evaluationSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      numberCondition: s.optional(s.lazy(() => numberConditionSchema)),
      booleanCondition: s.optional(s.lazy(() => booleanConditionSchema)),
      dateTimeCondition: s.optional(s.lazy(() => dateTimeConditionSchema)),
      decimalCondition: s.optional(s.lazy(() => decimalConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
        numberCondition: "NumberCondition",
        booleanCondition: "BooleanCondition",
        dateTimeCondition: "DateTimeCondition",
        decimalCondition: "DecimalCondition",
      },
    },
    { additionalProperties: s.json() },
  );
