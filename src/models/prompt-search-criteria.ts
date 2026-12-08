import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type PromptSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: PromptSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: PromptSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptSearchCriteriaSchema: Schema<PromptSearchCriteria> = s.object<PromptSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => promptSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => promptSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
    },
  },
  { additionalProperties: s.json() },
);
