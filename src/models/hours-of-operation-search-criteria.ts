import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type HoursOfOperationSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: HoursOfOperationSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: HoursOfOperationSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationSearchCriteriaSchema: Schema<HoursOfOperationSearchCriteria> =
  s.object<HoursOfOperationSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => hoursOfOperationSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => hoursOfOperationSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
