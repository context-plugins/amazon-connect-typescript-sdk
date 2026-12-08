import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateConditionSchema, type StateCondition } from "./state-condition.js";
import { statusConditionSchema, type StatusCondition } from "./status-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type ContactFlowModuleSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: ContactFlowModuleSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: ContactFlowModuleSearchCriteria[];
  stringCondition?: StringCondition;
  /** The state of the flow. */
  stateCondition?: StateCondition;
  /** The status of the flow. */
  statusCondition?: StatusCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleSearchCriteriaSchema: Schema<ContactFlowModuleSearchCriteria> =
  s.object<ContactFlowModuleSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => contactFlowModuleSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => contactFlowModuleSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      stateCondition: s.optional(s.lazy(() => stateConditionSchema)),
      statusCondition: s.optional(s.lazy(() => statusConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
        stateCondition: "StateCondition",
        statusCondition: "StatusCondition",
      },
    },
    { additionalProperties: s.json() },
  );
