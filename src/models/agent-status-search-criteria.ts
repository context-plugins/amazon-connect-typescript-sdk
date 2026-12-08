import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type AgentStatusSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: AgentStatusSearchCriteria[];
  /**
   * A leaf node condition which can be used to specify a string condition. The currently supported
   * values for FieldName are name, description, state, type, displayOrder, and resourceID.
   */
  andConditions?: AgentStatusSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusSearchCriteriaSchema: Schema<AgentStatusSearchCriteria> =
  s.object<AgentStatusSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => agentStatusSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => agentStatusSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
