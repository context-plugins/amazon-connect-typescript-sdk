import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type SecurityProfileSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: SecurityProfileSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: SecurityProfileSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileSearchCriteriaSchema: Schema<SecurityProfileSearchCriteria> =
  s.object<SecurityProfileSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => securityProfileSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => securityProfileSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
