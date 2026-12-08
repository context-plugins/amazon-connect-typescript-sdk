import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type PredefinedAttributeSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: PredefinedAttributeSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: PredefinedAttributeSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributeSearchCriteriaSchema: Schema<PredefinedAttributeSearchCriteria> =
  s.object<PredefinedAttributeSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => predefinedAttributeSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => predefinedAttributeSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
