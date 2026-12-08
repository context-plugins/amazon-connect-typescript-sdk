import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateConditionSchema, type DateCondition } from "./date-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type HoursOfOperationOverrideSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: HoursOfOperationOverrideSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: HoursOfOperationOverrideSearchCriteria[];
  stringCondition?: StringCondition;
  dateCondition?: DateCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationOverrideSearchCriteriaSchema: Schema<HoursOfOperationOverrideSearchCriteria> =
  s.object<HoursOfOperationOverrideSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      dateCondition: s.optional(s.lazy(() => dateConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
        dateCondition: "DateCondition",
      },
    },
    { additionalProperties: s.json() },
  );
