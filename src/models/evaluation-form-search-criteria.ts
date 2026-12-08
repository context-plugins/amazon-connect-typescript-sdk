import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { booleanConditionSchema, type BooleanCondition } from "./boolean-condition.js";
import { dateTimeConditionSchema, type DateTimeCondition } from "./date-time-condition.js";
import { numberConditionSchema, type NumberCondition } from "./number-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type EvaluationFormSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: EvaluationFormSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: EvaluationFormSearchCriteria[];
  stringCondition?: StringCondition;
  numberCondition?: NumberCondition;
  booleanCondition?: BooleanCondition;
  dateTimeCondition?: DateTimeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSearchCriteriaSchema: Schema<EvaluationFormSearchCriteria> =
  s.object<EvaluationFormSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => evaluationFormSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => evaluationFormSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      numberCondition: s.optional(s.lazy(() => numberConditionSchema)),
      booleanCondition: s.optional(s.lazy(() => booleanConditionSchema)),
      dateTimeCondition: s.optional(s.lazy(() => dateTimeConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
        numberCondition: "NumberCondition",
        booleanCondition: "BooleanCondition",
        dateTimeCondition: "DateTimeCondition",
      },
    },
    { additionalProperties: s.json() },
  );
