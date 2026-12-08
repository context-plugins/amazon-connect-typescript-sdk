import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type RulesSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: RulesSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: RulesSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesSearchCriteriaSchema: Schema<RulesSearchCriteria> = s.object<RulesSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => rulesSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => rulesSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
    },
  },
  { additionalProperties: s.json() },
);
