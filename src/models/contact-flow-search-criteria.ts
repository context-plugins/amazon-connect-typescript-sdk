import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateConditionSchema, type StateCondition } from "./state-condition.js";
import { statusConditionSchema, type StatusCondition } from "./status-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";
import { typeConditionSchema, type TypeCondition } from "./type-condition.js";

export type ContactFlowSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: ContactFlowSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: ContactFlowSearchCriteria[];
  stringCondition?: StringCondition;
  /** The type of flow. */
  typeCondition?: TypeCondition;
  /** The state of the flow. */
  stateCondition?: StateCondition;
  /** The status of the flow. */
  statusCondition?: StatusCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowSearchCriteriaSchema: Schema<ContactFlowSearchCriteria> =
  s.object<ContactFlowSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => contactFlowSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => contactFlowSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      typeCondition: s.optional(s.lazy(() => typeConditionSchema)),
      stateCondition: s.optional(s.lazy(() => stateConditionSchema)),
      statusCondition: s.optional(s.lazy(() => statusConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
        typeCondition: "TypeCondition",
        stateCondition: "StateCondition",
        statusCondition: "StatusCondition",
      },
    },
    { additionalProperties: s.json() },
  );
