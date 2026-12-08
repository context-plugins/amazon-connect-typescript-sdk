import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type UserHierarchyGroupSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: UserHierarchyGroupSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: UserHierarchyGroupSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userHierarchyGroupSearchCriteriaSchema: Schema<UserHierarchyGroupSearchCriteria> =
  s.object<UserHierarchyGroupSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => userHierarchyGroupSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => userHierarchyGroupSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
