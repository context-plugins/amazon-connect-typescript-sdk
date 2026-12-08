import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupConditionSchema, type HierarchyGroupCondition } from "./hierarchy-group-condition.js";
import { listConditionSchema, type ListCondition } from "./list-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type UserSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: UserSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: UserSearchCriteria[];
  stringCondition?: StringCondition;
  listCondition?: ListCondition;
  hierarchyGroupCondition?: HierarchyGroupCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSearchCriteriaSchema: Schema<UserSearchCriteria> = s.object<UserSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => userSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => userSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    listCondition: s.optional(s.lazy(() => listConditionSchema)),
    hierarchyGroupCondition: s.optional(s.lazy(() => hierarchyGroupConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
      listCondition: "ListCondition",
      hierarchyGroupCondition: "HierarchyGroupCondition",
    },
  },
  { additionalProperties: s.json() },
);
