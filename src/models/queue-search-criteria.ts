import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueTypeConditionSchema, type QueueTypeCondition } from "./queue-type-condition.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type QueueSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: QueueSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: QueueSearchCriteria[];
  stringCondition?: StringCondition;
  /** The type of queue. */
  queueTypeCondition?: QueueTypeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueSearchCriteriaSchema: Schema<QueueSearchCriteria> = s.object<QueueSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => queueSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => queueSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    queueTypeCondition: s.optional(s.lazy(() => queueTypeConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
      queueTypeCondition: "QueueTypeCondition",
    },
  },
  { additionalProperties: s.json() },
);
