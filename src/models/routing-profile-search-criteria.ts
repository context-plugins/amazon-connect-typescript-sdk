import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type RoutingProfileSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: RoutingProfileSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: RoutingProfileSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileSearchCriteriaSchema: Schema<RoutingProfileSearchCriteria> =
  s.object<RoutingProfileSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => routingProfileSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => routingProfileSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
