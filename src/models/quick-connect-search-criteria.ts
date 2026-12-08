import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type QuickConnectSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: QuickConnectSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: QuickConnectSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectSearchCriteriaSchema: Schema<QuickConnectSearchCriteria> =
  s.object<QuickConnectSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => quickConnectSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => quickConnectSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
